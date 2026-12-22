import type { Metadata } from 'next';

const DEFAULT_PRODUCTION_DOMAIN = 'https://apsarasalon.com';
const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_PRODUCTION_DOMAIN).trim();
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_ENV = (process.env.NEXT_PUBLIC_SITE_ENV || 'demo').trim();
export const IS_PRODUCTION_URL = /^https?:\/\/(www\.)?apsarasalon\.com$/i.test(SITE_URL);

export const SITE_LOCALE = 'en_IN';

export const ANALYTICS_CONFIG = {
  gaMeasurementId: (process.env.NEXT_PUBLIC_GA_ID || '').trim(),
  gscVerification: (process.env.NEXT_PUBLIC_GSC_VERIFICATION || '').trim(),
};

export const BUSINESS_ENTITY = {
  id: `${SITE_URL}/#salon`,
  websiteId: `${SITE_URL}/#website`,
  artistId: `${SITE_URL}/#artist`,
  name: 'APSARA SALON',
  fullName: 'Apsara Salon Unisex & Academy',
  established: '1970',
  headline: 'A Legacy of Beauty. A Tradition of Excellence.',
  tagline: 'LOOK BEAUTIFUL • FEEL CONFIDENT',
  promise: 'Professional Expertise. Personalised Care.',
  streetAddress: '5B/20, NIT 5, Sardar Kulbir Marg',
  landmark: 'Near Banke Bihari Mandir',
  locality: 'Faridabad',
  region: 'Haryana',
  postalCode: '121001',
  country: 'IN',
  fullAddress: '5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad, Haryana, India — 121001',
  shortAddress: '5B/20, NIT 5, Sardar Kulbir Marg, Faridabad 121001',
  coordinates: {
    latitude: 28.401105,
    longitude: 77.303925,
  },
  placeId: 'ChIJiU8HqTTcDDkRNFQF4yl9MsU',
  phone: '+91 9911011193',
  phoneHref: 'tel:+919911011193',
  landline: '0129 3666259',
  landlineHref: 'tel:01293666259',
  whatsappNumber: '919911011193',
  whatsappUrl: 'https://wa.me/919911011193',
  instagramHandle: '@apsarasalon_faridabad',
  instagramUrl: 'https://www.instagram.com/apsarasalon_faridabad/',
  mapsUrl:
    'https://www.google.com/maps/place/apsara+salon+unisex+delhi+faridabad/data=!4m2!3m1!1s0x390cdc34a9074f89:0xc5327d29e3055434',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=28.401105,77.303925+(Apsara+Salon+Unisex+%26+Academy)&z=16&output=embed',
  reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJiU8HqTTcDDkRNFQF4yl9MsU',
  openingTime: '08:30',
  closingTime: '21:00',
  hoursDisplay: 'Open Daily: 8:30 AM – 9:00 PM (Mon – Sun)',
  logoPath: '/images/apsara-logo-full.webp',
  defaultOgImage: '/images/apsara-og-share.jpg',
  lastContentUpdate: '2026-12-22',
} as const;

export interface IstOpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

/**
 * Evaluates live salon open/closed status using Asia/Kolkata (IST) local clock.
 * Confirmed salon schedule: Daily 8:30 AM – 9:00 PM (Monday–Sunday, including Tuesdays).
 */
export function getSalonOpenStatusIST(now: Date = new Date()): IstOpenStatus {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
    });
    const parts = formatter.formatToParts(now);
    const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
    const minPart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const minutes = hourPart * 60 + minPart;

    const openMinutes = 8 * 60 + 30; // 08:30 IST
    const closeMinutes = 21 * 60; // 21:00 IST
    const isOpen = minutes >= openMinutes && minutes < closeMinutes;

    return isOpen
      ? {
          isOpen: true,
          label: 'Open Now (IST)',
          detail: 'Open · Closes 9:00 PM IST',
        }
      : {
          isOpen: false,
          label: 'Closed Now (IST)',
          detail: 'Opens Daily 8:30 AM IST',
        };
  } catch {
    return {
      isOpen: true,
      label: 'Daily 8:30 AM – 9:00 PM',
      detail: '8:30 AM – 9:00 PM IST',
    };
  }
}

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogAlt?: string;
  type?: 'website' | 'profile';
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = BUSINESS_ENTITY.defaultOgImage,
  ogAlt = BUSINESS_ENTITY.fullName,
  type = 'website',
}: PageMetaInput): Metadata {
  const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: BUSINESS_ENTITY.fullName,
      images: [
        ogImage === BUSINESS_ENTITY.defaultOgImage
          ? {
              url: ogImage,
              width: 1600,
              height: 840,
              type: 'image/jpeg',
              alt: ogAlt,
            }
          : {
              url: ogImage,
              alt: ogAlt,
            },
      ],
      locale: SITE_LOCALE,
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
