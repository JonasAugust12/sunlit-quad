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
        { k: 'days', l: 'ngày' },
        { k: 'hours', l: 'giờ' },
        { k: 'minutes', l: 'phút' },
        { k: 'seconds', l: 'giây' },
    ] as const;

    return (
        <div className="sm-surface px-4 py-3">
            <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
                {units.map((item) => (
                    <div key={item.k} className="border-r border-[#211C17]/10 last:border-r-0">
                        <div className="font-serif text-xl font-medium text-[#211C17] sm:text-2xl">
                            {String(timeLeft[item.k]).padStart(2, '0')}
                        </div>
                        <div className="text-[12px] font-medium text-[#665C51]">{item.l}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
