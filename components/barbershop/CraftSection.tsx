'use client';

import React from 'react';
import { Scissors, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

interface CraftSectionProps {
  onOpenBooking: () => void;
}

export const CraftSection: React.FC<CraftSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="club" className="relative z-10 px-4 py-8 sm:py-14 md:py-20 sm:px-8 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Statement & Stats */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-2 sm:space-y-3">
              <span className="eyebrow text-bronze">THE PHILOSOPHY</span>
              <h2 className="display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground">
                Not your<br />
                <span className="text-muted-foreground">average</span><br />
                barbershop.
              </h2>
            </div>

            <div className="space-y-3">
              <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                We stripped away the noise and returned to what made classic grooming legendary: meticulous hand craftsmanship and unhurried chair time.
                <span className="hidden sm:inline">
                  {' '}An atmosphere where you unwind with a double espresso while the Japanese blades do the talking.
                </span>
              </p>
            </div>

            {/* Key Important Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-border/40 pt-6 sm:pt-8 max-w-lg">
              <div className="p-2 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">12+</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Years in craft</div>
              </div>
              <div className="p-2 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">100%</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Straight Razor</div>
              </div>
              <div className="p-2 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-bronze">0.0mm</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Zero Blade Blend</div>
              </div>
            </div>

            <div className="pt-2 sm:pt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={onOpenBooking}
                className="ios-btn-dark-pill !py-3 !px-6 sm:!py-3.5 sm:!px-8 text-xs font-bold hover:border-bronze shadow-md group"
              >
                <span>Experience the difference</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Feature Grid (Hidden on Mobile, Visible on Desktop lg:) */}
          <div className="hidden lg:block lg:col-span-5 space-y-5">
            {/* Point 1: Micro-Shear Architecture */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-6 sm:p-7 transition-colors hover:border-bronze/50 shadow-lg">
              <div className="flex items-center gap-3 mb-2.5">
                <Scissors className="h-6 w-6 text-bronze shrink-0" />
                <h3 className="font-archivo text-base sm:text-lg text-foreground">Micro-Shear Architecture</h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Every strand cut according to cranial topography and whorls. Cuts that grow out gracefully over weeks.
              </p>
            </div>

            {/* Point 2: Japanese Carbon Steel */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-6 sm:p-7 transition-colors hover:border-bronze/50 shadow-lg">
              <div className="flex items-center gap-3 mb-2.5">
                <ShieldCheck className="h-6 w-6 text-bronze shrink-0" />
                <h3 className="font-archivo text-base sm:text-lg text-foreground">Japanese Carbon Steel</h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Hand-honed feather razors and custom surgical edges ensuring zero skin irritation or razor burn.
              </p>
            </div>

            {/* Point 3: Dedicated Chair Time */}
            <div className="group relative overflow-hidden rounded-2xl border border-border/40 bg-card p-6 sm:p-7 transition-colors hover:border-bronze/50 shadow-lg">
              <div className="flex items-center gap-3 mb-2.5">
                <Clock className="h-6 w-6 text-bronze shrink-0" />
                <h3 className="font-archivo text-base sm:text-lg text-foreground">Dedicated Chair Time</h3>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                No overbooking or rushing. Your scheduled time is reserved completely for your consultation and cut.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
