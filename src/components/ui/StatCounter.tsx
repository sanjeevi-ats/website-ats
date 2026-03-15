'use client';

import { useEffect, useRef, useState } from 'react';

interface StatCounterProps {
    target: number;
    suffix?: string;
    prefix?: string;
    label: string;
    duration?: number;
}

export default function StatCounter({
    target,
    suffix = '',
    prefix = '',
    label,
    duration = 1800,
}: StatCounterProps) {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let start: number;
        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [started, target, duration]);

    return (
        <div ref={ref} className="text-center">
            <div
                className="text-5xl font-black ats-gradient-text mb-2"
                style={{ fontVariantNumeric: 'tabular-nums' }}
            >
                {prefix}{count}{suffix}
            </div>
            <div className="text-sm font-medium tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
                {label}
            </div>
        </div>
    );
}
