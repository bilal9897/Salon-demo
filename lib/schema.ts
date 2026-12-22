import { BUSINESS_ENTITY, SITE_URL } from './site-config';
import { ARTIST_PROFILE, BRIDAL_PACKAGES, GALLERY_ITEMS, STUDIO_CATEGORY_CARDS } from './data';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

const fullUrl = (path: string) =>
  path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export function buildPostalAddressNode() {
  return {
    '@type': 'PostalAddress',
    streetAddress: `${BUSINESS_ENTITY.streetAddress}, ${BUSINESS_ENTITY.landmark}`,
    addressLocality: BUSINESS_ENTITY.locality,
    addressRegion: BUSINESS_ENTITY.region,
    postalCode: BUSINESS_ENTITY.postalCode,
    addressCountry: BUSINESS_ENTITY.country,
  };
}

export function buildGeoCoordinatesNode() {
  return {
    '@type': 'GeoCoordinates',
    latitude: BUSINESS_ENTITY.coordinates.latitude,
    longitude: BUSINESS_ENTITY.coordinates.longitude,
  };
}

export function buildOpeningHoursNode() {
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: BUSINESS_ENTITY.openingTime,
      closes: BUSINESS_ENTITY.closingTime,
    },
  ];
}

export function buildWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': BUSINESS_ENTITY.websiteId,
    url: SITE_URL,
    name: BUSINESS_ENTITY.fullName,
    description: `${BUSINESS_ENTITY.headline} ${BUSINESS_ENTITY.promise}`,
    inLanguage: 'en-IN',
    publisher: {
      '@id': BUSINESS_ENTITY.id,
    },
    creator: {
      '@type': 'Person',
      '@id': 'https://bilalsalmani.in/#person',
      name: 'Bilal Salmani',
      url: 'https://bilalsalmani.in',
    },
  };
}

export function buildSalonNode() {
  return {
    '@type': ['BeautySalon', 'HairSalon', 'LocalBusiness'],
    '@id': BUSINESS_ENTITY.id,
    name: BUSINESS_ENTITY.fullName,
    alternateName: BUSINESS_ENTITY.name,
    description: `${BUSINESS_ENTITY.headline} ${BUSINESS_ENTITY.promise} Serving ${BUSINESS_ENTITY.locality}, ${BUSINESS_ENTITY.region} since ${BUSINESS_ENTITY.established}.`,
    url: SITE_URL,
    telephone: BUSINESS_ENTITY.phone,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_ENTITY.phone,
        contactType: 'reservations',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        telephone: '+91-129-3666259',
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    foundingDate: BUSINESS_ENTITY.established,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI',
    logo: `${SITE_URL}${BUSINESS_ENTITY.logoPath}`,
    image: `${SITE_URL}${BUSINESS_ENTITY.defaultOgImage}`,
    hasMap: BUSINESS_ENTITY.mapsUrl,
    sameAs: [BUSINESS_ENTITY.instagramUrl, BUSINESS_ENTITY.mapsUrl],
    address: buildPostalAddressNode(),
    geo: buildGeoCoordinatesNode(),
    openingHoursSpecification: buildOpeningHoursNode(),
    areaServed: {
      '@type': 'City',
      name: 'Faridabad',
    },
  };
}

export function buildBreadcrumbListNode(crumbs: BreadcrumbCrumb[], idSuffix = 'breadcrumb') {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${fullUrl(crumbs[crumbs.length - 1]?.path || '/')}#${idSuffix}`,
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: fullUrl(crumb.path),
    })),
  };
}

export function buildWebPageNode({
  path,
  title,
  description,
  type = 'WebPage',
}: {
  path: string;
  title: string;
  description: string;
  type?: 'WebPage' | 'CollectionPage' | 'ProfilePage' | 'ContactPage';
}) {
  const url = fullUrl(path);
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': BUSINESS_ENTITY.websiteId },
    about: { '@id': BUSINESS_ENTITY.id },
  };
}

