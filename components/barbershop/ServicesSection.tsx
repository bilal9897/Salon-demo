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
  const [expandedPackages, setExpandedPackages] = useState<Record<string, boolean>>({});

  const togglePackageServices = (pkgId: string) => {
    setExpandedPackages((prev) => ({ ...prev, [pkgId]: !prev[pkgId] }));
  };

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
      className="relative z-10 px-4 pt-6 pb-5 sm:pt-10 sm:pb-8 md:pt-12 md:pb-10 sm:px-8 md:px-16 section-surface-services overflow-hidden"
    >
      <div className="mx-auto max-w-6xl space-y-5 sm:space-y-7">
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/20 pb-3">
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
          className={`flex items-stretch gap-5 sm:gap-6 pb-1.5 sm:pb-2 overflow-x-auto snap-x snap-mandatory scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0 ${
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
                className="relative shrink-0 w-[86vw] sm:w-[380px] md:w-[400px] h-[475px] sm:h-[495px] snap-center rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col group p-4 sm:p-5"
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
                    <h3 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide leading-tight">
                      {card.name}
                    </h3>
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
                <div className="relative z-10 my-2 flex-1 min-h-0 space-y-1 overflow-y-auto pr-1 scrollbar-thin divide-y divide-white/5 border-t border-b border-white/10 py-1">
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
                        className={`w-full flex items-center justify-between py-1.5 px-2.5 rounded-xl transition-all cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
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

                            {/* Brand / Line Tag & Facial Step Count cleanly on a single secondary line */}
                            {(item.steps || item.brandTag) && (
                              <div className="flex items-center flex-wrap gap-1.5 mt-0.5">
                                {item.brandTag && (
                                  <span className="inline-block px-1.5 py-[1px] rounded-[6px] bg-white/[0.06] border border-white/10 font-mono text-[9px] text-bronze uppercase tracking-wider whitespace-nowrap">
                                    {item.brandTag}
                                  </span>
                                )}
                                {item.steps && (
                                  <span className="font-mono text-[10px] text-muted-foreground whitespace-nowrap">
                                    {item.brandTag ? `· ${item.steps}` : item.steps}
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
                <div className="relative z-10 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(resolved.targetServiceId)}
                    className="ios-btn-dark-pill w-full justify-center !py-2.5 !px-3.5 text-[11px] sm:text-xs font-bold shadow-md hover:border-bronze cursor-pointer"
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
        <div id="packages" className="relative scroll-mt-24 pt-3 sm:pt-4 space-y-4 sm:space-y-5 section-surface-packages-glow rounded-3xl">
          <div className="space-y-2">
            <h3 className="display text-[2.35rem] sm:text-5xl text-foreground leading-[0.98] tracking-wide">
              Pre-Bridal
              <br className="sm:hidden" /> Packages
            </h3>
            <div className="font-mono text-[10.5px] sm:text-xs text-muted-foreground uppercase tracking-[0.22em] flex items-center gap-1.5">
              <span>02 PACKAGES</span>
              <span className="md:hidden text-bronze">• SWIPE →</span>
            </div>
          </div>

          <div
            className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none ios-smooth-scroll -mx-4 px-4 pb-2 md:grid md:grid-cols-2 md:overflow-visible md:mx-0 md:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {BRIDAL_PACKAGES.map((pkg) => {
              const isExpanded = Boolean(expandedPackages[pkg.id]);
              const displayTitle =
                pkg.id === 'pre-bridal-1' ? 'Pre-Bridal Package' : 'Pre-Bridal 2 Package';
              const formattedPrice = `₹${pkg.numericPrice.toLocaleString('en-IN')}`;
              const durationHours = pkg.minutes / 60;
              const formattedHours = Number.isInteger(durationHours)
                ? String(durationHours)
                : durationHours.toFixed(1);
              const durationLabel = `${formattedHours} ${durationHours === 1 ? 'HOUR' : 'HOURS'}`;

              return (
                <div
                  key={pkg.id}
                  className="relative shrink-0 w-[86vw] sm:w-[390px] md:w-auto snap-center h-[520px] sm:h-[560px] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/25 hover:border-bronze bg-[#0B0B0D] ios-hardware-card shadow-2xl transition-colors duration-500 flex flex-col justify-between group"
                >
                  {/* Full-Bleed Bridal Portrait */}
                  <Image
                    src={pkg.image}
                    alt={`${displayTitle} bridal hair and makeup look at Apsara Salon`}
                    fill
                    sizes="(max-width: 768px) 86vw, 560px"
                    className={`object-cover object-top transition-all duration-700 z-0 ${
                      isExpanded ? 'scale-105 brightness-[0.38]' : 'group-hover:scale-105'
                    }`}
                  />

                  {/* Subtle Top Vignette + Bottom Black Scrim (Deepens cleanly when services overlay opens) */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0C]/70 via-[#0A0A0C]/25 to-transparent z-[1]" />
                  <div
                    className={`pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300 ${
                      isExpanded
                        ? 'bg-[#0B0B0D]/70 backdrop-blur-[3px]'
                        : 'bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/85 via-[32%] to-transparent'
                    }`}
                  />

                  {/* Top Subtle Glass Pills */}
                  <div className="relative z-10 shrink-0 flex items-center justify-between gap-2 p-4 sm:p-5">
                    <span className="inline-flex items-center px-2.5 sm:px-3 py-1.5 rounded-full bg-[#0A0A0C]/60 backdrop-blur-md border border-white/20 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-foreground/95 font-medium whitespace-nowrap">
                      {pkg.badge}
                    </span>
                    <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#0A0A0C]/60 backdrop-blur-md border border-white/20 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-foreground/95 font-medium shrink-0 whitespace-nowrap">
                      <Clock className="h-3 w-3 text-bronze" />
                      <span>{durationLabel}</span>
                    </div>
                  </div>

                  {/* In-Card Services Overlay Panel (Fixed card height — never expands downward) */}
                  {isExpanded && (
                    <div className="relative z-10 flex-1 min-h-0 px-4 sm:px-6 py-1 flex flex-col justify-center">
                      <div className="max-h-full overflow-y-auto scrollbar-thin rounded-2xl border border-white/15 bg-[#0A0A0C]/75 backdrop-blur-md p-3.5 sm:p-4">
                        <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-bronze block mb-2.5">
                          Included Services ({pkg.includes.length})
                        </span>
                        <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                          {pkg.includes.map((inc, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-1.5 text-[11px] sm:text-xs font-sans text-foreground/95 leading-snug"
                            >
                              <Check className="h-3 w-3 text-bronze shrink-0 mt-0.5" />
                              <span className="min-w-0 break-words">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Bottom Pinned Content (Identical position whether collapsed or expanded) */}
                  <div className="relative z-10 shrink-0 p-5 sm:p-6 pt-3 mt-auto flex flex-col gap-3.5">
                    <div className="flex items-end justify-between gap-4">
                      <h4 className="display !normal-case text-[2rem] sm:text-[2.35rem] text-foreground leading-[0.98] tracking-normal">
                        {pkg.id === 'pre-bridal-1' ? (
                          <>
                            Pre-Bridal
                            <br />
                            Package
                          </>
                        ) : (
                          <>
                            Pre-Bridal 2
                            <br />
                            Package
                          </>
                        )}
                      </h4>
                      <span className="display text-[2rem] sm:text-[2.35rem] text-foreground tracking-tight tabular-nums leading-none shrink-0">
                        {formattedPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePackageServices(pkg.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-sans text-foreground/85 hover:text-white transition-colors cursor-pointer self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze rounded"
                    >
                      <span>
                        {isExpanded
                          ? `Hide ${pkg.includes.length} services`
                          : `View all ${pkg.includes.length} services`}
                      </span>
                      <span aria-hidden="true" className="text-bronze font-mono">
                        {isExpanded ? '↑' : '↓'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectService(pkg.serviceId)}
                      aria-label={`Reserve ${pkg.name} for ${formattedPrice}`}
                      className="ios-btn-dark-pill w-full justify-center !py-3 !px-5 text-xs sm:text-sm font-semibold border border-white/25 hover:border-bronze shadow-lg cursor-pointer group/btn"
                    >
                      <span>Reserve Package</span>
                      <ArrowRight className="h-3.5 w-3.5 text-bronze shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Service Guide Internal Links + Right-aligned link to full directory */}
        <div className="!mt-2 sm:!mt-4 pt-2 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/30">
          <div className="flex items-center flex-wrap gap-1.5">
            <Link href="/services/haircut-and-styling" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Haircuts
            </Link>
            <Link href="/services/hair-colour" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Hair Colour
            </Link>
            <Link href="/services/keratin" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Keratin
            </Link>
            <Link href="/services/nanoplastia" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Nanoplastia
            </Link>
            <Link href="/services/hair-spa" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Hair Spa
            </Link>
            <Link href="/services/skin-care" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Facials &amp; Waxing
            </Link>
            <Link href="/services/bridal-makeup" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Bridal Makeup
            </Link>
            <Link href="/services/pre-bridal-packages" className="px-2.5 py-1 rounded-full bg-white/[0.03] hover:bg-white/10 border border-white/10 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors">
              Pre-Bridal
            </Link>
          </div>
          <Link
            href="/services"
            className="ios-glass-capsule rounded-full !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg shrink-0 self-end sm:self-auto"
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
