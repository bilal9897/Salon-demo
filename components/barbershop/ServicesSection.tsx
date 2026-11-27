'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { STUDIO_CATEGORY_CARDS } from '@/lib/data';
import { StudioCategoryCard, PriceMenuItem } from '@/lib/types';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedItems, setSelectedItems] = useState<Record<string, PriceMenuItem>>({});

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'hair-cut', label: 'Hair Cut' },
    { id: 'color', label: 'Hair Color' },
    { id: 'treatment', label: 'Hair Treatment' },
    { id: 'face-care', label: 'Face Care' },
    { id: 'beard', label: 'Beard & Shave' },
  ];

  const filteredCards: StudioCategoryCard[] = selectedCategory === 'all'
    ? STUDIO_CATEGORY_CARDS
    : STUDIO_CATEGORY_CARDS.filter(c => c.category === selectedCategory);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [filteredCards]);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = scrollContainerRef.current.clientWidth * 0.8;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleSelectItem = (cardId: string, item: PriceMenuItem) => {
    setSelectedItems(prev => ({
      ...prev,
      [cardId]: item,
    }));
  };

  const handleReserve = (card: StudioCategoryCard, item?: PriceMenuItem) => {
    const targetItem = item || selectedItems[card.id] || card.items[0];
    onSelectService(targetItem.serviceId || card.id);
  };

  return (
    <section id="services" className="relative z-10 px-4 py-12 sm:py-16 md:py-24 sm:px-8 md:px-16 bg-background/50 overflow-hidden">
      <div className="mx-auto max-w-6xl space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="eyebrow text-bronze text-xs sm:text-sm tracking-widest">SERVICES &amp; PRICING</span>
          <h2 className="display text-4xl sm:text-6xl md:text-7xl text-foreground">
            Services &amp; Rates.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Transparent studio rate card for NIT 5, Faridabad. Tap any service below to highlight and reserve your chair instantly.
          </p>
        </div>

        {/* Category Filter Pills and Carousel Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/20 pb-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full transition-all shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'border border-white/80 bg-white text-background font-bold shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Carousel Arrows (only visible when multiple cards are shown) */}
          {filteredCards.length > 1 && (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Previous card"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Next card"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Existing Card Presentation with Embedded Service & Price List */}
        <div
          ref={scrollContainerRef}
          className={`flex gap-5 sm:gap-6 pb-6 overflow-x-auto snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 ${
            filteredCards.length === 1 ? 'justify-center' : ''
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredCards.map(card => {
            const currentItem = selectedItems[card.id] || card.items[0];
            const currentPrice = currentItem ? currentItem.price : `₹${card.startingPrice}`;

            return (
              <div
                key={card.id}
                className="relative shrink-0 w-[86vw] sm:w-[380px] md:w-[410px] snap-center rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group"
              >
                {/* Photo Banner Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
                  <Image
                    src={card.image}
                    alt={card.name}
                    fill
                    sizes="(max-width: 768px) 86vw, 410px"
                    className="object-cover object-center grayscale contrast-105 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/35 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="eyebrow bg-background/85 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full font-bold">
                      {card.categoryLabel}
                    </span>
                    {card.popular && (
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
                        {currentPrice}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/85 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      <Clock className="h-3 w-3 text-bronze" />
                      <span>{card.minutes} MIN</span>
                    </div>
                  </div>
                </div>

                {/* Card Content & Service Price List */}
                <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                  {/* Category Title & Item Count Header */}
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <h4 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide">
                      {card.name}
                    </h4>
                    <span className="text-xs font-mono text-muted-foreground bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
                      {card.items.length} items
                    </span>
                  </div>

                  {/* Authentic Service Rate Sheet List */}
                  <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin divide-y divide-white/5">
                    {card.items.map((item, idx) => {
                      const isSelected = currentItem?.name === item.name;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSelectItem(card.id, item)}
                          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl transition-all cursor-pointer text-left ${
                            isSelected
                              ? 'bg-white/15 border border-bronze text-foreground shadow-sm'
                              : 'hover:bg-white/5 border border-transparent text-foreground/85 hover:text-foreground'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                                isSelected ? 'bg-bronze ring-2 ring-bronze/40' : 'bg-white/30'
                              }`}
                            />
                            <span className="text-xs sm:text-sm font-medium truncate">
                              {item.name}
                            </span>
                          </div>
                          <span className="font-mono text-xs sm:text-sm font-bold text-foreground shrink-0">
                            {item.price}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Direct Reserve Button: Same dark pill button, just changed name */}
                  <div className="pt-3 mt-auto">
                    <button
                      type="button"
                      onClick={() => handleReserve(card, currentItem)}
                      className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze cursor-pointer"
                    >
                      <span>
                        {currentItem && currentItem.name !== card.items[0].name
                          ? `Book ${currentItem.name} (${currentItem.price})`
                          : card.bookingLabel}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-bronze shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right-aligned link to full directory */}
        <div className="pt-2 flex justify-end">
          <Link
            href="/services"
            className="ios-glass-capsule !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
            aria-label="View Full Services &amp; Pricing Directory"
          >
            <span>Full Directory &amp; Pricing</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
