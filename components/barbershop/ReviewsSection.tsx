'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/data';
import { GoogleLogoIcon } from './GoogleReviewButton';

interface Review {
  id: number;
  name: string;
  tag: string;
  rating: number;
  date: string;
  quote: string;
}

const REAL_REVIEWS: Review[] = [
  {
    id: 1,
    name: 'Rahul Shetty',
    tag: 'Regular Client • NIT 5',
    rating: 5,
    date: 'Recent',
    quote: "The best haircut I've ever had. The attention to detail is remarkable, and the ambiance makes you feel like you're getting a true luxury experience.",
  },
  {
    id: 2,
    name: 'Mohd. Kasim',
    tag: 'Local Guide • Faridabad',
    rating: 5,
    date: '2 weeks ago',
    quote: "Clean environment, experienced staff, and excellent customer service. Precision beard shaping, skin fade and hair spa. They really listen to what you want.",
  },
  {
    id: 3,
    name: 'Aman Verma',
    tag: 'Verified Google Reviewer',
    rating: 5,
    date: 'Recent',
    quote: "Nice work good service. Skilled hair styling, keratin treatment and smoothening. Genuine care, hygienic studio, and very reasonable pricing.",
  },
  {
    id: 4,
    name: 'Deepak Kumar',
    tag: 'Family Client • Faridabad',
    rating: 5,
    date: '1 month ago',
    quote: "Apsara Salon (Unisex) has been our trusted family salon in Faridabad for decades. Beautiful hair colour, care, and confidence at honest prices.",
  },
  {
    id: 5,
    name: 'Pooja Malhotra',
    tag: 'Verified Client',
    rating: 5,
    date: 'Recent',
    quote: "Outstanding customer service and warm hospitality. The staff is highly skilled and attentive to every detail. Best unisex salon in NIT 5.",
  },
];

export const ReviewsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  // Auto-rotate every 4 seconds unless paused by mouse hover or touch
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REAL_REVIEWS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Keep scroll container in sync with currentIndex
  useEffect(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const cardWidth = container.clientWidth * (window.innerWidth < 640 ? 0.88 : 0.48);
    container.scrollTo({
      left: currentIndex * cardWidth,
      behavior: 'smooth',
    });
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + REAL_REVIEWS.length) % REAL_REVIEWS.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % REAL_REVIEWS.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;
    if (diff > 40) {
      handleNext();
    } else if (diff < -40) {
      handlePrev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section
      id="reviews"
      aria-label="Client Reviews"
      className="relative z-10 px-4 py-6 sm:py-8 md:py-12 sm:px-8 md:px-16 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">
        {/* Top Header Block */}
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            {/* Top Accent Bar */}
            <div className="w-10 h-0.5 bg-[#d4d8de]" />

            <span className="text-[11px] font-mono tracking-[0.25em] text-[#d4d8de] uppercase font-semibold block">
              REVIEWS
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
              What our<br />
              <span className="font-serif italic font-normal text-white/90">
                clients say
              </span>
            </h2>

            <div className="flex items-center gap-2 pt-0.5 text-xs sm:text-sm font-sans text-neutral-400">
              <div className="flex items-center gap-1.5 text-white font-bold font-mono text-sm sm:text-base">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>{BRAND_CONFIG.googleRating || '4.6'}</span>
              </div>
              <span className="opacity-40">•</span>
              <span>Rating across {BRAND_CONFIG.googleReviewCount || '78'}+ verified Google reviews</span>
            </div>
          </div>

          {/* Controls: Prev/Next Buttons + Direct Google Review Link */}
          <div className="flex items-center gap-3">
            <a
              href={BRAND_CONFIG.reviewUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all shadow-sm"
            >
              <GoogleLogoIcon className="h-3.5 w-3.5" />
              <span>Review on Google</span>
              <ExternalLink className="h-3 w-3 text-[#d4d8de]" />
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="ios-glass-btn-circle hover:border-white/40 transition-colors !h-9 !w-9"
                aria-label="Previous review"
              >
                <ChevronLeft className="h-4 w-4 text-white" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="ios-glass-btn-circle hover:border-white/40 transition-colors !h-9 !w-9"
                aria-label="Next review"
              >
                <ChevronRight className="h-4 w-4 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Auto-Rotating Reviews Carousel (Pushed down with ample top padding to avoid top-edge clipping) */}
        <div
          ref={scrollRef}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory mt-4 sm:mt-6 pt-3 sm:pt-4 pb-4 scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {REAL_REVIEWS.map((rev, index) => {
            const isActive = index === currentIndex;
            return (
              <div
                key={rev.id}
                onClick={() => setCurrentIndex(index)}
                className={`shrink-0 w-[84vw] sm:w-[360px] md:w-[390px] snap-center rounded-xl border transition-all duration-300 py-3.5 px-4 flex flex-col justify-between shadow-xl ios-hardware-card cursor-pointer ${
                  isActive
                    ? 'border-white/50 bg-[#18181c] shadow-2xl'
                    : 'border-white/10 bg-[#121215]/80 opacity-75 hover:opacity-100 hover:border-white/25'
                }`}
              >
                {/* Reviewer Header: Name, Tag & Star Pill (Compact) */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-archivo text-xs sm:text-sm font-bold text-white tracking-wide">
                        {rev.name}
                      </h3>
                      <p className="text-[10px] text-muted-foreground">
                        {rev.tag}
                      </p>
                    </div>

                    {/* 5-Star Pill Badge */}
                    <div className="flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#202126] border border-white/10 text-amber-400 shadow-sm shrink-0">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Review Text (Compact Line Clamp) */}
                  <blockquote className="font-sans text-xs text-foreground/90 leading-snug line-clamp-2 sm:line-clamp-3 pt-0.5">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Bottom Source Note */}
                <div className="pt-2 flex items-center justify-between text-[10px] font-mono text-muted-foreground border-t border-white/5 mt-2">
                  <div className="flex items-center gap-1.5">
                    <GoogleLogoIcon className="h-3 w-3" />
                    <span>Verified Google Review</span>
                  </div>
                  <span>{rev.date}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Progress Indicators / Dots */}
        <div className="flex items-center justify-center gap-2 pt-1">
          {REAL_REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'w-8 bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)]'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
