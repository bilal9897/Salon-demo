'use client';

import React from 'react';
import { BRAND_CONFIG } from '@/lib/data';

export const MarqueeTicker: React.FC = () => {
  return (
    <div className="relative z-20 -my-1 overflow-hidden py-2 sm:py-2.5 border-y border-border/30 bg-foreground text-background">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...BRAND_CONFIG.tickerItems, ...BRAND_CONFIG.tickerItems, ...BRAND_CONFIG.tickerItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 px-4 sm:gap-6 sm:px-6">
            <span className="font-archivo text-xs sm:text-sm md:text-base font-semibold tracking-wider uppercase">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
          </div>
        ))}
      </div>
    </div>
  );
};
