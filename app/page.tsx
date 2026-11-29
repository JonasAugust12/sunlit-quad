import { GraduationInvitation } from '@/components/graduation-invitation';
import { UI_COPY } from '@/lib/guests';

export default function HomePage() {
    return <GraduationInvitation guestName={UI_COPY.dg} selfPronoun="Tòn" />;
}
