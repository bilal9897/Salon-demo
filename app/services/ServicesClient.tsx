'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES, BRAND_CONFIG, RECEIPT_LINES } from '@/lib/data';
import { SERVICES_DIRECTORY_FAQS } from '@/lib/seo-pages';
import { trackEvent } from '@/lib/analytics';
import { ServiceItem } from '@/lib/types';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { Footer } from '@/components/barbershop/Footer';
import { PriceMenuCard } from '@/components/barbershop/PriceMenuCard';
import {
  ArrowLeft,
  Search,
  Filter,
  Clock,
  Check,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Receipt,
  Scissors
} from 'lucide-react';

const SERVICE_GUIDE_LINKS = [
  { href: '/services/haircut-and-styling', label: 'Haircut & Styling' },
  { href: '/services/hair-colour', label: 'Hair Colour' },
  { href: '/services/keratin', label: 'Keratin & Smoothing' },
  { href: '/services/nanoplastia', label: 'Nanoplastia' },
  { href: '/services/hair-spa', label: 'Hair Spa' },
  { href: '/services/skin-care', label: 'Skin, Facials & Waxing' },
  { href: '/services/bridal-makeup', label: 'Bridal Makeup' },
  { href: '/services/pre-bridal-packages', label: 'Pre-Bridal Packages' },
  { href: '/academy', label: 'Academy' },
];

