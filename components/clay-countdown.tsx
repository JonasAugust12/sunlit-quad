'use client';

import { useEffect, useState } from 'react';
import { EVENT_INFO, UI_COPY } from '@/lib/guests';

function getTimeLeft() {
    const diff = new Date(EVENT_INFO.isoStart).getTime() - Date.now();
    if (diff <= 0) return null;
    return {
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    };
}

export function ClayCountdown() {
    const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft>>(() => getTimeLeft());

    useEffect(() => {
        const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
        return () => clearInterval(id);
    }, []);

    if (!timeLeft) return null;

    const keys = ['days', 'hours', 'minutes', 'seconds'] as const;

    return (
        <div className="pixel-surface px-3 py-3 sm:px-4">
            <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
                {keys.map((k, idx) => (
                    <div key={k} className="border-r border-[#0B58C8]/16 last:border-r-0">
                        <div className="font-serif text-xl font-semibold text-[#0B58C8] sm:text-2xl">
                            {String(timeLeft[k]).padStart(2, '0')}
                        </div>
                        <div className="text-[11px] font-semibold tracking-wide text-[#525D6D] sm:text-[12px]">
                            {UI_COPY.cu[idx]}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
