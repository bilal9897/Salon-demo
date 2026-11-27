'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GALLERY_ITEMS } from '@/lib/data';
import { GalleryItem } from '@/lib/types';
import { ChevronLeft, ChevronRight, ArrowRight, Play, X, Film, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<GalleryItem | null>(null);

  // Showcase a premier mix of real salon reels and signature transformations
  const previewItems: GalleryItem[] = [
    GALLERY_ITEMS.find(i => i.id === '12'), // Reel 1: Artisan Scissor & Crop Styling
    GALLERY_ITEMS.find(i => i.id === '13'), // Reel 2: Precision Fade & Crisp Edge
    GALLERY_ITEMS.find(i => i.id === '14'), // Reel 3: Bespoke Hair Transformation
    GALLERY_ITEMS.find(i => i.id === '1'),  // Photo 1: Signature Shear Architecture
    GALLERY_ITEMS.find(i => i.id === '15'), // Reel 4: Hot Towel Beard Sculpting
    GALLERY_ITEMS.find(i => i.id === '3'),  // Photo 3: Modern Texture & Fade
    GALLERY_ITEMS.find(i => i.id === '16'), // Reel 5: Keratin Smoothing & Glass Finish
    GALLERY_ITEMS.find(i => i.id === '2'),  // Photo 2: Master Beard Sculpting
  ].filter(Boolean) as GalleryItem[];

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

  // Lock body scroll when video lightbox is open
  useEffect(() => {
    if (selectedVideo) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedVideo]);

  return (
    <section id="gallery" className="relative z-10 px-4 py-8 sm:py-14 md:py-20 sm:px-8 md:px-16 bg-background/50 overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="eyebrow text-bronze">FEATURED LOOKBOOK &amp; REELS</span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>9 REAL REELS</span>
              </span>
            </div>
            <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
              Proof.
            </h2>
            <p className="max-w-md font-sans text-sm sm:text-base text-muted-foreground">
              Swipe left to explore real studio transformations, artisan shears, and video reels filmed live in our chairs.
            </p>
          </div>

          {/* Swipe / Navigation Indicators */}
          <div className="flex items-center gap-4">
            <div className="font-mono text-xs text-muted-foreground tracking-widest hidden sm:block">
              <span className="text-foreground font-bold font-doto text-sm">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span> / {String(previewItems.length).padStart(2, '0')}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Previous item"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className="ios-glass-btn-circle disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Next item"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Swipe / Scroll Carousel - Tall 9:16 Reels Showcase */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {previewItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => {
                if (item.isVideo) {
                  setSelectedVideo(item);
                }
              }}
              className={`relative shrink-0 w-[76vw] sm:w-[380px] md:w-[420px] aspect-[3/4] rounded-2xl sm:rounded-3xl snap-center group overflow-hidden border border-white/10 bg-card shadow-2xl transition-all duration-500 hover:border-bronze ${
                item.isVideo ? 'cursor-pointer' : ''
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 76vw, 420px"
                className="object-cover object-center grayscale contrast-110 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              {/* Subtle ambient vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />

              {/* Centered Floating Play Button for Video Reels */}
              {item.isVideo && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-black/60 border border-white/25 backdrop-blur-md flex items-center justify-center text-white shadow-2xl transition-all duration-300 group-hover:scale-115 group-hover:bg-bronze group-hover:text-black group-hover:border-bronze">
                    <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current ml-0.5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Right-aligned small glassy button with border line AFTER button */}
        <div className="!mt-1 sm:!mt-2 pt-1 pb-4 flex justify-end border-b border-border/30">
          <Link
            href="/gallery"
            className="ios-glass-capsule rounded-full !py-2.5 !px-5 sm:!px-6 text-xs font-semibold hover:border-bronze transition-all group flex items-center gap-2 text-foreground/90 hover:text-foreground shadow-lg"
            aria-label="View Full Gallery"
          >
            <span>Explore All 20 Lookbook Photos &amp; Reels</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Landing Page Video Lightbox Player Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            onClick={e => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-[#121215]/95 shadow-[0_25px_80px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-bronze uppercase bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                  {selectedVideo.tag} • REEL
                </span>
                <span className="font-archivo text-xs sm:text-sm text-white font-bold truncate max-w-[220px]">
                  {selectedVideo.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="h-8 w-8 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-all cursor-pointer"
                aria-label="Close video"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-[9/16] max-h-[68vh] w-full bg-black flex items-center justify-center overflow-hidden">
              <video
                src={selectedVideo.videoUrl}
                poster={selectedVideo.image}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-white/10 bg-white/[0.02] flex items-center justify-between gap-3 shrink-0">
              <p className="font-sans text-xs text-neutral-400 truncate flex-1">
                {selectedVideo.desc}
              </p>
              <Link
                href="/gallery"
                onClick={() => setSelectedVideo(null)}
                className="text-xs font-mono text-bronze hover:underline shrink-0 flex items-center gap-1 font-semibold"
              >
                <span>Full Gallery</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
