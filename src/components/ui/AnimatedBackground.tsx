export default function AnimatedBackground({ className = '' }: { className?: string }) {
    return (
        <div
            className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
            aria-hidden="true"
        >
            {/* Blob A — Cyan */}
            <div
                className="mesh-blob-a absolute rounded-full opacity-30"
                style={{
                    width: '60vw',
                    height: '60vw',
                    maxWidth: '900px',
                    maxHeight: '900px',
                    top: '-20%',
                    left: '-15%',
                    background: 'radial-gradient(circle, rgba(0,210,255,0.55) 0%, transparent 70%)',
                    filter: 'blur(80px)',
                }}
            />
            {/* Blob B — Purple */}
            <div
                className="mesh-blob-b absolute rounded-full opacity-25"
                style={{
                    width: '55vw',
                    height: '55vw',
                    maxWidth: '800px',
                    maxHeight: '800px',
                    bottom: '-10%',
                    right: '-10%',
                    background: 'radial-gradient(circle, rgba(121,40,202,0.6) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                }}
            />
            {/* Blob C — Mid-tone accent */}
            <div
                className="mesh-blob-c absolute rounded-full opacity-20"
                style={{
                    width: '40vw',
                    height: '40vw',
                    maxWidth: '600px',
                    maxHeight: '600px',
                    top: '40%',
                    left: '35%',
                    background: 'radial-gradient(circle, rgba(0,100,200,0.5) 0%, transparent 70%)',
                    filter: 'blur(90px)',
                }}
            />
            {/* Subtle grid overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,210,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,1) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />
        </div>
    );
}
