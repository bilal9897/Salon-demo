'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import NextImage from 'next/image';
import { ArrowDown } from 'lucide-react';
import { VIDEO_CONFIG, BRAND_CONFIG } from '@/lib/data';

interface ScrollHeroVideoProps {
  onOpenBooking: () => void;
  onHeroActiveChange?: (isActive: boolean) => void;
}

const TOTAL_FRAMES = VIDEO_CONFIG.totalFrames || 240;
const PLAY_PORTION = VIDEO_CONFIG.playPortion || 0.86;

const getFramePath = (index: number) =>
  `/videos/frames/frame_${String(index).padStart(4, '0')}.webp`;

export const ScrollHeroVideo: React.FC<ScrollHeroVideoProps> = ({
  onOpenBooking,
  onHeroActiveChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Cache for preloaded HTMLImageElements
  const framesCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentDrawnFrame = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);

  // Draw a frame to canvas, with seamless fallback to closest loaded frame
  const drawFrame = useCallback((frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check if the requested frame is ready in cache
    const targetImg = framesCache.current.get(frameNum);
    if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
      ctx.drawImage(targetImg, 0, 0, canvas.width, canvas.height);
      currentDrawnFrame.current = frameNum;
      return;
    }

    // Otherwise, draw the closest available frame to prevent any blank flickers
    let bestFrame = currentDrawnFrame.current;
    let minDiff = Infinity;
    for (const [f, img] of framesCache.current.entries()) {
      if (img.complete && img.naturalWidth > 0) {
        const diff = Math.abs(f - frameNum);
        if (diff < minDiff) {
          minDiff = diff;
          bestFrame = f;
        }
      }
    }

    const nearestImg = framesCache.current.get(bestFrame);
    if (nearestImg && nearestImg.complete && nearestImg.naturalWidth > 0) {
      ctx.drawImage(nearestImg, 0, 0, canvas.width, canvas.height);
    }

    // Trigger load for the desired frame if not already cached
    if (!targetImg) {
      const img = new Image();
      img.src = getFramePath(frameNum);
      img.onload = () => {
        framesCache.current.set(frameNum, img);
        if (Math.abs(frameNum - targetFrameRef.current) <= 2) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          currentDrawnFrame.current = frameNum;
        }
      };
      framesCache.current.set(frameNum, img);
    }
  }, []);

  // Initialize canvas and progressive preloading matching portrait frames
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 1. Immediately load frame 1 (poster frame) and configure exact canvas dimensions
    const firstImg = new Image();
    firstImg.src = getFramePath(1);
    firstImg.onload = () => {
      if (canvas) {
        canvas.width = firstImg.naturalWidth || 1080;
        canvas.height = firstImg.naturalHeight || 1920;
      }
      framesCache.current.set(1, firstImg);
      drawFrame(1);
      setIsReady(true);
    };

    // 2. Preload coarse keyframes first (every 5th frame)
    const keyframes: number[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i += 5) {
      if (i !== 1) keyframes.push(i);
    }

    let keyIdx = 0;
    const preloadKeyframes = () => {
      if (keyIdx >= keyframes.length) {
        preloadRemaining();
        return;
      }
      const f = keyframes[keyIdx++];
      const img = new Image();
      img.src = getFramePath(f);
      img.onload = () => {
        framesCache.current.set(f, img);
        preloadKeyframes();
      };
      img.onerror = () => preloadKeyframes();
    };
    preloadKeyframes();

    // 3. Preload all remaining intermediate frames in background
    const preloadRemaining = () => {
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        if (!framesCache.current.has(i)) {
          const img = new Image();
          img.src = getFramePath(i);
          img.onload = () => framesCache.current.set(i, img);
        }
      }
    };
  }, [drawFrame]);

  // Handle scroll and map scroll position to WebP frame index
  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = containerRef.current.scrollHeight - window.innerHeight;
      const currentScroll = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      setProgress(rawProgress);

      // Map progress to WebP frame sequence
      const maxActiveFrames = Math.floor((TOTAL_FRAMES - 1) * PLAY_PORTION);
      const targetFrame = Math.max(
        1,
        Math.min(TOTAL_FRAMES, Math.floor(rawProgress * maxActiveFrames) + 1)
      );
      targetFrameRef.current = targetFrame;

      drawFrame(targetFrame);

      // Hero is active strictly within hero scrubbing; hide as soon as reaching the end of hero/crossing ticker
      const isHeroActive = rect.bottom > window.innerHeight && rawProgress < 0.94;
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
  }, [drawFrame, onHeroActiveChange]);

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
        {/* Scrim overlays for cinematic contrast */}
        <div className="absolute inset-x-0 top-0 h-40 scrim-top z-10 pointer-events-none" />
        <div className="absolute inset-0 scrim-bottom opacity-75 z-10 pointer-events-none" />

        {/* Fallback poster background while canvas initializes */}
        <div
          className="absolute inset-0 h-full w-full bg-cover bg-center filter brightness-[0.76] contrast-[1.08]"
          style={{ backgroundImage: `url(${getFramePath(1)})` }}
        />

        {/* Interactive WebP Frame Canvas Scrubber */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center filter brightness-[0.76] contrast-[1.08] transition-opacity duration-300 ${
            isReady ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Ambient Dark Overlay to blend with dark luxury salon theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/80 z-[5] pointer-events-none" />

        {/* Scroll timeline indicator for desktop */}
        <div className="pointer-events-none absolute bottom-8 right-8 z-20 hidden sm:block">
          <div className="text-right font-mono text-[10px] tracking-widest text-muted-foreground/60 uppercase">
            <span>SCROLL TIMELINE</span> [{(progress * 100).toFixed(0)}%]
          </div>
        </div>

        {/* Kinetic Beat 1: WELCOME. */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 transition-all duration-700 pointer-events-none ${
            beat1Active ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          {/* Apsara Salon Official Laurel Emblem Logo */}
          <div className="mb-3 sm:mb-4 relative h-14 w-14 sm:h-18 sm:w-18 md:h-20 md:w-20 drop-shadow-[0_4px_24px_rgba(212,175,55,0.45)]">
            <NextImage
              src="/images/apsara-logo-icon.webp"
              alt="Apsara Salon Logo"
              fill
              className="object-contain filter brightness-110 drop-shadow-md"
              priority
            />
          </div>

          <span className="eyebrow mb-3 sm:mb-4 text-bronze tracking-[0.25em]">
            {VIDEO_CONFIG.beats.entrance.label}
          </span>
          <h1 className="display text-6xl sm:text-8xl md:text-9xl tracking-tight text-foreground">
            {VIDEO_CONFIG.beats.entrance.title}
          </h1>
          <p className="mt-4 max-w-md font-sans text-sm sm:text-base text-muted-foreground">
            A modern approach to the craft of grooming. Precision fades, scissor artistry, and bespoke atmosphere.
          </p>
        </div>

        {/* Centered Scroll Down Cue */}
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
