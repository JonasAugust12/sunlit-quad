export interface Guest {
    slug: string;
    name: string;
    isGroup?: boolean;
}

const PAYLOAD =
    'MxhPBlEIEBBdCgkUW0RDTxtRCBAQVILWwBdIKASUyLNFEEtPTBpbG0FXVVFaRVxRTgkMW0RDTxtRCBAQUw5MKb/YDQpXDh4QSRQQTltZShAFFB1VWFNfQUBBWwZBV1VRVvOQQ0M/CRgGBAUUGhBNHhYYThJbUkNPGBJbHV9ZDE5NWUoNT09TEH1TX0MhDhZKHkFVCBBDEAxDThAMEQYDWBBaUVxRQUBBWwZBV1VRY0VL19jtD1krCwwbFBBNHhYYThJbUkNPHRIfSlsUT0xDF0pZTVc78ZASbApOHFVIGE8GUQgQEFAKFhtbRENPG1EIEBBiCgcVFgMGH1U1W0pIFB5AQQJKEE9PUxBAWkMNQRQADQ1PWVMQXhAMQ04xEa7TA1UmS/OYWEERTVkTQR5XSRISUFkBBQMWSk9NVx0QChIUIQMDEAoMTwhfEksQRUFWQVscCwQbGxAcEhQNTltZSpPy+OISZFrX2OcPEUoeQVUIEEMQDENODgsSQUFVUVwSCBZBIxMDSh5BVQgQQxAMQ04FEA0NT1lTEF4QDENOBBRIJwSUyLdeEEtPTBpbG0FXVVFGQltYC05NWUoNT09TEFLTjMICQS0aoMEbGxBNHhYYThJbUkNPGRxcVxAaQ04PW1JDTxeSiJFcFi8DDx5KHkFVCBBDEAxDThUQBgtPWVMQXhAMQ04DmNLCA1Un8ZxcXkERTVkTQR5XSRISVkMaTk1ZSg1PT1MQUtOMwgJBPR0aTwhfEksQRUFWQVsdGggbXlFYWxRPTEMXSllNVxBa0Ym9QzkYusINTwhfEksQRUFWQVsADAwbFBAcEhQNTltZSgIDHVN6X/GWDQtDBERDFlcAEAoSFAsZDx5FAgMdUR4QEFhBVkFbCQ0FVTvxiVxRQRFNWRNBHldJEhJGRAwCBltEQ08bUQgQEFSC1sAXSDcflMi/XlUUHkBBAkoQT09TEFtbUw1OTVlKDU9PUxBVXxYoBaLTBkEQWVNJEkEUWUxDDQACAldfEhJcFFlMQxwFQzkdkoiTXRQeQEECShBPT1MQXVNfTgcJGAYET1lTEF4QDENOLBgBQyYdElxXEEtPTBpbG0FXVVFTVR9eAAEUCkpPTVcdEAoSFCuvwxdEQzkdtYIcEnsKAglVSCgElMi1RB4WIY3b2gdBQVVRVRIIFhceFBwVPg==';

const CONTACT_TOKEN = 'WFBeQkcHCQcOUg==';

const KEY = 'hcmus2026clay';

function decodeToken(token: string): string {
    const bin =
        typeof Buffer !== 'undefined'
            ? Buffer.from(token, 'base64')
            : Uint8Array.from(atob(token), (c) => c.charCodeAt(0));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
        out[i] = bin[i] ^ KEY.charCodeAt(i % KEY.length);
    }
    return new TextDecoder().decode(out);
}

function decodeGuests(): Guest[] {
    const parsed = JSON.parse(decodeToken(PAYLOAD)) as Array<{
        s: string;
        n: string;
        g?: boolean;
    }>;
    return parsed.map((item) => ({
        slug: item.s,
        name: item.n,
        isGroup: Boolean(item.g),
    }));
}

export function getContactPhone(): string {
    return decodeToken(CONTACT_TOKEN);
}

export const GUESTS: Guest[] = decodeGuests();

export const GUEST_MAP = new Map<string, Guest>(GUESTS.map((guest) => [guest.slug, guest]));

export function getGuestBySlug(slug: string): Guest | undefined {
    return GUEST_MAP.get(slug.toLowerCase());
}

export const EVENT_INFO = {
    title: 'Lễ Tốt Nghiệp · HCMUS 2026',
    timeRange: '10:30 – 12:00',
    dateLabel: 'Chủ Nhật, 06/12/2026',
    isoStart: '2026-12-06T10:30:00+07:00',
    isoEnd: '2026-12-06T12:00:00+07:00',
    venueName: 'Trường Đại học Khoa học Tự nhiên - ĐHQG TP.HCM',
    address: '227 Nguyễn Văn Cừ, Chợ Quán, Hồ Chí Minh, Việt Nam',
    mapsUrl:
        'https://www.google.com/maps/place/Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Khoa+h%E1%BB%8Dc+T%E1%BB%B1+nhi%C3%AAn+-+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+Qu%E1%BB%91c+gia+TP.HCM/@10.7628356,106.6824824,17z/data=!3m1!4b1!4m6!3m5!1s0x31752f1c06f4e1dd:0x43900f1d4539a3d!8m2!3d10.7628356!4d106.6824824!16s%2Fm%2F02r129r?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
    parking: [
        {
            name: 'TTTM Nowzone',
            note: 'Đối diện trường · 235 Nguyễn Văn Cừ, Cầu Ông Lãnh, TP.HCM',
            mapsUrl:
                'https://www.google.com/maps/place/NOWZONE+Fashion+Mall/@10.7637684,106.6800742,17z/data=!3m1!4b1!4m6!3m5!1s0x31752f194dae00e5:0x4b90c5d0bd96fe63!8m2!3d10.7637631!4d106.6826491!16s%2Fm%2F0glpxzh?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
        },
        {
            name: 'Trường THPT Chuyên Lê Hồng Phong',
            note: 'Bãi giữ xe sát bên trường',
            mapsUrl:
                'https://www.google.com/maps/place/Tr%C6%B0%E1%BB%9Dng+THPT+chuy%C3%AAn+L%C3%AA+H%E1%BB%93ng+Phong/@10.7638558,106.6791232,17z/data=!3m1!4b1!4m6!3m5!1s0x31752df3a79ac42d:0xdf0d6b3bb10223b2!8m2!3d10.7638505!4d106.6816981!16s%2Fm%2F027fqrl?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
        },
        {
            name: 'Trường Đại học Sư phạm TP.HCM',
            note: 'Có đường đi thông qua trường KHTN',
            mapsUrl:
                'https://www.google.com/maps/place/Tr%C6%B0%E1%BB%9Dng+%C4%90%E1%BA%A1i+h%E1%BB%8Dc+S%C6%B0+ph%E1%BA%A1m+Th%C3%A0nh+ph%E1%BB%91+H%E1%BB%93+Ch%C3%AD+Minh/@10.7613993,106.6796085,17z/data=!3m1!4b1!4m6!3m5!1s0x31752f1b91dddf0b:0x1ab004c91f448812!8m2!3d10.761394!4d106.6821834!16s%2Fm%2F02qqm8l?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
        },
    ],
} as const;