export default function ServicesClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [showReceiptTicket, setShowReceiptTicket] = useState<boolean>(false);
  const [showAllServices, setShowAllServices] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: `All (${SERVICES.length})` },
    { id: 'mask-body', label: 'Mask & Body Care' },
    { id: 'hand-foot', label: 'Hand & Foot Care' },
    { id: 'hair-services', label: 'Hair Services' },
    { id: 'hair-coloring', label: 'Hair Coloring' },
    { id: 'hair-spa', label: 'Hair Spa & Massage' },
    { id: 'hair-protein', label: 'Hair Protein' },
    { id: 'hair-texture', label: 'Hair Texture' },
    { id: 'makeup', label: 'Makeup' },
    { id: 'detan-bleach', label: 'De-Tan / Bleach' },
    { id: 'facial-menu', label: 'Facial Menu' },
    { id: 'advanced-facials', label: 'Advanced Facials' },
    { id: 'waxing-menu', label: 'Waxing Menu' },
    { id: 'packages', label: 'Pre-Bridal Packages' },
  ];

  // Sync URL category hash on initial mount and on hash navigation
  React.useEffect(() => {
    trackEvent('service_page_engagement', { page: '/services' });
    const applyHash = () => {
      if (typeof window === 'undefined' || !window.location.hash) return;
      const hash = window.location.hash.replace('#', '');
      const valid = categories.find(c => c.id === hash);
      if (valid) {
        setSelectedCategory(valid.id);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const filteredServices = useMemo(() => {
    return SERVICES.filter(svc => {
      const matchesCategory = selectedCategory === 'all' || svc.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        svc.name.toLowerCase().includes(q) ||
        svc.desc.toLowerCase().includes(q) ||
        svc.categoryLabel.toLowerCase().includes(q) ||
        (svc.features && svc.features.some(f => f.toLowerCase().includes(q)));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const visibleServices = useMemo(() => {
    if (showAllServices || selectedCategory !== 'all' || searchQuery.trim() !== '') {
      return filteredServices;
    }
    return filteredServices.slice(0, 12);
  }, [filteredServices, showAllServices, selectedCategory, searchQuery]);

  const handleBookService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const faqs = SERVICES_DIRECTORY_FAQS;

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header onOpenBooking={() => setIsBookingOpen(true)} />

      <div className="pt-28 sm:pt-36 pb-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-border/30 pb-4">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <span className="eyebrow text-bronze text-xs">OFFICIAL SERVICE DIRECTORY</span>
        </div>

        {/* Hero Title & Description */}
        <div className="space-y-4 max-w-3xl">
          <span className="eyebrow text-bronze">SERVICES &amp; PRICING</span>
          <h1 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            Apsara Services.<br />
            <span className="text-muted-foreground">Every cut, color &amp; treatment.</span>
          </h1>
          <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed pt-2">
            Explore our complete service menu across 12 studio categories and Pre-Bridal Packages in NIT 5, Faridabad — open daily 8:30 AM – 9:00 PM.
          </p>

          {/* Dedicated Service Landing Pages Internal Navigation */}
          <div className="pt-2 flex flex-wrap gap-2">
            {SERVICE_GUIDE_LINKS.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-bronze font-mono text-[10px] uppercase tracking-wider text-foreground/85 transition-colors"
              >
                {guide.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Search & Horizontally Scrollable Category Filter Controls */}
        <div className="space-y-4 border-b border-border/30 pb-6">
          {/* Search Input */}
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search services (e.g., keratin, rica wax, kanpaki, makeup)..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#141417] border border-white/10 text-xs font-mono text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-bronze"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Selector Pills (Horizontally scrollable) */}
          <div id="categories" className="flex items-center flex-nowrap gap-2 overflow-x-auto pb-1 scrollbar-none ios-smooth-scroll scroll-mt-28">
            <Filter className="h-4 w-4 text-muted-foreground mr-1 shrink-0" />
            {categories.map(cat => (
              <button
                key={cat.id}
                id={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all scroll-mt-32 shrink-0 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'border border-bronze bg-elevated text-foreground font-bold shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <h2 className="sr-only">Service Menu Directory</h2>
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 space-y-4 border border-dashed border-border/40 rounded-2xl p-8">
            <Scissors className="h-8 w-8 text-muted-foreground mx-auto" />
            <h3 className="font-archivo text-xl text-foreground">No matching services found</h3>
            <p className="font-sans text-xs text-muted-foreground">
              Try adjusting your search query or switching to another category.
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="ios-btn-dark-pill !py-2 !px-4 text-xs font-bold mx-auto"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {visibleServices.map(svc => (
              <div
                key={svc.id}
                style={{ contentVisibility: 'auto', containIntrinsicSize: '0 400px' }}
                className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group"
              >
                {/* Image Banner */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center grayscale contrast-105 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141417] via-[#141417]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="eyebrow bg-background/90 px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full">
                      {svc.categoryLabel}
                    </span>
                    {svc.popular && (
                      <span className="eyebrow bg-bronze/90 text-background px-2.5 py-1 text-[9px] font-bold rounded-full flex items-center gap-1 shadow-md">
                        <Sparkles className="h-3 w-3" />
                        POPULAR
                      </span>
                    )}
                  </div>

                  {/* Price & Duration Overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-muted-foreground tracking-wider block">
                        PRICE
                      </span>
                      <span className="font-doto text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                        {svc.priceDisplay || `₹${svc.price}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/90 px-3 py-1 rounded-full border border-white/10">
                      <Clock className="h-3 w-3 text-bronze" />
                      <span>{svc.minutes} MIN</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide">
                      {svc.name}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>

                  {/* Features */}
                  {svc.features && svc.features.length > 0 && (
                    <div className="pt-2 border-t border-white/10 space-y-1.5 font-mono text-xs text-foreground/80">
                      {svc.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-bronze shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pricing Tier Pills for Multi-Option Waxing Services (No duplicate cards) */}
                  {svc.variantOptions && svc.variantOptions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {svc.variantOptions.map(opt => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleBookService(`${svc.id}-${opt.id}`)}
                          className="px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/15 border border-white/15 hover:border-bronze font-mono text-[10px] text-foreground transition-colors cursor-pointer"
                        >
                          {opt.label} {opt.price}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Booking Action */}
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => handleBookService(svc.id)}
                      className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze"
                    >
                      <span>Book Service for {svc.priceDisplay || `₹${svc.price}`}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-bronze" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {!showAllServices && selectedCategory === 'all' && searchQuery.trim() === '' && filteredServices.length > 12 && (
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={() => setShowAllServices(true)}
                className="ios-btn-dark-pill !py-3 !px-6 text-xs font-bold hover:border-bronze"
              >
                <span>Show All {filteredServices.length} Services</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze" />
              </button>
            </div>
          )}
          </div>
        )}

        {/* Studio Categorized Rate Card */}
        <div className="py-8 border-t border-border/30 space-y-6">
          <div className="text-center space-y-2">
            <span className="eyebrow text-bronze text-xs">RATE CARD</span>
            <h2 className="display text-4xl sm:text-6xl text-foreground">
              Official Price Menu.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
              Select any service below to reserve your appointment directly via WhatsApp.
            </p>
          </div>
          <PriceMenuCard
            onSelectService={idOrName => {
              const matched = SERVICES.find(
                s => s.id === idOrName || s.name.toLowerCase().includes(idOrName.toLowerCase())
              );
              handleBookService(matched ? matched.id : SERVICES[0].id);
            }}
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        </div>

        {/* Vintage Thermal Receipt Quick View Toggle */}
        <div className="border border-border/40 bg-card rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-full bg-bronze/10 text-bronze border border-bronze/30">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-archivo text-lg text-foreground font-bold">
                  Quick Thermal Price Ticket
                </h3>
                <p className="font-sans text-xs text-muted-foreground">
                  View an official compact line-by-line summary of all salon rates.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowReceiptTicket(!showReceiptTicket)}
              className="ios-btn-dark-pill !py-2.5 !px-5 text-xs font-semibold hover:border-bronze shrink-0 shadow-md"
            >
              <span>{showReceiptTicket ? 'Hide Ticket' : 'Show Thermal Ticket'}</span>
            </button>
          </div>

          {showReceiptTicket && (
            <div className="mt-6 font-mono text-xs max-w-xl mx-auto bg-background/80 border border-border/60 p-6 rounded-xl space-y-3">
              <div className="text-center pb-3 border-b border-dashed border-border/60 space-y-1">
                <div className="font-bold text-sm text-foreground">APSARA SALON UNISEX &amp; ACADEMY</div>
                <div className="text-[10px] text-muted-foreground uppercase">Rate Card • NIT 5, Faridabad</div>
              </div>
              <div className="divide-y divide-border/20 space-y-2 pt-2">
                {RECEIPT_LINES.map((line, idx) => (
                  <div key={idx} className="flex justify-between items-center pt-2">
                    <span className="text-foreground">{line.name}</span>
                    <span className="font-doto font-bold text-bronze">₹{line.price}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-dashed border-border/60 text-[10px] text-muted-foreground text-center">
                ALL PRICES INCLUDE HOT TOWEL &amp; BOTANICAL FINISH
              </div>
            </div>
          )}
        </div>

        {/* Frequently Asked Questions (SEO Content) */}
        <div className="pt-8 space-y-6">
          <div className="space-y-2">
            <span className="eyebrow text-bronze">HELP &amp; INQUIRIES</span>
            <h2 className="display text-3xl sm:text-4xl text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="p-5 sm:p-6 rounded-2xl bg-card border border-white/10 space-y-2.5"
              >
                <div className="flex items-start gap-2.5">
                  <HelpCircle className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                  <h3 className="font-archivo text-sm sm:text-base font-semibold text-foreground">
                    {faq.q}
                  </h3>
                </div>
                <p className="font-sans text-xs text-muted-foreground pl-6 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialServiceId={selectedServiceId}
      />
    </main>
  );
}
