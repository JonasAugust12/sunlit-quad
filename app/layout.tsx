import type { Metadata } from 'next';
import { Chakra_Petch, VT323 } from 'next/font/google';
import { UI_COPY } from '@/lib/guests';
import './globals.css';

const chakraPetch = Chakra_Petch({
    variable: '--font-sans',
    subsets: ['latin', 'vietnamese'],
    weight: ['400', '500', '600', '700'],
});

const vt323 = VT323({
    variable: '--font-display',
    subsets: ['latin', 'vietnamese'],
    weight: '400',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://sunlit-quad.vercel.app'),
    title: UI_COPY.rt,
    description: UI_COPY.rd,
    icons: {
        icon: '/icon.png',
        shortcut: '/icon.png',
        apple: '/icon.png',
    },
    openGraph: {
        title: UI_COPY.rt,
        description: UI_COPY.rd,
        url: 'https://sunlit-quad.vercel.app',
        siteName: UI_COPY.ht,
        locale: 'vi_VN',
        type: 'website',
        images: [
            {
                url: '/images/campus.jpg',
                width: 1200,
                height: 630,
                alt: UI_COPY.rt,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: UI_COPY.rt,
        description: UI_COPY.rd,
        images: ['/images/campus.jpg'],
    },
    facebook: {
        appId: '966242223397117',
    },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="vi" className={`${chakraPetch.variable} ${vt323.variable} h-full antialiased`}>
            <body className="min-h-full font-sans">{children}</body>
        </html>
    );
}
