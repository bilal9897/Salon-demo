import { STUDIO_CATEGORY_CARDS, BRIDAL_PACKAGES } from './data';
import { FaqEntry } from './schema';

export const SERVICES_DIRECTORY_FAQS: FaqEntry[] = [
  {
    q: 'Are you open on Tuesdays and what are your opening hours?',
    a: 'Yes. Apsara Salon Unisex & Academy is open daily from 8:30 AM to 9:00 PM (Monday to Sunday, including Tuesdays). Walk-ins and advance WhatsApp reservations are both welcome.',
  },
  {
    q: 'Which professional hair and skincare brands are used on your rate card?',
    a: 'Our services incorporate recognised salon lines listed on our official rate card, including Wella, L’Oréal, Lisap, O3+, Kanpaki, Lotus, Ozone, Astaberry Professional, R.A, and VLCC.',
  },
  {
    q: 'Do you offer Keratin, Nanoplastia, Hair Botox and Smoothing?',
    a: 'Yes. We offer Keratin (₹3000), Brazilian (₹3500), Botox (₹3500), Nano plastia (₹4000), Collagen (₹5000), Enzimotherapy (₹6000), plus Rebounding and Smoothning following an in-chair hair assessment.',
  },
  {
    q: 'What is included in your Pre-Bridal Packages?',
    a: 'We offer two structured packages: Pre-Bridal Packages (₹15999, 12 inclusions) and Pre-Bridal 2 Packages (₹20999, 13 inclusions including Crystal Manicure/Pedicure and Hair botox). Personalised consultations help finalise skin and makeup preferences.',
  },
];

export const ACADEMY_FAQS: FaqEntry[] = [
  {
    q: 'How can I enquire about batch dates, course fees and duration at Apsara Salon Academy?',
    a: 'Course curriculum breakdowns, batch schedules, fee structures and certification details are provided directly upon enquiry via WhatsApp (+91 9911011193), phone, or an in-person counselling visit at 5B/20, NIT 5, Faridabad.',
  },
  {
    q: 'Who mentors students at Apsara Salon Unisex & Academy?',
    a: 'Guidance is backed by three generations of salon heritage since 1970 and our lead Hair Artist & Technical Trainer, whose career since 2013 includes training with Looks Academy, L’Oréal Academy, Lisap and Senior Trainer experience at Wella Professionals.',
  },
  {
    q: 'Where is the academy located and when can prospective students visit?',
    a: 'Visits and counselling take place daily between 8:30 AM and 9:00 PM at 5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad, Haryana — 121001.',
  },
];

export const CONTACT_FAQS: FaqEntry[] = [
  {
    q: 'Where is Apsara Salon Unisex & Academy located in Faridabad?',
    a: 'Our studio is located at 5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad, Haryana, India — 121001.',
  },
  {
    q: 'What are Apsara Salon’s opening hours and is the salon open on Tuesdays?',
    a: 'Yes. Apsara Salon Unisex & Academy is open daily from 8:30 AM to 9:00 PM IST, Monday through Sunday, including Tuesdays.',
  },
  {
    q: 'How do I book an appointment or contact the salon desk directly?',
    a: 'Call +91 9911011193 or landline 0129 3666259, message us via WhatsApp, or visit 5B/20, NIT 5, Faridabad during daily studio hours.',
  },
];

export interface ServiceLandingItem {
  name: string;
  priceText: string;
  numericPrice?: number;
  serviceId: string;
  meta?: string;
}

export interface ServiceLandingSection {
  heading: string;
  items: ServiceLandingItem[];
}

export interface ServiceLandingConfig {
  slug: string;
  path: string;
  breadcrumb: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  serviceType: string;
  defaultBookingServiceId: string;
  pricingNote: string;
  sessionEstimate: string;
  suitableFor: string;
  appointmentExpectation: string;
  aftercare: string;
  sections: ServiceLandingSection[];
  highlights: string[];
  photos: { src: string; alt: string }[];
  faqs: FaqEntry[];
  related: { href: string; label: string; desc: string }[];
}

