import styled, { css } from 'styled-components';

export interface Props {
    isLight?: boolean;
    hasError?: boolean;
}

const checkboxStyle = css<Props>`
    appearance: none;
    width: 1rem;
    height: 1rem;
    border: 1.5px solid var(--md-sys-color-outline, rgba(var(--panel-ink-rgb), 0.3));
    border-radius: 0.3125rem;
    background-color: var(--color-bg-lowered);
    color-adjust: exact;
    background-origin: border-box;
    transition:
        background-color 120ms cubic-bezier(0.2, 0, 0, 1),
        border-color 120ms cubic-bezier(0.2, 0, 0, 1),
        box-shadow 120ms cubic-bezier(0.2, 0, 0, 1);

    &:checked {
        background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M5.707 7.293a1 1 0 0 0-1.414 1.414l2 2a1 1 0 0 0 1.414 0l4-4a1 1 0 0 0-1.414-1.414L7 8.586 5.707 7.293z'/%3e%3c/svg%3e");
        background-color: var(--md-sys-color-primary, var(--color-hydro-500));
        border-color: var(--md-sys-color-primary, var(--color-hydro-500));
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
    }

    &:hover {
        border-color: var(--md-sys-color-primary, rgba(var(--panel-ink-rgb), 0.45));
    }

    &:focus-visible {
        outline: none;
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-sys-color-primary, var(--color-hydro-400)) 25%, transparent);
        border-color: var(--md-sys-color-primary, var(--color-hydro-400));
    }

    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

const inputStyle = css<Props>`
    resize: none;

    padding-left: 1rem;
    padding-right: 1rem;
    padding-top: 0.625rem;
    padding-bottom: 0.625rem;
    border-radius: 0.75rem;
    border: 1px solid var(--md-sys-color-outline-variant, rgba(var(--panel-ink-rgb), 0.14));
    outline: none;
    background-color: var(--color-bg-lowered);
    color: var(--color-primary);
    transition: border-color 150ms cubic-bezier(0.2, 0, 0, 1), box-shadow 150ms cubic-bezier(0.2, 0, 0, 1);
    font-size: 1rem; /* 16px on mobile to prevent iOS Safari focus auto-zoom */
    @media (min-width: 640px) {
        font-size: 0.875rem;
    }

    &:not(:disabled):not(:read-only):focus {
        border-color: var(--md-sys-color-primary, var(--color-hydro-400));
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--md-sys-color-primary, var(--color-hydro-400)) 22%, transparent);
    }
`;

const Input = styled.input<Props>`
    &:not([type='checkbox']):not([type='radio']) {
        ${inputStyle};
    }

    &[type='checkbox'],
    &[type='radio'] {
        ${checkboxStyle};

        &[type='radio'] {
        }
    }
`;
const Textarea = styled.textarea<Props>`
    ${inputStyle}
`;

export { Textarea };
export default Input;
