'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { BARBERS } from '@/lib/data';
import { Calendar, ChevronLeft, ChevronRight, ArrowRight, Scissors, Sparkles } from 'lucide-react';

interface BarbersSectionProps {
  onSelectBarber: (barberId: string) => void;
}

const DAYS_MAP = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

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
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {BARBERS.map((barber) => (
            <div
              key={barber.id}
              className="relative shrink-0 w-[84vw] sm:w-[380px] md:w-[420px] snap-center rounded-2xl overflow-hidden bg-card border border-white/10 shadow-2xl transition-all duration-500 hover:border-bronze flex flex-col justify-between group"
            >
              {/* Barber Image with Dark Aesthetic */}
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-elevated">
                <Image
                  src={barber.image}
                  alt={barber.name}
                  fill
                  sizes="(max-width: 768px) 85vw, 420px"
                  className="object-cover object-center grayscale contrast-125 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-90" />

                {/* Role Pill Badge */}
                <div className="absolute top-4 right-4">
                  <span className="eyebrow bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] text-bronze border border-white/15 rounded-full shadow-md">
                    {barber.role}
                  </span>
                </div>

                {/* Name & Bio Overlay */}
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <h3 className="display text-4xl sm:text-5xl text-foreground tracking-wide">
                    {barber.name}
                  </h3>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {barber.bio}
                  </p>
                </div>
              </div>

              {/* Schedule and Direct Booking Action */}
              <div className="p-5 sm:p-6 space-y-4 border-t border-white/10 bg-card/70">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-bronze" />
                    <span>In the chair:</span>
                  </span>
                  <span className="text-foreground font-semibold">
                    {barber.workDays.map(d => DAYS_MAP[d]).join(', ')}
                  </span>
                </div>

                <a
                  href={`https://wa.me/919911011193?text=${encodeURIComponent(`Hello Apsara Salon, I would like to book an appointment with ${barber.name} at NIT 5, Faridabad.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSelectBarber(barber.id)}
                  className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold shadow-md hover:border-bronze cursor-pointer"
                  aria-label={`Book appointment on WhatsApp with ${barber.name}`}
                >
                  <span>Book with {barber.name}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Section Footer: Right-aligned small glassy button (no hint text) */}
        <div className="pt-4 flex justify-end border-t border-border/30">
          <a
            href={`https://wa.me/919911011193?text=${encodeURIComponent('Hello Apsara Salon, I would like to reserve a stylist chair at NIT 5, Faridabad.')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onSelectBarber('alex')}
            className="ios-glass-capsule !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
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
