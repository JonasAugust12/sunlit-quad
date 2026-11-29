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
        tn: string;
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
