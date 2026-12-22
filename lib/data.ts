import {
  ServiceItem,
  ReceiptLine,
  StudioPreference,
  GalleryItem,
  BeforeAfterPair,
  PriceMenuCategory,
  StudioCategoryCard,
  BridalPackage,
  GenerationMilestone,
  CareerMilestone,
  EducationItem,
} from './types';

import { BUSINESS_ENTITY } from './site-config';

export const BRAND_CONFIG = {
  name: BUSINESS_ENTITY.name,
  fullName: BUSINESS_ENTITY.fullName,
  descriptor: 'UNISEX & ACADEMY • EST. 1970',
  headline: BUSINESS_ENTITY.headline,
  tagline: BUSINESS_ENTITY.tagline,
  promise: BUSINESS_ENTITY.promise,
  established: BUSINESS_ENTITY.established,
  location: 'Faridabad, Haryana',
  statement: BUSINESS_ENTITY.tagline,
  logoUrl: BUSINESS_ENTITY.defaultOgImage,
  emblemUrl: '/images/apsara-logo-icon.webp',
  faviconUrl: '/favicon.ico',
  seoTitle: 'Apsara Salon Unisex & Academy — Est. 1970 | Faridabad, Haryana',
  seoDescription:
    'Apsara Salon Unisex & Academy at 5B/20, NIT 5, Sardar Kulbir Marg, Faridabad, Haryana 121001 (Est. 1970). Hair, skin, colour, bridal makeup and academy.',
  instagram: BUSINESS_ENTITY.instagramHandle,
  instagramUrl: BUSINESS_ENTITY.instagramUrl,
  phone: BUSINESS_ENTITY.phone,
  phoneHref: BUSINESS_ENTITY.phoneHref,
  landline: BUSINESS_ENTITY.landline,
  landlineHref: BUSINESS_ENTITY.landlineHref,
  address: BUSINESS_ENTITY.fullAddress,
  landmark: BUSINESS_ENTITY.landmark,
  shortAddress: BUSINESS_ENTITY.shortAddress,
  mapsUrl: BUSINESS_ENTITY.mapsUrl,
  mapsEmbedUrl: BUSINESS_ENTITY.mapsEmbedUrl,
  reviewUrl: BUSINESS_ENTITY.reviewUrl,
  hoursStatus: 'Daily: 8:30 AM – 9:00 PM',
  hours: [
    { days: 'Mon – Sun (Daily)', time: '8:30 AM — 9:00 PM' },
  ],
  tickerItems: [
    'PROFESSIONAL HAIR SERVICES',
    'HAIR COLOUR & TREATMENTS',
    'SKIN SERVICES',
    'BEAUTY SERVICES',
    'GROOMING SERVICES',
    'EST. 1970 • FARIDABAD',
    'LOOK BEAUTIFUL • FEEL CONFIDENT',
  ],
};

export const VIDEO_CONFIG = {
  poster: '/videos/frames/frame_0001.webp',
  framesDirectory: '/videos/frames',
  totalFrames: 240,
  playPortion: 0.86,
  beats: {
    entrance: {
      label: 'Apsara Salon Unisex & Academy · Est. 1970',
      title: 'WELCOME.',
      from: 0,
      to: 1.8,
    },
    enter: {
      title: 'Step inside',
      from: 2.0,
      to: 4.0,
    },
    craft: {
      label: 'LOOK BEAUTIFUL • FEEL CONFIDENT',
      title: 'THE CRAFT',
      from: 4.3,
      to: 6.8,
    },
    final: {
      title: 'ELEVATE YOUR STYLE.',
      sub: 'Professional Expertise. Personalised Care.',
      from: 7.6,
      to: 10.0,
    },
  },
};

export const GENERAL_SERVICE_CATEGORIES = [
  'Professional Hair Services',
  'Skin Services',
  'Beauty Services',
  'Grooming Services',
  'Hair Colour & Treatments',
];

export const ABOUT_LEGACY = {
  eyebrow: 'OUR HERITAGE • EST. 1970',
  heading: 'A Legacy That Began in 1970',
  supportingHeading: 'Three Generations. One Legacy.',
  philosophy: 'Respect the tradition, embrace innovation and deliver excellence.',
  closingLine:
    'We are not just a salon; we are a family legacy built on more than five decades of trust.',
  paragraphs: [
    'The journey of Apsara began in 1970 with our grandfather, who established our family business as a traditional barber shop.',
    'After him, our father continued the legacy, preserving the values of quality service, customer relationships and dedication to the profession.',
    'Today, the father and son proudly carry this legacy forward.',
    'Around four years ago, the traditional barber shop was transformed into Apsara Salon Unisex & Academy, expanding its services to offer professional hair, skin, grooming and beauty solutions for both men and women.',
    "While the father continues to contribute his experience and expertise, the current-generation hair artist leads the ladies' section, bringing modern hairdressing techniques, professional training and contemporary beauty services to the salon.",
  ],
  timeline: [
    {
      step: '01',
      title: 'First Generation',
      subtitle: 'Established in 1970.',
      summary:
        'Founded by our grandfather as a traditional barber shop rooted in trust, craft and personal hospitality.',
    },
    {
      step: '02',
      title: 'Second Generation',
      subtitle: 'Continuing the family legacy.',
      summary:
        'Carried forward by our father, preserving dedication to the profession and lasting client relationships.',
    },
    {
      step: '03',
      title: 'Third Generation',
      subtitle: 'Modern Unisex Salon & Academy.',
      summary:
        'Transformed into Apsara Salon Unisex & Academy, uniting heritage experience with contemporary hair, skin and beauty expertise for men and women.',
    },
  ] as GenerationMilestone[],
};

export const WHY_CHOOSE_US = {
  eyebrow: 'WHY CHOOSE US',
  heading: 'Why Choose Apsara.',
  promise: 'Professional Expertise. Personalised Care.',
  points: [
    'Family legacy dating back to 1970.',
    'More than five decades of salon experience.',
    'Professional hairdressing education.',
    'Industry experience with reputed professional brands.',
    'Technical training and professional salon education experience.',
    'Personalised hair and skin consultations.',
    'Professional hair colour and treatment expertise.',
    'Dedicated services for both men and women.',
    'Customer-focused service and quality standards.',
  ],
};

