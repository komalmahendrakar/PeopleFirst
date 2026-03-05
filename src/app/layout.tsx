import type { Metadata } from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Space_Grotesk, Playfair_Display, Caveat, Inter } from 'next/font/google';
import { RealityProvider } from '@/components/reality-context';
import { KonamiCode } from '@/components/konami-code';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-playfair',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://peoplefirst.studio'),
  title: {
    default: 'PeopleFirst | Cyber-Empathy Studio',
    template: '%s | PeopleFirst Studio',
  },
  description: 'Digital Architecture: Level Up Your Presence. Bespoke engineering meets Cyberpunk design at PeopleFirst.',
  keywords: ['Web Development', 'AI Integration', 'UX Audit', 'Cyberpunk Design', 'Next.js Agency'],
  authors: [{ name: 'PeopleFirst Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://peoplefirst.studio',
    siteName: 'PeopleFirst Studio',
    title: 'PeopleFirst | Cyber-Empathy Studio',
    description: 'Digital Architecture: Level Up Your Presence.',
    images: [
      {
        url: 'https://picsum.photos/seed/cyber-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'PeopleFirst Studio - Cyber-Empathy Studio',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${playfair.variable} ${caveat.variable} ${inter.variable}`}>
      <body className="font-body antialiased bg-background text-foreground selection:bg-cyber-cyan selection:text-black">
        <FirebaseClientProvider>
          <RealityProvider>
            <KonamiCode />
            {children}
          </RealityProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
