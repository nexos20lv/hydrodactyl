import { useTranslation } from '@/i18n/I18nProvider';

// million-ignore
const Logo = ({ className }: { className?: string; uniqueId?: string } = {}) => {
    const { t } = useTranslation();
    const customLogo = (window as Record<string, unknown>).SiteConfiguration?.logo as string | undefined;

    if (customLogo) {
        return (
            <img
                src={customLogo}
                alt={t('common.logo')}
                className={className || 'flex h-full w-full shrink-0 object-contain'}
                style={{ maxWidth: '100%', maxHeight: '100%' }}
            />
        );
    }

    return (
        <svg
            className={className || 'flex h-full w-full shrink-0'}
            width='100'
            height='100'
            viewBox='0 0 100 100'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            role='img'
            aria-label={t('common.logo_label')}
        >
            <title>{t('common.logo_label')}</title>
            <rect x='14' y='16' width='18' height='68' rx='9' fill='var(--brand-color)' />
            <rect x='68' y='16' width='18' height='68' rx='9' fill='var(--brand-color)' />
            <path d='M23 25L77 75' stroke='var(--brand-color)' strokeWidth='18' strokeLinecap='round' />
        </svg>
    );
};

export default Logo;

// vim: nowrap
