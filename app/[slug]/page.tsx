import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { GraduationInvitation } from '@/components/graduation-invitation';
import { GUESTS, UI_COPY, getGuestBySlug } from '@/lib/guests';

export function generateStaticParams() {
    return GUESTS.map((guest) => ({ slug: guest.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const guest = getGuestBySlug(slug);
    if (!guest) {
        return { title: UI_COPY.nf };
    }
    const title = `${UI_COPY.eh}${guest.name}${UI_COPY.mt}`;
    const description = `${UI_COPY.md1}${guest.name}${UI_COPY.md2}`;
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url: `https://sunlit-quad.vercel.app/${guest.slug}`,
            siteName: UI_COPY.ht,
            locale: 'vi_VN',
            type: 'website',
            images: [
                {
                    url: '/images/campus.jpg',
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ['/images/campus.jpg'],
        },
    };
}

async function GuestContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const guest = getGuestBySlug(slug);
    if (!guest) {
        notFound();
    }
    return (
        <GraduationInvitation
            guestName={guest.name}
            isGroup={guest.isGroup}
            selfPronoun={guest.self}
        />
    );
}

export default function GuestInvitationPage({ params }: { params: Promise<{ slug: string }> }) {
    return (
        <Suspense fallback={<main className="min-h-svh" />}>
            <GuestContent params={params} />
        </Suspense>
    );
}