export function buildFaqPageNode(faqs: FaqEntry[], path: string) {
  const url = fullUrl(path);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

/**
 * Generates clean, deduplicated OfferCatalog across all 12 service categories & 2 Pre-Bridal packages
 * using accurate PriceSpecification for multi-tier wax/part options.
 */
export function buildServicesCatalogNode() {
  const offers: Record<string, unknown>[] = [];
  const seenIds = new Set<string>();

  for (const card of STUDIO_CATEGORY_CARDS) {
    const groups = card.subGroups
      ? card.subGroups.map((sg) => ({ label: sg.label, items: sg.items }))
      : [{ label: card.categoryLabel, items: card.items }];

    for (const grp of groups) {
      for (const item of grp.items) {
        if (seenIds.has(item.serviceId)) continue;
        seenIds.add(item.serviceId);

        if (item.waxVariants) {
          const tiers = [
            item.waxVariants.normal,
            item.waxVariants.white,
            item.waxVariants.rica,
          ];
          for (const tier of tiers) {
            offers.push({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `${item.name} (${tier.label})`,
                category: `${card.name} — ${grp.label}`,
              },
              price: tier.numericPrice,
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
            });
          }
        } else if (item.dualOptions) {
          for (const opt of item.dualOptions) {
            offers.push({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: `Korean Glass Gel Wax (${opt.label})`,
                category: `${card.name} — ${grp.label}`,
              },
              price: opt.numericPrice,
              priceCurrency: 'INR',
              availability: 'https://schema.org/InStock',
            });
          }
        } else {
          const svcDesc = [item.brandTag, item.steps].filter(Boolean).join(' · ') || card.name;
          const numericPrice = Number(item.price.replace(/[^\d]/g, '')) || 0;
          offers.push({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.name,
              description: svcDesc,
              category: `${card.name} — ${grp.label}`,
            },
            price: numericPrice,
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
          });
        }
      }
    }
  }

  for (const pkg of BRIDAL_PACKAGES) {
    offers.push({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: pkg.name,
        description: `Pre-bridal package including: ${pkg.includes.join(', ')}.`,
        category: 'Pre-Bridal Packages',
      },
      price: pkg.numericPrice,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
    });
  }

  return {
    '@type': 'OfferCatalog',
    '@id': `${SITE_URL}/services#catalog`,
    name: 'Apsara Salon Unisex & Academy Services & Pricing Menu',
    itemListElement: offers,
  };
}

export function buildHomeJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      buildWebPageNode({
        path: '/',
        title: 'Apsara Salon Unisex & Academy — Est. 1970 | Faridabad, Haryana',
        description:
          'Apsara Salon Unisex & Academy in NIT 5, Faridabad, Haryana (Est. 1970). Professional hair services, hair colour, skin & facial care, grooming, bridal makeup and academy.',
      }),
      buildBreadcrumbListNode([{ name: 'Home', path: '/' }]),
    ],
  };
}

export function buildServicesDirectoryJsonLd(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      {
        ...buildSalonNode(),
        hasOfferCatalog: buildServicesCatalogNode(),
      },
      buildWebPageNode({
        path: '/services',
        title: 'Services & Pricing Menu | Apsara Salon Unisex & Academy, Faridabad',
        description:
          'Transparent rate card for Hair Services, Hair Colour, Keratin & Nanoplastia, Hair Spa, Facials, Waxing, Bridal Makeup and Pre-Bridal Packages at NIT 5, Faridabad.',
        type: 'CollectionPage',
      }),
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Services & Pricing', path: '/services' },
      ]),
      buildFaqPageNode(faqs, '/services'),
    ],
  };
}

