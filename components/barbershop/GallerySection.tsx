'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GALLERY_ITEMS } from '@/lib/data';
import { GalleryItem } from '@/lib/types';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Pause,
  X,
  Volume2,
  VolumeX,
  Calendar,
  Film,
} from 'lucide-react';

interface GallerySectionProps {
  onOpenBooking?: () => void;
  onModalStateChange?: (isOpen: boolean) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onOpenBooking,
  onModalStateChange,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<GalleryItem | null>(null);

  // Notify parent of modal open/close state so header and review popups can hide
  useEffect(() => {
    onModalStateChange?.(selectedVideo !== null);
  }, [selectedVideo, onModalStateChange]);

  // Video Reel Player State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [showPlayIcon, setShowPlayIcon] = useState(false);

  // Showcase a premier mix of real salon reels and signature transformations
  const previewItems: GalleryItem[] = [
    GALLERY_ITEMS.find(i => i.id === '21'), // Studio Reveal: Dimensional Color & Styled Waves
    GALLERY_ITEMS.find(i => i.id === '22'), // Studio Reveal: Silky Straight & Protein Finish
    GALLERY_ITEMS.find(i => i.id === '23'), // Studio Reveal: Balayage & Blowout Curls
    GALLERY_ITEMS.find(i => i.id === '11'), // Studio Photo: Soft Glam Makeup & Wavy Blowout
    GALLERY_ITEMS.find(i => i.id === '24'), // Studio Reveal: Smooth Blowout & Texture Refresh
    GALLERY_ITEMS.find(i => i.id === '25'), // Studio Reveal: Mirror-Shine Keratin & Repair
    GALLERY_ITEMS.find(i => i.id === '12'), // Reel 1: Artisan Scissor & Crop Styling
    GALLERY_ITEMS.find(i => i.id === '13'), // Reel 2: Precision Fade & Crisp Edge
    GALLERY_ITEMS.find(i => i.id === '14'), // Reel 3: Bespoke Hair Transformation
    GALLERY_ITEMS.find(i => i.id === '1'),  // Photo 1: Signature Shear Architecture
    GALLERY_ITEMS.find(i => i.id === '15'), // Reel 4: Hot Towel Beard Sculpting
    GALLERY_ITEMS.find(i => i.id === '3'),  // Photo 3: Modern Texture & Fade
    GALLERY_ITEMS.find(i => i.id === '16'), // Reel 5: Keratin Smoothing & Glass Finish
    GALLERY_ITEMS.find(i => i.id === '2'),  // Photo 2: Master Beard Sculpting
  ].filter(Boolean) as GalleryItem[];

  const currentIndex = selectedVideo
    ? previewItems.findIndex(i => i.id === selectedVideo.id)
    : -1;

