'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
    Calendar,
    Clock,
    GraduationCap,
    Heart,
    MailOpen,
    MapPin,
    Navigation,
    Phone,
    Users,
} from 'lucide-react';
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

    const launchFireworks = useCallback((count = 56) => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const canvas = confettiRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const colors = ['#1E3A5F', '#EDC064', '#9EC5E8', '#E39682', '#A7CBB9', '#D9534F'];
        const originX = canvas.width * (0.25 + Math.random() * 0.5);
        const originY = canvas.height * (0.28 + Math.random() * 0.25);

        const particles = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3 + Math.random() * 8;
            return {
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2.5,
                size: Math.random() * 6 + 3.5,
                color: colors[Math.floor(Math.random() * colors.length)],
                rot: Math.random() * 6.28,
                vr: (Math.random() - 0.5) * 0.18,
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
                ctx.beginPath();
                ctx.roundRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65, 3);
                ctx.fill();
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
        const initialTimer = window.setTimeout(() => launchFireworks(64), 250);
        const interval = window.setInterval(() => launchFireworks(38), 6500);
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
        <main className="relative flex min-h-svh flex-col items-center justify-center bg-[#EEF2F7] px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#1A2234] sm:px-8 sm:py-8">
            <GraduationBackdrop3D />

            <canvas
                ref={confettiRef}
                className="pointer-events-none fixed inset-0 z-50 h-full w-full"
                aria-hidden="true"
            />

            {!showContent ? (
                <section className="relative z-10 flex w-full max-w-[520px] flex-col items-center text-center">
                    <div className="clay-gold inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-extrabold tracking-wide text-[#1A2234] uppercase">
                        <GraduationCap className="h-4 w-4" strokeWidth={2.2} />
                        <span>HCMUS · 06.12.2026</span>
                    </div>

                    <div className="relative flex w-full justify-center">
                        <ClayEnvelope3D guestName={guestName} isOpen={opened} onOpen={handleOpen} />
                        <div
                            className={`pointer-events-auto absolute right-2 top-2 z-20 transition-all duration-500 sm:right-4 sm:top-3 ${
                                opened ? 'scale-75 opacity-0' : 'opacity-100'
                            }`}
                        >
                            <div className="clay-cloud rounded-full p-1.5">
                                <GraduateMascot size={78} variant="casual" />
                            </div>
                        </div>
                    </div>

                    <div
                        className={`mt-1 space-y-2.5 transition-all duration-500 ${
                            opened ? 'translate-y-2 opacity-0' : 'opacity-100'
                        }`}
                    >
                        <h1 className="text-2xl leading-tight font-black tracking-tight text-balance text-[#1A2234] sm:text-3xl">
                            <BlurText text={envelopeHeading} />
                        </h1>
                        <p className="text-sm font-medium text-[#4F5B70] sm:text-base">
                            Chạm nhẹ để mở thiệp nhé
                        </p>

                        <div className="pt-1">
                            <Magnet>
                                <button
                                    type="button"
                                    onClick={handleOpen}
                                    className="clay-button inline-flex min-h-[48px] cursor-pointer touch-manipulation items-center gap-2.5 px-7 py-3 text-base font-extrabold"
                                >
                                    <MailOpen className="h-5 w-5" strokeWidth={2.2} />
                                    <span>Mở thiệp</span>
                                </button>
                            </Magnet>
                        </div>
                    </div>
                </section>
            ) : (
                <div className="relative z-10 w-full max-w-[1040px] animate-[clayPop_0.55s_cubic-bezier(0.22,1,0.36,1)_both]">
                    <header className="mb-4 flex items-center justify-between px-1">
                        <div className="flex items-center gap-2.5">
                            <ClayBlossomMark className="h-8 w-8 shrink-0" />
                            <span className="text-sm font-extrabold tracking-tight text-[#1A2234] sm:text-base">
                                Lễ Tốt Nghiệp · 2026
                            </span>
                        </div>
                        <span className="clay-sky rounded-full px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-[#1A2234] uppercase">
                            06.12.2026
                        </span>
                    </header>

                    <article className="clay-cloud rounded-[32px] p-5 sm:rounded-[40px] sm:p-9">
                        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
                            <div className="order-1 flex flex-col lg:order-2 lg:col-span-5">
                                <div className="clay-slate relative flex h-full w-full flex-col justify-between rounded-[32px] p-4 sm:p-5">
                                    <div className="relative h-32 w-full overflow-hidden rounded-[22px] border-2 border-white/70 sm:h-40 lg:h-48">
                                        <img
                                            src="/images/campus.jpg"
                                            alt="Trường Đại học Khoa học Tự nhiên"
                                            className="h-full w-full object-cover object-center"
                                        />
                                    </div>

                                    {isGroup ? (
                                        <div className="-mt-8 flex flex-col items-center px-1">
                                            <div className="clay-cloud w-full overflow-hidden rounded-[26px] p-2">
                                                <img
                                                    src="/mascots/archery-squad.webp"
                                                    alt="Hội bạn bắn cung chibi"
                                                    className="h-auto w-full rounded-[20px] object-cover"
                                                />
                                            </div>
                                            <span className="clay-gold mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-extrabold text-[#1A2234]">
                                                <Users className="h-3.5 w-3.5" strokeWidth={2.3} />
                                                <span>
                                                    Team Bắn Cung · Hân, Thư, Minh, Kiệt, Bảo
                                                </span>
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="-mt-12 flex flex-col items-center px-2">
                                            <div className="clay-cloud flex flex-col items-center rounded-[30px] px-5 pb-3 pt-2">
                                                <GraduateMascot size={126} variant="gown" />
                                            </div>
                                        </div>
                                    )}

                                    <div className="clay-cloud mt-4 rounded-[20px] px-4 py-2.5 text-center">
                                        <p className="text-[11px] font-extrabold tracking-wider text-[#1E3A5F] uppercase">
                                            Class of 2026 · HCMUS
                                        </p>
                                        <p className="mt-0.5 text-xs font-semibold text-[#4F5B70]">
                                            227 Nguyễn Văn Cừ, Chợ Quán, TP.HCM
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="order-2 flex flex-col justify-between space-y-4 text-center lg:order-1 lg:col-span-7 lg:text-left">
                                <div className="clay-gold inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wide text-[#1A2234] uppercase">
                                    <GraduationCap className="h-3.5 w-3.5" strokeWidth={2.4} />
                                    <span>Trân trọng kính mời</span>
                                </div>

                                <h1 className="text-[28px] leading-[1.12] font-black tracking-tight text-balance text-[#1A2234] sm:text-[40px]">
                                    <BlurText
                                        text={`Thân mời ${guestName} đến chung vui!`}
                                        delayMs={45}
                                    />
                                </h1>

                                <p className="mx-auto max-w-xl text-sm leading-relaxed font-medium text-[#4F5B70] sm:text-base lg:mx-0">
                                    Bốn năm đại học sắp khép lại với thật nhiều kỷ niệm. Mình rất
                                    mong có{' '}
                                    <strong className="font-extrabold text-[#1A2234]">
                                        {guestName}
                                    </strong>{' '}
                                    đến chung vui và lưu giữ khoảnh khắc đáng nhớ này.
                                </p>

                                <div className="grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
                                    <div className="clay-sky flex items-center gap-3 rounded-[24px] px-4 py-3">
                                        <div className="clay-cloud flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[#1E3A5F]">
                                            <Clock className="h-5 w-5" strokeWidth={2.2} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-bold text-[#1A2234]/75 uppercase">
                                                Thời gian
                                            </p>
                                            <p className="text-sm font-black text-[#1A2234]">
                                                {EVENT_INFO.timeRange}
                                            </p>
                                            <p className="truncate text-xs font-semibold text-[#1A2234]/80">
                                                {EVENT_INFO.dateLabel}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="clay-terracotta flex items-center gap-3 rounded-[24px] px-4 py-3">
                                        <div className="clay-cloud flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[#1E3A5F]">
                                            <MapPin className="h-5 w-5" strokeWidth={2.2} />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-bold text-[#1A2234]/75 uppercase">
                                                Địa điểm
                                            </p>
                                            <p className="truncate text-sm font-black text-[#1A2234]">
                                                ĐH Khoa học Tự nhiên
                                            </p>
                                            <p className="truncate text-xs font-semibold text-[#1A2234]/80">
                                                227 Nguyễn Văn Cừ, Q.5
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <ClayCountdown />

                                <div className="space-y-2.5 pt-1">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Magnet className="w-full">
                                            <a
                                                href={EVENT_INFO.mapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="clay-button inline-flex min-h-[48px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-3 text-sm font-extrabold"
                                            >
                                                <Navigation
                                                    className="h-4 w-4 shrink-0"
                                                    strokeWidth={2.3}
                                                />
                                                <span>Chỉ đường</span>
                                            </a>
                                        </Magnet>

                                        <Magnet className="w-full">
                                            <a
                                                href={buildGoogleCalendarUrl()}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="clay-button-secondary inline-flex min-h-[48px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-3 text-sm font-extrabold"
                                            >
                                                <Calendar
                                                    className="h-4 w-4 shrink-0 text-[#1E3A5F]"
                                                    strokeWidth={2.3}
                                                />
                                                <span>Lưu vào lịch</span>
                                            </a>
                                        </Magnet>
                                    </div>

                                    <a
                                        href={`tel:${phone}`}
                                        className="clay-sage flex min-h-[46px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-[20px] px-4 py-2.5 text-sm font-extrabold text-[#1A2234] transition hover:-translate-y-0.5 active:translate-y-0.5"
                                    >
                                        <Phone className="h-4 w-4 shrink-0" strokeWidth={2.3} />
                                        <span>Liên hệ mình: {formattedPhone}</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <ClayParkingDrawer />
                    </article>

                    <footer className="mt-4 flex items-center justify-center gap-1.5 text-xs font-bold text-[#4F5B70]">
                        <span>Hẹn gặp {guestName} lúc 10:30 sáng 06/12/2026</span>
                        <Heart className="h-3.5 w-3.5 fill-[#E39682] text-[#1E3A5F]" />
                    </footer>
                </div>
            )}

            <style>{`
                @keyframes clayPop {
                    from { opacity: 0; transform: translateY(14px) scale(0.98); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes mascotFloat {
                    0%, 100% { transform: translateY(0); }
                    50%      { transform: translateY(-5px); }
                }
            `}</style>
        </main>
    );
}