export const ARTIST_PROFILE = {
  // Configurable fields ready for client-supplied name & portrait photograph
  name: null as string | null,
  portraitUrl: null as string | null,
  eyebrow: 'THE EXPERT BEHIND APSARA',
  profileHeroEyebrow: 'THE ARTIST BEHIND APSARA',
  heading: 'Meet Our Professional Hair Artist',
  supportingHeadline: 'Passion. Precision. Expertise.',
  designation: 'Professional Hair Artist & Technical Trainer',
  careerSpan: '2013 – Present',
  landingSummary: [
    'With a professional journey that began in 2013, our hair artist brings together technical expertise, creative hairdressing, professional education and years of industry experience.',
    'Having worked with recognised professional haircare companies and leading salon businesses, he brings advanced hair colour, treatment and personalised hairdressing expertise to Apsara Salon Unisex & Academy.',
  ],
  highlights: [
    'Professional Journey: 2013 – Present',
    'Professional Hairdressing Education',
    'Senior Trainer Experience',
    'Advanced Hair Colour & Treatment Expertise',
  ],
  profileHeroTitle: 'Beyond the Salon Chair.',
  profileHeroSub:
    'A professional journey built on creativity, technical expertise, continuous education and a passion for hair transformation.',
  aboutHeading: 'A Journey Driven by Passion',
  aboutParagraphs: [
    'My professional journey in the hairdressing industry began in 2013, driven by a passion for creativity, hair science, professional education and beauty transformation.',
    "I have developed my expertise through professional education, hands-on salon experience and technical training with some of the industry's recognised brands.",
    'My journey has taken me from working behind the salon chair to becoming a professional hairdressing trainer and handling key salon accounts across multiple regions of India.',
    'Today, my goal is to bring professional industry knowledge and advanced hairdressing techniques into everyday client services at Apsara Salon.',
  ],
  educationHeading: 'Education & Technical Foundation',
  education: [
    {
      institution: 'Looks Academy',
      description: 'Professional hairdressing education and practical technical foundation.',
    },
    {
      institution: "L'Oréal Academy",
      description: 'Advanced professional learning and hairdressing education.',
    },
  ] as EducationItem[],
  careerHeading: 'A Journey of Continuous Excellence',
  careerTimeline: [
    {
      num: '01',
      company: 'Looks Salon, Greater Kailash, New Delhi',
      role: 'Salon Hairdressing Foundation',
      description:
        'Started the professional salon career at Looks Salon, GK, gaining practical experience in professional hairdressing, client consultation and modern salon services.',
    },
    {
      num: '02',
      company: 'Looks Salon, Faridabad',
      role: 'Technical Skill Development',
      description:
        'Continued developing technical skills and professional experience while working with clients in Faridabad.',
    },
    {
      num: '03',
      company: 'Affinity Express',
      role: 'Salon Operations & Hair Services',
      description:
        'Expanded professional exposure and understanding of salon operations, hair services and client expectations.',
    },
    {
      num: '04',
      company: 'Lisap, Italy-Based Professional Haircare Company',
      role: 'Hairdressing Trainer',
      description:
        'Worked as a Hairdressing Trainer, developing technical knowledge and providing professional education in hairdressing techniques and product applications.',
    },
    {
      num: '05',
      company: 'Professional Protein Treatment Companies',
      role: 'Smoothing, Repair & Treatment Specialist',
      description:
        'Worked with two professional protein treatment companies, gaining additional expertise in hair smoothing, repair and treatment-based services.',
    },
    {
      num: '06',
      company: 'Wella Professionals',
      role: 'Senior Trainer',
      description:
        'Worked as a Senior Trainer, handling professional education and technical training across five key markets. This role strengthened expertise in professional hair colour, technical applications, hair science and salon education.',
      regions: ['South Delhi', 'East Delhi', 'Faridabad', 'Noida', 'Moradabad'],
    },
    {
      num: '07',
      company: 'Evolvere, Professional Hair Treatment Company',
      role: 'Key Accounts & Collaborations',
      description:
        'Handled Key Accounts and developed professional relationships with leading salon businesses across North India.',
      regions: ['Delhi', 'Jaipur', 'Jammu & Kashmir', 'Punjab'],
      note: "Also worked with the Geetanjali salon network through the company's professional collaborations.",
    },
  ] as CareerMilestone[],
  expertiseHeading: 'Expertise Beyond Styling',
  expertise: [
    'Professional Hairdressing',
    'Advanced Hair Colour',
    'Hair Science',
    'Hair Smoothing & Repair',
    'Professional Hair Treatments',
    'Personalised Client Consultation',
    'Technical Training',
    'Professional Salon Education',
    'Key Account Management',
  ],
  brandsHeading: 'Professional Industry Experience',
  brands: [
    'Looks Academy',
    "L'Oréal Academy",
    'Looks Salon',
    'Affinity Express',
    'Lisap',
    'Wella Professionals',
    'Evolvere',
  ],
  brandsDisclaimer:
    'Brand names represent professional education or work experience, not necessarily current brand partnerships or official salon affiliations.',
  philosophyHeading: 'More Than Creativity.',
  philosophyQuote: [
    "I believe great hairdressing requires more than creativity. It requires technical knowledge, product understanding, continuous education and the ability to understand each client's individual needs.",
    'My goal at Apsara Salon is to bring professional industry knowledge and advanced hairdressing expertise into everyday client services.',
  ],
  closingHeading: 'Experience Professional Expertise.',
  closingDesc:
    'Discover personalised hair, skin, grooming and beauty services at Apsara Salon Unisex & Academy.',
};

export const STUDIO_PREFERENCES: StudioPreference[] = [
  {
    id: 'ladies-studio',
    name: "Ladies' Hair & Beauty Section",
    role: 'Led by Hair Artist & Technical Trainer',
    desc: 'Modern hairdressing, advanced hair colour, smoothing treatments and contemporary beauty care.',
  },
  {
    id: 'mens-studio',
    name: "Men's Grooming & Classic Care",
    role: 'Heritage Craft Since 1970',
    desc: 'Tailored haircuts, grooming rituals and classic studio care backed by three generations of experience.',
  },
  {
    id: 'available-specialist',
    name: 'Personalised Consultation',
    role: 'First Available Specialist',
    desc: 'Individualised hair and skin consultation assigned to the right studio specialist for your appointment.',
  },
];

