'use client';

import { useEffect, useRef, useState } from 'react';
import { PixelParkingMap3D } from '@/components/pixel-parking-map-3d';
import { ThreePixelIcon, type ThreeIconName } from '@/components/three-pixel-icon';
import { EVENT_INFO, UI_COPY } from '@/lib/guests';

const PARKING_META: Array<{
    icon: ThreeIconName;
    badge: string;
    price: string;
    payIcon: ThreeIconName;
    payLabel: string;
    recommended?: boolean;
}> = [
    {
        icon: 'school-hs',
        badge: 'Highly rcm',
        price: '4–6K',
        payIcon: 'cash',
        payLabel: 'Tiền mặt',
        recommended: true,
    },
    {
        icon: 'university',
        badge: '#2 Gần trường',
        price: '4–6K',
        payIcon: 'cash',
        payLabel: 'Tiền mặt',
    },
    {
        icon: 'mall',
        badge: '#3 Trong nhà',
        price: '~10K',
        payIcon: 'qr-bank',
        payLabel: 'QR / CK',
    },
];

export function ClayParkingDrawer() {
    const [open, setOpen] = useState(false);
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open || !gridRef.current) return;
        const id = window.setTimeout(() => {
            gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
        return () => window.clearTimeout(id);
    }, [open]);

    return (
        <div className="border-t border-[#0B58C8]/16 pt-4">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="flex min-h-[44px] w-full cursor-pointer touch-manipulation items-center justify-between py-2 text-left text-[15px] font-semibold text-[#1B222C] transition hover:text-[#0B58C8]"
            >
                <span className="inline-flex items-center gap-2.5">
                    <ThreePixelIcon name="car" size={22} />
                    <span>{UI_COPY.pt}</span>
                </span>
                <ThreePixelIcon
                    name="chevron-down"
                    size={16}
                    className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
            </button>

            {open && (
                <div ref={gridRef} className="mt-3 space-y-3">
                    <div className="space-y-2 rounded-[10px] border border-[#0B58C8]/20 bg-[#FAF6EE]/75 p-2.5 sm:p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-semibold text-[#1B222C]">
                            <span className="inline-flex items-center gap-1.5 text-[#0B58C8]">
                                <ThreePixelIcon name="map-pin" size={16} />
                                <span>
                                    Sơ đồ 3D đường đi bộ sang ĐH KHTN (hôm lễ bãi trường rất đông)
                                </span>
                            </span>
                            <span className="text-[11px] font-medium text-[#525D6D]">
                                Kéo xoay · Cuộn hoặc +/- để zoom
                            </span>
                        </div>
                        <PixelParkingMap3D />
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-[#525D6D]">
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-xs bg-[#F4BD3E]" />
                                <span>Từ Lê Hồng Phong (Dọc Nguyễn Văn Cừ)</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-xs bg-[#38BDF8]" />
                                <span>Từ ĐH Sư phạm (Đường thông phía sau)</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-xs bg-[#FB7185]" />
                                <span>Từ Nowzone (Sang đường Nguyễn Văn Cừ)</span>
                            </span>
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                        {EVENT_INFO.parking.map((spot, idx) => {
                            const meta = PARKING_META[idx] ?? PARKING_META[2];
                            return (
                                <a
                                    key={spot.name}
                                    href={spot.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group flex flex-col overflow-hidden rounded-[10px] border-2 bg-[#FAF6EE]/75 backdrop-blur-sm transition hover:-translate-y-0.5 ${
                                        meta.recommended
                                            ? 'border-[#D99B26] shadow-[3px_3px_0_rgba(217,155,38,0.28)] hover:border-[#0B58C8]'
                                            : 'border-[#0B58C8]/22 hover:border-[#0B58C8]'
                                    }`}
                                >
                                    <div className="relative h-28 w-full overflow-hidden bg-[#F1EADC]">
                                        <img
                                            src={spot.image}
                                            alt={spot.name}
                                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                        <span
                                            className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold shadow-sm ${
                                                meta.recommended
                                                    ? 'bg-[#D99B26] text-[#1B222C]'
                                                    : 'bg-[#1B222C]/82 text-[#FAF6EE]'
                                            }`}
                                        >
                                            {meta.recommended && (
                                                <ThreePixelIcon name="star-medal" size={13} />
                                            )}
                                            <span>{meta.badge}</span>
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col justify-between p-3.5">
                                        <div>
                                            <div className="flex items-start gap-2">
                                                <ThreePixelIcon
                                                    name={meta.icon}
                                                    size={24}
                                                    className="mt-0.5"
                                                />
                                                <p className="text-[14px] font-semibold text-[#1B222C] group-hover:text-[#0B58C8]">
                                                    {spot.name}
                                                </p>
                                            </div>
                                            <p className="mt-1.5 text-[12px] leading-snug text-[#525D6D]">
                                                {spot.note}
                                            </p>
                                        </div>
                                        <div className="mt-2.5 flex items-center justify-between gap-2">
                                            <span
                                                title={meta.payLabel}
                                                className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#0B58C8]/30 bg-[#EEF4FD] px-2 py-0.5 font-serif text-[16px] leading-none text-[#0B58C8]"
                                            >
                                                <ThreePixelIcon name={meta.payIcon} size={15} />
                                                <span>{meta.price}</span>
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0B58C8]">
                                                <span>{UI_COPY.pm}</span>
                                                <ThreePixelIcon name="arrow-up-right" size={14} />
                                            </span>
                                        </div>
                                    </div>
                                </a>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
