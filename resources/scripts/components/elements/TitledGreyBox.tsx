import { memo } from 'react';
import isEqual from 'react-fast-compare';

import { cn } from '@/lib/utils';

interface Props {
    title?: string | React.ReactNode;
    className?: string;
    children: React.ReactNode;
}

const TitledGreyBox = ({ title, children, className }: Props) => (
    <div
        className={cn(
            'relative rounded-2xl overflow-hidden border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] bg-[var(--md-sys-color-surface-container,var(--color-bg-raised))] p-6 sm:p-7',
            className,
        )}
    >
        {title && (
            <div>
                {typeof title === 'string' ? (
                    <p className='text-lg font-semibold tracking-tight text-primary mb-4'>{title}</p>
                ) : (
                    title
                )}
            </div>
        )}
        <div className='w-full h-full'>{children}</div>
    </div>
);

export default memo(TitledGreyBox, isEqual);
