export interface Guest {
    slug: string;
    name: string;
    isGroup?: boolean;
}

export interface ParkingSpot {
    name: string;
    note: string;
    image: string;
    mapsUrl: string;
}

export interface SiteBundle {
    phone: string;
    guests: Guest[];
    event: {
        title: string;
        timeRange: string;
        dateLabel: string;
        isoStart: string;
        isoEnd: string;
        venueName: string;
        shortVenue: string;
        address: string;
        shortAddress: string;
        mapsUrl: string;
        calendarDetails: string;
        parking: ParkingSpot[];
    };
    copy: {
        dg: string;
        ee: string;
        eh: string;
        ehi: string;
        ob: string;
        ht: string;
        kk: string;
        hp: string;
        hs: string;
        lb: string;
        la: string;
        tl: string;
        pl: string;
        db: string;
        cb: string;
        cp: string;
        pt: string;
        pm: string;
        fp: string;
        fd: string;
        fpl: string;
        gl: string;
        sl: string;
        cu: readonly [string, string, string, string];
        ct: string;
        ce: string;
        cv: string;
        ci: string;
        cb1: string;
        mt: string;
        md1: string;
        md2: string;
        rt: string;
        rd: string;
        nf: string;
    };
}

const PAYLOAD =
    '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';

const KEY = 'sunlitquad2026';

function decodeBundle(): SiteBundle {
    const bin =
        typeof Buffer !== 'undefined'
            ? Buffer.from(PAYLOAD, 'base64')
            : Uint8Array.from(atob(PAYLOAD), (c) => c.charCodeAt(0));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        out[i] = bin[i] ^ KEY.charCodeAt(i % KEY.length);
    }
    const raw = JSON.parse(new TextDecoder().decode(out)) as {
        p: string;
        g: Array<{ s: string; n: string; r?: boolean }>;
        e: {
            t: string;
            tr: string;
            dl: string;
            is: string;
            ie: string;
            vn: string;
            sv: string;
            ad: string;
            sa: string;
            mu: string;
            cd: string;
            pk: Array<{ n: string; d: string; i: string; u: string }>;
        };
        c: SiteBundle['copy'];
    };

    return {
        phone: raw.p,
        guests: raw.g.map((item) => ({
            slug: item.s,
            name: item.n,
            isGroup: Boolean(item.r),
        })),
        event: {
            title: raw.e.t,
            timeRange: raw.e.tr,
            dateLabel: raw.e.dl,
            isoStart: raw.e.is,
            isoEnd: raw.e.ie,
            venueName: raw.e.vn,
            shortVenue: raw.e.sv,
            address: raw.e.ad,
            shortAddress: raw.e.sa,
            mapsUrl: raw.e.mu,
            calendarDetails: raw.e.cd,
            parking: raw.e.pk.map((spot) => ({
                name: spot.n,
                note: spot.d,
                image: spot.i,
                mapsUrl: spot.u,
            })),
        },
        copy: raw.c,
    };
}

export const SITE_DATA = decodeBundle();
export const GUESTS = SITE_DATA.guests;
export const EVENT_INFO = SITE_DATA.event;
export const UI_COPY = SITE_DATA.copy;

const GUEST_MAP = new Map<string, Guest>(GUESTS.map((guest) => [guest.slug, guest]));

export function getGuestBySlug(slug: string): Guest | undefined {
    return GUEST_MAP.get(slug.toLowerCase());
}

export function getContactPhone(): string {
    return SITE_DATA.phone;
}
