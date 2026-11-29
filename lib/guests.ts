export interface Guest {
    slug: string;
    name: string;
    isGroup?: boolean;
    self?: string;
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
        g: Array<{ s: string; n: string; r?: boolean; f?: string }>;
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
            self: item.f,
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
