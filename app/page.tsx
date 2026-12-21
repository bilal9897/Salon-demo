import type { Metadata } from 'next';
import HomeClient from '@/components/barbershop/HomeClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildHomeJsonLd } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apsara Salon Unisex & Academy — Best Salon in NIT 5, Faridabad (Est. 1970)',
  description:
    'Apsara Salon Unisex & Academy at 5B/20, NIT 5, Sardar Kulbir Marg, Faridabad 121001. Est. 1970. Hair styling, colour, keratin, nanoplastia, facials, bridal makeup & academy.',
  path: '/',
});

export default function HomePage() {
  const jsonLd = buildHomeJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
