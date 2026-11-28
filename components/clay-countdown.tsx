'use client';

import { useEffect, useState } from 'react';
import { EVENT_INFO } from '@/lib/guests';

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

    const units = [
        { k: 'days', l: 'Ngày' },
        { k: 'hours', l: 'Giờ' },
        { k: 'minutes', l: 'Phút' },
        { k: 'seconds', l: 'Giây' },
    ] as const;

    return (
        <div className="clay-inset rounded-[24px] p-3">
            <div className="grid grid-cols-4 gap-2 tabular-nums">
                {units.map((item) => (
                    <div
                        key={item.k}
                        className="clay-cloud flex flex-col items-center rounded-2xl py-2"
                    >
                        <span className="text-xl font-black text-[#1E3A5F] sm:text-2xl">
                            {String(timeLeft[item.k]).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-bold tracking-wider text-[#4F5B70] uppercase">
                            {item.l}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
