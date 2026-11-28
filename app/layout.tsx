import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import { UI_COPY } from '@/lib/guests';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
    variable: '--font-sans',
    subsets: ['latin', 'vietnamese'],
    weight: ['400', '500', '600', '700'],
});

const fraunces = Fraunces({
    variable: '--font-display',
    subsets: ['latin', 'vietnamese'],
    weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
    title: UI_COPY.rt,
    description: UI_COPY.rd,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html
            lang="vi"
            className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
        >
            <body className="min-h-full font-sans">{children}</body>
        </html>
    );
}
