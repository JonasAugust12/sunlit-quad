'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

export function BlurText({
    text,
    className = '',
    delayMs = 55,
}: {
    text: string;
    className?: string;
    delayMs?: number;
}) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const words = text.split(' ');

    return (
        <span className={className}>
            {words.map((word, idx) => (
                <span
                    key={`${word}-${idx}`}
                    className="inline-block transition-all duration-500 ease-out will-change-transform"
                    style={{
                        transitionDelay: `${idx * delayMs}ms`,
                        opacity: visible ? 1 : 0,
                        filter: visible ? 'blur(0px)' : 'blur(8px)',
                        transform: visible ? 'translateY(0)' : 'translateY(10px)',
                    }}
                >
                    {word}
                    {idx < words.length - 1 ? '\u00A0' : ''}
                </span>
            ))}
        </span>
    );
}

export function Magnet({
    children,
    strength = 0.22,
    className = '',
}: {
    children: ReactNode;
    strength?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.pointerType !== 'mouse') return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
        setOffset({ x: dx, y: dy });
    };

    const onLeave = () => setOffset({ x: 0, y: 0 });

    return (
        <div
            ref={ref}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className={`inline-flex transition-transform duration-200 ease-out ${className}`}
            style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        >
            {children}
        </div>
    );
}
