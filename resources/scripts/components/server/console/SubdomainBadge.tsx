import { Check, Copy, Globe } from '@gravity-ui/icons';
import copy from 'copy-to-clipboard';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSubdomainInfo } from '@/api/server/network/subdomain';
import { ServerContext } from '@/state/server';

const SubdomainBadge = () => {
    const uuid = ServerContext.useStoreState((state) => state.server.data?.uuid);
    const id = ServerContext.useStoreState((state) => state.server.data?.id);
    const [supported, setSupported] = useState(false);
    const [fullDomain, setFullDomain] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!uuid) return;
        let active = true;

        const fetchSubdomain = () => {
            getSubdomainInfo(uuid)
                .then((data) => {
                    if (!active) return;
                    setSupported(Boolean(data.supported));
                    setFullDomain(data.current_subdomain?.attributes?.full_domain ?? null);
                })
                .catch(() => null);
        };

        fetchSubdomain();

        const onUpdate = (e: Event) => {
            const detail = (e as CustomEvent<{ uuid?: string }>).detail;
            if (!detail?.uuid || detail.uuid === uuid) {
                fetchSubdomain();
            }
        };

        window.addEventListener('nxslab:subdomain-updated', onUpdate);
        return () => {
            active = false;
            window.removeEventListener('nxslab:subdomain-updated', onUpdate);
        };
    }, [uuid]);

    if (!supported) return null;

    const handleCopy = () => {
        if (!fullDomain) return;
        copy(fullDomain);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <div className='rounded-2xl bg-[var(--md-sys-color-surface-container,var(--color-bg-raised))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] p-3.5 flex items-center justify-between gap-2'>
            <div className='flex items-center gap-2.5 min-w-0'>
                <div className='size-8 rounded-xl flex items-center justify-center shrink-0 bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] text-[var(--md-sys-color-on-primary-container,var(--color-hydro-400))]'>
                    <Globe className='size-4' />
                </div>
                <div className='min-w-0'>
                    <p className='text-[11px] font-medium text-secondary leading-tight'>Sous-domaine</p>
                    {fullDomain ? (
                        <p className='text-xs font-mono font-semibold text-primary truncate'>{fullDomain}</p>
                    ) : (
                        <Link
                            to={`/server/${id}/subdomain`}
                            className='text-xs font-medium text-[var(--md-sys-color-primary,var(--color-hydro-400))] hover:underline'
                        >
                            Configurer un domaine
                        </Link>
                    )}
                </div>
            </div>
            {fullDomain && (
                <button
                    type='button'
                    onClick={handleCopy}
                    className='px-3 py-1.5 rounded-full text-[11px] font-medium flex items-center gap-1.5 shrink-0 cursor-pointer bg-bg-lowered border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] text-primary hover:bg-[var(--md-sys-color-surface-container-high,var(--color-mocha-400))] transition-colors duration-150'
                >
                    {copied ? <Check className='size-3 text-emerald-400' /> : <Copy className='size-3' />}
                    <span>{copied ? 'Copié' : 'Copier'}</span>
                </button>
            )}
        </div>
    );
};

export default SubdomainBadge;
