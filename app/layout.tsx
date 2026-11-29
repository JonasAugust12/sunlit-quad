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
    title: UI_COPY.rt,
    description: UI_COPY.rd,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="vi" className={`${chakraPetch.variable} ${vt323.variable} h-full antialiased`}>
            <body className="min-h-full font-sans">{children}</body>
        </html>
    );
}
