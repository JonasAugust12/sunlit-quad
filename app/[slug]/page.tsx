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
    return {
        title: `${UI_COPY.eh}${guest.name}${UI_COPY.mt}`,
        description: `${UI_COPY.md1}${guest.name}${UI_COPY.md2}`,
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
