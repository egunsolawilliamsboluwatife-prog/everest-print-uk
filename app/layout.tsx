import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Everest Print UK | Bespoke 3D & LED Shop Signage Specialists',
  description: 'Handcrafted premium 3D illuminated letters, LED lightboxes, and shopfront landmarks. Designed, manufactured, and installed across the UK. Headed by Srush Karimi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-neutral-950 text-neutral-100 selection:bg-amber-500/30 selection:text-amber-100 min-h-screen flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
