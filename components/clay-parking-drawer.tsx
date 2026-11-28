'use client';

import { useState } from 'react';
import { ArrowUpRight, Car, ChevronDown } from 'lucide-react';
import { EVENT_INFO } from '@/lib/guests';

export function ClayParkingDrawer() {
    const [open, setOpen] = useState(false);

    return (
        <div className="border-t border-[#211C17]/14 pt-4">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="flex min-h-[44px] w-full cursor-pointer touch-manipulation items-center justify-between py-2 text-left text-[15px] font-semibold text-[#211C17] transition hover:text-[#B4532A]"
            >
                <span className="inline-flex items-center gap-2.5">
                    <Car className="h-4 w-4 shrink-0 text-[#B4532A]" strokeWidth={1.8} />
                    <span>Gợi ý 3 bãi giữ xe gần trường</span>
                </span>
                <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#665C51] transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            {open && (
                <ul className="mt-2 divide-y divide-[#211C17]/12 border-t border-[#211C17]/12">
                    {EVENT_INFO.parking.map((spot) => (
                        <li key={spot.name}>
                            <a
                                href={spot.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex min-h-[48px] touch-manipulation items-center justify-between gap-4 py-3 transition hover:bg-[#EEE5D7]/60 sm:px-2"
                            >
                                <div className="min-w-0">
                                    <p className="text-[15px] font-semibold text-[#211C17] group-hover:text-[#B4532A]">
                                        {spot.name}
                                    </p>
                                    <p className="mt-0.5 text-[13px] text-[#665C51]">{spot.note}</p>
                                </div>
                                <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-semibold text-[#211C17] group-hover:text-[#B4532A]">
                                    <span>Bản đồ</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
