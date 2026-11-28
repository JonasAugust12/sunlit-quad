import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GraduationInvitation } from '@/components/graduation-invitation';
import { GUESTS, getGuestBySlug } from '@/lib/guests';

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
        return { title: 'Thư Mời Tốt Nghiệp · 06/12/2026' };
    }
    return {
        title: `Thư mời tốt nghiệp gửi ${guest.name} | HCMUS 2026`,
        description: `Thân mời ${guest.name} đến chung vui lễ tốt nghiệp lúc 10:30 – 12:00 ngày 06/12/2026 tại Trường ĐH Khoa học Tự nhiên (227 Nguyễn Văn Cừ).`,
    };
}

export default async function GuestInvitationPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const guest = getGuestBySlug(slug);
    if (!guest) {
        notFound();
    }
    return <GraduationInvitation guestName={guest.name} isGroup={guest.isGroup} />;
}
