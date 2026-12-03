import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '../../lib/utils';

const buttonVariants = cva(
    'select-none border border-solid border-transparent inline-flex items-center transition-[background-color,color,border-color,opacity,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)] justify-center whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--md-sys-color-primary,var(--color-hydro-400))] disabled:cursor-not-allowed disabled:opacity-50 enabled:hover:cursor-pointer enabled:active:scale-[0.97]',
    {
        variants: {
            variant: {
                default:
                    'bg-[var(--md-sys-color-primary,var(--color-accent))] text-[var(--md-sys-color-on-primary,var(--color-accent-foreground))] enabled:hover:opacity-90 enabled:active:opacity-85',
                destructive: 'bg-red-500 text-white enabled:hover:bg-red-500/90',
                attention:
                    'bg-brand-500 text-mocha-500 enabled:hover:bg-brand-400 enabled:active:bg-brand-500/90',
                outline:
                    'border border-[var(--md-sys-color-outline,var(--color-cream-400))] text-primary enabled:hover:bg-mocha-400/60',
                secondary:
                    'bg-[var(--md-sys-color-primary-container,var(--color-mocha-400))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-300))] text-[var(--md-sys-color-on-primary-container,var(--color-cream-400))] enabled:hover:opacity-90',
                ghost: 'text-primary enabled:hover:bg-[var(--md-sys-color-surface-container-high,var(--color-mocha-400))]',
                link: 'text-[var(--md-sys-color-primary,var(--color-cream-400))] underline-offset-4 enabled:hover:underline',
                spark: 'bg-[var(--md-sys-color-surface-container-high,var(--color-mocha-400))] border-[var(--md-sys-color-outline-variant,var(--color-mocha-300))] text-primary text-lg gap-3',
                ember_faq: 'bg-[var(--md-sys-color-surface-container-high,var(--color-mocha-400))] border-[var(--md-sys-color-outline-variant,var(--color-mocha-300))] text-primary gap-3 text-2xl',
            },
            size: {
                default: 'h-10 px-4 py-2',
                sm: 'h-8 px-3',
                md: 'h-11 w-11 px-4',
                lg: 'h-12 text-base rounded-2xl px-6',
                ember: 'h-12 text-lg rounded-2xl px-6',
                icon: 'h-8 w-8 rounded-full',
            },
            shape: {
                default: 'rounded-full',
                round: 'rounded-full',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
            shape: 'default',
        },
    },
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, shape, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button';
        return <Comp className={cn(buttonVariants({ variant, size, shape, className }))} ref={ref} {...props} />;
    },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
