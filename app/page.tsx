import type { Metadata } from 'next';
import HomeClient from '@/components/barbershop/HomeClient';
import { buildPageMetadata } from '@/lib/site-config';
import { buildHomeJsonLd } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'Apsara Salon | Unisex Salon & Academy in NIT 5, Faridabad',
  description:
    'Apsara Salon Unisex & Academy at 5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad 121001. Est. 1970. Hair, colour, keratin, facials & bridal makeup. Open daily 8:30 AM – 9:00 PM.',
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