// Official Apsara Salon Unisex & Academy Service Menus (12 Individual Categories)
export const STUDIO_CATEGORY_CARDS: StudioCategoryCard[] = [
  {
    id: 'mask-body',
    category: 'mask-body',
    categoryLabel: 'MASK & BODY CARE',
    name: 'Tightening Mask & Body Care',
    desc: 'Rubber tightening masks, body polishing and full body oil massage.',
    bookingLabel: 'Book Mask & Body Care',
    minutes: 45,
    startingPrice: 400,
    image: '/images/services/mask-rubber.webp',
    items: [
      { name: 'Sara Rubber mask', price: '₹500', serviceId: 'mask-sara-rubber', brandTag: 'Sara', image: '/images/services/mask-rubber.webp' },
      { name: 'Ozone Rubber mask', price: '₹500', serviceId: 'mask-ozone-rubber', brandTag: 'Ozone', image: '/images/services/facial-glow.webp' },
      { name: 'Thermohub mask', price: '₹400', serviceId: 'mask-thermohub', image: '/images/services/hydra-facial.webp' },
      { name: 'Mould mask', price: '₹500', serviceId: 'mask-mould', image: '/images/services/mask-rubber.webp' },
      { name: 'Body Polishing Chocopowder', price: '₹2000', serviceId: 'body-polishing-chocopowder', image: '/images/services/body-polishing.webp' },
      { name: 'Body Oil Massage', price: '₹1500', serviceId: 'body-oil-massage', image: '/images/services/body-oil-massage.webp' },
    ],
  },
  {
    id: 'hand-foot',
    category: 'hand-foot',
    categoryLabel: 'HAND & FOOT CARE',
    name: 'Hand & Foot Care',
    desc: 'Manicures & pedicures from classic care to Lotus Crystal & Kanpeki rituals.',
    bookingLabel: 'Book Hand & Foot Care',
    minutes: 45,
    startingPrice: 300,
    image: '/images/services/hand-foot-care.webp',
    items: [
      { name: 'Basic Manicure', price: '₹300', serviceId: 'basic-manicure', image: '/images/services/hand-foot-care.webp' },
      { name: 'Basic Pedicure', price: '₹400', serviceId: 'basic-pedicure', image: '/images/services/pedicure-care.webp' },
      { name: 'Pack Manicure', price: '₹500', serviceId: 'pack-manicure', image: '/images/services/hand-foot-care.webp' },
      { name: 'Pack Pedicure', price: '₹500', serviceId: 'pack-pedicure', image: '/images/services/pedicure-care.webp' },
      { name: 'Lotus Crystal Manicure', price: '₹800', serviceId: 'lotus-crystal-manicure', brandTag: 'Lotus', image: '/images/services/hand-foot-care.webp' },
      { name: 'Lotus Crystal Pedicure', price: '₹800', serviceId: 'lotus-crystal-pedicure', brandTag: 'Lotus', image: '/images/services/pedicure-care.webp' },
      { name: 'Kanpeki Manicure', price: '₹1000', serviceId: 'kanpeki-manicure', brandTag: 'Kanpeki', image: '/images/services/hand-foot-care.webp' },
      { name: 'Kanpeki Pedicure', price: '₹1000', serviceId: 'kanpeki-pedicure', brandTag: 'Kanpeki', image: '/images/services/pedicure-care.webp' },
    ],
  },
  {
    id: 'hair-services',
    category: 'hair-services',
    categoryLabel: 'HAIR SERVICES',
    name: 'Hair Services',
    desc: 'Haircuts, blow dry, styling, ironing, tongs, and shampoo & mask rituals.',
    bookingLabel: 'Book Hair Services',
    minutes: 30,
    startingPrice: 200,
    popular: true,
    image: '/images/gallery/gallery-scissors.webp',
    items: [
      { name: 'Hair cut', price: '₹200', serviceId: 'hair-cut', image: '/images/gallery/gallery-scissors.webp' },
      { name: 'Hair Cut and Blow dryer', price: '₹350', serviceId: 'hair-cut-blow-dryer', image: '/videos/posters/salon-reel-13-poster.webp' },
      { name: 'Bob Cut and Blow dryer', price: '₹350', serviceId: 'bob-cut-blow-dryer', image: '/images/gallery/gallery-fade.webp' },
      { name: 'Haircut and Blow dryer & Wash', price: '₹500', serviceId: 'haircut-blow-dryer-wash', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(2).jpeg' },
      { name: 'Ironing', price: '₹300', serviceId: 'ironing', image: '/videos/posters/salon-reel-11-poster.webp' },
      { name: 'Tong curls', price: '₹300', serviceId: 'tong-curls', image: '/videos/posters/salon-reel-12-poster.webp' },
      { name: 'Hairstyling', price: '₹500', serviceId: 'hairstyling', image: '/images/gallery/makeup-after-1.webp' },
      { name: 'Regular Shampoo & Mask', price: '₹200', serviceId: 'regular-shampoo-mask', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(1).jpeg' },
      { name: 'Treatment Shampoo & Mask', price: '₹250', serviceId: 'treatment-shampoo-mask', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(1).jpeg' },
    ],
  },
  {
    id: 'hair-coloring',
    category: 'hair-coloring',
    categoryLabel: 'HAIR COLORING',
    name: 'Hair Coloring Services',
    desc: 'Root touchups, streaks, full highlights, ombre, balayage & air touch.',
    bookingLabel: 'Book Hair Coloring',
    minutes: 90,
    startingPrice: 200,
    popular: true,
    image: '/images/services/hair-coloring-studio.webp',
    items: [
      { name: 'Root Touchup (wella / Loreal)', price: '₹800', serviceId: 'root-touchup-wella-loreal', brandTag: 'Wella / Loreal', image: '/images/services/hair-coloring-studio.webp' },
      { name: 'Root Touchup (No Ammonia)', price: '₹900', serviceId: 'root-touchup-no-ammonia', brandTag: 'No Ammonia', image: '/images/services/hair-coloring-studio.webp' },
      { name: 'Highlights Per Streak', price: '₹200', serviceId: 'highlights-per-streak', image: '/videos/posters/salon-reel-10-poster.webp' },
      { name: 'Full Head Highlights', price: '₹3500', serviceId: 'full-head-highlights', image: '/videos/posters/salon-reel-6-poster.webp' },
      { name: 'Global Hair Color', price: '₹3000', serviceId: 'global-hair-color', image: '/images/services/hair-coloring-studio.webp' },
      { name: 'Ombre', price: '₹3000', serviceId: 'ombre', image: '/videos/posters/salon-reel-12-poster.webp' },
      { name: 'Balayage', price: '₹3500', serviceId: 'balayage', image: '/videos/posters/salon-reel-10-poster.webp' },
      { name: 'Air Touch Technique', price: '₹4500', serviceId: 'air-touch-technique', image: '/videos/posters/salon-reel-6-poster.webp' },
    ],
  },
  {
    id: 'hair-spa',
    category: 'hair-spa',
    categoryLabel: 'HAIR SPA & MASSAGE',
    name: 'Hair Spa / Head Massage',
    desc: 'Targeted scalp & follicle treatments, System Professional, Plex & steam massage.',
    bookingLabel: 'Book Hair Spa & Massage',
    minutes: 60,
    startingPrice: 200,
    popular: true,
    image: '/videos/posters/salon-reel-8-poster.webp',
    items: [
      { name: 'Basic Hair Spa', price: '₹800', serviceId: 'basic-hair-spa', image: '/videos/posters/salon-reel-8-poster.webp' },
      { name: 'Hair Spa with power dose', price: '₹1200', serviceId: 'hair-spa-power-dose', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(1).jpeg' },
      { name: 'System professional', price: '₹1500', serviceId: 'system-professional', image: '/videos/posters/salon-reel-13-poster.webp' },
      { name: 'Foam Treatment', price: '₹1500', serviceId: 'foam-treatment', image: '/videos/posters/salon-reel-8-poster.webp' },
      { name: 'Plex Treatment', price: '₹1500', serviceId: 'plex-treatment', image: '/videos/posters/salon-reel-14-poster.webp' },
      { name: 'Hair loss Treatment', price: '₹1200', serviceId: 'hair-loss-treatment', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.28%20AM%20(1).jpeg' },
      { name: 'Dandruff Treatment', price: '₹1200', serviceId: 'dandruff-treatment', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(1).jpeg' },
      { name: 'Oil Head Massage', price: '₹200', serviceId: 'oil-head-massage', image: '/images/services/body-oil-massage.webp' },
      { name: 'Oil Head Massage with Steam', price: '₹300', serviceId: 'oil-head-massage-steam', image: '/images/services/body-oil-massage.webp' },
    ],
  },
  {
    id: 'hair-protein',
    category: 'hair-protein',
    categoryLabel: 'PROTEIN TREATMENT',
    name: 'Hair Protein Treatment',
    desc: 'Keratin, Brazilian, Botox, Nano plastia, Collagen & Enzimotherapy repair.',
    bookingLabel: 'Book Hair Protein Treatment',
    minutes: 120,
    startingPrice: 3000,
    popular: true,
    image: '/videos/posters/salon-reel-5-poster.webp',
    items: [
      { name: 'Keratin', price: '₹3000', serviceId: 'protein-keratin', image: '/videos/posters/salon-reel-5-poster.webp' },
      { name: 'Brazilian', price: '₹3500', serviceId: 'protein-brazilian', image: '/videos/posters/salon-reel-11-poster.webp' },
      { name: 'Botox', price: '₹3500', serviceId: 'protein-botox', image: '/videos/posters/salon-reel-14-poster.webp' },
      { name: 'Nano plastia', price: '₹4000', serviceId: 'protein-nano-plastia', image: '/videos/posters/salon-reel-5-poster.webp' },
      { name: 'Collagen', price: '₹5000', serviceId: 'protein-collagen', image: '/videos/posters/salon-reel-11-poster.webp' },
      { name: 'Enzimotherapy', price: '₹6000', serviceId: 'protein-enzimotherapy', image: '/videos/posters/salon-reel-14-poster.webp' },
    ],
  },
  {
    id: 'hair-texture',
    category: 'hair-texture',
    categoryLabel: 'HAIR TEXTURE',
    name: 'Hair Texture Services',
    desc: 'Long-wear smoothing, rebounding, Keratherapy, Kera Shine & Collagen Therapy.',
    bookingLabel: 'Book Hair Texture Service',
    minutes: 150,
    startingPrice: 3000,
    image: '/videos/posters/salon-reel-14-poster.webp',
    items: [
      { name: 'Rebounding', price: '₹3000', serviceId: 'texture-rebounding', image: '/videos/posters/salon-reel-11-poster.webp' },
      { name: 'Smoothning', price: '₹3500', serviceId: 'texture-smoothning', image: '/videos/posters/salon-reel-14-poster.webp' },
      { name: 'Keratherapy', price: '₹4500', serviceId: 'texture-keratherapy', image: '/videos/posters/salon-reel-5-poster.webp' },
      { name: 'Kera Shine', price: '₹5500', serviceId: 'texture-kera-shine', image: '/videos/posters/salon-reel-13-poster.webp' },
      { name: 'Collagen Therapy', price: '₹6500', serviceId: 'texture-collagen-therapy', image: '/videos/posters/salon-reel-14-poster.webp' },
    ],
  },
  {
    id: 'makeup',
    category: 'makeup',
    categoryLabel: 'MAKEUP',
    name: 'Makeup',
    desc: 'Bridal, engagement, party, basic & groom makeup artistry.',
    bookingLabel: 'Book Makeup Service',
    minutes: 90,
    startingPrice: 1500,
    popular: true,
    image: '/images/gallery/makeup-after-1.webp',
    items: [
      { name: 'AIRBRUSH MAKEUP HD', price: '₹10000', serviceId: 'makeup-airbrush-hd', image: '/images/services/pre-bridal-2.webp' },
      { name: 'MAC BRIDAL MAKEUP', price: '₹10000', serviceId: 'makeup-mac-bridal', image: '/images/services/pre-bridal-1.webp' },
      { name: 'HD BRIDAL MAKEUP', price: '₹8500', serviceId: 'makeup-hd-bridal', image: '/images/gallery/makeup-after-1.webp' },
      { name: 'PARTY MAKEUP', price: '₹1999', serviceId: 'makeup-party', image: '/images/gallery/makeup-after-1.webp' },
      { name: 'ENGAGEMENT MAKEUP', price: '₹3499', serviceId: 'makeup-engagement', image: '/images/services/pre-bridal-1.webp' },
      { name: 'BASIC MAKEUP', price: '₹1500', serviceId: 'makeup-basic', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.27%20AM.jpeg' },
      { name: 'GROOM MAKEUP', price: '₹1500', serviceId: 'makeup-groom', image: '/images/gallery/gallery-beard.webp' },
    ],
  },
  {
    id: 'detan-bleach',
    category: 'detan-bleach',
    categoryLabel: 'DE-TAN / BLEACH',
    name: 'De-Tan / Bleach',
    desc: 'Targeted radiance bleach & De-Tan treatments for face and body.',
    bookingLabel: 'Book De-Tan / Bleach',
    minutes: 30,
    startingPrice: 200,
    image: '/images/services/facial-glow.webp',
    items: [],
    subGroups: [
      {
        id: 'bleach',
        label: 'Bleach',
        items: [
          { name: 'Papaya Bleach', price: '₹200', serviceId: 'bleach-papaya' },
          { name: 'Diamond Bleach', price: '₹200', serviceId: 'bleach-diamond' },
          { name: "Nature's Bleach", price: '₹200', serviceId: 'bleach-natures' },
          { name: 'Saasa Bleach', price: '₹300', serviceId: 'bleach-saasa' },
          { name: 'Oxy Life Bleach', price: '₹400', serviceId: 'bleach-oxy-life' },
          { name: 'Ozone Bleach', price: '₹400', serviceId: 'bleach-ozone' },
          { name: 'Full Body Bleach', price: '₹1500', serviceId: 'bleach-full-body' },
          { name: 'Full Hand', price: '₹400', serviceId: 'bleach-full-hand' },
          { name: 'Back Bleach', price: '₹700', serviceId: 'bleach-back' },
          { name: 'Tommy Bleach', price: '₹400', serviceId: 'bleach-tommy' },
        ],
      },
      {
        id: 'detan',
        label: 'De-Tan',
        items: [
          { name: 'De-Tan (Snow Touch)', price: '₹300', serviceId: 'detan-snow-touch', brandTag: 'Snow Touch', image: '/images/services/mask-rubber.webp' },
          { name: 'De-Tan (Lishy)', price: '₹300', serviceId: 'detan-lishy', brandTag: 'Lishy', image: '/images/services/facial-glow.webp' },
          { name: 'De-Tan (InstaWhite)', price: '₹300', serviceId: 'detan-instawhite', brandTag: 'InstaWhite', image: '/images/services/hydra-facial.webp' },
          { name: 'Ozone De-Tan', price: '₹400', serviceId: 'detan-ozone', brandTag: 'Ozone', image: '/images/services/mask-rubber.webp' },
          { name: 'De-Tan (Sangle Exfoliating Gel)', price: '₹400', serviceId: 'detan-sangle-gel', brandTag: 'Sangle Exfoliating Gel', image: '/images/services/facial-glow.webp' },
        ],
      },
    ],
  },
  {
    id: 'facial-menu',
    category: 'facial-menu',
    categoryLabel: 'FACIAL MENU',
    name: 'Facial Menu',
    desc: 'Basic Facials, Gold / Brightening Range & Special Care Facials.',
    bookingLabel: 'Book Facial Menu',
    minutes: 60,
    startingPrice: 800,
    popular: true,
    image: '/images/services/facial-glow.webp',
    items: [],
    subGroups: [
      {
        id: 'basic-facials',
        label: 'Basic Facials',
        items: [
          { name: 'Skin Tightening (R.A)', price: '₹800', serviceId: 'facial-skin-tightening-ra', brandTag: 'R.A', steps: '5 steps' },
          { name: 'Papaya (R.A)', price: '₹800', serviceId: 'facial-papaya-ra', brandTag: 'R.A', steps: '5 steps' },
          { name: 'D-Tan (R.A)', price: '₹800', serviceId: 'facial-dtan-ra', brandTag: 'R.A', steps: '5 steps' },
          { name: 'Insta Glow (VLCC)', price: '₹800', serviceId: 'facial-insta-glow-vlcc', brandTag: 'VLCC', steps: '5 steps' },
          { name: 'Skin Polishing (R.A)', price: '₹800', serviceId: 'facial-skin-polishing-ra', brandTag: 'R.A', steps: '6 steps' },
        ],
      },
      {
        id: 'gold-brightening',
        label: 'Gold / Brightening Range',
        items: [
          { name: 'Radiant Gold (Lotus)', price: '₹1200', serviceId: 'facial-radiant-gold-lotus', brandTag: 'Lotus', steps: '6 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Ambiance Gold (Lotus)', price: '₹1200', serviceId: 'facial-ambiance-gold-lotus', brandTag: 'Lotus', steps: '6 steps', image: '/images/services/hydra-facial.webp' },
          { name: 'Skin Brightening (O3+)', price: '₹1200', serviceId: 'facial-skin-brightening-o3', brandTag: 'O3+', steps: '6 steps', image: '/videos/posters/salon-reel-7-poster.webp' },
          { name: 'Phyto Gold (O3+)', price: '₹1200', serviceId: 'facial-phyto-gold-o3', brandTag: 'O3+', steps: '6 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Green Tea (Astaberry)', price: '₹1200', serviceId: 'facial-green-tea-astaberry', brandTag: 'Astaberry', steps: '6 steps', image: '/images/services/mask-rubber.webp' },
          { name: 'Bridal (Astaberry)', price: '₹1000', serviceId: 'facial-bridal-astaberry', brandTag: 'Astaberry', steps: '6 steps', image: '/images/services/pre-bridal-1.webp' },
          { name: 'Wine (Astaberry)', price: '₹1000', serviceId: 'facial-wine-astaberry', brandTag: 'Astaberry', steps: '6 steps', image: '/images/services/facial-glow.webp' },
        ],
      },
      {
        id: 'special-care',
        label: 'Special Care Facials',
        items: [
          { name: 'Anti-Tan (VLCC)', price: '₹800', serviceId: 'facial-anti-tan-vlcc', brandTag: 'VLCC', steps: '5 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Vitamin C (R.A)', price: '₹800', serviceId: 'facial-vitamin-c-ra', brandTag: 'R.A', steps: '6 steps', image: '/videos/posters/salon-reel-7-poster.webp' },
          { name: 'Golden Glow (R.A)', price: '₹800', serviceId: 'facial-golden-glow-ra', brandTag: 'R.A', steps: '6 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Charcoal (Aroma)', price: '₹800', serviceId: 'facial-charcoal-aroma', brandTag: 'Aroma', steps: '5 steps', image: '/images/services/mask-rubber.webp' },
          { name: "De-Tan Therapy (Nature's)", price: '₹1000', serviceId: 'facial-dtan-therapy-natures', brandTag: "Nature's", steps: '6 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Hydra Boost (XBS)', price: '₹2000', serviceId: 'facial-hydra-boost-xbs', brandTag: 'XBS', steps: '8 steps', image: '/images/services/hydra-facial.webp' },
        ],
      },
    ],
  },
  {
    id: 'advanced-facials',
    category: 'advanced-facials',
    categoryLabel: 'ADVANCED FACIALS',
    name: 'Advanced, Glow, Premium & Budget Facials',
    desc: 'Professional Korean, Hydra, Ozone, Kanpaki & express facial therapies.',
    bookingLabel: 'Book Advanced Facial',
    minutes: 75,
    startingPrice: 800,
    popular: true,
    image: '/images/services/hydra-facial.webp',
    items: [],
    subGroups: [
      {
        id: 'advanced-pro',
        label: 'Advanced / Professional',
        items: [
          { name: 'Platinum Sheen (Astaberry Professional)', price: '₹1200', serviceId: 'facial-platinum-sheen-astaberry-pro', brandTag: 'Astaberry Professional', steps: '6 steps' },
          { name: 'Skin Brightening (Astaberry Professional)', price: '₹1200', serviceId: 'facial-skin-brightening-astaberry-pro', brandTag: 'Astaberry Professional', steps: '6 steps' },
          { name: 'Gotu Kola (Astaberry Professional)', price: '₹1200', serviceId: 'facial-gotu-kola-astaberry-pro', brandTag: 'Astaberry Professional', steps: '6 steps' },
          { name: 'Hydra Facial (Puckdee)', price: '₹1500', serviceId: 'facial-hydra-puckdee', brandTag: 'Puckdee', steps: '6 steps' },
          { name: 'Korean Facial (Puckdee)', price: '₹1500', serviceId: 'facial-korean-puckdee', brandTag: 'Puckdee', steps: '6 steps' },
          { name: 'Hydra Facial (Hills)', price: '₹1500', serviceId: 'facial-hydra-hills', brandTag: 'Hills', steps: '6 steps' },
        ],
      },
      {
        id: 'ozone-glow',
        label: 'Ozone / Glow Facials',
        items: [
          { name: 'Complexion Brightening (Ozone)', price: '₹1500', serviceId: 'facial-complexion-brightening-ozone', brandTag: 'Ozone', steps: '7 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Illuminous Gold (Ozone)', price: '₹1500', serviceId: 'facial-illuminous-gold-ozone', brandTag: 'Ozone', steps: '6 steps', image: '/images/services/facial-glow.webp' },
          { name: 'Glow 4 Sure (Ozone)', price: '₹1200', serviceId: 'facial-glow-4-sure-ozone', brandTag: 'Ozone', steps: '6 steps', image: '/videos/posters/salon-reel-7-poster.webp' },
          { name: 'Rice Water (Oxygluta)', price: '₹1800', serviceId: 'facial-rice-water-oxygluta', brandTag: 'Oxygluta', steps: '6 steps', image: '/images/services/hydra-facial.webp' },
          { name: 'Glutathione (Oxygluta)', price: '₹1800', serviceId: 'facial-glutathione-oxygluta', brandTag: 'Oxygluta', steps: '6 steps', image: '/images/services/hydra-facial.webp' },
        ],
      },
      {
        id: 'premium-facials',
        label: 'Premium Facials',
        items: [
          { name: 'Hydra Shine (Kanpaki)', price: '₹1800', serviceId: 'facial-hydra-shine-kanpaki', brandTag: 'Kanpaki', steps: '5 steps', image: '/images/services/hydra-facial.webp' },
          { name: 'Pura Shine (Kanpaki)', price: '₹2500', serviceId: 'facial-pura-shine-kanpaki', brandTag: 'Kanpaki', steps: '7 steps', image: '/videos/posters/salon-reel-7-poster.webp' },
          { name: 'Glass Glow Skin (Kanpaki)', price: '₹3000', serviceId: 'facial-glass-glow-kanpaki', brandTag: 'Kanpaki', steps: '11 steps', image: '/images/services/hydra-facial.webp' },
          { name: 'Radiant Platinum (Ozone)', price: '₹1500', serviceId: 'facial-radiant-platinum-ozone', brandTag: 'Ozone', steps: '6 steps', image: '/images/services/mask-rubber.webp' },
          { name: 'Glow Radiance Professional', price: '₹2000', serviceId: 'facial-glow-radiance-pro', brandTag: 'Professional', steps: '5 steps', image: '/images/services/facial-glow.webp' },
        ],
      },
      {
        id: 'budget-express',
        label: 'Budget / Express Facials',
        items: [
          { name: 'Radiant Diamond (Lotus)', price: '₹800', serviceId: 'facial-radiant-diamond-lotus', brandTag: 'Lotus', steps: '4 steps' },
          { name: 'Skin Brightening Professional (O3+)', price: '₹1500', serviceId: 'facial-skin-brightening-pro-o3', brandTag: 'O3+', steps: '5 steps' },
          { name: 'Skin Soft (Anti-Tan)', price: '₹1200', serviceId: 'facial-skin-soft-antitan', brandTag: 'Anti-Tan', steps: '6 steps' },
          { name: 'Cocoa Butter', price: '₹800', serviceId: 'facial-cocoa-butter', steps: '4 steps' },
          { name: 'Cocoa Coffee', price: '₹800', serviceId: 'facial-cocoa-coffee', steps: '4 steps' },
        ],
      },
    ],
  },
  {
    id: 'waxing-menu',
    category: 'waxing-menu',
    categoryLabel: 'WAXING MENU',
    name: 'Body Waxing / Face Wax Menu',
    desc: 'Switch between Normal, White & Rica Wax, plus Korean Glass Gel & Face Wax.',
    bookingLabel: 'Book Waxing Service',
    minutes: 30,
    startingPrice: 50,
    image: '/images/services/waxing-care.webp',
    items: [],
    subGroups: [
      {
        id: 'body-waxing',
        label: 'Body Waxing',
        hasWaxVariantMatrix: true,
        items: [
          {
            name: 'Full Hand Wax',
            price: '₹200',
            serviceId: 'wax-full-hand',
            waxVariants: {
              normal: { label: 'Normal', price: '₹200', numericPrice: 200 },
              white: { label: 'White', price: '₹250', numericPrice: 250 },
              rica: { label: 'Rica Wax', price: '₹350', numericPrice: 350 },
            },
          },
          {
            name: 'Half Hand Wax',
            price: '₹100',
            serviceId: 'wax-half-hand',
            waxVariants: {
              normal: { label: 'Normal', price: '₹100', numericPrice: 100 },
              white: { label: 'White', price: '₹150', numericPrice: 150 },
              rica: { label: 'Rica Wax', price: '₹200', numericPrice: 200 },
            },
          },
          {
            name: 'Full Leg Wax',
            price: '₹400',
            serviceId: 'wax-full-leg',
            waxVariants: {
              normal: { label: 'Normal', price: '₹400', numericPrice: 400 },
              white: { label: 'White', price: '₹500', numericPrice: 500 },
              rica: { label: 'Rica Wax', price: '₹700', numericPrice: 700 },
            },
          },
          {
            name: 'Half Leg Wax',
            price: '₹200',
            serviceId: 'wax-half-leg',
            waxVariants: {
              normal: { label: 'Normal', price: '₹200', numericPrice: 200 },
              white: { label: 'White', price: '₹300', numericPrice: 300 },
              rica: { label: 'Rica Wax', price: '₹400', numericPrice: 400 },
            },
          },
          {
            name: 'Full Body Wax',
            price: '₹1000',
            serviceId: 'wax-full-body',
            waxVariants: {
              normal: { label: 'Normal', price: '₹1000', numericPrice: 1000 },
              white: { label: 'White', price: '₹1200', numericPrice: 1200 },
              rica: { label: 'Rica Wax', price: '₹1500', numericPrice: 1500 },
            },
          },
          {
            name: 'Korean Glass Gel Wax Hands / Legs',
            price: '₹400 / ₹800',
            serviceId: 'wax-korean-glass-gel',
            dualOptions: [
              { id: 'hands', label: 'Hands', price: '₹400', numericPrice: 400 },
              { id: 'legs', label: 'Legs', price: '₹800', numericPrice: 800 },
            ],
          },
        ],
      },
      {
        id: 'face-wax',
        label: 'Face Wax',
        items: [
          { name: 'Eyebrows Wax', price: '₹50', serviceId: 'wax-eyebrows' },
          { name: 'Forehead Wax', price: '₹50', serviceId: 'wax-forehead' },
          { name: 'Chin Wax', price: '₹50', serviceId: 'wax-chin' },
          { name: 'Upper Lips Wax', price: '₹50', serviceId: 'wax-upper-lips' },
          { name: 'Side Locks Wax', price: '₹100', serviceId: 'wax-side-locks' },
        ],
      },
    ],
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'pre-bridal-1',
    serviceId: 'package-pre-bridal-1',
    badge: 'BRIDAL PACKAGE 01',
    name: 'Pre-Bridal Packages',
    price: '₹15999',
    numericPrice: 15999,
    minutes: 360,
    image: '/images/services/pre-bridal-1.webp',
    includes: [
      'Advance Facial x 2',
      'Bleach/D-Tan x 2',
      'Full Body Blond',
      'Full Body Rica Wax',
      'Body Polishing Manicure',
      'Pedicure',
      'Manicure',
      'Advance Hair Spa',
      'Threading',
      'Upperlips',
      'Forehead',
      'HD Makeup',
    ],
  },
  {
    id: 'pre-bridal-2',
    serviceId: 'package-pre-bridal-2',
    badge: 'BRIDAL PACKAGE 02',
    name: 'Pre-Bridal 2 Packages',
    price: '₹20999',
    numericPrice: 20999,
    minutes: 420,
    image: '/images/services/pre-bridal-2.webp',
    includes: [
      'Advance Facial x 2',
      'Bleach/D-Tan x 2',
      'Full Body Blond',
      'Full Body Rica Wax',
      'Body Polishing Manicure',
      'Crystal Pedicure',
      'Crystal Manicure',
      'Hair botox',
      'Advance Hair Spa',
      'Threading',
      'Upperlips',
      'Forehead',
      'HD Makeup',
    ],
  },
];

// Derive flat categorized menus & directory entries directly from the real studio sheets
export const PRICE_MENU_CATEGORIES: PriceMenuCategory[] = STUDIO_CATEGORY_CARDS.map((card) => ({
  id: card.id,
  title: card.name,
  subtitle: card.desc || card.categoryLabel,
  bookingLabel: card.bookingLabel,
  items: card.subGroups ? card.subGroups.flatMap((g) => g.items) : card.items,
  subGroups: card.subGroups,
}));

const parseNumericPrice = (price: string): number => {
  const num = parseInt(price.replace(/[^\d]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
};

let serviceCounter = 1;
const flattenServices = (): ServiceItem[] => {
  const list: ServiceItem[] = [];

  for (const card of STUDIO_CATEGORY_CARDS) {
    const groups = card.subGroups
      ? card.subGroups
      : [{ id: 'default', label: card.categoryLabel, items: card.items }];

    for (const grp of groups) {
      for (const item of grp.items) {
        if (item.waxVariants) {
          const variants = [
            { id: 'normal', label: item.waxVariants.normal.label, price: item.waxVariants.normal.price, numericPrice: item.waxVariants.normal.numericPrice },
            { id: 'white', label: item.waxVariants.white.label, price: item.waxVariants.white.price, numericPrice: item.waxVariants.white.numericPrice },
            { id: 'rica', label: item.waxVariants.rica.label, price: item.waxVariants.rica.price, numericPrice: item.waxVariants.rica.numericPrice },
          ];
          list.push({
            id: item.serviceId,
            num: String(serviceCounter++).padStart(2, '0'),
            name: item.name,
            category: card.category,
            categoryLabel: card.categoryLabel,
            subGroupLabel: grp.label,
            desc: `${grp.label} — Choose Normal (${variants[0].price}), White (${variants[1].price}), or Rica Wax (${variants[2].price}).`,
            minutes: card.minutes,
            price: variants[0].numericPrice,
            priceDisplay: `${variants[0].price} / ${variants[1].price} / ${variants[2].price}`,
            variantOptions: variants,
            image: item.image || card.image,
            features: variants.map((v) => `${v.label}: ${v.price}`),
          });
        } else if (item.dualOptions) {
          const opts = item.dualOptions.map((o) => ({
            id: o.id,
            label: o.label,
            price: o.price,
            numericPrice: o.numericPrice,
          }));
          list.push({
            id: item.serviceId,
            num: String(serviceCounter++).padStart(2, '0'),
            name: item.name,
            category: card.category,
            categoryLabel: card.categoryLabel,
            subGroupLabel: grp.label,
            desc: `${grp.label} — Choose ${opts.map((o) => `${o.label} (${o.price})`).join(' or ')}.`,
            minutes: card.minutes,
            price: opts[0].numericPrice,
            priceDisplay: item.price,
            variantOptions: opts,
            image: item.image || card.image,
            features: opts.map((o) => `${o.label}: ${o.price}`),
          });
        } else {
          const features: string[] = [];
          if (item.brandTag) features.push(item.brandTag);
          if (item.steps) features.push(item.steps);
          if (card.subGroups) features.push(grp.label);

          list.push({
            id: item.serviceId,
            num: String(serviceCounter++).padStart(2, '0'),
            name: item.name,
            category: card.category,
            categoryLabel: card.categoryLabel,
            subGroupLabel: grp.label,
            desc: `${card.subGroups ? `${grp.label} — ` : ''}${item.name}${item.steps ? ` (${item.steps})` : ''}.`,
            minutes: card.minutes,
            price: parseNumericPrice(item.price),
            popular: card.popular,
            image: item.image || card.image,
            steps: item.steps,
            brandTag: item.brandTag,
            features: features.length ? features : undefined,
          });
        }
      }
    }
  }

  for (const pkg of BRIDAL_PACKAGES) {
    list.push({
      id: pkg.serviceId,
      num: String(serviceCounter++).padStart(2, '0'),
      name: pkg.name,
      category: 'packages',
      categoryLabel: 'PRE-BRIDAL PACKAGES',
      desc: pkg.includes.join(', '),
      minutes: pkg.minutes,
      price: pkg.numericPrice,
      popular: true,
      image: pkg.image,
      features: pkg.includes,
    });
  }

  return list;
};

export const SERVICES: ServiceItem[] = flattenServices();

export const RECEIPT_LINES: ReceiptLine[] = [
  { name: 'Hair cut', price: 200, serviceId: 'hair-cut' },
  { name: 'Haircut and Blow dryer & Wash', price: 500, serviceId: 'haircut-blow-dryer-wash' },
  { name: 'Root Touchup (wella / Loreal)', price: 800, serviceId: 'root-touchup-wella-loreal' },
  { name: 'Global Hair Color', price: 3000, serviceId: 'global-hair-color' },
  { name: 'Basic Hair Spa', price: 800, serviceId: 'basic-hair-spa' },
  { name: 'Keratin', price: 3000, serviceId: 'protein-keratin' },
  { name: 'Smoothning', price: 3500, serviceId: 'texture-smoothning' },
  { name: 'HD BRIDAL MAKEUP', price: 8500, serviceId: 'makeup-hd-bridal' },
  { name: 'Skin Tightening (R.A)', price: 800, serviceId: 'facial-skin-tightening-ra' },
  { name: 'Glass Glow Skin (Kanpaki)', price: 3000, serviceId: 'facial-glass-glow-kanpaki' },
  { name: 'Full Body Wax (Rica Wax)', price: 1500, serviceId: 'wax-full-body-rica' },
  { name: 'Pre-Bridal Packages', price: 15999, serviceId: 'package-pre-bridal-1' },
];

export const BEFORE_AFTER_GALLERY: BeforeAfterPair[] = [
  {
    id: 'ba-01',
    pairNumber: '01',
    title: 'Sleek Hair Smoothing & Trim',
    category: 'Hair Texture',
    desc: 'Frizzy, wavy lengths transformed into smooth, glassy straight hair at Apsara Salon NIT 5, Faridabad.',
    beforeImage: '/images/gallery/before-after/01-before.webp',
    afterImage: '/images/gallery/before-after/01-after.webp',
    beforeAlt: 'Before hair smoothing treatment — natural wavy and frizzy hair at Apsara Salon Faridabad',
    afterAlt: 'After hair smoothing treatment — sleek glossy straight hair finish at Apsara Salon NIT 5',
  },
  {
    id: 'ba-02',
    pairNumber: '02',
    title: 'Dimensional Highlights & Waves',
    category: 'Hair Colour',
    desc: 'Dark lengths refreshed with blended fine golden highlights and soft salon wave styling.',
    beforeImage: '/images/gallery/before-after/02-before.webp',
    afterImage: '/images/gallery/before-after/02-after.webp',
    beforeAlt: 'Before hair highlights — uncoloured dark hair in chair at Apsara Salon Faridabad',
    afterAlt: 'After hair highlights — dimensional golden strands and soft wave styling at Apsara Salon NIT 5',
  },
  {
    id: 'ba-03',
    pairNumber: '03',
    title: 'Blended Balayage & Waves',
    category: 'Hair Colour',
    desc: 'Outgrown tones refreshed into multi-dimensional ash-caramel highlights and effortless waves.',
    beforeImage: '/images/gallery/before-after/03-before.webp',
    afterImage: '/images/gallery/before-after/03-after.webp',
    beforeAlt: 'Before balayage hair colour — uneven outgrown tones at Apsara Salon Faridabad',
    afterAlt: 'After balayage hair colour — blended dimensional ash-caramel highlights and waves at Apsara Salon',
  },
  {
    id: 'ba-04',
    pairNumber: '04',
    title: 'Honey-Caramel Streaks & Curls',
    category: 'Hair Colour',
    desc: 'Natural dark hair elevated with warm honey-caramel ribbons and sculpted blowout curls.',
    beforeImage: '/images/gallery/before-after/04-before.webp',
    afterImage: '/images/gallery/before-after/04-after.webp',
    beforeAlt: 'Before hair colouring — natural dark wavy hair at Apsara Salon NIT 5 Faridabad',
    afterAlt: 'After hair colouring — honey-caramel highlights and sculpted curls at Apsara Salon Faridabad',
  },
  {
    id: 'ba-05',
    pairNumber: '05',
    title: 'Glossy Straightening & Trim',
    category: 'Protein Care',
    desc: 'Textured, uneven ends refined into an even, glossy straight U-cut silhouette.',
    beforeImage: '/images/gallery/before-after/05-before.webp',
    afterImage: '/images/gallery/before-after/05-after.webp',
    beforeAlt: 'Before straightening and trim — medium textured hair at Apsara Salon Faridabad',
    afterAlt: 'After straightening and trim — smooth glossy straight finish at Apsara Salon NIT 5',
  },
  {
    id: 'ba-06',
    pairNumber: '06',
    title: 'Silk Protein & Frizz Control',
    category: 'Protein Care',
    desc: 'Coarse, frizz-prone hair transformed into smooth, silky straight alignment.',
    beforeImage: '/images/gallery/before-after/06-before.webp',
    afterImage: '/images/gallery/before-after/06-after.webp',
    beforeAlt: 'Before protein hair treatment — dry frizz-prone hair at Apsara Salon Faridabad',
    afterAlt: 'After protein hair treatment — sleek silky straight hair finish at Apsara Salon NIT 5',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', title: 'Signature Haircut & Styling', image: '/images/gallery/gallery-scissors.webp', tag: 'Haircut', category: 'photos', desc: 'Custom shear architecture aligned with cranial contouring and natural hair growth.' },
  { id: '2', title: 'Master Beard Sculpting', image: '/images/gallery/gallery-beard.webp', tag: 'Beard', category: 'photos', desc: 'Precision straight razor lineup with hot eucalyptus steam towel and sandalwood oil.' },
  { id: '3', title: 'Modern Texture & Fade', image: '/images/gallery/gallery-fade.webp', tag: 'Fade', category: 'photos', desc: 'Surgical skin fade blending into a modern textured crop with matte clay finish.' },
  { id: '4', title: 'Precision Hair Styling', image: '/images/gallery/gallery-tools.webp', tag: 'Styling', category: 'photos', desc: 'Scissor-over-comb detail work, sanitized ceramic blade equipment, and artisan grooming.' },
  { id: '9', title: 'Takara Belmont Luxury Chair', image: '/images/gallery/gallery-chair.webp', tag: 'Studio', category: 'photos', desc: 'Original leather hydraulic salon chair with Japanese steel frame and ergonomic comfort.' },
  { id: '10', title: 'Zero-Gap Clipper Fade', image: '/images/gallery/gallery-clippers.webp', tag: 'Fade', category: 'photos', desc: 'Rotary motor clippers delivering clean transitions and micro-taper detail.' },
  { id: '11', title: 'Soft Glam Makeup & Wavy Blowout', image: '/images/gallery/makeup-after-1.webp', tag: 'Makeup', category: 'photos', desc: 'Fresh party makeup look paired with voluminous soft waves crafted in our NIT 5 studio.' },
  { id: '12', title: 'Artisan Scissor & Crop Styling', image: '/videos/posters/salon-reel-1-poster.webp', tag: 'Styling', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-1.mp4', desc: 'Watch our master stylist sculpt and finish modern textured hair architecture.' },
  { id: '13', title: 'Precision Fade & Crisp Edge', image: '/videos/posters/salon-reel-2-poster.webp', tag: 'Fade', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-2.mp4', desc: 'Seamless skin fade transition and surgical razor edge-up in motion.' },
  { id: '14', title: 'Bespoke Hair Transformation', image: '/videos/posters/salon-reel-3-poster.webp', tag: 'Haircut', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-3.mp4', desc: 'Full custom haircut tailored to facial geometry and natural hair flow.' },
  { id: '15', title: 'Hot Towel Beard Sculpting', image: '/videos/posters/salon-reel-4-poster.webp', tag: 'Beard', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-4.mp4', desc: 'Straight razor contouring, hot steam compress, and artisan beard shaping.' },
  { id: '16', title: 'Keratin Smoothing & Glass Finish', image: '/videos/posters/salon-reel-5-poster.webp', tag: 'Treatment', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-5.mp4', desc: 'Intensive smoothing therapy delivering mirror shine and frizz-free locks.' },
  { id: '17', title: 'Dimensional Balayage & Highlights', image: '/videos/posters/salon-reel-6-poster.webp', tag: 'Color', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-6.mp4', desc: 'Multi-tonal Italian pigment blending and silken salon blowout finish.' },
  { id: '18', title: 'Hydra-Glow Facial Rejuvenation', image: '/videos/posters/salon-reel-7-poster.webp', tag: 'Facial', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-7.mp4', desc: 'Ultrasonic pore cleansing, cooling jade roll, and radiant skin rejuvenation.' },
  { id: '19', title: 'Moroccan Steam Hair Spa Therapy', image: '/videos/posters/salon-reel-8-poster.webp', tag: 'Spa', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-8.mp4', desc: 'Herbal steam wrap, deep cuticle replenishment, and scalp tension relief.' },
  { id: '20', title: 'Apsara Salon Studio Experience', image: '/videos/posters/salon-reel-9-poster.webp', tag: 'Studio', category: 'reels', isVideo: true, videoUrl: '/videos/salon-reel-9.mp4', desc: 'Inside our NIT 5, Faridabad studio: luxury hydraulic chairs, heritage craft, and atmosphere.' },
  { id: '21', title: 'Dimensional Color & Styled Waves', image: '/videos/posters/salon-reel-10-poster.webp', tag: 'Color', category: 'reels', isVideo: true, videoUrl: '/videos/after%202.mp4', desc: 'Real studio reveal showcasing dimensional highlights and effortless bouncy waves.' },
  { id: '22', title: 'Silky Straight & Protein Finish', image: '/videos/posters/salon-reel-11-poster.webp', tag: 'Treatment', category: 'reels', isVideo: true, videoUrl: '/videos/after%203.mp4', desc: 'Mirror-smooth straightening and protein nourishment result straight from our studio floor.' },
  { id: '23', title: 'Balayage & Blowout Curls Reveal', image: '/videos/posters/salon-reel-12-poster.webp', tag: 'Styling', category: 'reels', isVideo: true, videoUrl: '/videos/after%205.mp4', desc: 'Warm blended highlights finished with defined textured curls and radiant volume.' },
  { id: '24', title: 'Smooth Blowout & Texture Refresh', image: '/videos/posters/salon-reel-13-poster.webp', tag: 'Styling', category: 'reels', isVideo: true, videoUrl: '/videos/WhatsApp%20Video%202026-12-21%20at%201.55.17%20PM.mp4', desc: 'Soft healthy shine and natural movement after precision cutting and blow-dry styling.' },
  { id: '25', title: 'Mirror-Shine Keratin & Repair', image: '/videos/posters/salon-reel-14-poster.webp', tag: 'Treatment', category: 'reels', isVideo: true, videoUrl: '/videos/WhatsApp%20Video%202026-12-21%20at%201.55.18%20PM%20(1).mp4', desc: 'Frizz-free gloss and restored cuticle smoothness filmed live after treatment.' },
  { id: '26', title: 'Academy Practice & Vanity Station', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.27%20AM.jpeg', tag: 'Academy', category: 'photos', desc: 'Dedicated hairdressing practice and illuminated makeup vanity stations inside our NIT 5, Faridabad studio.' },
  { id: '27', title: 'Apsara Salon Reception & Lounge', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.28%20AM.jpeg', tag: 'Studio', category: 'photos', desc: 'Welcome desk and consultation lounge at Apsara Salon Unisex & Academy, NIT 5, Faridabad.' },
  { id: '28', title: 'Academy Certifications & Product Display', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.28%20AM%20(1).jpeg', tag: 'Studio', category: 'photos', desc: 'Professional academy certificates and hair care range displayed at our NIT 5 studio entrance.' },
  { id: '29', title: 'Studio Interior & Certificate Wall', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM.jpeg', tag: 'Studio', category: 'photos', desc: 'Client seating lounge framed by training credentials from L’Oréal and Wella education programs.' },
  { id: '30', title: 'Pedicure & Hair Wash Spa Zone', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(1).jpeg', tag: 'Spa', category: 'photos', desc: 'Reclining shampoo station and pedicure chairs designed for relaxing treatments.' },
  { id: '31', title: 'Unisex Styling Floor & Mirrors', image: '/images/gallery/WhatsApp%20Image%202026-11-28%20at%201.47.29%20AM%20(2).jpeg', tag: 'Studio', category: 'photos', desc: 'Multiple styling chairs and full-length illuminated mirrors on our Faridabad salon floor.' },
];
