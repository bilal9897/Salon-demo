import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://apsarasalon.in'),
  title: 'Apsara Salon Unisex & Academy — Est. 1970 | Faridabad, Haryana',
  description:
    'Apsara Salon Unisex & Academy in Faridabad, Haryana. Established in 1970. A Legacy of Beauty. A Tradition of Excellence. Professional Expertise. Personalised Care.',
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
    title: 'Apsara Salon Unisex & Academy — Est. 1970 | Faridabad, Haryana',
    description:
      'A Legacy of Beauty. A Tradition of Excellence. Look Beautiful, Feel Confident — Professional Expertise & Personalised Care since 1970.',
    url: 'https://apsarasalon.in',
    siteName: 'Apsara Salon Unisex & Academy',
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
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-background">
        {children}
      </body>
    </html>
  );
}
