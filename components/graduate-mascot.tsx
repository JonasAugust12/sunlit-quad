'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

const REACTION_SHEETS = {
    gown: '/mascots/graduate-gown-reactions.webp',
    casual: '/mascots/graduate-reactions.webp',
} as const;

const EXPRESSION_LOOP: Array<{ cell: number; ms: number; hop?: boolean }> = [
    { cell: 0, ms: 900 },
    { cell: 8, ms: 1200, hop: true },
    { cell: 1, ms: 1100, hop: true },
    { cell: 4, ms: 1050 },
    { cell: 2, ms: 1150, hop: true },
    { cell: 5, ms: 1000 },
    { cell: 3, ms: 950, hop: true },
];

const TAP_REACTIONS = [1, 2, 8, 4, 5];

function cellPos(index: number): CSSProperties {
    return {
        backgroundPosition: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`,
    };
}

export function GraduateMascot({
    size = 104,
    variant = 'gown',
    className = '',
}: {
    size?: number;
    variant?: 'gown' | 'casual';
    className?: string;
}) {
    const sheetUrl = REACTION_SHEETS[variant];
    const [step, setStep] = useState(0);
    const [tapCell, setTapCell] = useState<number | null>(null);
    const tapRef = useRef({ count: 0, at: 0 });
    const squashRef = useRef<HTMLSpanElement>(null);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const current = EXPRESSION_LOOP[step];
        if (current.hop) {
            squashRef.current?.animate(
                [
                    { transform: 'translateY(0) scale(1, 1)' },
                    { transform: 'translateY(-6px) scale(0.95, 1.07)', offset: 0.35 },
                    { transform: 'translateY(0) scale(1.05, 0.94)', offset: 0.7 },
                    { transform: 'translateY(0) scale(1, 1)' },
                ],
                { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
            );
        }

        const id = window.setTimeout(() => {
            setStep((s) => (s + 1) % EXPRESSION_LOOP.length);
        }, current.ms);
        return () => window.clearTimeout(id);
    }, [step]);

    useEffect(() => {
        return () => {
            if (timerRef.current) window.clearTimeout(timerRef.current);
        };
    }, []);

    const handleTap = () => {
        if (timerRef.current) window.clearTimeout(timerRef.current);

        const now = Date.now();
        const t = tapRef.current;
        t.count = now - t.at < 1500 ? t.count + 1 : 1;
        t.at = now;

        if (t.count >= 4) {
            t.count = 0;
            setTapCell(7);
            timerRef.current = window.setTimeout(() => setTapCell(null), 1100);
        } else {
            const next = TAP_REACTIONS[(t.count - 1) % TAP_REACTIONS.length];
            setTapCell(0);
            timerRef.current = window.setTimeout(() => {
                setTapCell(next);
                timerRef.current = window.setTimeout(() => setTapCell(null), 700);
            }, 110);
        }

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            squashRef.current?.animate(
                [
                    { transform: 'scale(1, 1)' },
                    { transform: 'scale(1.1, 0.86)', offset: 0.2 },
                    { transform: 'scale(0.95, 1.08)', offset: 0.5 },
                    { transform: 'scale(1, 1)' },
                ],
                { duration: 380, easing: 'ease-out' },
            );
        }
    };

    const activeCell = tapCell !== null ? tapCell : EXPRESSION_LOOP[step].cell;

    return (
        <button
            type="button"
            onClick={handleTap}
            aria-label="Mascot tốt nghiệp"
            className={`relative block shrink-0 cursor-pointer touch-manipulation border-0 bg-transparent p-0 outline-none ${className}`}
            style={{ width: size, height: size }}
        >
            <span
                ref={squashRef}
                className="relative block h-full w-full motion-safe:animate-[mascotFloat_3.2s_ease-in-out_infinite]"
            >
                <span
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundSize: '300% 300%',
                        backgroundRepeat: 'no-repeat',
                        backgroundImage: `url("${sheetUrl}")`,
                        ...cellPos(activeCell),
                    }}
                />
            </span>
        </button>
    );
}
