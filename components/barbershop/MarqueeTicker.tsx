'use client';

import React from 'react';
import { BRAND_CONFIG } from '@/lib/data';

export const MarqueeTicker: React.FC = () => {
  return (
    <div className="relative z-20 -my-2 overflow-hidden py-4 border-y border-border/30 bg-foreground text-background">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {[...BRAND_CONFIG.tickerItems, ...BRAND_CONFIG.tickerItems, ...BRAND_CONFIG.tickerItems].map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 px-6">
            <span className="font-archivo text-lg sm:text-xl md:text-2xl tracking-wider uppercase">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-bronze" />
          </div>
        ))}
      </div>
    </div>
  );
};
