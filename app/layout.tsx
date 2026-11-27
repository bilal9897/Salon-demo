import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://apsarasalon.in'),
  title: 'APSARA SALON — Luxury Hair & Beauty Studio',
  description: 'A modern luxury approach to hair styling, precision cuts, and beauty sculpting. Book your appointment at Apsara Salon.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/apsara-logo-icon.webp', type: 'image/webp' },
      { url: '/favicon.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'APSARA SALON — Luxury Hair & Beauty Studio',
    description: 'A modern luxury approach to hair styling, precision cuts, and beauty sculpting.',
    url: 'https://apsarasalon.in',
    siteName: 'APSARA SALON',
    images: [
      {
        url: '/images/apsara-logo-full.webp',
        width: 1200,
        height: 630,
        alt: 'Apsara Salon',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/webp" sizes="192x192" href="/images/apsara-logo-icon.webp" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://barbershoptemplatepd.lovable.app" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-background">
        {children}
      </body>
    </html>
  );
}
