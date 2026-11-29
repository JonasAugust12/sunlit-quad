'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ClayCountdown } from '@/components/clay-countdown';
import { ClayEnvelope3D } from '@/components/clay-envelope-3d';
import { ClayParkingDrawer } from '@/components/clay-parking-drawer';
import { GraduateMascot } from '@/components/graduate-mascot';
import { GraduationBackdrop3D } from '@/components/graduation-backdrop-3d';
import { BlurText, Magnet } from '@/components/reactbits-effects';
import { ThreePixelIcon } from '@/components/three-pixel-icon';
import { PixelDecCalendar } from '@/components/pixel-dec-calendar';
import { EVENT_INFO, UI_COPY, getContactPhone } from '@/lib/guests';

function PixelCapOrnament() {
    return (
        <svg
            width="28"
            height="22"
            viewBox="0 0 14 11"
            fill="none"
            className="shrink-0 animate-[pixelFloat_3s_ease-in-out_infinite]"
            aria-hidden="true"
        >
            <rect x="4" y="1" width="6" height="1" fill="#1B222C" />
            <rect x="2" y="2" width="10" height="1" fill="#1B222C" />
            <rect x="0" y="3" width="14" height="1" fill="#1B222C" />
            <rect x="2" y="4" width="10" height="1" fill="#2A3342" />
            <rect x="4" y="5" width="6" height="1" fill="#2A3342" />
            <rect x="3" y="6" width="8" height="3" fill="#1B222C" />
            <rect x="4" y="9" width="6" height="1" fill="#1B222C" />
            <rect x="6" y="2" width="2" height="1" fill="#D99B26" />
            <rect x="12" y="4" width="1" height="4" fill="#D99B26" />
            <rect x="11" y="8" width="3" height="2" fill="#F4BD3E" />
        </svg>
    );
}

function PixelSparkle({ delay = '0s' }: { delay?: string }) {
    return (
        <svg
            width="12"
            height="12"
            viewBox="0 0 6 6"
            fill="none"
            style={{ animationDelay: delay }}
            className="shrink-0 animate-[pixelSparkle_2.2s_ease-in-out_infinite]"
            aria-hidden="true"
        >
            <rect x="2" y="0" width="2" height="6" fill="#D99B26" />
            <rect x="0" y="2" width="6" height="2" fill="#D99B26" />
            <rect x="2" y="2" width="2" height="2" fill="#FFF4C2" />
        </svg>
    );
}

function PixelSpeakerButton({
    playing,
    onToggle,
    className = '',
}: {
    playing: boolean;
    onToggle: () => void;
    className?: string;
}) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
            className={`inline-flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-2 rounded-[8px] border-2 px-3 py-1.5 text-[12px] font-bold tracking-wide transition-all active:translate-x-[1px] active:translate-y-[1px] ${
                playing
                    ? 'border-[#0B58C8] bg-[#EEF4FD] text-[#0B58C8] shadow-[3px_3px_0_#0B58C8]'
                    : 'border-[#1B222C]/70 bg-[#FAF6EE]/92 text-[#525D6D] shadow-[3px_3px_0_rgba(27,34,44,0.22)] hover:border-[#0B58C8] hover:text-[#0B58C8]'
            } ${className}`}
        >
            <svg
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
                className="shrink-0"
                aria-hidden="true"
            >
                <rect x="1" y="5" width="3" height="6" fill={playing ? '#0B58C8' : '#525D6D'} />
                <rect x="4" y="3" width="2" height="10" fill={playing ? '#0B58C8' : '#525D6D'} />
                <rect x="6" y="1" width="2" height="14" fill={playing ? '#1B222C' : '#525D6D'} />
                {playing ? (
                    <>
                        <rect
                            x="10"
                            y="5"
                            width="2"
                            height="6"
                            fill="#D99B26"
                            className="origin-center animate-[eqBar_0.65s_steps(2)_infinite]"
                        />
                        <rect
                            x="13"
                            y="3"
                            width="2"
                            height="10"
                            fill="#0B58C8"
                            style={{ animationDelay: '0.18s' }}
                            className="origin-center animate-[eqBar_0.65s_steps(2)_infinite]"
                        />
                        <rect
                            x="16"
                            y="2"
                            width="2"
                            height="12"
                            fill="#D99B26"
                            style={{ animationDelay: '0.35s' }}
                            className="origin-center animate-[eqBar_0.65s_steps(2)_infinite]"
                        />
                    </>
                ) : (
                    <>
                        <rect x="11" y="5" width="2" height="2" fill="#B9292F" />
                        <rect x="15" y="5" width="2" height="2" fill="#B9292F" />
                        <rect x="13" y="7" width="2" height="2" fill="#B9292F" />
                        <rect x="11" y="9" width="2" height="2" fill="#B9292F" />
                        <rect x="15" y="9" width="2" height="2" fill="#B9292F" />
                    </>
                )}
            </svg>
            <span>{playing ? 'BGM ON' : 'BGM OFF'}</span>
        </button>
    );
}

