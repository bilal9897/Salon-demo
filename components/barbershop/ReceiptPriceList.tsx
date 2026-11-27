'use client';

import React, { useState } from 'react';
import { RECEIPT_LINES, SERVICES } from '@/lib/data';
import { Check, Scissors, ArrowRight } from 'lucide-react';

interface ReceiptPriceListProps {
  onSelectService: (serviceId: string) => void;
}

export const ReceiptPriceList: React.FC<ReceiptPriceListProps> = ({ onSelectService }) => {
  const [selectedItem, setSelectedItem] = useState<string | null>('signature');

  return (
    <section id="services" className="relative z-10 px-4 py-24 sm:px-8 md:px-16 bg-background/50">
      <div className="mx-auto max-w-5xl">
        <div className="text-center space-y-4 mb-16">
          <span className="eyebrow text-bronze">SERVICES &amp; PRICING</span>
          <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            Pick a line.<br />
            <span className="text-muted-foreground">We&apos;ll stamp it.</span>
          </h2>
          <p className="eyebrow text-xs text-muted-foreground tracking-widest uppercase">
            Tap a service to stamp your selection and reserve chair time
          </p>
        </div>

        {/* The Vintage Thermal Receipt Component */}
        <div className="relative mx-auto max-w-2xl bg-card border border-border/60 shadow-2xl p-6 sm:p-10 md:p-12 font-mono">
          {/* Receipt Top Header */}
          <div className="text-center border-b-2 border-dashed border-border/60 pb-6 mb-8 space-y-2">
            <div className="display text-3xl sm:text-4xl text-foreground">APSARA SALOON</div>
            <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Official Price &amp; Service Ticket
            </div>
            <div className="text-[10px] text-muted-foreground">
              Ref: APSARA-{(new Date().getFullYear())} • TAX INCLUDED
            </div>
          </div>

          {/* Receipt Items */}
          <div className="space-y-4 divide-y divide-border/20">
            {RECEIPT_LINES.map((item, index) => {
              const isSelected = selectedItem === item.serviceId;
              return (
                <div
                  key={index}
                  onClick={() => {
                    setSelectedItem(item.serviceId);
                  }}
                  className={`group pt-4 first:pt-0 flex items-center justify-between cursor-pointer py-3 px-2 rounded-none transition-all ${
                    isSelected
                      ? 'bg-elevated/70 border-l-4 border-bronze pl-4'
                      : 'hover:bg-elevated/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground font-mono">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className={`font-mono text-sm sm:text-base tracking-wider uppercase font-semibold ${
                      isSelected ? 'text-bronze' : 'text-foreground'
                    }`}>
                      {item.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-doto text-base sm:text-lg font-bold text-foreground">
                      ₹{item.price}
                    </span>
                    {isSelected && (
                      <span className="stamped text-[10px] animate-stamp">
                        SELECTED
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Receipt Footer & Action */}
          <div className="mt-10 pt-6 border-t-2 border-dashed border-border/60 space-y-6">
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span>ALL SERVICES INCLUDE HOT LATHER FINISH</span>
              <span>EST. WAIT: 0 MIN</span>
            </div>

            <button
              type="button"
              onClick={() => {
                if (selectedItem) {
                  onSelectService(selectedItem);
                }
              }}
              className="ios-btn-dark-pill w-full !py-4 justify-between hover:border-bronze shadow-xl cursor-pointer"
            >
              <span>PROCEED WITH SELECTED CUT</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
