'use client';

import React, { useState } from 'react';
import { PRICE_MENU_CATEGORIES, BRAND_CONFIG } from '@/lib/data';

interface PriceMenuCardProps {
  onSelectService?: (serviceName: string) => void;
  onOpenBooking?: () => void;
}

export const PriceMenuCard: React.FC<PriceMenuCardProps> = ({
  onSelectService,
  onOpenBooking,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('hair-cutting');
  const [selectedItemName, setSelectedItemName] = useState<string | null>(null);

  const activeCategory =
    PRICE_MENU_CATEGORIES.find(c => c.id === activeCategoryId) ||
    PRICE_MENU_CATEGORIES[0];

  const handleItemClick = (itemName: string, price: string) => {
    setSelectedItemName(itemName);
    if (onSelectService) {
      onSelectService(itemName);
    }
  };

  const handleBookCategory = () => {
    const serviceName = selectedItemName || activeCategory.title;
    
    // Open WhatsApp directly with prefilled booking message
    const waText = encodeURIComponent(
      `Hi Apsara Salon, I would like to book an appointment for *${serviceName}* at your NIT 5 Faridabad studio.`
    );
    const waUrl = `https://wa.me/919911011193?text=${waText}`;

    if (onSelectService) {
      onSelectService(serviceName);
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="w-full max-w-[420px] sm:max-w-[460px] mx-auto space-y-4">
      {/* Category Pills Navigation (Matching exact top tabs in screenshot) */}
      <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-1 scrollbar-none px-1 -mx-1">
        {PRICE_MENU_CATEGORIES.map(cat => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setActiveCategoryId(cat.id);
                setSelectedItemName(null);
              }}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm transition-all shrink-0 cursor-pointer ${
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

      {/* The Single Price Menu Card (Exact 1:1 match to screenshot) */}
      <div className="rounded-[28px] sm:rounded-[34px] bg-[#141416] border border-[#27272a] p-6 sm:p-8 shadow-2xl transition-all duration-300 relative">
        {/* Card Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#242428] pb-5">
          <div className="space-y-0.5">
            <h3 className="font-serif text-[28px] sm:text-[32px] font-bold tracking-tight text-white leading-tight">
              {activeCategory.title}
            </h3>
            <p className="font-sans text-[13px] sm:text-[14px] text-[#8e8e93]">
              {activeCategory.subtitle}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#242428] px-3.5 py-1 text-[12px] font-sans text-[#a1a1a6] border border-white/5 font-medium">
            {activeCategory.items.length} items
          </span>
        </div>

        {/* Rate Items List */}
        <div className="divide-y divide-[#202024] my-1">
          {activeCategory.items.map((item, index) => {
            const isSelected = selectedItemName === item.name;
            return (
              <div
                key={index}
                onClick={() => handleItemClick(item.name, item.price)}
                className={`py-[13px] sm:py-[15px] px-1 flex items-center justify-between cursor-pointer transition-colors group ${
                  isSelected ? 'bg-white/[0.04] -mx-1 px-2 rounded-lg' : 'hover:bg-white/[0.02]'
                }`}
              >
                <span
                  className={`font-sans text-[15px] sm:text-[16px] transition-colors ${
                    isSelected ? 'text-white font-semibold' : 'text-[#e5e5ea] group-hover:text-white'
                  }`}
                >
                  {item.name}
                </span>

                <span className="font-sans font-bold text-[15px] sm:text-[16px] text-white tracking-tight shrink-0 pl-3">
                  {item.price}
                </span>
              </div>
            );
          })}
        </div>

        {/* Bottom Booking Action Button */}
        <div className="pt-4 space-y-3">
          <button
            type="button"
            onClick={handleBookCategory}
            className="w-full rounded-full bg-white text-black font-semibold py-3.5 sm:py-4 px-6 text-[15px] sm:text-[16px] hover:bg-[#e4e4e7] active:scale-[0.99] transition-all shadow-xl text-center cursor-pointer font-sans"
          >
            {selectedItemName
              ? `Book ${selectedItemName}`
              : `Book ${activeCategory.title} Service`}
          </button>
        </div>
      </div>

      {/* Note below card */}
      <p className="text-[11px] text-[#71717a] text-center font-sans tracking-wide px-4">
        * Prices are subject to customization. Package deals and bridal consultations available.
      </p>
    </div>
  );
};
