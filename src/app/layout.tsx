import type { Metadata } from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { CursorGlow } from '@/components/cursor-glow';
import { PT_Sans } from 'next/font/google';

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://peoplefirst.studio'),
  title: {
    default: 'PeopleFirst | Human-Centric Web Development',
    template: '%s | PeopleFirst Studio',
  },
  description: 'Code with Empathy. PeopleFirst is a web development agency specializing in AI integration, UX audits, and high-performance web applications that prioritize people over pixels.',
  keywords: ['Web Development', 'AI Integration', 'UX Audit', 'Human-Centric Design', 'Next.js Agency'],
  authors: [{ name: 'PeopleFirst Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://peoplefirst.studio',
    siteName: 'PeopleFirst Studio',
    title: 'PeopleFirst | Human-Centric Web Development',
    description: 'Code with Empathy. Bespoke engineering meets soulful design.',
    images: [
      {
        url: 'https://picsum.photos/seed/peoplefirst-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'PeopleFirst Studio - Human-Centric Web Development',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PeopleFirst | Human-Centric Web Development',
    description: 'Bespoke engineering meets soulful design.',
    images: ['https://picsum.photos/seed/peoplefirst-og/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${ptSans.variable}`}>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent/30 selection:text-accent">
        <FirebaseClientProvider>
          <CursorGlow />
          {children}
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
