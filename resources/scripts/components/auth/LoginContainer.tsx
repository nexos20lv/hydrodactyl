import type { FormikHelpers } from 'formik';
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { object, string } from 'yup';
import login from '@/api/auth/login';
import LoginFormContainer, { TitleSection } from '@/components/auth/LoginFormContainer';
import Button from '@/components/elements/Button';
import Captcha, { getCaptchaResponse } from '@/components/elements/Captcha';
import Field from '@/components/elements/Field';
import { useTranslation } from '@/i18n/I18nProvider';

import CaptchaManager from '@/lib/captcha';

import useFlash from '@/plugins/useFlash';

import SecondaryLink from '../ui/secondary-link';

interface Values {
    user: string;
    password: string;
}

interface ErrorResponse {
    response: string;
    message: string;
    detail: string;
    code: string;
}

function LoginContainer() {
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const onSubmit = (values: Values, { setSubmitting }: FormikHelpers<Values>) => {
        // clearFlashes();

        let loginData: Values = values;
        if (CaptchaManager.isEnabled()) {
            const captchaResponse = getCaptchaResponse();
            const fieldName = CaptchaManager.getProviderInstance().getResponseFieldName();

            if (fieldName) {
                if (captchaResponse) {
                    loginData = { ...values, [fieldName]: captchaResponse };
                } else {
                    console.error('Captcha enabled but no response available');
                    clearAndAddHttpError({
                        error: new Error(t('auth.captcha.verification_required')),
                    });
                    setSubmitting(false);
                    return;
                }
            }
        } else {
            // No captcha required
        }

        login(loginData)
            .then((response) => {
                if (response.complete) {
                    clearFlashes();
                    window.location.href = response.intended || '/';
                    return;
                }
                navigate('/auth/login/checkpoint', {
                    state: { token: response.confirmationToken },
                });
            })
            .catch((error: ErrorResponse) => {
                setSubmitting(false);

                if (error.code === 'InvalidCredentials') {
                    clearAndAddHttpError({
                        error: new Error(t('auth.login.invalid_credentials')),
                    });
                } else if (error.code === 'DisplayException') {
                    clearAndAddHttpError({
                        error: new Error(error.detail || error.message),
                    });
                } else {
                    clearAndAddHttpError({ error });
                }
            });
    };

    return (
        <Formik
            onSubmit={onSubmit}
            initialValues={{ user: '', password: '' }}
            validationSchema={object().shape({
                user: string().required(t('auth.login.username_required')),
                password: string().required(t('auth.login.password_required')),
            })}
        >
            {({ isSubmitting }) => (
                <LoginFormContainer className='mx-auto flex w-full max-w-md flex-col gap-5 rounded-[28px] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] bg-[var(--md-sys-color-surface-container,var(--color-bg-raised))] p-8'>
                    <TitleSection title={t('auth.login.title')} />
                    <div className=''>
                        <Field
                            id='user'
                            type={'text'}
                            label={t('auth.login.username_label')}
                            name={'user'}
                            disabled={isSubmitting}
                        />
                    </div>

                    <div className='relative'>
                        <Field
                            id='password'
                            type={'password'}
                            label={t('auth.login.password_label')}
                            name={'password'}
                            disabled={isSubmitting}
                        />
                    </div>

                    <Captcha
                        className='mt-2'
                        onError={(error) => {
                            console.error('Captcha error:', error);
                            clearAndAddHttpError({
                                error: new Error(t('auth.captcha.verification_failed')),
                            });
                        }}
                    />

                    <div className='flex w-full flex-col gap-4 pt-2 sm:flex-row sm:justify-between sm:items-center'>
                        <Button
                            className='rounded-full bg-[var(--md-sys-color-primary,var(--color-accent))] px-6 py-2.5 font-medium text-[var(--md-sys-color-on-primary,var(--color-accent-foreground))] transition-[opacity,transform] duration-150 hover:cursor-pointer hover:opacity-90 active:scale-[0.97] w-full sm:w-auto'
                            type={'submit'}
                            size={'xlarge'}
                            isLoading={isSubmitting}
                            disabled={isSubmitting}
                        >
                            {t('auth.login.sign_in')}
                        </Button>
                        <SecondaryLink to='/auth/password' className='text-center sm:text-right'>
                            {t('auth.login.forgot_password')}
                        </SecondaryLink>
                    </div>
                </LoginFormContainer>
            )}
        </Formik>
    );
}

export default LoginContainer;
