'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GALLERY_ITEMS } from '@/lib/data';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  // Show exactly 5 hero images for the swipeable landing showcase
  const previewItems = GALLERY_ITEMS.slice(0, 5);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
    setCanScrollLeft(scrollLeft > 20);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);

    const itemWidth = clientWidth * 0.75;
    const newIndex = Math.min(
      previewItems.length - 1,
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
    <section id="gallery" className="relative z-10 px-4 py-8 sm:py-14 md:py-20 sm:px-8 md:px-16 bg-background/50 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="eyebrow text-bronze">FEATURED LOOKBOOK</span>
            <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
              Proof.
            </h2>
            <p className="max-w-md font-sans text-sm sm:text-base text-muted-foreground">
              Swipe left to explore our latest chair transformations, artisan equipment, and signature styles.
            </p>
          </div>

          {/* Swipe / Navigation Indicators */}
          <div className="flex items-center gap-4">
            <div className="font-mono text-xs text-muted-foreground tracking-widest hidden sm:block">
              <span className="text-foreground font-bold font-doto text-sm">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span> / 05</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Previous image"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Next image"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 5-Image Horizontal Swipe / Scroll Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-1.5 sm:pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {previewItems.map((item, index) => (
            <div
              key={item.id}
              className="relative shrink-0 w-[78vw] sm:w-[420px] md:w-[460px] aspect-[4/5] snap-center group rounded-2xl overflow-hidden border border-white/10 bg-card shadow-2xl transition-all duration-500 hover:border-bronze"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 80vw, 460px"
                className="object-cover object-center grayscale contrast-110 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />

              {/* Tag pill */}
              <div className="absolute top-4 left-4">
                <span className="eyebrow bg-background/80 backdrop-blur-md px-3 py-1 text-[10px] text-bronze border border-white/15 rounded-full">
                  0{index + 1} • {item.tag}
                </span>
              </div>

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-6 left-6 right-6 space-y-1">
                <h3 className="display text-3xl sm:text-4xl text-foreground">
                  {item.title}
                </h3>
                {item.desc && (
                  <p className="font-sans text-xs text-muted-foreground line-clamp-2">
                    {item.desc}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right-aligned small glassy button with border line AFTER button */}
        <div className="!mt-1 sm:!mt-2 pt-1 pb-4 flex justify-end border-b border-border/30">
          <Link
            href="/gallery"
            className="ios-glass-capsule rounded-full !py-2 !px-4 sm:!px-5 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
            aria-label="View Full Gallery"
          >
            <span>More Photos</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};
