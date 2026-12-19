export type ServiceCategory = 'hair-cut' | 'color' | 'treatment' | 'face-care' | 'beard';

export interface ServiceItem {
  id: string;
  num: string;
  name: string;
  category: ServiceCategory;
  categoryLabel: string;
  desc: string;
  minutes: number;
  price: number;
  popular?: boolean;
  image: string;
  features?: string[];
}

export interface ReceiptLine {
  name: string;
  price: number;
  serviceId: string;
}

export interface PriceMenuItem {
  name: string;
  price: string;
  serviceId?: string;
}

export interface PriceMenuCategory {
  id: string;
  title: string;
  subtitle: string;
  bookingLabel: string;
  items: PriceMenuItem[];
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