function fromCategoryCard(cardId: string): ServiceLandingSection[] {
  const card = STUDIO_CATEGORY_CARDS.find((c) => c.id === cardId);
  if (!card) return [];

  if (card.subGroups && card.subGroups.length > 0) {
    return card.subGroups.map((sg) => ({
      heading: sg.label,
      items: sg.items.map((item) => {
        if (item.waxVariants) {
          return {
            name: item.name,
            priceText: `${item.waxVariants.normal.price} / ${item.waxVariants.white.price} / ${item.waxVariants.rica.price}`,
            numericPrice: item.waxVariants.normal.numericPrice,
            serviceId: `${item.serviceId}-normal`,
            meta: 'Normal / White / Rica Wax',
          };
        }
        if (item.dualOptions) {
          return {
            name: item.name,
            priceText: item.dualOptions.map((o) => `${o.label} ${o.price}`).join(' / '),
            numericPrice: item.dualOptions[0].numericPrice,
            serviceId: `${item.serviceId}-${item.dualOptions[0].id}`,
          };
        }
        return {
          name: item.name,
          priceText: item.price,
          numericPrice: Number(item.price.replace(/[^\d]/g, '')) || undefined,
          serviceId: item.serviceId,
          meta: [item.brandTag, item.steps].filter(Boolean).join(' · ') || undefined,
        };
      }),
    }));
  }

  return [
    {
      heading: card.name,
      items: card.items.map((item) => ({
        name: item.name,
        priceText: item.price,
        numericPrice: Number(item.price.replace(/[^\d]/g, '')) || undefined,
        serviceId: item.serviceId,
        meta: [item.brandTag, item.steps].filter(Boolean).join(' · ') || undefined,
      })),
    },
  ];
}

