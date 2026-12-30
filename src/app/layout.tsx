import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Cinzel, Cormorant_Garamond, Great_Vibes, Kantumruy_Pro, Playfair_Display } from 'next/font/google';
import { wedding } from '@/config/wedding';
import './globals.css';

const khmer = localFont({
  src: '../../public/fonts/KhmerHUYSAVY.ttf',
  variable: '--font-khmer',
  display: 'swap',
});

const kantumruy = Kantumruy_Pro({
  subsets: ['khmer', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-kantumruy',
});

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cinzel',
});

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
});

export const metadata: Metadata = {
  title: `${wedding.titleKm} ${wedding.groom.nameEn} & ${wedding.bride.nameEn}`,
  description: `${wedding.englishInvite[0]} ${wedding.date.weekdayEn} ${wedding.date.monthEn} ${wedding.date.day} ${wedding.date.year} ${wedding.date.timeEn}`,
  openGraph: {
    title: `${wedding.groom.nameEn} & ${wedding.bride.nameEn}`,
    description: wedding.venue.nameEn,
    images: [wedding.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="km">
      <body
        className={`${khmer.variable} ${kantumruy.variable} ${display.variable} ${playfair.variable} ${cinzel.variable} ${script.variable} font-display`}
      >
        {children}
      </body>
    </html>
  );
}
