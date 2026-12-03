import { Route, Routes } from 'react-router-dom';

import ForgotPasswordContainer from '@/components/auth/ForgotPasswordContainer';
import LoginCheckpointContainer from '@/components/auth/LoginCheckpointContainer';
import LoginContainer from '@/components/auth/LoginContainer';
import ResetPasswordContainer from '@/components/auth/ResetPasswordContainer';
import Logo from '@/components/elements/HydroLogo';
import LocaleDropdown from '@/components/elements/LocaleDropdown';
import { NotFound } from '@/components/elements/ScreenBlock';

const AuthenticationRouter = () => {
    const siteName =
        (window as unknown as { SiteConfiguration?: { name?: string } }).SiteConfiguration?.name || 'NXSLab';

    return (
        <div className='absolute w-full h-full flex justify-center items-center bg-canvas [--page-padding:--spacing(8)]'>
            <div className='flex size-full flex-col lg:flex-row'>
                <div className='relative w-full lg:max-w-2xl xl:max-w-3xl z-2 flex items-center bg-bg min-h-dvh lg:min-h-0 px-6 py-10 sm:px-[calc(var(--page-padding)*2)] overflow-y-auto'>
                    <LocaleDropdown className='absolute top-5 right-5 z-10' />
                    <Routes>
                        <Route path='login' element={<LoginContainer />} />
                        <Route path='login/checkpoint/*' element={<LoginCheckpointContainer />} />
                        <Route path='password' element={<ForgotPasswordContainer />} />
                        <Route path='password/reset/:token' element={<ResetPasswordContainer />} />
                        <Route path='*' element={<NotFound />} />
                    </Routes>
                </div>
                <div className='hidden lg:flex flex-1 relative flex-col justify-between p-12 bg-canvas border-l border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] overflow-hidden'>
                    <div className='flex items-center justify-between'>
                        <div className='inline-flex items-center gap-3 rounded-full bg-[var(--md-sys-color-surface-container,var(--color-bg-raised))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] px-4 py-2'>
                            <Logo className='h-6 w-6 shrink-0' />
                            <span className='text-sm font-semibold tracking-tight text-primary'>{siteName}</span>
                        </div>
                        <span className='rounded-full bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] px-3.5 py-1.5 text-xs font-medium text-[var(--md-sys-color-on-primary-container,var(--color-primary))]'>
                            Material You
                        </span>
                    </div>

                    <div className='max-w-lg space-y-6 my-auto'>
                        <div className='inline-flex size-16 items-center justify-center rounded-[20px] bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] p-3.5'>
                            <Logo className='h-full w-full' />
                        </div>
                        <h1 className='text-4xl font-semibold tracking-tight text-primary leading-tight'>
                            {siteName}
                        </h1>
                        <p className='text-base text-secondary leading-relaxed'>
                            Plateforme cloud gaming et orchestration de serveurs. Console temps réel, gestion de fichiers et sous-domaines DNS automatisés.
                        </p>
                    </div>

                    <div className='grid grid-cols-3 gap-3 max-w-lg' aria-hidden='true'>
                        <div className='h-14 rounded-2xl bg-[var(--md-sys-color-surface-container-low,var(--color-bg))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]' />
                        <div className='h-14 rounded-2xl bg-[var(--md-sys-color-surface-container,var(--color-bg-raised))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))]' />
                        <div className='h-14 rounded-full bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))]' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthenticationRouter;
