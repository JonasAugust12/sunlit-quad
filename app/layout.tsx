import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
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
    title: 'Thư Mời Tốt Nghiệp · 06/12/2026 | ĐH Khoa Học Tự Nhiên',
    description:
        'Thân mời bạn đến chung vui lễ tốt nghiệp lúc 10:30 – 12:00 ngày 06/12/2026 tại Trường ĐH Khoa học Tự nhiên - ĐHQG TP.HCM (227 Nguyễn Văn Cừ).',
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
