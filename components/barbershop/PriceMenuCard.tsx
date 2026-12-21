'use client';

import React, { useState } from 'react';
import { PRICE_MENU_CATEGORIES } from '@/lib/data';
import { WaxVariant } from '@/lib/types';

interface PriceMenuCardProps {
  onSelectService?: (serviceId: string) => void;
  onOpenBooking?: () => void;
}

export const PriceMenuCard: React.FC<PriceMenuCardProps> = ({
  onSelectService,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    PRICE_MENU_CATEGORIES[0]?.id || 'mask-body'
  );
  const [activeSubGroupId, setActiveSubGroupId] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [waxVariant, setWaxVariant] = useState<WaxVariant>('normal');

  const activeCategory =
    PRICE_MENU_CATEGORIES.find((c) => c.id === activeCategoryId) ||
    PRICE_MENU_CATEGORIES[0];

  const activeSubGroup = activeCategory.subGroups
    ? activeCategory.subGroups.find((sg) => sg.id === activeSubGroupId) ||
      activeCategory.subGroups[0]
    : null;

  const visibleItems = activeSubGroup ? activeSubGroup.items : activeCategory.items;

  const handleBookCategory = () => {
    const targetId = selectedServiceId || visibleItems[0]?.serviceId || activeCategory.id;
    const label = selectedLabel || activeCategory.title;

    if (onSelectService) {
      onSelectService(targetId);
    } else {
      const waText = encodeURIComponent(
        `Hi Apsara Salon Unisex & Academy, I would like to book an appointment for *${label}* at 5B/20, NIT 5, Faridabad.`
      );
      window.open(`https://wa.me/919911011193?text=${waText}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="w-full max-w-[420px] sm:max-w-[460px] mx-auto space-y-4">
      {/* Horizontally Scrollable Category Pills */}
      <div className="flex items-center justify-start gap-2 overflow-x-auto pb-1 scrollbar-none px-1 -mx-1">
        {PRICE_MENU_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategoryId(cat.id);
                setActiveSubGroupId(cat.subGroups?.[0]?.id || null);
                setSelectedServiceId(null);
                setSelectedLabel(null);
              }}
              className={`px-4 py-2 rounded-full text-xs transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-white text-black font-semibold shadow-md'
                  : 'bg-[#1c1c1f] text-[#d4d4d8] border border-[#2e2e33] hover:border-neutral-500 font-medium'
              }`}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      {/* Rate Card Container */}
      <div className="rounded-[28px] sm:rounded-[34px] bg-[#141416] border border-[#27272a] p-6 sm:p-8 shadow-2xl transition-all duration-300 relative">
        <div className="flex items-start justify-between gap-4 border-b border-[#242428] pb-5">
          <div className="space-y-0.5 min-w-0">
            <h3 className="font-serif text-[24px] sm:text-[28px] font-bold tracking-tight text-white leading-tight">
              {activeCategory.title}
            </h3>
            <p className="font-sans text-[12px] sm:text-[13px] text-[#8e8e93]">
              {activeCategory.subtitle}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#242428] px-3.5 py-1 text-[12px] font-sans text-[#a1a1a6] border border-white/5 font-medium">
            {visibleItems.length} items
          </span>
        </div>

        {/* Sub-groups if present */}
        {activeCategory.subGroups && activeCategory.subGroups.length > 0 && (
          <div className="pt-3 pb-1 space-y-2">
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              {activeCategory.subGroups.map((sg) => {
                const isSubActive = activeSubGroup?.id === sg.id;
                return (
                  <button
                    key={sg.id}
                    type="button"
                    onClick={() => {
                      setActiveSubGroupId(sg.id);
                      setSelectedServiceId(null);
                      setSelectedLabel(null);
                    }}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider shrink-0 whitespace-nowrap transition-all cursor-pointer ${
                      isSubActive
                        ? 'bg-bronze text-black font-bold'
                        : 'bg-[#1f1f24] text-[#a1a1a6] border border-white/10 hover:text-white'
                    }`}
                  >
                    {sg.label}
                  </button>
                );
              })}
            </div>

            {activeSubGroup?.hasWaxVariantMatrix && (
              <div className="grid grid-cols-3 gap-1 rounded-full bg-[#1c1c21] border border-white/10 p-1">
                {(['normal', 'white', 'rica'] as WaxVariant[]).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setWaxVariant(v)}
                    className={`py-1 rounded-full text-[10px] font-mono uppercase cursor-pointer transition-all ${
                      waxVariant === v
                        ? 'bg-white text-black font-bold'
                        : 'text-[#a1a1a6] hover:text-white'
                    }`}
                  >
                    {v === 'rica' ? 'Rica Wax' : v}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Rate Items List */}
        <div className="divide-y divide-[#202024] my-1 max-h-[320px] overflow-y-auto pr-1 scrollbar-thin">
          {visibleItems.map((item, index) => {
            const resolvedServiceId = item.waxVariants
              ? `${item.serviceId}-${waxVariant}`
              : item.serviceId;
            const resolvedPrice = item.waxVariants
              ? item.waxVariants[waxVariant].price
              : item.price;
            const isSelected = selectedServiceId === resolvedServiceId;

            return (
              <div
                key={item.serviceId + '-' + index}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setSelectedServiceId(resolvedServiceId);
                  setSelectedLabel(item.name);
                  if (onSelectService) onSelectService(resolvedServiceId);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedServiceId(resolvedServiceId);
                    setSelectedLabel(item.name);
                    if (onSelectService) onSelectService(resolvedServiceId);
                  }
                }}
                className={`py-[10px] px-2 flex items-center justify-between cursor-pointer transition-colors group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                  isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                }`}
              >
                <div className="min-w-0 pr-3">
                  <span
                    className={`font-sans text-[14px] sm:text-[15px] transition-colors block ${
                      isSelected ? 'text-white font-semibold' : 'text-[#e5e5ea] group-hover:text-white'
                    }`}
                  >
                    {item.name}
                  </span>
                  {(item.steps || item.brandTag) && (
                    <span className="font-mono text-[10px] text-[#8e8e93] block">
                      {[item.brandTag, item.steps].filter(Boolean).join(' · ')}
                    </span>
                  )}
                </div>

                <span className="font-sans font-bold text-[14px] sm:text-[15px] text-white tracking-tight shrink-0 pl-2">
                  {resolvedPrice}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking Action Button */}
        <div className="pt-4">
          <button
            type="button"
            onClick={handleBookCategory}
            className="w-full rounded-full bg-white text-black font-semibold py-3.5 px-6 text-[14px] sm:text-[15px] hover:bg-[#e4e4e7] active:scale-[0.99] transition-all shadow-xl text-center cursor-pointer font-sans"
          >
            {selectedLabel ? `Book ${selectedLabel}` : `Book ${activeCategory.title}`}
          </button>
        </div>
      </div>

      <p className="text-[11px] text-[#71717a] text-center font-sans tracking-wide px-4">
        * All rates from Apsara Salon Unisex &amp; Academy studio rate sheets. Pre-Bridal Packages available.
      </p>
    </div>
  );
};
