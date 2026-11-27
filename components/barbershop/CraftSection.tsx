'use client';

import React from 'react';
import { Scissors, ShieldCheck, Clock } from 'lucide-react';

interface CraftSectionProps {
  onOpenBooking: () => void;
}

export const CraftSection: React.FC<CraftSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="club" className="relative z-10 px-4 pt-12 pb-8 sm:pt-16 sm:pb-12 md:pt-20 md:pb-14 sm:px-8 md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Statement & Stats */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="space-y-2 sm:space-y-3">
              <span className="eyebrow text-bronze">THE PHILOSOPHY</span>
              <h2 className="display text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground leading-[1.05]">
                Not your<br />
                <span className="text-muted-foreground">average</span><br />
                barbershop.
              </h2>
            </div>

            <div className="space-y-2">
              <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                We stripped away the noise and returned to what made classic grooming legendary: meticulous hand craftsmanship and unhurried chair time.
                <span className="hidden sm:inline">
                  {' '}An atmosphere where you unwind with a double espresso while the Japanese blades do the talking.
                </span>
              </p>
            </div>

            {/* Key Important Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-border/40 pt-4 sm:pt-5 max-w-lg">
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">12+</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Years in craft</div>
              </div>
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">100%</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Straight Razor</div>
              </div>
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-bronze">0.0mm</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-0.5 sm:mt-1">Zero Blade Blend</div>
              </div>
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