function buildGoogleCalendarUrl() {
    const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: EVENT_INFO.title,
        dates: '20261206T033000Z/20261206T050000Z',
        details: EVENT_INFO.calendarDetails,
        location: `${EVENT_INFO.venueName}, ${EVENT_INFO.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params}`;
}

export function GraduationInvitation({
    guestName = UI_COPY.dg,
    isGroup = false,
    selfPronoun = 'Mình',
}: {
    guestName?: string;
    isGroup?: boolean;
    selfPronoun?: string;
}) {
    const [opened, setOpened] = useState(false);
    const [interlude, setInterlude] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [isMobile] = useState(() =>
        typeof navigator !== 'undefined'
            ? /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
            : false,
    );
    const [phone] = useState(() => getContactPhone());
    const confettiRef = useRef<HTMLCanvasElement>(null);
    const audioRef = useRef<HTMLAudioElement>(null);
    const userMutedRef = useRef(false);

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

    const startAudio = useCallback(() => {
        if (userMutedRef.current) return;
        const audio = audioRef.current;
        if (!audio || !audio.paused) return;
        audio.volume = 0.55;
        audio
            .play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
    }, []);

    const handleOpen = () => {
        if (opened) return;
        setOpened(true);
        startAudio();
        setTimeout(() => {
            setInterlude(true);
            window.dispatchEvent(new CustomEvent('hcmus-celebration-burst'));
        }, 2300);
        setTimeout(() => {
            setInterlude(false);
            setShowContent(true);
        }, 5000);
    };

    const toggleAudio = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (playing) {
            userMutedRef.current = true;
            audio.pause();
            setPlaying(false);
        } else {
            userMutedRef.current = false;
            audio.volume = 0.55;
            audio
                .play()
                .then(() => setPlaying(true))
                .catch(() => setPlaying(false));
        }
    };

    const handleCalendarClick = () => {
        if (!isMobile) return;
        window.setTimeout(() => {
            if (document.visibilityState === 'visible') {
                window.open(buildGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
            }
        }, 900);
    };

    return (
        <main className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-clip bg-transparent px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#211C17] sm:px-8 sm:py-8">
            <audio ref={audioRef} src="/audio/bgm.mp3" loop preload="auto" />
            <GraduationBackdrop3D />

            <canvas
                ref={confettiRef}
                className="pointer-events-none fixed inset-0 z-50 h-full w-full"
                aria-hidden="true"
            />

            {interlude ? (
                <div className="pointer-events-none relative z-20 flex min-h-[75dvh] w-full flex-col items-center justify-start gap-4 pt-8 text-center">
                    <div className="pixel-surface inline-flex animate-[saltmarshEnter_0.45s_ease_both] items-center gap-2.5 rounded-full px-5 py-2 shadow-lg">
                        <PixelCapOrnament />
                        <span className="font-serif text-[22px] tracking-wide text-[#0B58C8] sm:text-[26px]">
                            {UI_COPY.cb1}
                        </span>
                        <PixelSparkle />
                    </div>

                    <div className="relative inline-flex animate-[saltmarshEnter_0.55s_0.1s_ease_both] items-center justify-center drop-shadow-[0_12px_24px_rgba(185,41,47,0.42)]">
                        <div
                            className="bg-[#F4BD3E] p-[3px]"
                            style={{
                                clipPath:
                                    'polygon(0 0, 100% 0, calc(100% - 14px) 50%, 100% 100%, 0 100%, 14px 50%)',
                            }}
                        >
                            <div
                                className="flex items-center gap-2.5 bg-[#B9292F] px-9 py-2 text-[#FAF6EE] sm:px-11 sm:py-2.5"
                                style={{
                                    clipPath:
                                        'polygon(0 0, 100% 0, calc(100% - 13px) 50%, 100% 100%, 0 100%, 13px 50%)',
                                }}
                            >
                                <span className="h-2 w-2 bg-[#F4BD3E]" aria-hidden="true" />
                                <span className="font-serif text-[24px] tracking-[0.12em] text-[#FAF6EE] sm:text-[30px]">
                                    {UI_COPY.sh}
                                </span>
                                <span className="h-2 w-2 bg-[#F4BD3E]" aria-hidden="true" />
                            </div>
                        </div>
                    </div>
                </div>
            ) : !showContent ? (
                <section className="relative z-10 flex w-full max-w-[520px] flex-col items-center text-center lg:max-w-[620px] xl:max-w-[700px] 2xl:max-w-[760px]">
                    <PixelSpeakerButton
                        playing={playing}
                        onToggle={toggleAudio}
                        className="fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-30 sm:right-6 sm:top-6"
                    />

                    <div className="pixel-surface inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[13px] font-semibold text-[#1B222C] xl:px-4 xl:py-1.5 xl:text-[14px]">
                        <span className="h-2 w-2 rounded-xs bg-[#0B58C8]" aria-hidden="true" />
                        <span>{UI_COPY.ee}</span>
                        <PixelSparkle />
                    </div>

                    <div className="relative my-1 flex w-full justify-center">
                        <div
                            className="envelope-halo pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl sm:h-[340px] sm:w-[400px] lg:h-[420px] lg:w-[500px] xl:h-[470px] xl:w-[560px] 2xl:h-[510px] 2xl:w-[620px]"
                            aria-hidden="true"
                        />
                        <div
                            className={`pointer-events-none absolute left-4 top-6 z-10 transition-opacity duration-500 sm:left-10 ${
                                opened ? 'opacity-0' : 'opacity-100'
                            }`}
                        >
                            <PixelSparkle delay="0.2s" />
                        </div>
                        <div
                            className={`pointer-events-none absolute bottom-6 left-8 z-10 transition-opacity duration-500 sm:left-14 ${
                                opened ? 'opacity-0' : 'opacity-100'
                            }`}
                        >
                            <PixelSparkle delay="1.1s" />
                        </div>
                        <div
                            className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-500 motion-reduce:hidden ${
                                opened ? 'opacity-0' : 'opacity-100'
                            }`}
                            aria-hidden="true"
                        >
                            <svg
                                viewBox="0 0 360 240"
                                fill="none"
                                className="h-[250px] w-[340px] -rotate-12 sm:h-[300px] sm:w-[420px] lg:h-[360px] lg:w-[520px] xl:h-[400px] xl:w-[580px]"
                            >
                                <g className="origin-center animate-[spin_14s_linear_infinite]">
                                    <path
                                        d="M 48 92 A 138 78 0 0 1 286 58"
                                        stroke="#FFFFFF"
                                        strokeOpacity="0.82"
                                        strokeWidth="2.6"
                                        strokeDasharray="6 6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 278 48 L 292 60 L 276 67"
                                        stroke="#F4BD3E"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M 312 148 A 138 78 0 0 1 74 182"
                                        stroke="#FFFFFF"
                                        strokeOpacity="0.82"
                                        strokeWidth="2.6"
                                        strokeDasharray="6 6"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M 82 192 L 68 180 L 84 173"
                                        stroke="#0B58C8"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </g>
                            </svg>
                        </div>
                        <div className="relative z-10 flex w-full justify-center drop-shadow-[0_22px_32px_rgba(11,88,200,0.42)]">
                            <ClayEnvelope3D
                                guestName={guestName}
                                isOpen={opened}
                                onOpen={handleOpen}
                                onInteract={startAudio}
                            />
                        </div>
                        <div
                            className={`pointer-events-auto absolute right-1 top-1 z-20 transition-all duration-500 sm:right-4 sm:top-2 ${
                                opened ? 'scale-75 opacity-0' : 'opacity-100'
                            }`}
                        >
                            <div className="relative rounded-full border-2 border-[#0B58C8]/45 bg-[#FAF6EE]/88 p-2 shadow-[0_10px_24px_rgba(11,88,200,0.22)] backdrop-blur-md">
                                <GraduateMascot size={74} variant="casual" />
                                <span
                                    className="pointer-events-none absolute -bottom-2 left-2.5 h-3.5 w-3.5 rounded-full border-2 border-[#0B58C8]/45 bg-[#FAF6EE]/92 shadow-sm"
                                    aria-hidden="true"
                                />
                                <span
                                    className="pointer-events-none absolute -bottom-4 left-0 h-2 w-2 rounded-full border border-[#0B58C8]/45 bg-[#FAF6EE]/92"
                                    aria-hidden="true"
                                />
                            </div>
                        </div>
                    </div>

                    <div
                        className={`mt-2 hidden items-center gap-2 transition-all duration-500 motion-reduce:inline-flex ${
                            opened ? 'translate-y-2 opacity-0' : 'opacity-100'
                        }`}
                    >
                        <div className="pixel-surface inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-semibold text-[#1B222C]">
                            <ThreePixelIcon name="mail-open" size={16} />
                            <span>Chạm vào bao thư để mở</span>
                        </div>
                    </div>
                </section>
            ) : (
                <div className="relative z-10 w-full max-w-[1040px] animate-[saltmarshEnter_0.55s_cubic-bezier(0.22,1,0.36,1)_both]">
                    <header className="pixel-surface mb-4 flex items-center justify-between px-4 py-2.5 sm:mb-5 sm:px-5">
                        <div className="flex items-center gap-2.5 sm:gap-3">
                            <img
                                src="/images/hcmus-logo.png"
                                alt={UI_COPY.sl}
                                className="h-8 w-auto object-contain"
                            />
                            <PixelCapOrnament />
                            <span className="font-serif text-[20px] font-normal tracking-normal text-[#1B222C] sm:text-[24px]">
                                {UI_COPY.ht}
                            </span>
                            <PixelSparkle delay="0.6s" />
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="hidden rounded-md bg-[#0B58C8]/10 px-2.5 py-1 text-[12px] font-semibold text-[#0B58C8] sm:inline">
                                {EVENT_INFO.dateLabel}
                            </span>
                            <PixelSpeakerButton playing={playing} onToggle={toggleAudio} />
                        </div>
                    </header>

                    <article className="pixel-card relative p-4 sm:p-8 lg:p-9">
                        <span
                            className="pointer-events-none absolute left-2 top-2 h-2 w-2 bg-[#D99B26]"
                            aria-hidden="true"
                        />
                        <span
                            className="pointer-events-none absolute right-2 top-2 h-2 w-2 bg-[#D99B26]"
                            aria-hidden="true"
                        />
                        <span
                            className="pointer-events-none absolute bottom-2 left-2 h-2 w-2 bg-[#D99B26]"
                            aria-hidden="true"
                        />
                        <span
                            className="pointer-events-none absolute bottom-2 right-2 h-2 w-2 bg-[#D99B26]"
                            aria-hidden="true"
                        />

                        <div className="grid items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
                            <div className="order-1 flex flex-col lg:order-2 lg:col-span-5">
                                <div className="pixel-surface flex h-full flex-col gap-3.5 p-3.5 sm:p-5">
                                    <div className="group relative h-44 w-full overflow-hidden rounded-[8px] border-2 border-[#0B58C8]/25 sm:h-52 lg:h-48">
                                        <img
                                            src="/images/campus.jpg"
                                            alt={EVENT_INFO.venueName}
                                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                                        />
                                    </div>

                                    <PixelDecCalendar />

                                    {isGroup ? (
                                        <div className="overflow-hidden rounded-[8px] border-2 border-[#0B58C8]/20 bg-[#FAF6EE]/68 p-2 backdrop-blur-sm">
                                            <img
                                                src="/mascots/archery-squad.webp"
                                                alt={guestName}
                                                className="h-auto w-full rounded-[6px] object-cover"
                                            />
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-between rounded-[8px] border-2 border-[#0B58C8]/20 bg-[#FAF6EE]/68 px-3.5 py-2.5 backdrop-blur-sm sm:px-4 sm:py-3">
                                            <div className="flex items-center gap-3 text-left">
                                                <img
                                                    src="/images/hcmus-logo.png"
                                                    alt={UI_COPY.sl}
                                                    className="h-10 w-auto shrink-0 object-contain"
                                                />
                                                <div>
                                                    <p className="text-[13px] font-bold text-[#0B58C8]">
                                                        {UI_COPY.gl}
                                                    </p>
                                                    <p className="mt-0.5 text-[14px] font-semibold text-[#1B222C]">
                                                        {UI_COPY.sl}
                                                    </p>
                                                    <p className="text-[12px] text-[#525D6D] sm:text-[13px]">
                                                        {EVENT_INFO.shortAddress}
                                                    </p>
                                                </div>
                                            </div>
                                            <GraduateMascot size={92} variant="gown" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="order-2 flex flex-col justify-between space-y-5 text-center lg:order-1 lg:col-span-7 lg:text-left">
                                <div className="space-y-3">
                                    <div className="inline-flex items-center gap-2 rounded-md border border-[#0B58C8]/25 bg-[#0B58C8]/8 px-3 py-1 text-[12px] font-semibold text-[#0B58C8] sm:text-[13px]">
                                        <PixelSparkle />
                                        <span>{UI_COPY.kk}</span>
                                    </div>

                                    <h1 className="font-serif text-[30px] leading-[1.08] font-semibold tracking-[-0.025em] text-balance text-[#1B222C] sm:text-[44px]">
                                        <BlurText
                                            text={`${UI_COPY.hp}${guestName}${UI_COPY.hs}`}
                                            delayMs={45}
                                        />
                                    </h1>

                                    <p className="mx-auto max-w-[54ch] text-[15px] leading-[1.65] text-[#525D6D] sm:text-[17px] lg:mx-0">
                                        {UI_COPY.lb.replace('Mình', selfPronoun)}
                                        <strong className="font-semibold text-[#1B222C]">
                                            {guestName}
                                        </strong>
                                        {UI_COPY.la}
                                    </p>
                                </div>

                                <ul className="divide-y divide-[#0B58C8]/15 border-y border-[#0B58C8]/18 text-left">
                                    <li className="flex items-center justify-between gap-4 py-3">
                                        <span className="inline-flex shrink-0 items-center gap-2.5 text-[14px] font-medium text-[#525D6D]">
                                            <ThreePixelIcon name="clock" size={18} />
                                            <span>{UI_COPY.tl}</span>
                                        </span>
                                        <span className="text-right text-[14px] font-semibold text-[#1B222C] tabular-nums sm:text-[15px]">
                                            {EVENT_INFO.timeRange} · {EVENT_INFO.dateLabel}
                                        </span>
                                    </li>
                                    <li className="flex items-center justify-between gap-4 py-3">
                                        <span className="inline-flex shrink-0 items-center gap-2.5 text-[14px] font-medium text-[#525D6D]">
                                            <ThreePixelIcon name="map-pin" size={18} />
                                            <span>{UI_COPY.pl}</span>
                                        </span>
                                        <span className="text-right text-[14px] font-semibold text-[#1B222C] sm:text-[15px]">
                                            {EVENT_INFO.shortVenue}
                                        </span>
                                    </li>
                                </ul>

                                <div className="flex items-center gap-2.5 rounded-[10px] border border-[#D99B26]/55 bg-[#FFF7E0]/75 px-3.5 py-2.5 text-left text-[13px] font-medium text-[#1B222C] backdrop-blur-sm">
                                    <ThreePixelIcon name="star-medal" size={18} />
                                    <span>{UI_COPY.tn}</span>
                                </div>

                                <ClayCountdown />

                                <div className="space-y-2.5">
                                    <div className="grid grid-cols-2 gap-3">
                                        <Magnet className="w-full">
                                            <a
                                                href={EVENT_INFO.mapsUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="pixel-btn-primary inline-flex min-h-[46px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-3 py-2.5 text-[14px] font-semibold sm:px-4 sm:text-[15px]"
                                            >
                                                <ThreePixelIcon name="navigation" size={18} />
                                                <span>{UI_COPY.db}</span>
                                            </a>
                                        </Magnet>

                                        <Magnet className="w-full">
                                            <a
                                                href={
                                                    isMobile
                                                        ? '/api/calendar'
                                                        : buildGoogleCalendarUrl()
                                                }
                                                onClick={handleCalendarClick}
                                                target={isMobile ? undefined : '_blank'}
                                                rel={isMobile ? undefined : 'noopener noreferrer'}
                                                className="pixel-btn-secondary inline-flex min-h-[46px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-3 py-2.5 text-[14px] font-semibold sm:px-4 sm:text-[15px]"
                                            >
                                                <ThreePixelIcon name="calendar" size={18} />
                                                <span>{UI_COPY.cb}</span>
                                            </a>
                                        </Magnet>
                                    </div>

                                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                        <a
                                            href={`tel:${phone}`}
                                            className="pixel-surface flex min-h-[44px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-2 text-[14px] font-semibold text-[#1B222C] transition hover:border-[#0B58C8] hover:text-[#0B58C8]"
                                        >
                                            <ThreePixelIcon name="phone" size={18} />
                                            <span>
                                                {UI_COPY.cp}
                                                {formattedPhone}
                                            </span>
                                        </a>

                                        <a
                                            href={EVENT_INFO.fbUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="pixel-surface flex min-h-[44px] w-full cursor-pointer touch-manipulation items-center justify-center gap-2 px-4 py-2 text-[14px] font-semibold text-[#1B222C] transition hover:border-[#0B58C8] hover:text-[#0B58C8]"
                                        >
                                            <ThreePixelIcon name="facebook" size={18} />
                                            <span>{UI_COPY.fb}</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6">
                            <ClayParkingDrawer />
                        </div>
                    </article>

                    <footer className="pixel-surface mt-4 flex items-center justify-between px-4 py-2.5 text-[12px] font-medium text-[#525D6D] sm:text-[13px]">
                        <span>
                            {UI_COPY.fp}
                            <strong className="font-semibold text-[#1B222C]">{guestName}</strong>
                            {UI_COPY.fd}
                        </span>
                        <span className="font-semibold text-[#0B58C8]">{UI_COPY.fpl}</span>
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