  const handlePrevReel = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!previewItems.length) return;
    const newIdx = currentIndex > 0 ? currentIndex - 1 : previewItems.length - 1;
    setSelectedVideo(previewItems[newIdx]);
    setIsPlaying(true);
    setVideoProgress(0);
  };

  const handleNextReel = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!previewItems.length) return;
    const newIdx = currentIndex < previewItems.length - 1 ? currentIndex + 1 : 0;
    setSelectedVideo(previewItems[newIdx]);
    setIsPlaying(true);
    setVideoProgress(0);
  };

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
    setShowPlayIcon(true);
    setTimeout(() => setShowPlayIcon(false), 600);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    setVideoProgress((vid.currentTime / vid.duration) * 100);
  };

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
    <section id="gallery" className="relative z-10 px-4 py-8 sm:py-12 md:py-16 sm:px-8 md:px-16 section-surface-gallery overflow-hidden">
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center flex-nowrap gap-2 min-w-0">
              <span className="eyebrow text-bronze text-[9.5px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.32em] whitespace-nowrap truncate">
                FEATURED LOOKBOOK
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/15 text-[8.5px] sm:text-[9.5px] font-mono tracking-[0.14em] text-bronze whitespace-nowrap shrink-0 uppercase">
                <Film className="h-2.5 w-2.5 text-bronze shrink-0" />
                <span>{GALLERY_ITEMS.filter(i => i.isVideo).length} Reels</span>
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
          className="flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-none ios-smooth-scroll -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {previewItems.map((item, index) => (
            <div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`Open ${item.title}${item.isVideo ? ' video reel' : ' photo'}`}
              onClick={() => {
                setSelectedVideo(item);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedVideo(item);
                }
              }}
              className="relative shrink-0 w-[76vw] sm:w-[380px] md:w-[420px] aspect-[3/4] min-h-[440px] rounded-2xl sm:rounded-3xl snap-center group overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze cursor-pointer"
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
            <span>Explore All {GALLERY_ITEMS.length} Lookbook Photos &amp; Reels</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Immersive Instagram Reels / TikTok Luxury Video Player Modal */}
      {selectedVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          className="fixed inset-0 z-[70] flex items-center justify-center p-2 sm:p-6 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-200"
          onClick={() => setSelectedVideo(null)}
        >
          {/* Outer Centered Wrapper with Floating Desktop Prev / Next Buttons */}
          <div className="relative flex items-center justify-center w-full max-w-[420px] h-[88vh] sm:h-[86vh] max-h-[820px]">
            {/* Desktop Left Prev Arrow */}
            <button
              type="button"
              onClick={handlePrevReel}
              className="hidden md:flex absolute -left-16 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/70 hover:bg-black/95 border border-white/20 text-white items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-2xl z-30 cursor-pointer"
              aria-label="Previous reel"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Desktop Right Next Arrow */}
            <button
              type="button"
              onClick={handleNextReel}
              className="hidden md:flex absolute -right-16 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-black/70 hover:bg-black/95 border border-white/20 text-white items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-2xl z-30 cursor-pointer"
              aria-label="Next reel"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Smartphone Aspect 9:16 Frame */}
            <div
              onClick={e => e.stopPropagation()}
              className="relative w-full h-full rounded-[28px] sm:rounded-[32px] border border-white/20 bg-black shadow-[0_25px_100px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col justify-between select-none animate-in zoom-in-95 duration-200"
            >
              {/* Ambient Blurry Poster Glow behind video (Zero dead black bars) */}
              <div
                className="absolute inset-0 bg-cover bg-center filter blur-3xl scale-125 opacity-40 pointer-events-none"
                style={{ backgroundImage: `url(${selectedVideo.image})` }}
              />

              {/* Media Content: Video or High-Res Image */}
              {selectedVideo.isVideo && selectedVideo.videoUrl ? (
                <>
                  <video
                    ref={videoRef}
                    key={selectedVideo.id}
                    src={selectedVideo.videoUrl}
                    poster={selectedVideo.image}
                    playsInline
                    autoPlay
                    muted={isMuted}
                    loop
                    onTimeUpdate={handleTimeUpdate}
                    onClick={togglePlay}
                    className="absolute inset-0 h-full w-full object-cover cursor-pointer z-0"
                  />
                  {/* Play/Pause Animated Center Feedback Icon */}
                  {showPlayIcon && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 animate-in zoom-in duration-150">
                      <div className="h-20 w-20 rounded-full bg-black/60 backdrop-blur-md border border-white/25 flex items-center justify-center text-white shadow-2xl">
                        {isPlaying ? <Play className="h-9 w-9 fill-current ml-1" /> : <Pause className="h-9 w-9 fill-current" />}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Image
                  src={selectedVideo.image}
                  alt={selectedVideo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 420px"
                  priority
                  className="absolute inset-0 h-full w-full object-cover z-0"
                />
              )}

              {/* Top Floating Glass Header Bar */}
              <div className="relative z-20 pt-4 px-4 pb-12 bg-gradient-to-b from-black/90 via-black/45 to-transparent flex items-center justify-between pointer-events-auto">
                <div className="flex items-center gap-2 bg-black/55 backdrop-blur-xl border border-white/20 px-3 py-1.5 rounded-full shadow-lg">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] font-mono uppercase text-white/95 font-bold tracking-wider">
                    {selectedVideo.isVideo ? 'APSARA REEL' : 'APSARA LOOKBOOK'}
                  </span>
                  <span className="text-white/30 text-[10px]">•</span>
                  <span className="text-[11px] font-mono text-bronze font-semibold">
                    {currentIndex >= 0 ? `${currentIndex + 1}/${previewItems.length}` : ''}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Sound Toggle (Shown only for videos) */}
                  {selectedVideo.isVideo && (
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="h-9 w-9 rounded-full bg-black/55 hover:bg-black/85 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/90 hover:text-white transition-all shadow-lg cursor-pointer"
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isMuted ? <VolumeX className="h-4 w-4 text-white/70" /> : <Volume2 className="h-4 w-4 text-emerald-400" />}
                    </button>
                  )}

                  {/* Close Modal Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedVideo(null)}
                    className="h-9 w-9 rounded-full bg-black/55 hover:bg-black/85 backdrop-blur-xl border border-white/20 flex items-center justify-center text-white/90 hover:text-white transition-all shadow-lg cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Bottom Floating Glass Card & Controls */}
              <div className="relative z-20 pt-16 px-4 pb-5 bg-gradient-to-t from-black/95 via-black/75 to-transparent space-y-3 pointer-events-auto">
                {/* Thin Video Scrubbing Progress Bar (Videos only) */}
                {selectedVideo.isVideo && (
                  <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-bronze transition-all duration-100 ease-linear"
                      style={{ width: `${videoProgress}%` }}
                    />
                  </div>
                )}

                {/* Title & Description (Full, Readable, Luxury Typography) */}
                <div className="space-y-1 text-left">
                  <div className="inline-block px-2 py-0.5 rounded-full bg-bronze/20 border border-bronze/40 text-[10px] font-mono text-bronze font-semibold uppercase tracking-wider mb-1">
                    {selectedVideo.tag}
                  </div>
                  <h3 className="font-archivo text-base sm:text-lg font-bold text-white tracking-wide drop-shadow-md leading-snug">
                    {selectedVideo.title}
                  </h3>
                  <p className="font-sans text-xs text-white/80 line-clamp-2 leading-relaxed drop-shadow-sm">
                    {selectedVideo.desc}
                  </p>
                </div>

                {/* Action Row: Book Style + Full Gallery */}
                <div className="flex items-center gap-2 pt-1">
                  {onOpenBooking ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVideo(null);
                        onOpenBooking();
                      }}
                      className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:brightness-110 active:scale-95 text-black font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book This Style</span>
                    </button>
                  ) : (
                    <Link
                      href="/#services"
                      onClick={() => setSelectedVideo(null)}
                      className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:brightness-110 active:scale-95 text-black font-bold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-xl transition-all"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>Book Service</span>
                    </Link>
                  )}

                  <Link
                    href="/gallery"
                    onClick={() => setSelectedVideo(null)}
                    className="bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/20 active:scale-95 text-white text-xs py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-1.5 font-semibold transition-all shadow-md shrink-0"
                  >
                    <span>Lookbook</span>
                    <ArrowRight className="h-3 w-3 text-bronze" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
