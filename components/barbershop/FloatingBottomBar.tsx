'use client';

import React from 'react';
import { BRAND_CONFIG } from '@/lib/data';
import { Phone, ArrowRight } from 'lucide-react';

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
          className="ios-btn-dark-pill flex-1 h-12 sm:h-14 justify-center !text-sm sm:!text-[15px] font-bold tracking-wide shadow-2xl hover:border-bronze active:scale-[0.98] group"
          aria-label="Book Appointment"
        >
          <span>Book Appointment</span>
          <ArrowRight className="h-4 w-4 text-bronze transition-transform group-hover:translate-x-1" />
        </button>

        {/* Right Transparent Blurry Glass Pill: [ Call ] */}
        <a
          href={`tel:${BRAND_CONFIG.phone}`}
          className="w-28 sm:w-32 h-12 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 active:scale-[0.98] border border-white/25 backdrop-blur-2xl text-white font-sans text-sm sm:text-[15px] font-bold tracking-wide shadow-2xl flex items-center justify-center gap-1.5 transition-all duration-200 shrink-0 group"
          title={`Call ${BRAND_CONFIG.phone}`}
          aria-label={`Call ${BRAND_CONFIG.phone}`}
        >
          <Phone className="h-3.5 w-3.5 text-bronze group-hover:scale-110 transition-transform" />
          <span>Call</span>
        </a>
      </div>
    </aside>
  );
};
