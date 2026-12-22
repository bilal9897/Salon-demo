export type ServiceCategory =
  | 'mask-body'
  | 'hand-foot'
  | 'hair-services'
  | 'hair-coloring'
  | 'hair-spa'
  | 'hair-protein'
  | 'hair-texture'
  | 'makeup'
  | 'detan-bleach'
  | 'facial-menu'
  | 'advanced-facials'
  | 'waxing-menu'
  | 'packages';

export type WaxVariant = 'normal' | 'white' | 'rica';

export interface ServiceVariantOption {
  id: string;
  label: string;
  price: string;
  numericPrice: number;
}

export interface ServiceItem {
  id: string;
  num: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  subGroupLabel?: string;
  desc: string;
  minutes: number;
  price: number;
  priceDisplay?: string;
  variantOptions?: ServiceVariantOption[];
  popular?: boolean;
  image: string;
  features?: string[];
  steps?: string;
  brandTag?: string;
}

export interface ReceiptLine {
  name: string;
  price: number;
  serviceId: string;
}

export interface WaxVariantPricing {
  normal: { label: string; price: string; numericPrice: number };
  white: { label: string; price: string; numericPrice: number };
  rica: { label: string; price: string; numericPrice: number };
}

export interface DualPriceOption {
  id: string;
  label: string;
  price: string;
  numericPrice: number;
}

export interface PriceMenuItem {
  name: string;
  price: string;
  serviceId: string;
  steps?: string;
  brandTag?: string;
  image?: string;
  waxVariants?: WaxVariantPricing;
  dualOptions?: DualPriceOption[];
}

export interface MenuSubGroup {
  id: string;
  label: string;
  hasWaxVariantMatrix?: boolean;
  items: PriceMenuItem[];
}

export interface PriceMenuCategory {
  id: string;
  title: string;
  subtitle: string;
  bookingLabel: string;
  items: PriceMenuItem[];
  subGroups?: MenuSubGroup[];
}

export interface StudioCategoryCard {
  id: string;
  category: ServiceCategory;
  categoryLabel: string;
  name: string;
  desc?: string;
  bookingLabel: string;
  minutes: number;
  startingPrice: number;
  popular?: boolean;
  image: string;
  items: PriceMenuItem[];
  subGroups?: MenuSubGroup[];
}

export interface BridalPackage {
  id: string;
  serviceId: string;
  badge: string;
  name: string;
  price: string;
  numericPrice: number;
  minutes: number;
  image: string;
  includes: string[];
}

export interface StudioPreference {
  id: string;
  name: string;
  role: string;
  desc: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  tag: string;
  category?: string;
  desc?: string;
  isVideo?: boolean;
  videoUrl?: string;
}

export interface BeforeAfterPair {
  id: string;
  pairNumber: string;
  title: string;
  category: string;
  desc: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface GenerationMilestone {
  step: string;
  title: string;
  subtitle: string;
  summary: string;
}

export interface CareerMilestone {
  num: string;
  company: string;
  role?: string;
  description: string;
  regions?: string[];
  note?: string;
}

export interface EducationItem {
  institution: string;
  description: string;
}

export interface BookingState {
  serviceId: string | null;
  preferenceId: string | null;
  date: string | null;
  time: string | null;
  name: string;
  email: string;
  phone: string;
  notes: string;
}
