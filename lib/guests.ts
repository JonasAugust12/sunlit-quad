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
        sh: string;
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
