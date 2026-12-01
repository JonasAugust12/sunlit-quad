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
        fbUrl: string;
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
        fb: string;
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
            fb: string;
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
            fbUrl: raw.e.fb,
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
