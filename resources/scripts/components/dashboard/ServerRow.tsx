import { Check, Copy, Grip } from '@gravity-ui/icons';
import copy from 'copy-to-clipboard';
import { Fragment, memo, useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import type { Server } from '@/api/server/getServer';
import getServerResourceUsage, { type ServerPowerState, type ServerStats } from '@/api/server/getServerResourceUsage';
import { useTranslation } from '@/i18n/I18nProvider';
import { bytesToString, formatNumber, ip } from '@/lib/formatters';

// Determines if the current value is in an alarm threshold so we can show it in red rather
// than the more faded default style.
const isAlarmState = (current: number, limit: number): boolean => limit > 0 && current / (limit * 1024 * 1024) >= 0.9;

const StatusIndicatorBox = styled.div<{ $status: ServerPowerState }>`
transition: background-color 160ms cubic-bezier(0.2, 0, 0, 1), border-color 160ms cubic-bezier(0.2, 0, 0, 1), transform 120ms cubic-bezier(0.2, 0, 0, 1);
padding: 1.375rem 1.75rem;
cursor: pointer;
border-radius: 1.25rem;
display: flex;
align-items: center;
justify-content: space-between;
position: relative;

    @media (max-width: 639px) {
        padding: 1rem 1.25rem;
    }

    &:active {
        transform: scale(0.995);
    }

    & .status-bar {
    width: 10px;
    height: 10px;
    min-width: 10px;
    min-height: 10px;
    z-index: 20;
    border-radius: 9999px;
    transition: background-color 180ms cubic-bezier(0.2, 0, 0, 1);

    box-shadow: ${({ $status }) => {
        if (!$status || $status === 'offline') {
            return '0 0 0 3px rgba(239, 68, 68, 0.18)';
        } else if ($status === 'running') {
            return '0 0 0 3px rgba(52, 211, 153, 0.2)';
        } else if ($status === 'installing') {
            return '0 0 0 3px rgba(96, 165, 250, 0.2)';
        } else {
            return '0 0 0 3px rgba(251, 191, 36, 0.2)';
        }
    }};

    background-color: ${({ $status }) => {
        if (!$status || $status === 'offline') {
            return '#ef4444';
        } else if ($status === 'running') {
            return '#34d399';
        } else if ($status === 'installing') {
            return '#60a5fa';
        } else {
            return '#fbbf24';
        }
    }};
    }
`;

interface ServerRowProps {
    server: Server;
    className?: string;
    hideGroup?: boolean;
    dragHandleProps?: React.HTMLAttributes<HTMLDivElement>;
}

const ServerRow = ({ server, className, hideGroup, dragHandleProps }: ServerRowProps) => {
    const { t, locale } = useTranslation();
    const [isSuspended, setIsSuspended] = useState(server.status === 'suspended');
    const [isInstalling, setIsInstalling] = useState(server.status === 'installing');
    const [stats, setStats] = useState<ServerStats | null>(null);
    const [copied, setCopied] = useState(false);

    const defaultAllocation = server.allocations.find((alloc) => alloc.isDefault) ?? server.allocations[0];
    const fallbackAddress = defaultAllocation
        ? `${defaultAllocation.alias || ip(defaultAllocation.ip)}:${defaultAllocation.port}`
        : '';
    const displayAddress = server.subdomain || fallbackAddress;

    const handleCopyAddress = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!displayAddress) return;
        copy(displayAddress);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };

    // Memoized so its identity is stable across renders. Using an inline function
    // here as a useEffect dependency makes the polling effect re-fire every render
    // -> setStats -> re-render -> re-fire, i.e. a setState-in-useEffect infinite
    // loop ("Maximum update depth exceeded").
    const getStats = useCallback(() => {
        getServerResourceUsage(server.uuid)
            .then((data) => setStats(data))
            .catch((error) => console.error(error));
    }, [server.uuid]);

    useEffect(() => {
        setIsSuspended(stats?.isSuspended || server.status === 'suspended');
    }, [stats?.isSuspended, server.status]);

    useEffect(() => {
        setIsInstalling(stats?.isInstalling || server.status === 'installing');
    }, [stats?.isInstalling, server.status]);

    useEffect(() => {
        // Don't waste a HTTP request if there is nothing important to show to the user because
        // the server is suspended.
        if (isSuspended) return;

        getStats();
        const interval = setInterval(() => {
            if (document.visibilityState === 'visible') {
                getStats();
            }
        }, 30000);

        return () => clearInterval(interval);
    }, [isSuspended, getStats]);

    const alarms = { cpu: false, memory: false, disk: false };
    if (stats) {
        alarms.cpu = server.limits.cpu === 0 ? false : stats.cpuUsagePercent >= server.limits.cpu * 0.9;
        alarms.memory = isAlarmState(stats.memoryUsageInBytes, server.limits.memory);
        alarms.disk = server.limits.disk === 0 ? false : isAlarmState(stats.diskUsageInBytes, server.limits.disk);
    }

    return (
        <StatusIndicatorBox
            as={Link}
            to={`/server/${server.id}`}
            className={`${className} group bg-[var(--md-sys-color-surface-container,var(--color-mocha-500))] hover:bg-[var(--md-sys-color-surface-container-high,var(--color-mocha-400))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]`}
            $status={stats?.status || 'offline'}
        >
            <div className={`flex items-center min-w-0 gap-2`}>
                <div
                    {...dragHandleProps}
                    className={`opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-secondary hover:text-primary cursor-grab active:cursor-grabbing p-1 -ml-2 rounded-lg flex items-center justify-center shrink-0 select-none ${dragHandleProps?.className || ''}`}
                    title={t('dashboard.drag_to_reorder')}
                >
                    <Grip className='w-4 h-4 pointer-events-none' />
                </div>
                <div className='flex flex-col min-w-0'>
                    <div className='flex items-center gap-2.5 min-w-0'>
                        <p className={`text-lg tracking-tight font-semibold truncate min-w-0 max-w-full sm:max-w-[20vw]`}>
                            {server.name}
                        </p>{' '}
                        <div className={'status-bar'} />
                    </div>
                    <div className='flex items-center gap-2 min-w-0'>
                        {displayAddress && (
                            <div className='inline-flex items-center gap-1.5 min-w-0'>
                                <p
                                    className={
                                        server.subdomain
                                            ? 'text-sm font-mono text-[var(--md-sys-color-primary,var(--color-hydro-400))] truncate'
                                            : 'text-sm text-secondary truncate tabular-nums'
                                    }
                                >
                                    {displayAddress}
                                </p>
                                <button
                                    type='button'
                                    onClick={handleCopyAddress}
                                    aria-label={copied ? 'Adresse copiée' : `Copier ${displayAddress}`}
                                    title={copied ? 'Copié' : 'Copier l’adresse'}
                                    className='inline-flex items-center justify-center rounded-full p-1 text-secondary hover:text-primary hover:bg-[var(--md-sys-color-primary-container,var(--color-mocha-300))] transition-colors duration-150 cursor-pointer shrink-0'
                                >
                                    {copied ? (
                                        <Check className='size-3.5 text-emerald-400' />
                                    ) : (
                                        <Copy className='size-3.5' />
                                    )}
                                </button>
                            </div>
                        )}
                        {server.group && !hideGroup && (
                            <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] text-[var(--md-sys-color-on-primary-container,var(--color-accent))]'>
                                {server.group.name}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div
                className={`h-full hidden sm:flex items-center justify-center bg-[var(--md-sys-color-surface-container-low,var(--color-bg-lowered))] rounded-xl w-fit min-w-0 max-w-full flex-wrap whitespace-nowrap px-4 py-2 text-sm gap-5 tabular-nums`}
            >
                {!stats || isSuspended || isInstalling ? (
                    isSuspended ? (
                        <div className={`flex-1 text-center`}>
                            <span className={`text-red-100 text-xs`}>
                                {server.status === 'suspended'
                                    ? t('dashboard.server_row.suspended')
                                    : t('dashboard.server_row.connection_error')}
                            </span>
                        </div>
                    ) : server.isTransferring || server.status ? (
                        <div className={`flex-1 text-center`}>
                            <span className={`text-zinc-100 text-xs`}>
                                {server.isTransferring
                                    ? t('dashboard.server_row.transferring')
                                    : server.status === 'installing'
                                      ? t('dashboard.server_row.installing')
                                      : server.status === 'restoring_backup'
                                        ? t('dashboard.server_row.restoring_backup')
                                        : t('dashboard.server_row.unavailable')}
                            </span>
                        </div>
                    ) : (
                        <div className='text-xs opacity-25'>{t('dashboard.server_row.sit_tight')}</div>
                    )
                ) : (
                    <Fragment>
                        <div className={`sm:flex hidden`}>
                            <div className={`flex justify-center gap-2 w-fit`}>
                                <p className='text-sm text-secondary font-bold w-fit whitespace-nowrap'>
                                    {t('dashboard.server_row.cpu')}
                                </p>
                                <p className='font-bold w-fit whitespace-nowrap'>
                                    {`${formatNumber(stats.cpuUsagePercent, locale, {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                    })}%`}
                                </p>
                            </div>
                        </div>
                        <div className={`sm:flex hidden`}>
                            <div className={`flex justify-center gap-2 w-fit`}>
                                <p className='text-sm text-secondary font-bold w-fit whitespace-nowrap'>
                                    {t('dashboard.server_row.ram')}
                                </p>
                                <p className='font-bold w-fit whitespace-nowrap'>
                                    {bytesToString(stats.memoryUsageInBytes, 0, locale)}
                                </p>
                            </div>
                        </div>
                        <div className={`sm:flex hidden`}>
                            <div className={`flex justify-center gap-2 w-fit`}>
                                <p className='text-sm text-secondary font-bold w-fit whitespace-nowrap'>
                                    {t('dashboard.server_row.storage')}
                                </p>
                                <p className='font-bold w-fit whitespace-nowrap'>
                                    {bytesToString(stats.diskUsageInBytes, 0, locale)}
                                </p>
                            </div>
                        </div>
                    </Fragment>
                )}
            </div>
        </StatusIndicatorBox>
    );
};

export default memo(ServerRow);
