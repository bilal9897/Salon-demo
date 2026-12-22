import type { Metadata } from 'next';
import Script from 'next/script';
import {
  Anton,
  Archivo_Black,
  Cinzel,
  Doto,
  JetBrains_Mono,
  Manrope,
  Playfair_Display,
} from 'next/font/google';
import './globals.css';
import { ANALYTICS_CONFIG, BUSINESS_ENTITY, SITE_LOCALE, SITE_URL } from '@/lib/site-config';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const archivoBlack = Archivo_Black({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const doto = Doto({
  subsets: ['latin'],
  variable: '--font-doto',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['italic'],
  weight: ['600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Apsara Salon | Unisex Salon & Academy in NIT 5, Faridabad',
  description:
    'Apsara Salon Unisex & Academy at 5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad 121001. Est. 1970. Open daily 8:30 AM – 9:00 PM including Tuesdays.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
  ...(ANALYTICS_CONFIG.gscVerification
    ? { verification: { google: ANALYTICS_CONFIG.gscVerification } }
    : {}),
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
      'A Legacy of Beauty. A Tradition of Excellence. Look Beautiful, Feel Confident — Professional Expertise & Personalised Care since 1970 in NIT 5, Faridabad.',
    url: SITE_URL,
    siteName: BUSINESS_ENTITY.fullName,
    images: [
      {
        url: BUSINESS_ENTITY.defaultOgImage,
        width: 1600,
        height: 840,
        type: 'image/jpeg',
        alt: 'Apsara Salon Unisex & Academy — Est. 1970, NIT 5, Faridabad',
      },
    ],
    locale: SITE_LOCALE,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apsara Salon Unisex & Academy — Est. 1970 | Faridabad, Haryana',
    description:
      'Hair styling, colour, keratin, facials, bridal makeup & academy at 5B/20, NIT 5, Faridabad.',
    images: [BUSINESS_ENTITY.defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = [
    anton.variable,
    archivoBlack.variable,
    manrope.variable,
    jetbrainsMono.variable,
    doto.variable,
    playfair.variable,
    cinzel.variable,
  ].join(' ');

  return (
    <html lang="en-IN" className={`dark scroll-smooth ${fontVars}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
        <link rel="icon" type="image/webp" sizes="192x192" href="/images/apsara-logo-icon.webp" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-background">
        {children}

        {ANALYTICS_CONFIG.gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_CONFIG.gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="apsara-ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ANALYTICS_CONFIG.gaMeasurementId}', { anonymize_ip: true });`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
