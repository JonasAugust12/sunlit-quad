'use client';

import { useState } from 'react';
import { Car, ChevronDown, ExternalLink } from 'lucide-react';
import { EVENT_INFO } from '@/lib/guests';

export function ClayParkingDrawer() {
    const [open, setOpen] = useState(false);

    return (
        <div className="mt-6 border-t border-[#CFD9E6]/80 pt-5">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="clay-button-secondary flex min-h-[48px] w-full cursor-pointer touch-manipulation items-center justify-between px-4 py-3 text-left text-sm font-extrabold"
            >
                <span className="inline-flex items-center gap-2.5">
                    <Car className="h-4 w-4 shrink-0 text-[#1E3A5F]" strokeWidth={2.3} />
                    <span>Gợi ý 3 bãi giữ xe gần trường</span>
                </span>
                <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#4F5B70] transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            {open && (
                <div className="mt-3 grid gap-3 sm:grid-cols-3 animate-[clayPop_0.3s_ease-out_both]">
                    {EVENT_INFO.parking.map((spot, idx) => {
                        const tones = ['clay-sky', 'clay-terracotta', 'clay-sage'] as const;
                        return (
                            <a
                                key={spot.name}
                                href={spot.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${tones[idx % 3]} flex min-h-[48px] touch-manipulation items-start gap-3 rounded-[24px] p-4 transition hover:-translate-y-0.5`}
                            >
                                <span className="clay-cloud flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-black text-[#1A2234]">
                                    0{idx + 1}
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-extrabold text-[#1A2234]">
                                        {spot.name}
                                    </p>
                                    <p className="mt-0.5 text-xs leading-snug font-semibold text-[#1A2234]/80">
                                        {spot.note}
                                    </p>
                                </div>
                                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#1A2234]/70" />
                            </a>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
