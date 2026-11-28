'use client';

import { useState } from 'react';
import { ArrowUpRight, Car, ChevronDown } from 'lucide-react';
import { EVENT_INFO, UI_COPY } from '@/lib/guests';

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
                    <span>{UI_COPY.pt}</span>
                </span>
                <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#665C51] transition-transform duration-200 ${
                        open ? 'rotate-180' : ''
                    }`}
                />
            </button>

            {open && (
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {EVENT_INFO.parking.map((spot) => (
                        <a
                            key={spot.name}
                            href={spot.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex flex-col overflow-hidden rounded-[10px] border border-[#211C17]/14 bg-[#EEE5D7]/65 transition hover:-translate-y-0.5 hover:border-[#B4532A]"
                        >
                            <div className="relative h-28 w-full overflow-hidden bg-[#EEE5D7]">
                                <img
                                    src={spot.image}
                                    alt={spot.name}
                                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                            <div className="flex flex-1 flex-col justify-between p-3.5">
                                <div>
                                    <p className="text-[14px] font-semibold text-[#211C17] group-hover:text-[#B4532A]">
                                        {spot.name}
                                    </p>
                                    <p className="mt-1 text-[12px] leading-snug text-[#665C51]">
                                        {spot.note}
                                    </p>
                                </div>
                                <span className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-semibold text-[#211C17] group-hover:text-[#B4532A]">
                                    <span>{UI_COPY.pm}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            )}
        </div>
    );
}
