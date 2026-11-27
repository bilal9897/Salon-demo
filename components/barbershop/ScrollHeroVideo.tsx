'use client';

import React, { useRef, useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { VIDEO_CONFIG, BRAND_CONFIG } from '@/lib/data';

interface ScrollHeroVideoProps {
  onOpenBooking: () => void;
  onHeroActiveChange?: (isActive: boolean) => void;
}

export const ScrollHeroVideo: React.FC<ScrollHeroVideoProps> = ({
  onOpenBooking,
  onHeroActiveChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.scrollHeight - window.innerHeight;
      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      setProgress(rawProgress);

      if (videoRef.current && videoRef.current.duration) {
        // Scrub video timestamp safely
        const targetTime = rawProgress * videoRef.current.duration * VIDEO_CONFIG.playPortion;
        if (Math.abs(videoRef.current.currentTime - targetTime) > 0.05) {
          videoRef.current.currentTime = targetTime;
        }
      }

      // Hero is active while the bottom of the hero section is within/above view
      const isHeroActive = rect.bottom > 80;
      onHeroActiveChange?.(isHeroActive);
    };

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Determine active beat based on progress
  const beat1Active = progress >= 0 && progress < 0.28;
  const beat2Active = progress >= 0.28 && progress < 0.52;
  const beat3Active = progress >= 0.52 && progress < 0.78;
  const beat4Active = progress >= 0.78;

  return (
    <section
      ref={containerRef}
      aria-label="Introduction"
      className="relative h-[320vh] md:h-[400vh] bg-background"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden grain">
        {/* Scrim overlays */}
        <div className="absolute inset-x-0 top-0 h-40 scrim-top z-10" />
        <div className="absolute inset-0 scrim-bottom opacity-75 z-10" />

        {/* Video Element */}
        <video
          ref={videoRef}
          playsInline
          muted
          preload="auto"
          poster={VIDEO_CONFIG.poster}
          onLoadedMetadata={() => setIsVideoLoaded(true)}
          className="absolute inset-0 h-full w-full object-cover object-center filter brightness-[0.78] contrast-[1.05]"
        >
          <source src={VIDEO_CONFIG.video} type="video/mp4" />
        </video>

        {/* Scroll timeline indicator for desktop */}
        <div className="pointer-events-none absolute bottom-8 right-8 z-20 hidden sm:block">
          <div className="text-right font-mono text-[10px] tracking-widest text-muted-foreground/60 uppercase">
            <span>SCROLL TIMELINE</span> [{(progress * 100).toFixed(0)}%]
          </div>
        </div>

        {/* Kinetic Beat 1: WELCOME IN. */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 transition-all duration-700 pointer-events-none ${
            beat1Active ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <span className="eyebrow mb-4 text-bronze">
            {VIDEO_CONFIG.beats.entrance.label}
          </span>
          <h1 className="display text-6xl sm:text-8xl md:text-9xl tracking-tight text-foreground">
            {VIDEO_CONFIG.beats.entrance.title}
          </h1>
          <p className="mt-4 max-w-md font-sans text-sm sm:text-base text-muted-foreground">
            A modern approach to the craft of grooming. Precision fades, scissor artistry, and bespoke atmosphere.
          </p>
        </div>

        {/* Centered Scroll Down Cue (Pushed up above bottom action bar) */}
        {beat1Active && (
          <div className="pointer-events-none absolute inset-x-0 bottom-24 sm:bottom-28 md:bottom-24 z-30 flex flex-col items-center justify-center text-center transition-opacity duration-500">
            <div className="flex flex-col items-center gap-2 text-muted-foreground/90 animate-bounce">
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-muted-foreground/90 uppercase font-semibold">
                SCROLL DOWN
              </span>
              <ArrowDown className="h-4 w-4 text-bronze" />
            </div>
          </div>
        )}

        {/* Kinetic Beat 2: Step inside */}
        <div
          className={`absolute bottom-[18vh] left-6 sm:left-12 md:left-20 z-20 transition-all duration-700 pointer-events-none ${
            beat2Active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <span className="eyebrow text-muted-foreground block mb-2">The Sanctuary</span>
          <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            {VIDEO_CONFIG.beats.enter.title}
          </h2>
          <p className="mt-2 text-sm text-foreground/75 max-w-sm">
            Old-school hospitality with high-precision blade technique. Where detail is respected.
          </p>
        </div>

        {/* Kinetic Beat 3: THE CRAFT */}
        <div
          className={`absolute right-6 sm:right-12 md:right-20 top-1/2 -translate-y-1/2 text-right z-20 transition-all duration-700 pointer-events-none ${
            beat3Active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
          }`}
        >
          <span className="eyebrow text-bronze block mb-2">
            {VIDEO_CONFIG.beats.craft.label}
          </span>
          <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            {VIDEO_CONFIG.beats.craft.title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs ml-auto">
            Japanese shears. Zero-gap clippers. Custom straight razor geometry. No shortcuts taken.
          </p>
        </div>

        {/* Kinetic Beat 4: LEAVE DIFFERENT. */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 transition-all duration-700 ${
            beat4Active ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <span className="eyebrow text-bronze mb-3">{BRAND_CONFIG.name}</span>
          <h2 className="display text-6xl sm:text-8xl md:text-9xl text-foreground">
            {VIDEO_CONFIG.beats.final.title}
          </h2>
          <p className="mt-3 max-w-sm text-base text-foreground/80">
            {VIDEO_CONFIG.beats.final.sub}
          </p>
        </div>
      </div>
    </section>
  );
};
