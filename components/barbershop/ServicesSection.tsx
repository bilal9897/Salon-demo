'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { ServiceItem, ServiceCategory } from '@/lib/types';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Sparkles, Check, Scissors } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair-cut', label: 'Hair Cut' },
    { id: 'color', label: 'Hair Color' },
    { id: 'treatment', label: 'Treatment' },
    { id: 'face-care', label: 'Face Care' },
    { id: 'beard', label: 'Beard & Shave' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

    const itemWidth = clientWidth * 0.75;
    const newIndex = Math.min(
      filteredServices.length - 1,
      Math.max(0, Math.round(scrollLeft / itemWidth))
    );
    setActiveIndex(newIndex);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [filteredServices]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="services" className="relative z-10 px-4 py-8 sm:py-14 md:py-20 sm:px-8 md:px-16 bg-background/50 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="eyebrow text-bronze">SERVICES &amp; PRICING</span>
            <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
              Services.<br />
              <span className="text-muted-foreground">Tailored for you.</span>
            </h2>
            <p className="max-w-md font-sans text-sm sm:text-base text-muted-foreground">
              Categorized salon treatments with upfront pricing. Swipe left to explore cuts, color, therapies, and facials.
            </p>
          </div>

          {/* Swipe / Navigation Indicators */}
          <div className="flex items-center gap-4">
            <div className="font-mono text-xs text-muted-foreground tracking-widest hidden sm:block">
              <span className="text-foreground font-bold font-doto text-sm">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span> / {String(filteredServices.length).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous service"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next service"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-border/30">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                if (scrollContainerRef.current) {
                  scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                }
              }}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-full transition-all shrink-0 ${
                selectedCategory === cat.id
                  ? 'border border-bronze bg-elevated text-foreground font-bold shadow-md'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Left-Swipeable Services Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredServices.map(svc => (
            <div
              key={svc.id}
              className="relative shrink-0 w-[84vw] sm:w-[380px] md:w-[420px] snap-center rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group"
            >
              {/* Image Banner */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                <Image
                  src={svc.image}
                  alt={svc.name}
                  fill
                  sizes="(max-width: 768px) 85vw, 420px"
                  className="object-cover object-center grayscale contrast-105 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="eyebrow bg-background/80 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full">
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
                    <span className="font-doto text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                      ${svc.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    <Clock className="h-3 w-3 text-bronze" />
                    <span>{svc.minutes} MIN</span>
                  </div>
                </div>
              </div>

              {/* Service Details & Features */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide">
                    {svc.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                {/* Key Inclusions / Features */}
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

                {/* Direct Book Button */}
                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze"
                  >
                    <span>Reserve Chair for ${svc.price}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-bronze" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right-aligned small glassy button (no hint text) */}
        <div className="pt-4 flex justify-end border-t border-border/30">
          <Link
            href="/services"
            className="ios-glass-capsule !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
            aria-label="View Services &amp; Pricing"
          >
            <span>Services &amp; Pricing</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