export const SERVICE_LANDING_PAGES: Record<string, ServiceLandingConfig> = {
  'hair-colour': {
    slug: 'hair-colour',
    path: '/services/hair-colour',
    breadcrumb: 'Hair Colour',
    eyebrow: 'HAIR COLORING STUDIO • NIT 5, FARIDABAD',
    h1: 'Hair Colour, Balayage & Highlights in Faridabad.',
    metaTitle: 'Hair Colour, Balayage & Highlights in Faridabad | Apsara Salon',
    metaDescription:
      'Root touch-ups (Wella / L’Oréal & No Ammonia), Global Hair Color, Ombre, Balayage, Highlights and Air Touch Technique at Apsara Salon NIT 5, Faridabad.',
    intro:
      'Explore transparent studio pricing for ammonia-free root touch-ups, dimensional highlights, global hair colour, ombre, balayage and Air Touch Technique at Apsara Salon Unisex & Academy in NIT 5, Faridabad — guided by technical colour education since 2013.',
    serviceType: 'Hair Coloring Services',
    defaultBookingServiceId: 'global-hair-color',
    pricingNote: 'Menu rates listed represent studio starting rates; final quote is confirmed after an in-chair consultation assessing hair length, density and previous colour history.',
    sessionEstimate: 'Typically ~90 minutes onwards (varies by technique such as root touch-up vs full-head highlights or Air Touch)',
    suitableFor: 'Clients seeking grey coverage (including no-ammonia root touch-ups), subtle dimension, Balayage, Ombre or full global shade transformations for men and women.',
    appointmentExpectation: 'Every session starts with an in-chair hair and scalp check, shade selection against undertones, careful pigment application and a styled blow-dry finish.',
    aftercare: 'Use colour-safe mild shampoo and conditioner, avoid excessive hot-water washes, and schedule periodic hair spa conditioning to help preserve shine and tone.',
    sections: fromCategoryCard('card-hair-coloring'),
    highlights: [
      'Root Touchup with Wella / L’Oréal and No-Ammonia options',
      'Balayage, Ombre, Full Head Highlights and Air Touch Technique',
      'In-chair hair texture and tone consultation before colour application',
      'Led by technical training background with Looks, L’Oréal & Wella Professionals',
    ],
    photos: [
      {
        src: '/images/gallery/before-after/02-after.webp',
        alt: 'After dimensional highlights and soft wave styling at Apsara Salon NIT 5, Faridabad',
      },
      {
        src: '/images/gallery/before-after/03-after.webp',
        alt: 'Blended ash-caramel balayage hair colour transformation at Apsara Salon Faridabad',
      },
      {
        src: '/images/gallery/before-after/04-after.webp',
        alt: 'Warm honey-caramel highlights and curls at Apsara Salon Unisex & Academy',
      },
    ],
    faqs: [
      {
        q: 'What is the starting price for hair colouring at Apsara Salon NIT 5?',
        a: 'Highlights Per Streak start at ₹200, Root Touchup (Wella / L’Oréal) is ₹800, Root Touchup (No Ammonia) is ₹900, Global Hair Color and Ombre start at ₹3000, Balayage and Full Head Highlights at ₹3500, and Air Touch Technique at ₹4500.',
      },
      {
        q: 'Do you offer ammonia-free hair colour options?',
        a: 'Yes. We offer Root Touchup (No Ammonia) at ₹900 alongside Wella / L’Oréal root touch-up services and multi-tonal colour work.',
      },
      {
        q: 'Should I book a colour consultation before Balayage or Air Touch?',
        a: 'Yes. Walk-ins and prior WhatsApp consultations help assess existing hair colour history, porosity and desired shade before service.',
      },
    ],
    related: [
      { href: '/services/keratin', label: 'Keratin & Protein Treatments', desc: 'Keratin, Brazilian, Botox & texture smoothing' },
      { href: '/services/hair-spa', label: 'Hair Spa & Head Massage', desc: 'Power Dose, System Professional & Plex care' },
      { href: '/services/haircut-and-styling', label: 'Haircut & Styling', desc: 'Haircuts, blow-dry washes and styling' },
    ],
  },
  'haircut-and-styling': {
    slug: 'haircut-and-styling',
    path: '/services/haircut-and-styling',
    breadcrumb: 'Haircut & Styling',
    eyebrow: 'PRECISION CUTS & STYLING • FARIDABAD',
    h1: 'Haircut, Blow Dry & Hairstyling in NIT 5, Faridabad.',
    metaTitle: 'Haircut & Styling in NIT 5, Faridabad | Apsara Salon Unisex & Academy',
    metaDescription:
      'Men & women haircuts from ₹200, Bob Cut & Blow Dryer ₹350, Wash & Blow Dry ₹500, Ironing, Tong Curls & Hairstyling at Apsara Salon NIT 5, Faridabad.',
    intro:
      'Rooted in over five decades of family hairdressing craft since 1970, Apsara Salon offers precision haircuts, blow-dry styling, ironing, tong curls and dedicated hair washes for men and women at 5B/20, NIT 5, Faridabad.',
    serviceType: 'Haircut and Styling Services',
    defaultBookingServiceId: 'hair-cut',
    pricingNote: 'Fixed studio menu pricing is displayed per service option; consultation confirms styling preferences before starting.',
    sessionEstimate: 'Typically ~30 to 45 minutes depending on wash, blow-dry or event styling selection',
    suitableFor: 'Men and women looking for everyday precision haircuts, bob cuts, sleek blow-dries, soft tong curls or occasion hairstyling in NIT 5.',
    appointmentExpectation: 'Includes brief shape and lifestyle consultation, tailored sectioning and scissor/fade work, followed by blow-dry or iron/tong finishing as selected.',
    aftercare: 'Keep heat-styled looks lasting longer with minimal humidity exposure, and maintain haircut structure with regular trims every 4–6 weeks.',
    sections: fromCategoryCard('card-hair-services'),
    highlights: [
      'Unisex salon floor serving men and women with dedicated styling sections',
      'Clean transparent pricing from ₹200 for haircuts and washes',
      'Occasion ironing, tong curls and complete hairstyling',
      'Open daily from 8:30 AM to 9:00 PM including Tuesdays',
    ],
    photos: [
      {
        src: '/images/gallery/gallery-scissors.webp',
        alt: 'Precision scissor haircut and styling craft at Apsara Salon',
      },
      {
        src: '/videos/posters/salon-reel-12-poster.webp',
        alt: 'Blowout curls and textured hairstyling finish at Apsara Salon Faridabad',
      },
      {
        src: '/images/gallery/gallery-fade.webp',
        alt: 'Precision fade and modern haircut grooming in NIT 5, Faridabad',
      },
    ],
    faqs: [
      {
        q: 'How much does a haircut cost at Apsara Salon Faridabad?',
        a: 'A standard Hair cut is ₹200, Hair Cut and Blow dryer or Bob Cut and Blow dryer is ₹350, and Haircut and Blow dryer & Wash is ₹500.',
      },
      {
        q: 'Do you cater to both men and women?',
        a: 'Yes. Apsara Salon Unisex & Academy offers dedicated services for men and women across haircuts, styling, colour, skin and beauty care.',
      },
      {
        q: 'Can I walk in for a haircut without an appointment?',
        a: 'Yes, walk-ins are welcome daily between 8:30 AM and 9:00 PM, or you can reserve your preferred slot via WhatsApp or call.',
      },
    ],
    related: [
      { href: '/services/hair-colour', label: 'Hair Colour & Balayage', desc: 'Root touch-ups, highlights & global colour' },
      { href: '/services/hair-spa', label: 'Hair Spa & Massage', desc: 'Relaxing scalp oil massage & salon hair spas' },
      { href: '/services/keratin', label: 'Keratin & Texture Services', desc: 'Keratin, Smoothning, Botox & Kera Shine' },
    ],
  },
  keratin: {
    slug: 'keratin',
    path: '/services/keratin',
    breadcrumb: 'Keratin & Smoothing',
    eyebrow: 'SMOOTHING & PROTEIN CARE • FARIDABAD',
    h1: 'Keratin, Hair Botox & Smoothing in Faridabad.',
    metaTitle: 'Keratin Treatment, Hair Botox & Smoothing in Faridabad | Apsara Salon',
    metaDescription:
      'Keratin (₹3000), Brazilian (₹3500), Hair Botox (₹3500), Rebounding, Smoothning, Keratherapy & Kera Shine at Apsara Salon NIT 5, Faridabad.',
    intro:
      'Manage frizz and restore smooth shine with our studio menu of Hair Protein Treatments (Keratin, Brazilian, Botox) and Hair Texture Services (Rebounding, Smoothning, Keratherapy, Kera Shine, Collagen Therapy) in NIT 5, Faridabad.',
    serviceType: 'Keratin and Hair Smoothing Treatments',
    defaultBookingServiceId: 'keratin-treatment',
    pricingNote: 'Listed menu prices represent starting studio rates; final quote is confirmed after checking hair length, volume and past chemical history.',
    sessionEstimate: 'Extended salon session (~2 to 2.5+ hours depending on hair length, density and chosen formula)',
    suitableFor: 'Clients dealing with frizz, humid-weather puffiness or unmanageable waves who want smoother, easier-to-style hair.',
    appointmentExpectation: 'Our hair artist examines hair elasticity and prior treatments first, clarifies expectations between smoothing vs straightness, applies protein care carefully and finishes with sleek sealing.',
    aftercare: 'Follow your stylist’s guidance on wash intervals and use a gentle, treatment-friendly shampoo & mask to maintain smoothness.',
    sections: [
      ...fromCategoryCard('card-hair-protein'),
      ...fromCategoryCard('card-hair-texture'),
    ],
    highlights: [
      'Complete transparent rate card across Protein and Texture services',
      'Consultation-led selection between Keratin, Botox, Nanoplastia or Smoothning',
      'Experienced handling for colour-treated or frizz-prone hair types',
      'Follow-up Treatment Shampoo & Mask services available in-studio',
    ],
    photos: [
      {
        src: '/images/gallery/before-after/01-after.webp',
        alt: 'Sleek glossy hair smoothing transformation result at Apsara Salon NIT 5 Faridabad',
      },
      {
        src: '/images/gallery/before-after/05-after.webp',
        alt: 'Smooth U-cut straightening and protein finish at Apsara Salon Faridabad',
      },
      {
        src: '/images/gallery/before-after/06-after.webp',
        alt: 'Silk protein frizz-control hair result at Apsara Salon NIT 5',
      },
    ],
    faqs: [
      {
        q: 'What is the price of Keratin and Hair Botox at Apsara Salon?',
        a: 'Keratin starts at ₹3000, Brazilian protein treatment at ₹3500, and Hair Botox at ₹3500. Texture services include Rebounding (₹3000), Smoothning (₹3500), Keratherapy (₹4500), Kera Shine (₹5500), and Collagen Therapy (₹6500).',
      },
      {
        q: 'How do I choose between Keratin, Hair Botox and Smoothning?',
        a: 'Our senior hair artist inspects your hair elasticity, previous chemical history and desired sleekness in-chair before recommending the most suitable protein or texture option.',
      },
    ],
    related: [
      { href: '/services/nanoplastia', label: 'Nanoplastia & Enzimotherapy', desc: 'Advanced smoothing protein & collagen care' },
      { href: '/services/hair-spa', label: 'Hair Spa & Plex Treatments', desc: 'Post-treatment maintenance & cuticle nourishment' },
      { href: '/services/hair-colour', label: 'Hair Colour Studio', desc: 'Root touch-ups, balayage & global shades' },
    ],
  },
  nanoplastia: {
    slug: 'nanoplastia',
    path: '/services/nanoplastia',
    breadcrumb: 'Nanoplastia',
    eyebrow: 'ADVANCED PROTEIN THERAPY • FARIDABAD',
    h1: 'Nanoplastia, Collagen & Enzimotherapy in Faridabad.',
    metaTitle: 'Nanoplastia, Collagen & Enzimotherapy Treatment in Faridabad | Apsara Salon',
    metaDescription:
      'Explore Nano plastia (₹4000), Collagen (₹5000), Collagen Therapy (₹6500) and Enzimotherapy (₹6000) protein treatments at Apsara Salon NIT 5, Faridabad.',
    intro:
      'Looking for Nano plastia, Collagen or Enzimotherapy smoothing in NIT 5, Faridabad? View transparent studio pricing and consultation guidance at Apsara Salon Unisex & Academy.',
    serviceType: 'Nanoplastia Hair Treatment',
    defaultBookingServiceId: 'nano-plastia',
    pricingNote: 'Starting menu rates shown below; exact studio pricing depends on hair length and density confirmed during in-person evaluation.',
    sessionEstimate: 'Consultation-assessed session (~2+ hours based on hair volume and texture)',
    suitableFor: 'Clients seeking advanced protein-led smoothing, frizz reduction and softer movement without stiff texture.',
    appointmentExpectation: 'Starts with an in-chair strand and scalp evaluation to determine suitability between Nano plastia, Collagen or Enzimotherapy before application.',
    aftercare: 'Cleanse with gentle sulfate-mild care and book periodic nourishing spa rinses to support longevity and softness.',
    sections: [
      {
        heading: 'Advanced Smoothing Protein Menu',
        items: [
          { name: 'Nano plastia', priceText: '₹4000', numericPrice: 4000, serviceId: 'nano-plastia', meta: 'Hair Protein Treatment' },
          { name: 'Collagen', priceText: '₹5000', numericPrice: 5000, serviceId: 'collagen-protein', meta: 'Hair Protein Treatment' },
          { name: 'Enzimotherapy', priceText: '₹6000', numericPrice: 6000, serviceId: 'enzimotherapy', meta: 'Hair Protein Treatment' },
          { name: 'Collagen Therapy', priceText: '₹6500', numericPrice: 6500, serviceId: 'collagen-therapy', meta: 'Hair Texture Service' },
        ],
      },
    ],
    highlights: [
      'Prior hair science background with recognised professional protein treatment companies',
      'Individual strand and scalp consultation prior to any texture session',
      'Full protein menu pricing published transparently with zero hidden add-ons',
      'Located centrally at 5B/20, NIT 5, Sardar Kulbir Marg, Faridabad',
    ],
    photos: [
      {
        src: '/images/gallery/before-after/06-after.webp',
        alt: 'Smooth protein-treated straight hair result at Apsara Salon Faridabad',
      },
      {
        src: '/images/gallery/before-after/01-after.webp',
        alt: 'Glossy cuticle alignment after hair smoothing treatment at Apsara Salon NIT 5',
      },
      {
        src: '/videos/posters/salon-reel-14-poster.webp',
        alt: 'Healthy shine and smooth finish following salon protein care',
      },
    ],
    faqs: [
      {
        q: 'How much does Nanoplastia cost at Apsara Salon, NIT 5?',
        a: 'Nano plastia is listed at ₹4000 on our studio rate card, alongside Collagen (₹5000), Enzimotherapy (₹6000), and Collagen Therapy (₹6500).',
      },
      {
        q: 'Is a consultation recommended before Nanoplastia or Enzimotherapy?',
        a: 'Yes. We recommend visiting for a quick in-person consultation so our hair artist can evaluate curl pattern, density and past treatments before beginning.',
      },
    ],
    related: [
      { href: '/services/keratin', label: 'Keratin & Hair Botox', desc: 'Compare Keratin (₹3000), Brazilian & Botox' },
      { href: '/services/hair-spa', label: 'Hair Spa & Plex Care', desc: 'System Professional & Plex conditioning' },
      { href: '/contact', label: 'Visit NIT 5 Studio', desc: 'Directions, hours & direct consultation' },
    ],
  },
  'hair-spa': {
    slug: 'hair-spa',
    path: '/services/hair-spa',
    breadcrumb: 'Hair Spa',
    eyebrow: 'SCALP CARE & THERAPY • FARIDABAD',
    h1: 'Hair Spa, Plex Treatment & Head Massage in Faridabad.',
    metaTitle: 'Hair Spa, Plex Treatment & Head Massage in Faridabad | Apsara Salon',
    metaDescription:
      'Basic Hair Spa (₹800), Power Dose (₹1200), System Professional (₹1500), Plex & Foam Treatments, Dandruff & Hair Loss care, Oil Head Massage at Apsara Salon NIT 5.',
    intro:
      'Replenish scalp comfort and hair softness with targeted salon hair spas, Plex bond repair, Power Dose concentrates, anti-dandruff and hair-loss rituals, or soothing head oil massages in NIT 5, Faridabad.',
    serviceType: 'Hair Spa and Scalp Care',
    defaultBookingServiceId: 'basic-hair-spa',
    pricingNote: 'Fixed studio menu pricing is listed for oil massages and standard spa tiers; add-on concentrates are confirmed during consultation.',
    sessionEstimate: 'Typically ~45 to 60 minutes including massage and gentle steam ritual',
    suitableFor: 'Men and women experiencing dryness, dullness after colour/heat styling, seasonal scalp flaking or everyday tension.',
    appointmentExpectation: 'Brief scalp & hair check followed by cleansing, relaxing head massage, cream/ampoule application and controlled steam conditioning.',
    aftercare: 'Avoid harsh heat styling immediately afterward and space routine washes evenly across the week.',
    sections: fromCategoryCard('card-hair-spa'),
    highlights: [
      'Nine dedicated scalp and hair conditioning options starting from ₹200',
      'System Professional, Power Dose, Foam Treatment and Plex Treatment menu',
      'Targeted Dandruff Treatment and Hair Loss Treatment options at ₹1200',
      'Oil Head Massage (₹200) and Oil Head Massage with Steam (₹300)',
    ],
    photos: [
      {
        src: '/videos/posters/salon-reel-8-poster.webp',
        alt: 'Steam hair spa conditioning session at Apsara Salon Faridabad',
      },
      {
        src: '/videos/posters/salon-reel-5-poster.webp',
        alt: 'Smooth nourishing hair spa finish at Apsara Salon Unisex & Academy',
      },
      {
        src: '/videos/posters/salon-reel-13-poster.webp',
        alt: 'Healthy blowout hair texture after conditioning treatment',
      },
    ],
    faqs: [
      {
        q: 'What are the hair spa options and prices at Apsara Salon?',
        a: 'Basic Hair Spa is ₹800, Hair Spa with power dose is ₹1200, System professional, Foam Treatment and Plex Treatment are ₹1500 each, Dandruff and Hair loss Treatments are ₹1200 each, and Oil Head Massage starts at ₹200 (₹300 with steam).',
      },
      {
        q: 'Are System Professional and Plex Treatments available for colour-treated hair?',
        a: 'Yes, System Professional and Plex Treatment options are available on our spa menu following an assessment of your hair condition.',
      },
    ],
    related: [
      { href: '/services/hair-colour', label: 'Hair Colour & Highlights', desc: 'Protect and tone coloured hair' },
      { href: '/services/keratin', label: 'Keratin & Smoothing', desc: 'Protein repair and smooth texture services' },
      { href: '/services/skin-care', label: 'Facials & Body Care', desc: 'Complete facial, de-tan & waxing menus' },
    ],
  },
  'skin-care': {
    slug: 'skin-care',
    path: '/services/skin-care',
    breadcrumb: 'Skin Care & Facials',
    eyebrow: 'FACIALS, DE-TAN & BODY CARE • FARIDABAD',
    h1: 'Facials, De-Tan, Bleach & Waxing Menu in Faridabad.',
    metaTitle: 'Facials, De-Tan, Bleach & Waxing in NIT 5, Faridabad | Apsara Salon',
    metaDescription:
      'Complete facial menu (Lotus, O3+, Kanpaki, Ozone, Astaberry, VLCC), De-Tan & Bleach, Body Polishing, Manicure/Pedicure and Rica/Korean Waxing at Apsara Salon.',
    intro:
      'View Apsara Salon Unisex & Academy’s full skincare, facial, de-tan and waxing rate cards in NIT 5, Faridabad — covering Basic to 11-step Kanpaki Facials, Bleach & De-Tan rituals, Crystal Manicure & Pedicure, Masks, and Normal / White / Rica / Korean Glass Gel Waxing.',
    serviceType: 'Skin Care, Facials and Waxing Services',
    defaultBookingServiceId: 'hydra-shine-kanpaki',
    pricingNote: 'Menu rates listed below apply per facial kit/wax tier as selected; sensitive-skin options are reviewed during pre-service check.',
    sessionEstimate: 'Typically ~30 minutes (De-Tan/Waxing) to ~60–75 minutes (Full Multi-Step Facials)',
    suitableFor: 'Clients looking for routine skin cleansing, de-tan upkeep, glow preparation for events, manicures/pedicures or hygienic Rica & Korean Glass Gel waxing.',
    appointmentExpectation: 'Consultation checks skin sensitivity and kit preference before step-by-step cleansing, mask/pack application or gentle waxing.',
    aftercare: 'Avoid harsh sun exposure immediately after facials, bleach or de-tan services; keep skin cool and apply broad-spectrum sunscreen daily.',
    sections: [
      ...fromCategoryCard('card-facial-menu'),
      ...fromCategoryCard('card-advanced-facials'),
      ...fromCategoryCard('card-detan-bleach'),
      ...fromCategoryCard('card-waxing-menu'),
      ...fromCategoryCard('card-mask-body'),
      ...fromCategoryCard('card-hand-foot'),
    ],
    highlights: [
      'Complete multi-tier facial options with transparent step counts (4 to 11 steps)',
      'Clear brand labels across Lotus, O3+, Kanpaki, Ozone, Astaberry, Oxygluta & VLCC',
      'Separate Bleach and De-Tan options plus Rubber & Thermohub masks',
      'Normal, White, Rica Wax and Korean Glass Gel Wax Hands / Legs pricing',
    ],
    photos: [
      {
        src: '/videos/posters/salon-reel-7-poster.webp',
        alt: 'Hydra-glow facial rejuvenation session at Apsara Salon Faridabad',
      },
      {
        src: '/images/gallery/makeup-after-1.webp',
        alt: 'Luminous skin prep and bridal styling in NIT 5, Faridabad',
      },
      {
        src: '/images/gallery/gallery-tools.webp',
        alt: 'Hygienic studio preparation and grooming instruments',
      },
    ],
    faqs: [
      {
        q: 'Which facial ranges are available at Apsara Salon Faridabad?',
        a: 'Our Facial Menu covers Basic Facials (₹800), Gold & Brightening Range (₹1000–₹1200), Special Care Facials (₹800–₹2000), Advanced / Professional Facials including Hydra & Korean Facial (₹1200–₹1500), Ozone / Glow Facials (₹1200–₹1800), Premium Kanpaki Facials up to Glass Glow Skin 11 steps (₹1800–₹3000), and Express Budget Facials (₹800–₹1500).',
      },
      {
        q: 'Do you offer Rica Wax and Korean Glass Gel Wax?',
        a: 'Yes. Body waxing is available across Normal, White and Rica Wax tiers, plus Korean Glass Gel Wax for Hands (₹400) and Legs (₹800), alongside dedicated Face Wax services.',
      },
    ],
    related: [
      { href: '/services/pre-bridal-packages', label: 'Pre-Bridal Packages', desc: 'Bundled facials, body polishing & waxing' },
      { href: '/services/bridal-makeup', label: 'Bridal & Party Makeup', desc: 'HD, Airbrush HD & MAC bridal makeup' },
      { href: '/services', label: 'Full Interactive Rate Card', desc: 'Switch wax variants & select items' },
    ],
  },
  'bridal-makeup': {
    slug: 'bridal-makeup',
    path: '/services/bridal-makeup',
    breadcrumb: 'Bridal & Party Makeup',
    eyebrow: 'BRIDAL & EVENT MAKEUP • FARIDABAD',
    h1: 'Bridal, Engagement, Party & Groom Makeup in Faridabad.',
    metaTitle: 'Bridal, HD & Airbrush Makeup in Faridabad | Apsara Salon Unisex & Academy',
    metaDescription:
      'HD Bridal Makeup (₹8500), MAC Bridal & Airbrush HD Makeup (₹10000), Engagement Makeup (₹3499), Party Makeup (₹1999) and Groom Makeup (₹1500) at Apsara Salon NIT 5.',
    intro:
      'Book bridal, engagement, party, basic or groom makeup at Apsara Salon Unisex & Academy in NIT 5, Faridabad — crafted with balanced skin prep, tailored shade matching and transparent studio pricing.',
    serviceType: 'Bridal and Occasion Makeup Services',
    defaultBookingServiceId: 'hd-bridal-makeup',
    pricingNote: 'Published makeup tier prices reflect the official studio rate card; custom event timing or hair-draping requests are confirmed upon enquiry.',
    sessionEstimate: 'Typically ~90 minutes+ depending on bridal, engagement, party or groom makeup tier',
    suitableFor: 'Brides, grooms, engagement hosts and wedding/party guests seeking long-wear photography-ready finishes in Faridabad.',
    appointmentExpectation: 'Pre-event discussion of outfit tones and finish preference (HD, MAC Bridal or Airbrush HD), hygienic skin preparation, makeup application and hairstyling coordination.',
    aftercare: 'Cleanse gently at the end of the event with a mild makeup remover and hydrating moisturiser to leave skin rested.',
    sections: fromCategoryCard('card-makeup'),
    highlights: [
      'AIRBRUSH MAKEUP HD and MAC BRIDAL MAKEUP at ₹10000',
      'HD BRIDAL MAKEUP (₹8500) & ENGAGEMENT MAKEUP (₹3499)',
      'PARTY MAKEUP (₹1999), BASIC MAKEUP (₹1500) & GROOM MAKEUP (₹1500)',
      'Pair seamlessly with Pre-Bridal Packages and studio hairstyling',
    ],
    photos: [
      {
        src: '/images/gallery/makeup-after-1.webp',
        alt: 'Party makeup and soft wavy hair styling client result at Apsara Salon Faridabad',
      },
      {
        src: '/images/services/pre-bridal-2.webp',
        alt: 'Editorial bridal beauty and glow highlighter application at Apsara Salon',
      },
      {
        src: '/images/services/pre-bridal-1.webp',
        alt: 'Bridal hairstyling and luminous skin preparation at Apsara Salon',
      },
    ],
    faqs: [
      {
        q: 'What are the bridal and party makeup prices at Apsara Salon?',
        a: 'AIRBRUSH MAKEUP HD and MAC BRIDAL MAKEUP are ₹10000 each, HD BRIDAL MAKEUP is ₹8500, ENGAGEMENT MAKEUP is ₹3499, PARTY MAKEUP is ₹1999, BASIC MAKEUP is ₹1500, and GROOM MAKEUP is ₹1500.',
      },
      {
        q: 'Is Groom Makeup also available at the salon?',
        a: 'Yes, GROOM MAKEUP is listed on our unisex makeup menu at ₹1500.',
      },
    ],
    related: [
      { href: '/services/pre-bridal-packages', label: 'Pre-Bridal Packages', desc: 'Complete 12 & 13 service bridal prep bundles' },
      { href: '/services/skin-care', label: 'Facials & Skin Care', desc: 'Glow facials, de-tan & body polishing prep' },
      { href: '/gallery', label: 'Lookbook & Reels', desc: 'Explore real client makeup & hair results' },
    ],
  },
  'pre-bridal-packages': {
    slug: 'pre-bridal-packages',
    path: '/services/pre-bridal-packages',
    breadcrumb: 'Pre-Bridal Packages',
    eyebrow: 'CURATED BRIDAL BUNDLES • FARIDABAD',
    h1: 'Pre-Bridal Packages in NIT 5, Faridabad.',
    metaTitle: 'Pre-Bridal Packages (₹15999 & ₹20999) in Faridabad | Apsara Salon',
    metaDescription:
      'Compare Pre-Bridal Packages at Apsara Salon Unisex & Academy, Faridabad: Package 01 (₹15999) & Package 02 (₹20999) with Advance Facials, Rica Wax, Spa & HD Makeup.',
    intro:
      'Designed around structured pre-wedding preparation in NIT 5, Faridabad, our two Pre-Bridal Packages bundle Advance Facials, Bleach/D-Tan, Full Body Rica Wax, Body Polishing, Manicure/Pedicure, Hair Spa and HD Makeup under one transparent studio price.',
    serviceType: 'Pre-Bridal Beauty Packages',
    defaultBookingServiceId: BRIDAL_PACKAGES[0].serviceId,
    pricingNote: 'Fixed transparent bundle rates (₹15999 and ₹20999); visit timings and pre-wedding sitting schedule are planned together at consultation.',
    sessionEstimate: 'Scheduled across curated pre-wedding sittings tailored to your wedding calendar',
    suitableFor: 'Brides-to-be wanting a complete multi-sitting skincare, waxing, hair care and wedding-day HD Makeup bundle in one salon.',
    appointmentExpectation: 'An advance consultation maps out facial, de-tan/bleach, polishing, Rica wax and hair botox/spa dates leading up to wedding-day HD Makeup.',
    aftercare: 'Space exfoliation and facial sittings well ahead of final makeup days and maintain steady hydration between appointments.',
    sections: BRIDAL_PACKAGES.map((pkg) => ({
      heading: `${pkg.name} — ${pkg.price}`,
      items: pkg.includes.map((inc) => ({
        name: inc,
        priceText: 'Included',
        serviceId: pkg.serviceId,
        meta: pkg.name,
      })),
    })),
    highlights: [
      'Pre-Bridal Packages (₹15999): 12 curated services including Advance Facial x 2 & HD Makeup',
      'Pre-Bridal 2 Packages (₹20999): Adds Crystal Manicure/Pedicure & Hair botox',
      'Dedicated bridal consultation to schedule sessions before wedding dates',
      'Conveniently located at 5B/20, NIT 5, Near Banke Bihari Mandir, Faridabad',
    ],
    photos: [
      {
        src: '/images/services/pre-bridal-1.webp',
        alt: 'Pre-Bridal Package skincare and hair preparation at Apsara Salon',
      },
      {
        src: '/images/services/pre-bridal-2.webp',
        alt: 'Pre-Bridal 2 Package HD makeup and hair botox glow at Apsara Salon',
      },
      {
        src: '/images/gallery/makeup-after-1.webp',
        alt: 'Client bridal party makeup and curl transformation in NIT 5 studio',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between Pre-Bridal Packages (₹15999) and Pre-Bridal 2 Packages (₹20999)?',
        a: 'Both packages include Advance Facial x 2, Bleach/D-Tan x 2, Full Body Blond, Full Body Rica Wax, Body Polishing Manicure, Advance Hair Spa, Threading, Upperlips, Forehead and HD Makeup. Pre-Bridal 2 Packages upgrades Manicure/Pedicure to Crystal Manicure & Crystal Pedicure and adds Hair botox.',
      },
      {
        q: 'How do I book or customise timing for a Pre-Bridal Package?',
        a: 'Use the WhatsApp Reserve button or call +91 9911011193 / 0129 3666259 to visit our NIT 5 studio for pre-wedding scheduling.',
      },
    ],
    related: [
      { href: '/services/bridal-makeup', label: 'Bridal & Party Makeup', desc: 'HD, MAC Bridal & Airbrush HD rates' },
      { href: '/services/skin-care', label: 'Skin, Facials & Waxing', desc: 'Individual facial, body polishing & wax menus' },
      { href: '/services/keratin', label: 'Hair Protein & Smoothing', desc: 'Hair Botox, Keratin & Nanoplastia' },
    ],
  },
};
