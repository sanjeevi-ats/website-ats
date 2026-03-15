export default function GlassCard({
    children,
    className = '',
    hover = true,
    style,
}: {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    style?: React.CSSProperties;
}) {
    return (
        <div
            className={`glass-card p-6 ${hover ? 'transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(0,210,255,0.4)] hover:shadow-[0_8px_32px_rgba(0,210,255,0.12)]' : ''} ${className}`}
            style={style}
        >
            {children}
        </div>
    );
}
