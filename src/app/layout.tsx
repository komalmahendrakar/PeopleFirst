import type {Metadata} from 'next';
import './globals.css';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { CursorGlow } from '@/components/cursor-glow';

export const metadata: Metadata = {
  title: 'PeopleFirst Studio | Human-Centric Web Development',
  description: 'Code with Empathy. PeopleFirst is a web development agency specializing in AI integration, UX audits, and high-performance web applications.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent/30 selection:text-accent">
        <FirebaseClientProvider>
          <CursorGlow />
          {children}
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
