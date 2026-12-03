import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import FlashMessageRender from '@/components/FlashMessageRender';

type Props = Readonly<
    React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
        title?: string;
        borderColor?: string;
        showFlashes?: string | boolean;
        showLoadingOverlay?: boolean;
    }
>;

const ContentBox = ({ title, showFlashes, showLoadingOverlay, children, ...props }: Props) => (
    <div
        className='p-5 sm:p-7 bg-[var(--md-sys-color-surface-container,var(--color-mocha-500))] border border-[var(--md-sys-color-outline-variant,var(--color-mocha-400))] rounded-2xl'
        {...props}
    >
        {title && <h2 className='font-semibold tracking-tight mb-4 text-xl text-primary'>{title}</h2>}
        {showFlashes && <FlashMessageRender byKey={typeof showFlashes === 'string' ? showFlashes : undefined} />}
        <div>
            <SpinnerOverlay visible={showLoadingOverlay || false} />
            {children}
        </div>
    </div>
);

export default ContentBox;
