'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BEFORE_AFTER_GALLERY, GALLERY_ITEMS } from '@/lib/data';
import { GalleryItem } from '@/lib/types';
import { BeforeAfterCard } from '@/components/barbershop/BeforeAfterCard';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { Footer } from '@/components/barbershop/Footer';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import {
  ArrowLeft,
  X,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image as ImageIcon,
  Film,
  Play
} from 'lucide-react';

export default function GalleryClient() {
  const [selectedTab, setSelectedTab] = useState<'all' | 'photos' | 'reels'>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  // Touch swipe state for full-screen mode
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const unpairedPhotos = GALLERY_ITEMS.filter((i) => !i.isVideo);
  const videoReels = GALLERY_ITEMS.filter((i) => !!i.isVideo);

  const photosCount = BEFORE_AFTER_GALLERY.length + unpairedPhotos.length;
  const reelsCount = videoReels.length;

  const tabs = [
    { id: 'all' as const, label: `All (${photosCount + reelsCount})`, icon: null },
    { id: 'photos' as const, label: `Photos (${photosCount})`, icon: <ImageIcon className="h-3.5 w-3.5" /> },
    { id: 'reels' as const, label: `Reels (${reelsCount})`, icon: <Film className="h-3.5 w-3.5" /> },
  ];

  const showPhotos = selectedTab === 'all' || selectedTab === 'photos';
  const showReels = selectedTab === 'all' || selectedTab === 'reels';

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (selectedTab === 'photos') return !item.isVideo;
    if (selectedTab === 'reels') return !!item.isVideo;
    return true;
  });

  const currentLightboxItem: GalleryItem | null =
    activeLightboxIndex !== null && filteredItems[activeLightboxIndex]
      ? filteredItems[activeLightboxIndex]
      : null;

  const handleNext = useCallback(() => {
    if (activeLightboxIndex === null || filteredItems.length === 0) return;
    setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
  }, [activeLightboxIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activeLightboxIndex === null || filteredItems.length === 0) return;
    setActiveLightboxIndex(
      (activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [activeLightboxIndex, filteredItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setActiveLightboxIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, handleNext, handlePrev]);

  // Touch swipe gestures
  const minSwipeDistance = 40;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      handleNext(); // Left swipe to next
    } else if (distance < -minSwipeDistance) {
      handlePrev(); // Right swipe to prev
    }
  };

  return (
    <main className="min-h-screen bg-[#0e0e10] text-foreground relative selection:bg-accent selection:text-background pb-12">
      {/* Top Header: [← Back]  Apsara.  [Book] */}
      <header
        className={`sticky top-0 z-40 bg-[#0e0e10]/90 backdrop-blur-xl border-b border-white/5 px-4 py-3 sm:px-6 transition-all duration-300 ${
          activeLightboxIndex !== null ? 'opacity-0 -translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-foreground transition-all shadow-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>

          <span className="font-serif italic text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Apsara.
          </span>

          <button
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-foreground hover:text-bronze transition-all shadow-sm"
          >
            Book
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-4 sm:space-y-6">
        <div className="space-y-1">
          <span className="eyebrow text-bronze text-[10px]">APSARA STUDIO PORTFOLIO</span>
          <h1 className="display text-3xl sm:text-5xl text-foreground">
            Lookbook &amp; Studio Reels.
          </h1>
        </div>

        {/* Category Pills Filter: [All]  [Photos]  [Reels] */}
        <div className="flex items-center gap-2 overflow-x-hidden pt-1 pb-1">
          {tabs.map(tab => {
            const isActive = selectedTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setSelectedTab(tab.id);
                  setActiveLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-all flex items-center gap-1.5 shrink-0 shadow-sm ${
                  isActive
                    ? 'bg-white text-black font-bold shadow-md'
                    : 'bg-white/10 text-white/80 hover:text-white hover:bg-white/15 border border-white/10'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Before & After Comparison Cards Section (3 Desktop / 2 Tablet / 1 Mobile) */}
        {showPhotos && (
          <section aria-label="Before and After Transformations" className="space-y-4 sm:space-y-5 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <span className="eyebrow text-bronze text-[10px] block">
                  REAL CLIENT TRANSFORMATIONS
                </span>
                <h2 className="display text-2xl sm:text-4xl text-foreground mt-1">
                  Before &amp; After Comparisons.
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                Drag slider left or right • {BEFORE_AFTER_GALLERY.length} Pairs
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {BEFORE_AFTER_GALLERY.map((pair, idx) => (
                <BeforeAfterCard
                  key={pair.id}
                  pair={pair}
                  totalPairs={BEFORE_AFTER_GALLERY.length}
                  priority={idx === 0}
                />
              ))}
            </div>
          </section>
        )}

        {/* Unpaired Studio Photographs Grid */}
        {showPhotos && (
          <section aria-label="Studio Photographs" className="space-y-3 sm:space-y-4 pt-2">
            <div className="flex items-end justify-between gap-2 border-b border-white/10 pb-2.5">
              <div>
                <span className="eyebrow text-bronze text-[10px] block">UNPAIRED PORTFOLIO</span>
                <h2 className="display text-2xl sm:text-3xl text-foreground mt-0.5">
                  Studio Photographs.
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {unpairedPhotos.length} Photos
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 md:gap-4">
              {unpairedPhotos.map((item) => {
                const lightboxIdx = filteredItems.findIndex((f) => f.id === item.id);
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.title} photo`}
                    onClick={() => setActiveLightboxIndex(lightboxIdx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveLightboxIndex(lightboxIdx);
                      }
                    }}
                    className="relative aspect-[3/4] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#18181b] border border-white/10 shadow-xl cursor-pointer group transition-all duration-300 hover:border-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze select-none"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 300px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 z-10 p-1 sm:p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 border border-white/15 shadow-md group-hover:bg-black/80 transition-colors">
                      <Maximize2 className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-white" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 pt-8 pb-1.5 px-1.5 sm:pt-12 sm:pb-3 sm:px-3 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end">
                      <h3 className="font-archivo text-[10px] sm:text-xs md:text-sm font-bold text-white tracking-wide truncate drop-shadow-md">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Existing Videos / Reels Section (Layout, Thumbnails & Playback Unchanged) */}
        {showReels && (
          <section aria-label="Studio Video Reels" className="space-y-3 sm:space-y-4 pt-2">
            <div className="flex items-end justify-between gap-2 border-b border-white/10 pb-2.5">
              <div>
                <span className="eyebrow text-bronze text-[10px] block">VIDEO SHOWCASE</span>
                <h2 className="display text-2xl sm:text-3xl text-foreground mt-0.5">
                  Studio Video Reels.
                </h2>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {videoReels.length} Reels
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-3 md:gap-4">
              {videoReels.map((item) => {
                const lightboxIdx = filteredItems.findIndex((f) => f.id === item.id);
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${item.title} video reel`}
                    onClick={() => setActiveLightboxIndex(lightboxIdx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveLightboxIndex(lightboxIdx);
                      }
                    }}
                    className="relative aspect-[3/4] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#18181b] border border-white/10 shadow-xl cursor-pointer group transition-all duration-300 hover:border-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze select-none"
                  >
                    {/* Background Cover Photo */}
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 33vw, (max-width: 1024px) 33vw, 300px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Top-Right Expand Button with Double Arrow */}
                    <div className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 z-10 p-1 sm:p-1.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 border border-white/15 shadow-md group-hover:bg-black/80 transition-colors">
                      <Maximize2 className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5 text-white" />
                    </div>

                    {/* Reel Video Badge */}
                    <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 z-10 px-1.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[8px] sm:text-[9px] font-mono text-bronze border border-white/15 flex items-center gap-0.5 sm:gap-1">
                      <Play className="h-2 w-2 sm:h-2.5 sm:w-2.5 fill-current" />
                      <span>REEL</span>
                    </div>

                    {/* Bottom Scrim & Clean 1-Line Title */}
                    <div className="absolute inset-x-0 bottom-0 pt-8 pb-1.5 px-1.5 sm:pt-12 sm:pb-3 sm:px-3 bg-gradient-to-t from-black/95 via-black/60 to-transparent flex flex-col justify-end">
                      <h3 className="font-archivo text-[10px] sm:text-xs md:text-sm font-bold text-white tracking-wide truncate drop-shadow-md">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Enhanced Luxury Studio Footer */}
      <div className="pt-12 sm:pt-16">
        <Footer onOpenBooking={() => setIsBookingOpen(true)} />
      </div>

      {/* Google Reviews Pop Button: Hidden when full-screen image/video lightbox or modal is open */}
      <GoogleReviewButton
        isVisible={activeLightboxIndex === null && !isReviewOpen && !isBookingOpen}
        onClick={() => setIsReviewOpen(true)}
      />

      {/* Google Review Modal */}
      <GoogleReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Interactive Full-Screen Lightbox Modal with Left-Swipe */}
      {currentLightboxItem && activeLightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-Screen Photo Viewer"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col justify-between animate-in fade-in duration-200 select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar: [← Back]  Counter  [X] */}
          <div className="p-4 sm:p-6 flex items-center justify-between z-20 border-b border-white/10">
            <button
              type="button"
              onClick={() => setActiveLightboxIndex(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-semibold text-white transition-all"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>

            <div className="text-center">
              <span className="font-serif italic text-lg sm:text-xl font-bold text-white">
                Apsara.
              </span>
              <div className="text-[10px] font-mono text-bronze uppercase">
                {activeLightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveLightboxIndex(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
              aria-label="Close full-screen preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Central Main Stage with Swipe Gesture Area */}
          <div className="relative flex-1 flex items-center justify-center p-2 sm:p-6 overflow-hidden">
            {/* Desktop Previous Button */}
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 sm:left-8 z-30 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 hover:scale-110 transition-transform shadow-2xl hidden sm:flex items-center justify-center"
              aria-label="Previous photo (Swipe right)"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Desktop Next Button */}
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 sm:right-8 z-30 p-3 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 hover:scale-110 transition-transform shadow-2xl hidden sm:flex items-center justify-center"
              aria-label="Next photo (Swipe left)"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Media Content (Image or Video) */}
            <div className="relative h-full w-full max-h-[75vh] max-w-4xl flex items-center justify-center">
              {currentLightboxItem.isVideo && currentLightboxItem.videoUrl ? (
                <video
                  src={currentLightboxItem.videoUrl}
                  poster={currentLightboxItem.image}
                  preload="metadata"
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] max-w-full rounded-2xl object-contain shadow-2xl"
                />
              ) : (
                <Image
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  fill
                  priority
                  className="object-contain object-center drop-shadow-2xl"
                />
              )}
            </div>
          </div>

          {/* Bottom Title Bar & Booking Action */}
          <div className="p-4 sm:p-6 z-20 border-t border-white/10 bg-black/80 backdrop-blur-md">
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-archivo text-lg sm:text-xl font-bold text-white tracking-wide">
                  {currentLightboxItem.title}
                </h3>
                {currentLightboxItem.desc && (
                  <p className="font-sans text-xs text-white/70 max-w-xl">
                    {currentLightboxItem.desc}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveLightboxIndex(null);
                  setIsBookingOpen(true);
                }}
                className="ios-btn-dark-pill !py-2.5 !px-6 text-xs font-semibold hover:border-bronze flex items-center justify-center gap-2 shadow-xl shrink-0"
              >
                <Calendar className="h-3.5 w-3.5 text-bronze" />
                <span>Book This Style</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}
