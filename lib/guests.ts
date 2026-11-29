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
