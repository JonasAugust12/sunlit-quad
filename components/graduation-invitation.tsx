'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Calendar, Clock, MailOpen, MapPin, Navigation, Phone } from 'lucide-react';
import { ClayBlossomMark } from '@/components/clay-blossom-mark';
import { ClayCountdown } from '@/components/clay-countdown';
import { ClayEnvelope3D } from '@/components/clay-envelope-3d';
import { ClayParkingDrawer } from '@/components/clay-parking-drawer';
import { GraduateMascot } from '@/components/graduate-mascot';
import { GraduationBackdrop3D } from '@/components/graduation-backdrop-3d';
import { BlurText, Magnet } from '@/components/reactbits-effects';
import { EVENT_INFO, getContactPhone } from '@/lib/guests';

function buildGoogleCalendarUrl() {
    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: 'Lễ Tốt Nghiệp · HCMUS 2026',
        dates: '20261206T033000Z/20261206T050000Z',
        details:
            'Thân mời bạn đến chung vui và chụp ảnh kỷ niệm trong ngày lễ tốt nghiệp tại Trường Đại học Khoa học Tự nhiên - ĐHQG TP.HCM.',
        location: `${EVENT_INFO.venueName}, ${EVENT_INFO.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params}`;
}

export function GraduationInvitation({
    guestName = 'bạn',
    isGroup = false,
}: {
    guestName?: string;
    isGroup?: boolean;
}) {
    const [opened, setOpened] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [phone] = useState(() => getContactPhone());
    const confettiRef = useRef<HTMLCanvasElement>(null);

    const formattedPhone = phone.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');

    const launchFireworks = useCallback((count = 54) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const canvas = confettiRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#B4532A', '#211C17', '#D49B4B', '#E08A5C', '#665C51', '#EEE5D7'];
        const originX = canvas.width * (0.25 + Math.random() * 0.5);
        const originY = canvas.height * (0.28 + Math.random() * 0.25);

        const particles = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3 + Math.random() * 7.5;
            return {
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2.2,
                size: Math.random() * 5 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * 6.28,
                vr: (Math.random() - 0.5) * 0.16,
                alpha: 1,
            };
        });

        let raf = 0;
        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = false;
            for (const p of particles) {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.22;
                p.vx *= 0.985;
                p.rot += p.vr;
                p.alpha -= 0.011;
                if (p.alpha <= 0) continue;
                alive = true;
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
                ctx.restore();
            }
            if (alive) raf = requestAnimationFrame(tick);
            else ctx.clearRect(0, 0, canvas.width, canvas.height);
        };
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
    }, []);

    useEffect(() => {
        if (!showContent) return;
        const initialTimer = window.setTimeout(() => launchFireworks(60), 250);
        const interval = window.setInterval(() => launchFireworks(36), 6500);
        return () => {
            window.clearTimeout(initialTimer);
            window.clearInterval(interval);
        };
    }, [showContent, launchFireworks]);

    const handleOpen = () => {
        if (opened) return;
        setOpened(true);
        setTimeout(() => setShowContent(true), 1250);
    };

    const envelopeHeading = `Thư mời tốt nghiệp gửi ${guestName}`;

    return (
        <main className="relative flex min-h-svh flex-col items-center justify-center bg-[#F7F2EA] px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#211C17] sm:px-8 sm:py-8">
            <GraduationBackdrop3D />

            <canvas
                ref={confettiRef}
                className="pointer-events-none fixed inset-0 z-50 h-full w-full"
                aria-hidden="true"
            />

            {!showContent ? (
                <section className="relative z-10 flex w-full max-w-[520px] flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#665C51]">
                        <span className="h-2 w-2 rounded-full bg-[#B4532A]" aria-hidden="true" />
                        <span>Lễ tốt nghiệp · 06/12/2026</span>
                    </div>

                    <div className="relative flex w-full justify-center">
                        <ClayEnvelope3D guestName={guestName} isOpen={opened} onOpen={handleOpen} />
                        <div
                            className={`pointer-events-auto absolute right-2 top-2 z-20 transition-all duration-500 sm:right-4 sm:top-3 ${
                                opened ? 'scale-75 opacity-0' : 'opacity-100'
                            }`}
                        >
                            <div className="sm-surface rounded-full p-1.5">
                                <GraduateMascot size={78} variant="casual" />
                            </div>
                        </div>
                    </div>

                    <div
                        className={`mt-1 space-y-2.5 transition-all duration-500 ${
                            opened ? 'translate-y-2 opacity-0' : 'opacity-100'
                        }`}
                    >
                        <h1 className="font-serif text-[26px] leading-[1.15] font-medium tracking-[-0.02em] text-balance text-[#211C17] sm:text-[36px]">
                            <BlurText text={envelopeHeading} />
                        </h1>
                        <p className="text-[15px] text-[#665C51] sm:text-base">
                            Chạm nhẹ để mở thiệp nhé
                        </p>

                        <div className="pt-1">
                            <Magnet>
                                <button
                                    type="button"
                                    onClick={handleOpen}
                                    className="sm-btn-primary inline-flex min-h-[46px] cursor-pointer touch-manipulation items-center gap-2.5 px-7 py-2.5 text-[15px] font-semibold"
                                >
                                    <MailOpen className="h-4 w-4" strokeWidth={1.8} />
                                    <span>Mở thiệp</span>
                                </button>
                            </Magnet>
                        </div>
                    </div>
                </section>
            ) : (
                <div className="relative z-10 w-full max-w-[1040px] animate-[saltmarshEnter_0.55s_cubic-bezier(0.22,1,0.36,1)_both]">
                    <header className="mb-5 flex items-center justify-between border-b border-[#211C17]/14 pb-3.5">
                        <div className="flex items-center gap-2.5">
                            <ClayBlossomMark className="h-6 w-6 shrink-0" />
                            <span className="font-serif text-[19px] font-medium tracking-[-0.015em] text-[#211C17]">
                                Lễ tốt nghiệp · 2026
                            </span>
                        </div>
                        <span className="text-[13px] font-medium text-[#665C51]">
                            Chủ Nhật, 06/12/2026
                        </span>
                    </header>

                    <article className="sm-card p-5 sm:p-9">
                        <div className="grid items-stretch gap-7 lg:grid-cols-12 lg:gap-10">
                            <div className="order-1 flex flex-col lg:order-2 lg:col-span-5">
                                <div className="sm-surface flex h-full flex-col justify-between p-4 sm:p-5">
                                    <div className="group relative h-44 w-full overflow-hidden rounded-[8px] sm:h-52">
                                        <img
                                            src="/images/campus.jpg"
                                            alt="Trường Đại học Khoa học Tự nhiên"
                                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    </div>

                                    {isGroup ? (
                                        <div className="mt-4 overflow-hidden rounded-[8px] border border-[#211C17]/12 bg-[#F7F2EA] p-2">
                                            <img
                                                src="/mascots/archery-squad.webp"
                                                alt="Hội bạn bắn cung chibi"
                                                className="h-auto w-full rounded-[6px] object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div className="mt-4 flex items-center justify-between rounded-[8px] border border-[#211C17]/12 bg-[#F7F2EA] px-4 py-2.5">
                                            <div className="text-left">
                                                <p className="text-[13px] font-semibold text-[#B4532A]">
                                                    Cử nhân 2026
                                                </p>
                                                <p className="mt-0.5 text-[14px] font-medium text-[#211C17]">
                                                    ĐH Khoa học Tự nhiên
                                                </p>
                                                <p className="text-[13px] text-[#665C51]">
                                                    227 Nguyễn Văn Cừ, Q.5
                                                </p>
                                            </div>
                                            <GraduateMascot size={104} variant="gown" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="order-2 flex flex-col justify-between space-y-5 text-center lg:order-1 lg:col-span-7 lg:text-left">
                                <div className="space-y-3">
                                    <div className="inline-flex items-center gap-2 text-[13px] font-medium text-[#665C51]">
                                        <span
                                            className="h-2 w-2 rounded-full bg-[#B4532A]"
                                            aria-hidden="true"
                                        />
                                        <span>Trân trọng kính mời</span>
                                    </div>

                                    <h1 className="font-serif text-[32px] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-[#211C17] sm:text-[46px]">
                                        <BlurText
                                            text={`Thân mời ${guestName} đến chung vui.`}
                                            delayMs={45}
                                        />
                                    </h1>

                                    <p className="mx-auto max-w-[54ch] text-[15px] leading-[1.65] text-[#665C51] sm:text-[17px] lg:mx-0">
                                        Bốn năm đại học sắp khép lại với thật nhiều kỷ niệm. Mình
                                        rất mong có{' '}
                                        <strong className="font-semibold text-[#211C17]">
                                            {guestName}
                                        </strong>{' '}
                                        đến chung vui và lưu giữ khoảnh khắc đáng nhớ này.
                                    </p>
                                </div>

                                <ul className="divide-y divide-[#211C17]/12 border-y border-[#211C17]/12 text-left">
                                    <li className="flex items-center justify-between gap-4 py-3">
                                        <span className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#665C51]">
                                            <Clock
                                                className="h-4 w-4 text-[#B4532A]"
                                                strokeWidth={1.8}
                                            />
                                            <span>Thời gian</span>
                                        </span>
                                        <span className="text-[15px] font-semibold text-[#211C17] tabular-nums">
                                            {EVENT_INFO.timeRange} · {EVENT_INFO.dateLabel}
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between gap-4 py-3">
                                        <span className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#665C51]">
                                            <MapPin
                                                className="h-4 w-4 text-[#B4532A]"
                                                strokeWidth={1.8}
                                            />
                                            <span>Địa điểm</span>
                                        </span>
                                        <span className="text-right text-[15px] font-semibold text-[#211C17]">
                                            ĐH KHTN · 227 Nguyễn Văn Cừ, Q.5
                                        </span>
                                    </li>
                                </ul>

                                <ClayCountdown />

                                <div className="space-y-2.5">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Magnet className="w-full">
                                            <a
                                                href={EVENT_INFO.mapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sm-btn-primary inline-flex min-h-[46px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-semibold sm:text-[15px]"
                                            >
                                                <Navigation
                                                    className="h-4 w-4 shrink-0"
                                                    strokeWidth={1.8}
                                                />
                                                <span>Chỉ đường</span>
                                            </a>
                                        </Magnet>

                                        <Magnet className="w-full">
                                            <a
                                                href={buildGoogleCalendarUrl()}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="sm-btn-secondary inline-flex min-h-[46px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-2.5 text-[14px] font-semibold sm:text-[15px]"
                                            >
                                                <Calendar
                                                    className="h-4 w-4 shrink-0 text-[#B4532A]"
                                                    strokeWidth={1.8}
                                                />
                                                <span>Lưu vào lịch</span>
                                            </a>
                                        </Magnet>
                                    </div>

                                    <a
                                        href={`tel:${phone}`}
                                        className="sm-surface flex min-h-[44px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-2 text-[14px] font-semibold text-[#211C17] transition hover:border-[#211C17]"
                                    >
                                        <Phone
                                            className="h-4 w-4 shrink-0 text-[#B4532A]"
                                            strokeWidth={1.8}
                                        />
                                        <span>Liên hệ mình: {formattedPhone}</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <ClayParkingDrawer />
                        </div>
                    </article>

                    <footer className="mt-4 flex items-center justify-between px-1 text-[13px] text-[#665C51]">
                        <span>Hẹn gặp {guestName} lúc 10:30 sáng 06/12/2026</span>
                        <span>227 Nguyễn Văn Cừ, TP.HCM</span>
                    </footer>
                </div>
            )}

            <style>{`
                @keyframes saltmarshEnter {
                    from { opacity: 0; transform: translateY(14px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes mascotFloat {
                    0%, 100% { transform: translateY(0); }
                    50%      { transform: translateY(-4px); }
                }
            `}</style>
        </main>
    );
}
