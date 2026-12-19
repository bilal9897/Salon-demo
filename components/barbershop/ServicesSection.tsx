'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  STUDIO_CATEGORY_CARDS,
  GENERAL_SERVICE_CATEGORIES,
  BRIDAL_PACKAGES,
} from '@/lib/data';
import { StudioCategoryCard, PriceMenuItem, WaxVariant } from '@/lib/types';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Sparkles, Check } from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

const WAX_VARIANT_OPTIONS: { id: WaxVariant; label: string }[] = [
  { id: 'normal', label: 'Normal' },
  { id: 'white', label: 'White' },
  { id: 'rica', label: 'Rica Wax' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Per-card selection state: active subGroup id, selected item serviceId, wax variant, dual option
  const [activeSubGroups, setActiveSubGroups] = useState<Record<string, string>>({});
  const [selectedItemsByCard, setSelectedItemsByCard] = useState<Record<string, PriceMenuItem>>({});
  const [waxVariant, setWaxVariant] = useState<WaxVariant>('normal');
  const [koreanGelPart, setKoreanGelPart] = useState<'hands' | 'legs'>('hands');

  const categories = [
    { id: 'all', label: `All (${STUDIO_CATEGORY_CARDS.length})` },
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
  ];

  const filteredCards: StudioCategoryCard[] =
    selectedCategory === 'all'
      ? STUDIO_CATEGORY_CARDS
      : STUDIO_CATEGORY_CARDS.filter((c) => c.category === selectedCategory);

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

  const getActiveSubGroup = (card: StudioCategoryCard) => {
    if (!card.subGroups || card.subGroups.length === 0) return null;
    const subId = activeSubGroups[card.id];
    return card.subGroups.find((sg) => sg.id === subId) || card.subGroups[0];
  };

  const handleSelectSubGroup = (card: StudioCategoryCard, subGroupId: string) => {
    setActiveSubGroups((prev) => ({ ...prev, [card.id]: subGroupId }));
    const targetGroup = card.subGroups?.find((sg) => sg.id === subGroupId);
    if (targetGroup && targetGroup.items.length > 0) {
      setSelectedItemsByCard((prev) => ({
        ...prev,
        [card.id]: targetGroup.items[0],
      }));
    }
  };

  const handleSelectItem = (cardId: string, item: PriceMenuItem) => {
    setSelectedItemsByCard((prev) => ({
      ...prev,
      [cardId]: item,
    }));
  };

  // Resolve effective price & label & serviceId for an item (accounting for Wax Matrix / Dual Options)
  const resolveItemState = (item: PriceMenuItem) => {
    if (item.waxVariants) {
      const variantData = item.waxVariants[waxVariant];
      return {
        displayName: `${item.name} (${variantData.label})`,
        displayPrice: variantData.price,
        targetServiceId: `${item.serviceId}-${waxVariant}`,
      };
    }
    if (item.dualOptions) {
      const opt =
        item.dualOptions.find((o) => o.id === koreanGelPart) || item.dualOptions[0];
      return {
        displayName: `Korean Glass Gel Wax (${opt.label})`,
        displayPrice: opt.price,
        targetServiceId: `${item.serviceId}-${opt.id}`,
      };
    }
    return {
      displayName: item.name,
      displayPrice: item.price,
      targetServiceId: item.serviceId,
    };
  };

  return (
    <section
      id="services"
      className="relative z-10 px-4 pt-8 pb-6 sm:pt-12 sm:pb-10 md:pt-16 md:pb-12 sm:px-8 md:px-16 bg-background/50 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl space-y-6 sm:space-y-10">
        {/* Section Header (Left-Aligned) */}
        <div className="text-left space-y-3 max-w-3xl">
          <span className="eyebrow text-bronze text-xs sm:text-sm tracking-widest">
            SERVICES &amp; PRICING
          </span>
          <h2 className="display text-4xl sm:text-6xl md:text-7xl text-foreground">
            Services &amp; Rates.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Transparent studio rate card for 5B/20, NIT 5, Faridabad. Tap any service below to highlight and reserve your appointment.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {GENERAL_SERVICE_CATEGORIES.map((pillar) => (
              <span
                key={pillar}
                className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] tracking-wider text-foreground/80 uppercase"
              >
                {pillar}
              </span>
            ))}
          </div>
        </div>

        {/* Horizontally Scrollable Category Filter Bar + Quick-Jump to #packages */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/20 pb-4">
          <div className="flex items-center flex-nowrap gap-2 overflow-x-auto pb-1 scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0 min-w-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-3.5 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider rounded-full transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'border border-white/80 bg-white text-background font-bold shadow-md'
                    : 'text-muted-foreground hover:text-foreground hover:bg-white/5 border border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}

            {/* Quick-Jump Pill to Pre-Bridal Packages */}
            <a
              href="#packages"
              className="px-3.5 py-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider rounded-full transition-all shrink-0 whitespace-nowrap border border-bronze/50 bg-white/[0.06] text-bronze hover:bg-white/15 hover:border-bronze flex items-center gap-1.5"
            >
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>Packages</span>
            </a>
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

        {/* Service Cards Carousel */}
        <div
          ref={scrollContainerRef}
          className={`flex gap-5 sm:gap-6 pb-1.5 sm:pb-2 overflow-x-auto snap-x snap-mandatory scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0 ${
            filteredCards.length === 1 ? 'justify-center' : ''
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredCards.map((card) => {
            const activeSubGroup = getActiveSubGroup(card);
            const activeItems = activeSubGroup ? activeSubGroup.items : card.items;
            const currentItem =
              selectedItemsByCard[card.id] &&
              activeItems.some((i) => i.serviceId === selectedItemsByCard[card.id].serviceId)
                ? selectedItemsByCard[card.id]
                : activeItems[0];

            const resolved = currentItem
              ? resolveItemState(currentItem)
              : {
                  displayName: card.name,
                  displayPrice: `₹${card.startingPrice}`,
                  targetServiceId: card.id,
                };

            return (
              <div
                key={card.id}
                className="relative shrink-0 w-[86vw] sm:w-[380px] md:w-[400px] min-h-[500px] snap-center rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group p-5 sm:p-6"
              >
                {/* Atmospheric Blurry Black & White Background Image */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                  <Image
                    src={card.image}
                    alt={card.name}
                    fill
                    sizes="(max-width: 768px) 86vw, 400px"
                    className="object-cover object-center grayscale contrast-115 brightness-[0.38] blur-[2px] opacity-30 scale-105 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#141417]/80 via-[#141417]/95 to-[#141417]" />
                </div>

                {/* Card Header (Top-Left Category Pill & Top-Right Duration Badge) */}
                <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="eyebrow bg-background/80 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full font-bold whitespace-nowrap truncate">
                    {card.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 shrink-0 whitespace-nowrap">
                    <Clock className="h-3 w-3 text-bronze" />
                    <span>{card.minutes} MIN</span>
                  </div>
                </div>

                {/* Title & Live Selected Price Display */}
                <div className="relative z-10 flex items-end justify-between gap-3 pt-3 pb-2">
                  <div className="min-w-0">
                    <h4 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide leading-tight">
                      {card.name}
                    </h4>
                    <span className="text-[11px] font-mono text-muted-foreground block mt-0.5">
                      {activeItems.length} items available
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] font-mono uppercase text-muted-foreground tracking-wider block">
                      PRICE
                    </span>
                    <span className="font-doto text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                      {resolved.displayPrice}
                    </span>
                  </div>
                </div>

                {/* Sub-Group Tabs & Wax Variant Matrix (only when card has multi-part menus) */}
                {card.subGroups && card.subGroups.length > 0 && (
                  <div className="relative z-10 space-y-2 pt-1 pb-1">
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
                      {card.subGroups.map((sg) => {
                        const isActiveSub = activeSubGroup?.id === sg.id;
                        return (
                          <button
                            key={sg.id}
                            type="button"
                            onClick={() => handleSelectSubGroup(card, sg.id)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                              isActiveSub
                                ? 'bg-white text-black font-bold shadow-sm'
                                : 'bg-white/[0.05] text-muted-foreground border border-white/10 hover:text-foreground hover:border-white/25'
                            }`}
                          >
                            {sg.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Variant Matrix Switcher inside Body Waxing */}
                    {activeSubGroup?.hasWaxVariantMatrix && (
                      <div
                        role="group"
                        aria-label="Wax type selector"
                        className="grid grid-cols-3 gap-1 rounded-full bg-background/80 border border-white/10 p-1"
                      >
                        {WAX_VARIANT_OPTIONS.map((opt) => {
                          const isVarActive = waxVariant === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setWaxVariant(opt.id)}
                              className={`py-1 px-2 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer truncate ${
                                isVarActive
                                  ? 'bg-bronze text-black font-bold shadow-sm'
                                  : 'text-muted-foreground hover:text-foreground'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Selectable Service Rate Sheet Row List */}
                <div className="relative z-10 my-2.5 space-y-0.5 max-h-[220px] sm:max-h-[245px] overflow-y-auto pr-1 scrollbar-thin divide-y divide-white/5 border-t border-b border-white/10 py-1">
                  {activeItems.map((item, idx) => {
                    const isSelected = currentItem?.serviceId === item.serviceId;
                    const rowResolved = item.waxVariants
                      ? item.waxVariants[waxVariant].price
                      : item.dualOptions && isSelected
                      ? (
                          item.dualOptions.find((o) => o.id === koreanGelPart) ||
                          item.dualOptions[0]
                        ).price
                      : item.price;

                    return (
                      <div
                        key={item.serviceId + '-' + idx}
                        role="button"
                        tabIndex={0}
                        onClick={() => handleSelectItem(card.id, item)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectItem(card.id, item);
                          }
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded-lg transition-all cursor-pointer text-left ${
                          isSelected
                            ? 'bg-white/15 border border-bronze text-foreground shadow-sm'
                            : 'hover:bg-white/5 border border-transparent text-foreground/85 hover:text-foreground'
                        }`}
                      >
                        <div className="flex items-start gap-2 min-w-0 pr-2">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 transition-colors ${
                              isSelected ? 'bg-bronze ring-2 ring-bronze/40' : 'bg-white/30'
                            }`}
                          />
                          <div className="min-w-0">
                            <span className="text-xs sm:text-sm font-medium block leading-snug">
                              {item.name}
                            </span>

                            {/* Brand / Line Tag & Facial Step Count cleanly on secondary line */}
                            {(item.steps || item.brandTag) && (
                              <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                                {item.brandTag && (
                                  <span className="inline-block px-1.5 py-0.2 rounded bg-white/[0.06] border border-white/10 font-mono text-[9px] text-bronze uppercase tracking-wider">
                                    {item.brandTag}
                                  </span>
                                )}
                                {item.steps && (
                                  <span className="font-mono text-[10px] text-muted-foreground">
                                    {item.steps}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Interactive Hands / Legs toggle for Korean Glass Gel Wax */}
                            {item.dualOptions && (
                              <div className="flex items-center gap-1.5 mt-1.5">
                                {item.dualOptions.map((opt) => {
                                  const isOptSelected = isSelected && koreanGelPart === opt.id;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelectItem(card.id, item);
                                        setKoreanGelPart(opt.id as 'hands' | 'legs');
                                      }}
                                      className={`px-2 py-0.5 rounded-full text-[9.5px] font-mono border transition-all cursor-pointer ${
                                        isOptSelected
                                          ? 'bg-bronze text-black border-bronze font-bold'
                                          : 'bg-white/5 text-muted-foreground border-white/15 hover:text-white'
                                      }`}
                                    >
                                      {opt.label} {opt.price}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>

                        <span className="font-mono text-xs sm:text-sm font-bold text-foreground shrink-0 pl-1">
                          {rowResolved}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Full-Width Bottom Reservation CTA */}
                <div className="relative z-10 pt-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectService(resolved.targetServiceId)}
                    className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze cursor-pointer"
                  >
                    <span className="truncate">
                      Reserve {resolved.displayName} for {resolved.displayPrice}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-bronze shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Pre-Bridal Packages Section (#packages) directly below individual service cards */}
        <div id="packages" className="scroll-mt-24 pt-4 sm:pt-6 space-y-5 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1.5">
              <span className="eyebrow text-bronze text-[10px] sm:text-xs tracking-[0.25em] block">
                BRIDAL &amp; SPECIAL OCCASION
              </span>
              <h3 className="display text-3xl sm:text-5xl text-foreground">
                Pre-Bridal Packages.
              </h3>
            </div>
            <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-widest">
              02 Curated Packages
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {BRIDAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group p-5 sm:p-6"
              >
                {/* Atmospheric Blurry Studio Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                  <Image
                    src={pkg.image}
                    alt={pkg.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-center grayscale contrast-115 brightness-[0.36] blur-[2px] opacity-30 scale-105 transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#141417]/80 via-[#141417]/95 to-[#141417]" />
                </div>

                {/* Package Header */}
                <div className="relative z-10 flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="eyebrow bg-background/80 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full font-bold whitespace-nowrap">
                    {pkg.badge}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 shrink-0 whitespace-nowrap">
                    <Clock className="h-3 w-3 text-bronze" />
                    <span>{pkg.minutes} MIN</span>
                  </div>
                </div>

                {/* Title & Package Price */}
                <div className="relative z-10 flex items-end justify-between gap-3 pt-3 pb-3">
                  <div className="min-w-0">
                    <h4 className="font-archivo text-xl sm:text-2xl text-foreground font-bold tracking-wide leading-tight">
                      {pkg.name}
                    </h4>
                    <span className="text-[11px] font-mono text-muted-foreground block mt-0.5">
                      {pkg.includes.length} services included
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[9px] font-mono uppercase text-muted-foreground tracking-wider block">
                      PACKAGE PRICE
                    </span>
                    <span className="font-doto text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                      {pkg.price}
                    </span>
                  </div>
                </div>

                {/* Bulleted Inclusions List */}
                <ul className="relative z-10 my-2 border-t border-b border-white/10 py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {pkg.includes.map((inc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] font-sans text-foreground/90"
                    >
                      <Check className="h-3.5 w-3.5 text-bronze shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                {/* Reserve Package CTA */}
                <div className="relative z-10 pt-3 mt-auto">
                  <button
                    type="button"
                    onClick={() => onSelectService(pkg.serviceId)}
                    className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze cursor-pointer"
                  >
                    <span className="truncate">
                      Reserve {pkg.name} for {pkg.price}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-bronze shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right-aligned link to full directory with border line AFTER button */}
        <div className="!mt-2 sm:!mt-4 pt-1 pb-4 flex justify-end border-b border-border/30">
          <Link
            href="/services"
            className="ios-glass-capsule rounded-full !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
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
