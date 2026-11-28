import { EVENT_INFO } from '@/lib/guests';

export function GET() {
    const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//HCMUS//Graduation 2026//VI',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        'UID:hcmus-graduation-20261206@sunlit-quad',
        'DTSTAMP:20261128T170000Z',
        'DTSTART:20261206T033000Z',
        'DTEND:20261206T050000Z',
        `SUMMARY:${EVENT_INFO.title}`,
        `LOCATION:${EVENT_INFO.venueName}, ${EVENT_INFO.address}`,
        `DESCRIPTION:${EVENT_INFO.calendarDetails}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT60M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${EVENT_INFO.title}`,
        'END:VALARM',
        'END:VEVENT',
        'END:VCALENDAR',
    ].join('\r\n');

    return new Response(ics, {
        headers: {
            'Content-Type': 'text/calendar; charset=utf-8',
            'Content-Disposition': 'inline; filename="hcmus-2026.ics"',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
