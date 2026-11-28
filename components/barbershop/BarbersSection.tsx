'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { BARBERS } from '@/lib/data';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface BarbersSectionProps {
  onSelectBarber: (barberId: string) => void;
}

export const BarbersSection: React.FC<BarbersSectionProps> = ({ onSelectBarber }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

    const itemWidth = clientWidth * 0.75;
    const newIndex = Math.min(
      BARBERS.length - 1,
      Math.max(0, Math.round(scrollLeft / itemWidth))
    );
    setActiveIndex(newIndex);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
    scrollContainerRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="barbers" className="relative z-10 px-4 py-8 sm:py-14 md:py-20 sm:px-8 md:px-16 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header with Swipe Indicators */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="eyebrow text-bronze">THE RESIDENTS</span>
            <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
              Meet the<br />barbers.
            </h2>
            <p className="max-w-md font-sans text-sm sm:text-base text-muted-foreground">
              Master craftsmen and colorists with over a decade behind the chair. Swipe left to explore each resident stylist.
            </p>
          </div>

          {/* Swipe / Navigation Indicators */}
          <div className="flex items-center gap-4">
            <div className="font-mono text-xs text-muted-foreground tracking-widest hidden sm:block">
              <span className="text-foreground font-bold font-doto text-sm">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span> / {String(BARBERS.length).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous barber"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next barber"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Left-Swipeable Barbers Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-1.5 sm:pb-2 scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {BARBERS.map((barber) => (
            <div
              key={barber.id}
              className="relative shrink-0 w-[84vw] sm:w-[360px] md:w-[390px] aspect-[3/4] sm:aspect-[4/5] min-h-[440px] sm:min-h-[480px] snap-center rounded-2xl overflow-hidden bg-[#141417] ios-hardware-card border border-white/10 shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between p-5 sm:p-6 group"
            >
              {/* Full-Fill Barber Image */}
              <Image
                src={barber.image}
                alt={barber.name}
                fill
                sizes="(max-width: 768px) 85vw, 390px"
                className="object-cover object-center grayscale contrast-125 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent z-0 opacity-95" />

              {/* Role Pill Badge (Top Right) */}
              <div className="relative z-10 self-end">
                <span className="eyebrow bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] text-bronze border border-white/15 rounded-full shadow-md font-bold">
                  {barber.role}
                </span>
              </div>

              {/* Bottom Content: Name, Bio & Direct WhatsApp Booking Button (No Calendar) */}
              <div className="relative z-10 space-y-3 mt-auto pt-6">
                <div className="space-y-1">
                  <h3 className="display text-3xl sm:text-4xl text-foreground tracking-wide">
                    {barber.name}
                  </h3>
                  <p className="text-xs text-muted-foreground/90 line-clamp-2">
                    {barber.bio}
                  </p>
                </div>

                <a
                  href={`https://wa.me/919911011193?text=${encodeURIComponent(`Hello Apsara Salon, I would like to book an appointment with ${barber.name} at NIT 5, Faridabad.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSelectBarber(barber.id)}
                  className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze cursor-pointer backdrop-blur-md bg-background/80"
                  aria-label={`Book appointment on WhatsApp with ${barber.name}`}
                >
                  <span>Book with {barber.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Section Footer: Right-aligned small glassy button with border line AFTER button */}
        <div className="!mt-1 sm:!mt-2 pt-1 pb-4 border-b border-border/30 flex justify-end">
          <a
            href={`https://wa.me/919911011193?text=${encodeURIComponent('Hello Apsara Salon, I would like to reserve a stylist chair at NIT 5, Faridabad.')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onSelectBarber('alex')}
            className="ios-glass-capsule rounded-full !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
            aria-label="Book a stylist appointment on WhatsApp"
          >
            <span>Reserve Stylist Chair</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