export function buildArtistJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      {
        ...buildWebPageNode({
          path: '/meet-the-artist',
          title: 'Meet the Artist | Apsara Salon Unisex & Academy, Faridabad',
          description:
            'Discover the professional hairdressing journey, technical training and industry experience behind Apsara Salon Unisex & Academy, established in 1970 in Faridabad.',
          type: 'ProfilePage',
        }),
        mainEntity: {
          '@id': BUSINESS_ENTITY.artistId,
        },
      },
      {
        '@type': 'Person',
        '@id': BUSINESS_ENTITY.artistId,
        ...(ARTIST_PROFILE.name ? { name: ARTIST_PROFILE.name } : {}),
        jobTitle: ARTIST_PROFILE.designation,
        description: ARTIST_PROFILE.landingSummary[0],
        worksFor: { '@id': BUSINESS_ENTITY.id },
        alumniOf: ARTIST_PROFILE.education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.institution,
        })),
        knowsAbout: ARTIST_PROFILE.expertise,
      },
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Meet the Artist', path: '/meet-the-artist' },
      ]),
    ],
  };
}

const VIDEO_DURATIONS_ISO: Record<string, string> = {
  '12': 'PT16S',
  '13': 'PT20S',
  '14': 'PT16S',
  '15': 'PT16S',
  '16': 'PT17S',
  '17': 'PT16S',
  '18': 'PT16S',
  '19': 'PT10S',
  '20': 'PT16S',
  '21': 'PT50S',
  '22': 'PT6S',
  '23': 'PT15S',
  '24': 'PT10S',
  '25': 'PT3S',
};

export function buildGalleryJsonLd() {
  const videoObjects = GALLERY_ITEMS.filter((i) => i.isVideo && i.videoUrl).map((item) => ({
    '@type': 'VideoObject',
    '@id': `${SITE_URL}/gallery#video-${item.id}`,
    name: item.title,
    description: item.desc,
    thumbnailUrl: `${SITE_URL}${item.image}`,
    contentUrl: `${SITE_URL}${item.videoUrl}`,
    uploadDate: Number(item.id) >= 21 ? '2026-12-21T00:00:00+05:30' : '2026-11-27T00:00:00+05:30',
    ...(VIDEO_DURATIONS_ISO[item.id] ? { duration: VIDEO_DURATIONS_ISO[item.id] } : {}),
    publisher: { '@id': BUSINESS_ENTITY.id },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      {
        '@type': ['CollectionPage', 'ImageGallery'],
        '@id': `${SITE_URL}/gallery#webpage`,
        url: `${SITE_URL}/gallery`,
        name: 'Lookbook & Style Gallery | Apsara Salon Unisex & Academy, Faridabad',
        description:
          'Explore studio lookbook photography and live video reels showcasing hair transformations, makeup, colour and grooming at Apsara Salon Unisex & Academy.',
        isPartOf: { '@id': BUSINESS_ENTITY.websiteId },
        publisher: { '@id': BUSINESS_ENTITY.id },
        hasPart: videoObjects.map((v) => ({ '@id': v['@id'] })),
      },
      ...videoObjects,
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Lookbook & Gallery', path: '/gallery' },
      ]),
    ],
  };
}

export function buildServiceLandingJsonLd({
  path,
  title,
  description,
  breadcrumbLabel,
  serviceName,
  serviceCategory,
  offers,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  serviceName: string;
  serviceCategory: string;
  offers: { name: string; price?: number; priceLabel?: string }[];
  faqs: FaqEntry[];
}) {
  const url = fullUrl(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebSiteNode(),
      buildSalonNode(),
      buildWebPageNode({ path, title, description }),
      buildBreadcrumbListNode([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: breadcrumbLabel, path },
      ]),
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: serviceName,
        serviceType: serviceCategory,
        description,
        provider: { '@id': BUSINESS_ENTITY.id },
        areaServed: {
          '@type': 'City',
          name: 'Faridabad',
        },
        offers: offers.map((o) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: o.name,
          },
          ...(typeof o.price === 'number'
            ? { price: o.price, priceCurrency: 'INR' }
            : {}),
          availability: 'https://schema.org/InStock',
        })),
      },
      ...(faqs.length > 0 ? [buildFaqPageNode(faqs, path)] : []),
    ],
  };
}
