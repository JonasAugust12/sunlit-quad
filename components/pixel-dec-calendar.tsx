'use client';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function PixelDecCalendar() {
    const leadingBlanks = 1;
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <div className="relative overflow-hidden rounded-[10px] border-2 border-[#0B58C8]/28 bg-[#FAF6EE]/78 p-3 backdrop-blur-sm sm:p-3.5">
            <div className="mb-2 flex items-center justify-between border-b border-[#0B58C8]/16 pb-1.5">
                <div className="flex items-center gap-1.5">
                    <span className="inline-block h-2 w-2 bg-[#D99B26]" aria-hidden="true" />
                    <span className="font-serif text-[19px] leading-none text-[#0B58C8] sm:text-[21px]">
                        THÁNG 12 · 2026
                    </span>
                </div>
                <span className="rounded bg-[#0B58C8] px-2 py-0.5 font-serif text-[15px] leading-none text-[#FAF6EE]">
                    06 / 12
                </span>
            </div>

            <div className="relative">
                <svg
                    viewBox="0 0 220 76"
                    fill="none"
                    className="pointer-events-none absolute -top-2 right-1 z-10 h-14 w-44 sm:h-16 sm:w-48"
                    aria-hidden="true"
                >
                    <path
                        id="dec6-flight-path"
                        d="M 8 22 C 42 -2, 108 4, 152 24 C 172 33, 184 44, 194 56"
                        stroke="#D99B26"
                        strokeWidth="2.2"
                        strokeDasharray="4 4"
                        strokeLinecap="square"
                    />
                    <path d="M 188 53 L 196 58 L 198 49" fill="#D99B26" />
                    <g>
                        <g transform="translate(-12 -9) scale(1.45)">
                            <polygon points="1,6 16,2 8,8" fill="#FFFFFF" />
                            <polygon points="8,8 16,2 12,13" fill="#EEF2F7" />
                            <polygon points="5,7 16,2 9,9" fill="#CBD5E1" />
                            <polygon points="8,8 9,12 11,9" fill="#94A3B8" />
                        </g>
                        <animateMotion
                            dur="4s"
                            repeatCount="indefinite"
                            rotate="auto"
                            keyPoints="0;1;1"
                            keyTimes="0;0.68;1"
                            calcMode="spline"
                            keySplines="0.42 0 0.2 1; 0 0 1 1"
                        >
                            <mpath href="#dec6-flight-path" />
                        </animateMotion>
                        <animate
                            attributeName="opacity"
                            values="0;1;1;0;0"
                            keyTimes="0;0.1;0.64;0.74;1"
                            dur="4s"
                            repeatCount="indefinite"
                        />
                    </g>
                </svg>

                <div className="grid grid-cols-7 gap-1 text-center">
                    {WEEKDAYS.map((day, idx) => (
                        <div
                            key={day}
                            className={`pb-0.5 text-[10px] font-bold sm:text-[11px] ${
                                idx === 6 ? 'text-[#B9292F]' : 'text-[#525D6D]'
                            }`}
                        >
                            {day}
                        </div>
                    ))}

                    {Array.from({ length: leadingBlanks }).map((_, idx) => (
                        <div key={`blank-${idx}`} aria-hidden="true" />
                    ))}

                    {days.map((d) => {
                        const isTarget = d === 6;
                        return (
                            <div
                                key={d}
                                className={`relative flex h-6 items-center justify-center rounded-[4px] font-serif text-[16px] leading-none transition sm:h-7 sm:text-[17px] ${
                                    isTarget
                                        ? 'border-2 border-[#1B222C] bg-[#D99B26] font-bold text-[#1B222C] shadow-[2px_2px_0_#0B58C8]'
                                        : 'text-[#1B222C]/85'
                                }`}
                            >
                                {isTarget && (
                                    <svg
                                        width="20"
                                        height="14"
                                        viewBox="0 0 14 10"
                                        fill="none"
                                        className="pointer-events-none absolute -top-3 left-1/2 z-20 -translate-x-1/2 animate-[capPopOn6_4s_ease-out_infinite]"
                                        aria-hidden="true"
                                    >
                                        <rect x="4" y="0" width="6" height="1" fill="#1B222C" />
                                        <rect x="2" y="1" width="10" height="1" fill="#1B222C" />
                                        <rect x="0" y="2" width="14" height="1" fill="#1B222C" />
                                        <rect x="2" y="3" width="10" height="1" fill="#2A3342" />
                                        <rect x="3" y="4" width="8" height="3" fill="#1B222C" />
                                        <rect x="6" y="1" width="2" height="1" fill="#F4BD3E" />
                                        <rect x="12" y="3" width="1" height="4" fill="#F4BD3E" />
                                        <rect x="11" y="7" width="3" height="2" fill="#D99B26" />
                                    </svg>
                                )}
                                {d}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
