'use client';

import React from 'react';
import { BRAND_CONFIG } from '@/lib/data';

interface FloatingBottomBarProps {
  onOpenBooking: () => void;
  isVisible?: boolean;
}

export const FloatingBottomBar: React.FC<FloatingBottomBarProps> = ({
  onOpenBooking,
  isVisible = true,
}) => {
  return (
    <aside
      aria-label="Quick Actions"
      className={`fixed bottom-5 sm:bottom-7 inset-x-0 z-40 flex justify-center px-4 transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-12 pointer-events-none'
      }`}
    >
      <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3.5 max-w-sm sm:max-w-md w-full justify-center">
        {/* Left Dark Glassy Pill: [ Book Appointment ] */}
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex-1 h-12 sm:h-14 rounded-full bg-[#121214]/90 hover:bg-[#1a1a1e] active:scale-[0.98] border border-white/20 backdrop-blur-xl text-white font-sans text-sm sm:text-[15px] font-bold tracking-wide shadow-2xl flex items-center justify-center transition-all duration-200"
          aria-label="Book Appointment"
        >
          <span>Book Appointment</span>
        </button>

        {/* Right Frosted Smoke Glassy Pill: [ Contact ] */}
        <a
          href={`tel:${BRAND_CONFIG.phone}`}
          className="w-28 sm:w-32 h-12 sm:h-14 rounded-full bg-[#3d3833]/80 hover:bg-[#4a443e] active:scale-[0.98] border border-white/20 backdrop-blur-xl text-white font-sans text-sm sm:text-[15px] font-bold tracking-wide shadow-2xl flex items-center justify-center transition-all duration-200 shrink-0"
          title={`Call ${BRAND_CONFIG.phone}`}
          aria-label={`Call ${BRAND_CONFIG.phone}`}
        >
          <span>Contact</span>
        </a>
      </div>
    </aside>
  );
};
