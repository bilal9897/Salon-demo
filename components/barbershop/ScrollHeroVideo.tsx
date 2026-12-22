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
// iOS WebKit bounded memory budget: keep max 24 frames in memory at any time (~150MB instead of 2000MB)
const MAX_CACHE_SIZE = 24;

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

  // Sliding-window cache for preloaded HTMLImageElements
  const framesCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const pendingRequests = useRef<Set<number>>(new Set());
  const currentDrawnFrame = useRef<number>(1);
  const targetFrameRef = useRef<number>(1);

  // Evict frames farthest from target frame to prevent WebKit memory exhaustion
  const evictExcessFrames = useCallback(() => {
    if (framesCache.current.size <= MAX_CACHE_SIZE) return;

    let furthestFrame = -1;
    let maxDistance = -1;
    const target = targetFrameRef.current;

    for (const frameNum of framesCache.current.keys()) {
      // Never evict frame 1 (poster fallback)
      if (frameNum === 1) continue;
      const dist = Math.abs(frameNum - target);
      if (dist > maxDistance) {
        maxDistance = dist;
        furthestFrame = frameNum;
      }
    }

    if (furthestFrame !== -1) {
      const img = framesCache.current.get(furthestFrame);
      if (img) {
        img.onload = null;
        img.onerror = null;
        img.src = ''; // Critical: tells iOS WebKit to deallocate the RGBA bitmap from GPU memory
      }
      framesCache.current.delete(furthestFrame);
    }
  }, []);

  // Request a frame into cache with concurrent throttle
  const requestFrame = useCallback((frameNum: number, priority = false) => {
    if (framesCache.current.has(frameNum) || pendingRequests.current.has(frameNum)) return;
    if (pendingRequests.current.size >= 4 && !priority) return;

    pendingRequests.current.add(frameNum);
    const img = new Image();
    img.src = getFramePath(frameNum);
    img.onload = () => {
      pendingRequests.current.delete(frameNum);
      framesCache.current.set(frameNum, img);
      evictExcessFrames();

      // If this is the frame the user currently needs, paint immediately
      if (Math.abs(frameNum - targetFrameRef.current) <= 1) {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            currentDrawnFrame.current = frameNum;
          }
        }
      }
    };
    img.onerror = () => {
      pendingRequests.current.delete(frameNum);
    };
  }, [evictExcessFrames]);

  // Draw a frame to canvas, with seamless fallback to closest loaded frame
  const drawFrame = useCallback((frameNum: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Check if the exact requested frame is ready in cache
    const targetImg = framesCache.current.get(frameNum);
    if (targetImg && targetImg.complete && targetImg.naturalWidth > 0) {
      ctx.drawImage(targetImg, 0, 0, canvas.width, canvas.height);
      currentDrawnFrame.current = frameNum;
      return;
    }

    // 2. Otherwise, draw closest available frame so canvas NEVER turns blank/black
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

    // 3. Trigger priority load for the requested frame and neighbors
    requestFrame(frameNum, true);
    if (frameNum < TOTAL_FRAMES) requestFrame(frameNum + 1);
    if (frameNum > 1) requestFrame(frameNum - 1);
  }, [requestFrame]);

  // Defer canvas & keyframe decoding until user interacts or main thread is idle
  // (Initial frame_0001.webp is already painted via <NextImage priority> for zero-flash LCP)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let disposed = false;
    let initialized = false;
    let keyIdx = 0;

    const keyframes: number[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i += 16) {
      if (i !== 1) keyframes.push(i);
    }

    const preloadNextKeyframe = () => {
      if (disposed || keyIdx >= keyframes.length) {
        return;
      }

      const f = keyframes[keyIdx++];
      const img = new Image();
      img.decoding = 'async';
      img.src = getFramePath(f);
      const scheduleNext = () => {
        if (!disposed) window.setTimeout(preloadNextKeyframe, 40);
      };
      img.onload = () => {
        if (disposed) return;
        framesCache.current.set(f, img);
        scheduleNext();
      };
      img.onerror = scheduleNext;
    };

    const initializeCanvasScrubber = () => {
      if (initialized || disposed) return;
      initialized = true;

      const firstImg = new Image();
      firstImg.decoding = 'async';
      firstImg.src = getFramePath(1);
      firstImg.onload = () => {
        if (disposed) return;
        if (canvas) {
          const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
          const baseWidth = firstImg.naturalWidth || 1080;
          const baseHeight = firstImg.naturalHeight || 1920;
          const targetWidth = isMobile ? Math.min(720, baseWidth) : baseWidth;
          const targetHeight = Math.round(targetWidth * (baseHeight / baseWidth));

          canvas.width = targetWidth;
          canvas.height = targetHeight;
        }
        framesCache.current.set(1, firstImg);
        drawFrame(1);
        setIsReady(true);
        preloadNextKeyframe();
      };
    };

    const onInteract = () => {
      initializeCanvasScrubber();
    };

    window.addEventListener('scroll', onInteract, { once: true, passive: true });
    window.addEventListener('touchstart', onInteract, { once: true, passive: true });
    window.addEventListener('pointerdown', onInteract, { once: true, passive: true });
    window.addEventListener('wheel', onInteract, { once: true, passive: true });

    return () => {
      disposed = true;
      window.removeEventListener('scroll', onInteract);
      window.removeEventListener('touchstart', onInteract);
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('wheel', onInteract);
      framesCache.current.forEach((img) => {
        img.onload = null;
        img.onerror = null;
        img.src = '';
      });
      framesCache.current.clear();
      pendingRequests.current.clear();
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

      // Preload next immediate frames in scroll direction
      if (targetFrame + 1 <= TOTAL_FRAMES) requestFrame(targetFrame + 1);
      if (targetFrame + 2 <= TOTAL_FRAMES) requestFrame(targetFrame + 2);
      if (targetFrame - 1 >= 1) requestFrame(targetFrame - 1);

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
  }, [drawFrame, requestFrame, onHeroActiveChange]);

  // Determine active beat based on progress
  const beat1Active = progress >= 0 && progress < 0.28;
  const beat2Active = progress >= 0.28 && progress < 0.52;
  const beat3Active = progress >= 0.52 && progress < 0.78;
  const beat4Active = progress >= 0.78;

  return (
    <section
      ref={containerRef}
      aria-label="Introduction"
      className="relative h-[320vh] md:h-[400vh] section-surface-hero"
    >
      <div className="sticky top-0 h-screen min-h-[100dvh] w-full overflow-hidden grain">
        {/* Scrim overlays for cinematic contrast */}
        <div className="absolute inset-x-0 top-0 h-40 scrim-top z-10 pointer-events-none" />
        <div className="absolute inset-0 scrim-bottom opacity-75 z-10 pointer-events-none" />

        {/* Shared alignment container so both poster & canvas align the door seam cleanly with the centered hero logo */}
        <div
          className="absolute inset-0 h-full w-full overflow-hidden origin-center"
          style={{
            transform: 'translateX(calc(0.0293 * max(100vw, 56.25dvh))) scale(1.09)',
          }}
        >
          {/* Fallback poster image (discoverable in initial HTML for fast LCP) */}
          <NextImage
            src={getFramePath(1)}
            alt="Apsara Salon Unisex & Academy studio ambiance in NIT 5, Faridabad"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />

          {/* Interactive WebP Frame Canvas Scrubber */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
              isReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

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
          aria-hidden={!beat1Active}
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 transition-all duration-700 pointer-events-none ${beat1Active ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            }`}
        >
          {/* Apsara Salon Official Laurel Emblem Logo */}
          <div className="mb-3 sm:mb-4 relative h-14 w-14 sm:h-18 sm:w-18 md:h-20 md:w-20">
            <NextImage
              src="/images/apsara-logo-icon.webp"
              alt="Apsara Salon Logo"
              fill
              className="object-contain"
              priority
              fetchPriority="high"
            />
          </div>

          <span className="eyebrow mb-3 sm:mb-4 text-bronze tracking-[0.25em]">
            {VIDEO_CONFIG.beats.entrance.label}
          </span>
          <span className="display text-6xl sm:text-8xl md:text-9xl tracking-tight text-foreground block">
            {VIDEO_CONFIG.beats.entrance.title}
          </span>
          <h1 className="mt-4 max-w-lg font-sans text-sm sm:text-base text-foreground/95 font-semibold">
            Unisex Salon &amp; Academy in NIT 5, Faridabad
          </h1>
          <p className="mt-1.5 max-w-lg font-sans text-xs sm:text-sm text-muted-foreground">
            {BRAND_CONFIG.fullName} • Est. 1970 • Hair, Skin, Bridal Makeup &amp; Grooming for Men &amp; Women • Open Daily 8:30 AM – 9:00 PM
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
          aria-hidden={!beat2Active}
          className={`absolute bottom-[18vh] left-6 sm:left-12 md:left-20 z-20 transition-all duration-700 pointer-events-none ${beat2Active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
            }`}
        >
          <span className="eyebrow text-muted-foreground block mb-2">Three Generations • Est. 1970</span>
          <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            {VIDEO_CONFIG.beats.enter.title}
          </h2>
          <p className="mt-2 text-sm text-foreground/75 max-w-sm">
            Respecting family heritage since 1970 with modern hairdressing, beauty care and dedicated hospitality.
          </p>
        </div>

        {/* Kinetic Beat 3: THE CRAFT */}
        <div
          aria-hidden={!beat3Active}
          className={`absolute right-6 sm:right-12 md:right-20 top-1/2 -translate-y-1/2 text-right z-20 transition-all duration-700 pointer-events-none ${beat3Active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
            }`}
        >
          <span className="eyebrow text-bronze block mb-2">
            {VIDEO_CONFIG.beats.craft.label}
          </span>
          <h2 className="display text-5xl sm:text-7xl md:text-8xl text-foreground">
            {VIDEO_CONFIG.beats.craft.title}
          </h2>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs ml-auto">
            Technical hairdressing, advanced hair colour, smoothing treatments and personalised care in {BRAND_CONFIG.location}.
          </p>
        </div>

        {/* Kinetic Beat 4: ELEVATE YOUR STYLE. */}
        <div
          aria-hidden={!beat4Active}
          className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-20 transition-all duration-700 ${beat4Active ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-8 pointer-events-none'
            }`}
        >
          <span className="eyebrow text-bronze mb-3">{BRAND_CONFIG.fullName}</span>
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
