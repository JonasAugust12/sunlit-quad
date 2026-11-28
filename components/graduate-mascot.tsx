'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Mascot } from 'page-mascot';

const SHEETS = {
    gown: {
        directions: '/mascots/graduate-gown-directions.webp',
        reactions: '/mascots/graduate-gown-reactions.webp',
    },
    casual: {
        directions: '/mascots/graduate-directions.webp',
        reactions: '/mascots/graduate-reactions.webp',
    },
} as const;

const IDLE_SCRIPT: Array<{ sheet: 'dir' | 'react'; cell: number; ms: number; hop?: boolean }> = [
    { sheet: 'dir', cell: 4, ms: 900 },
    { sheet: 'react', cell: 0, ms: 160 },
    { sheet: 'dir', cell: 5, ms: 1000, hop: true },
    { sheet: 'dir', cell: 2, ms: 900 },
    { sheet: 'react', cell: 2, ms: 950, hop: true },
    { sheet: 'dir', cell: 3, ms: 1000 },
    { sheet: 'dir', cell: 4, ms: 750 },
    { sheet: 'react', cell: 1, ms: 950, hop: true },
    { sheet: 'react', cell: 8, ms: 950, hop: true },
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
    const { directions: directionsUrl, reactions: reactionsUrl } = SHEETS[variant];
    const [hasFinePointer, setHasFinePointer] = useState<boolean | null>(null);
    const [idleStep, setIdleStep] = useState(0);
    const [tapCell, setTapCell] = useState<number | null>(null);
    const tapRef = useRef({ count: 0, at: 0 });
    const squashRef = useRef<HTMLSpanElement>(null);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
        const update = () => setHasFinePointer(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    useEffect(() => {
        if (hasFinePointer !== false) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const current = IDLE_SCRIPT[idleStep];
        if (current.hop) {
            squashRef.current?.animate(
                [
                    { transform: 'translateY(0) scale(1, 1)' },
                    { transform: 'translateY(-7px) scale(0.95, 1.07)', offset: 0.35 },
                    { transform: 'translateY(0) scale(1.06, 0.93)', offset: 0.7 },
                    { transform: 'translateY(0) scale(1, 1)' },
                ],
                { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
            );
        }

        const id = window.setTimeout(() => {
            setIdleStep((s) => (s + 1) % IDLE_SCRIPT.length);
        }, current.ms);
        return () => window.clearTimeout(id);
    }, [hasFinePointer, idleStep]);

    useEffect(() => {
        return () => {
            if (timerRef.current) window.clearTimeout(timerRef.current);
        };
    }, []);

    const handleMobileTap = () => {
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

    if (hasFinePointer !== false) {
        return (
            <Mascot
                directions={directionsUrl}
                reactions={reactionsUrl}
                size={size}
                label="chibi graduate mascot"
                className={className}
            />
        );
    }

    const active =
        tapCell !== null ? { sheet: 'react' as const, cell: tapCell } : IDLE_SCRIPT[idleStep];

    const layerStyle: CSSProperties = {
        position: 'absolute',
        inset: 0,
        backgroundSize: '300% 300%',
        backgroundRepeat: 'no-repeat',
    };

    return (
        <button
            type="button"
            onClick={handleMobileTap}
            aria-label="Chạm vào mascot chibi"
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
                        ...layerStyle,
                        backgroundImage: `url("${directionsUrl}")`,
                        ...cellPos(active.sheet === 'dir' ? active.cell : 4),
                        visibility: active.sheet === 'dir' ? 'visible' : 'hidden',
                    }}
                />
                <span
                    aria-hidden="true"
                    style={{
                        ...layerStyle,
                        backgroundImage: `url("${reactionsUrl}")`,
                        ...cellPos(active.sheet === 'react' ? active.cell : 0),
                        visibility: active.sheet === 'react' ? 'visible' : 'hidden',
                    }}
                />
            </span>
        </button>
    );
}
