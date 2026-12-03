import { Globe } from '@gravity-ui/icons';
import { useEffect, useState } from 'react';
import { getSubdomainInfo, type SubdomainInfo } from '@/api/server/network/subdomain';
import ServerContentBlock from '@/components/elements/ServerContentBlock';
import TitledGreyBox from '@/components/elements/TitledGreyBox';
import ServerHeader from '@/components/server/header/ServerHeader';
import SubdomainManagement from '@/components/server/network/SubdomainManagement';
import { useTranslation } from '@/i18n/I18nProvider';
import { ip } from '@/lib/formatters';
import { ServerContext } from '@/state/server';

const SubdomainPage = () => {
    const { t } = useTranslation();
    const uuid = ServerContext.useStoreState((state) => state.server.data?.uuid);
    const allocations = ServerContext.useStoreState((state) => state.server.data?.allocations ?? []);
    const primaryAllocation = allocations.find((a) => a.isDefault) ?? allocations[0];
    const [info, setInfo] = useState<SubdomainInfo | null>(null);

    useEffect(() => {
        if (!uuid) return;
        let active = true;
        const load = () => {
            getSubdomainInfo(uuid)
                .then((data) => {
                    if (active) setInfo(data);
                })
                .catch(() => null);
        };
        load();
        const onUpdate = (e: Event) => {
            const detail = (e as CustomEvent<{ uuid?: string }>).detail;
            if (!detail?.uuid || detail.uuid === uuid) {
                load();
            }
        };
        window.addEventListener('nxslab:subdomain-updated', onUpdate);
        return () => {
            active = false;
            window.removeEventListener('nxslab:subdomain-updated', onUpdate);
        };
    }, [uuid]);

    const currentSub = info?.current_subdomain?.attributes;
    const isActive = Boolean(currentSub?.is_active);
    const port = primaryAllocation?.port;
    const targetAddress = primaryAllocation ? primaryAllocation.alias || ip(primaryAllocation.ip) : 'N/A';
    const recordTypeLabel = port === 25565 ? 'A (Cloudflare)' : 'A + SRV (_minecraft._tcp)';

    return (
        <ServerContentBlock title='Sous-domaine' className='p-0!'>
            <ServerHeader />

            <div className='px-4 py-8 sm:px-14 sm:py-12'>
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
                    <div className='lg:col-span-7'>
                        <TitledGreyBox
                            title={
                                <div className='flex items-center gap-3 mb-5'>
                                    <div className='flex size-9 items-center justify-center rounded-xl bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] text-[var(--md-sys-color-on-primary-container,var(--color-hydro-400))]'>
                                        <Globe className='size-4' />
                                    </div>
                                    <h2 className='text-lg font-semibold tracking-tight text-primary'>
                                        {isActive ? 'Sous-domaine actif' : t('server.network.subdomains')}
                                    </h2>
                                </div>
                            }
                        >
                            {info && !info.supported ? (
                                <p className='text-sm text-secondary'>
                                    Les sous-domaines ne sont pas pris en charge par cet egg.
                                </p>
                            ) : (
                                <SubdomainManagement />
                            )}
                        </TitledGreyBox>
                    </div>

                    <div className='lg:col-span-5'>
                        <TitledGreyBox title='Détails DNS'>
                            <div className='space-y-1 text-sm'>
                                <div className='flex justify-between items-center py-3 border-b border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]'>
                                    <span className='text-secondary'>Statut</span>
                                    <span
                                        className={
                                            isActive
                                                ? 'px-3 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400'
                                                : 'px-3 py-0.5 rounded-full text-xs font-medium bg-bg-lowered text-secondary'
                                        }
                                    >
                                        {isActive ? 'Actif' : 'Non attribué'}
                                    </span>
                                </div>

                                <div className='flex justify-between items-center py-3 border-b border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]'>
                                    <span className='text-secondary'>Port de jeu</span>
                                    <code className='rounded-full bg-bg-lowered px-2.5 py-0.5 text-xs font-mono tabular-nums text-[var(--md-sys-color-primary,var(--color-hydro-400))]'>
                                        {port ?? 'N/A'}
                                    </code>
                                </div>

                                <div className='flex justify-between items-center py-3 border-b border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]'>
                                    <span className='text-secondary'>Adresse cible</span>
                                    <code className='rounded-full bg-bg-lowered px-2.5 py-0.5 text-xs font-mono tabular-nums text-primary'>
                                        {targetAddress}
                                    </code>
                                </div>

                                <div className='flex justify-between items-center py-3'>
                                    <span className='text-secondary'>Enregistrement</span>
                                    <span className='text-xs font-mono text-primary'>{recordTypeLabel}</span>
                                </div>
                            </div>
                        </TitledGreyBox>
                    </div>
                </div>
            </div>
        </ServerContentBlock>
    );
};

export default SubdomainPage;
