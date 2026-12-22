'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  History,
  Award,
  GraduationCap,
  Sparkles,
  BookOpen,
  UserCheck,
  Palette,
  Scissors,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '@/lib/data';
import { Reveal } from './Reveal';

const REASON_ICONS = [
  History,
  Award,
  GraduationCap,
  Sparkles,
  BookOpen,
  UserCheck,
  Palette,
  Scissors,
  ShieldCheck,
];

const CARDS_PER_GROUP = 3;
const AUTOPLAY_MS = 4000;
const RESUME_DELAY_MS = 3500;

interface ReasonItem {
  index: number;
  text: string;
}

const GROUPS: ReasonItem[][] = [];
for (let i = 0; i < WHY_CHOOSE_US.points.length; i += CARDS_PER_GROUP) {
  GROUPS.push(
    WHY_CHOOSE_US.points.slice(i, i + CARDS_PER_GROUP).map((text, offset) => ({
      index: i + offset,
      text,
    }))
  );
}

/** Editorial Why Choose Us section displaying 3 vertically stacked cards per group with auto-advance and swipe. */
export const WhyChooseUsSection: React.FC = () => {
  const [groupIndex, setGroupIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [progressRatio, setProgressRatio] = useState(0);

  const shouldReduceMotion = useReducedMotion();
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const elapsedRef = useRef(0);

  const totalGroups = GROUPS.length;
  const isPaused = isHoverPaused || isInteractionPaused || showAll || Boolean(shouldReduceMotion);

  const scheduleResume = useCallback(() => {
    setIsInteractionPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
    }, RESUME_DELAY_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const goToGroup = useCallback(
    (nextIdx: number, dir: 1 | -1, fromUser = false) => {
      const normalized = ((nextIdx % totalGroups) + totalGroups) % totalGroups;
      setDirection(dir);
      setGroupIndex(normalized);
      elapsedRef.current = 0;
      setProgressRatio(0);
      if (fromUser) {
        scheduleResume();
      }
    },
    [totalGroups, scheduleResume]
  );

  const handleNext = useCallback(
    (fromUser = true) => {
      goToGroup(groupIndex + 1, 1, fromUser);
    },
    [groupIndex, goToGroup]
  );

  const handlePrev = useCallback(
    (fromUser = true) => {
      goToGroup(groupIndex - 1, -1, fromUser);
    },
    [groupIndex, goToGroup]
  );

  // Smooth 4-second autoplay & progress bar loop
  useEffect(() => {
    if (isPaused || totalGroups <= 1) return;

    const tickMs = 50;
    const timer = setInterval(() => {
      elapsedRef.current += tickMs;
      if (elapsedRef.current >= AUTOPLAY_MS) {
        elapsedRef.current = 0;
        setProgressRatio(0);
        setDirection(1);
        setGroupIndex((prev) => (prev + 1) % totalGroups);
      } else {
        setProgressRatio(elapsedRef.current / AUTOPLAY_MS);
      }
    }, tickMs);

    return () => clearInterval(timer);
  }, [isPaused, totalGroups]);

  // Horizontal touch swipe handlers (preserves vertical page scroll)
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setIsHoverPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    setIsHoverPaused(false);
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        handleNext(true);
      } else {
        handlePrev(true);
      }
    }
  };

  const activeItems = GROUPS[groupIndex] || GROUPS[0];

  return (
    <section
      id="why-choose-us"
      aria-label="Why Choose Apsara Salon Unisex & Academy"
      className="relative z-10 px-4 py-8 sm:py-12 md:py-16 sm:px-8 md:px-16 scroll-mt-20 overflow-hidden section-surface-why"
    >
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-8">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/30 pb-5 sm:pb-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="eyebrow text-bronze block">{WHY_CHOOSE_US.eyebrow}</span>
            <h2 className="display text-4xl sm:text-6xl md:text-7xl text-foreground leading-[0.94]">
              {WHY_CHOOSE_US.heading}
            </h2>
          </div>
          <p className="font-serif italic text-lg sm:text-xl text-foreground/85">
            {WHY_CHOOSE_US.promise}
          </p>
        </Reveal>

        {!showAll ? (
          <div
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            onFocusCapture={() => setIsInteractionPaused(true)}
            onBlurCapture={() => setIsInteractionPaused(false)}
            className="mx-auto max-w-3xl space-y-4 sm:space-y-5"
          >
            {/* Top Subtle 4s Progress Bar & Group Status */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground tracking-widest">
                <span>
                  <span className="text-foreground font-bold font-doto text-xs sm:text-sm">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                  <span> / {String(totalGroups).padStart(2, '0')}</span>
                </span>
                <span className="uppercase text-[10px] tracking-[0.2em]">
                  {isPaused ? 'Paused' : 'Highlights'}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-bronze transition-[width] duration-75 ease-linear rounded-full"
                  style={{ width: `${Math.min(100, progressRatio * 100)}%` }}
                />
              </div>
            </div>

            {/* Consistent-Height 3-Card Vertical Stack Viewport */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative overflow-hidden touch-pan-y min-h-[316px] sm:min-h-[292px]"
            >
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.div
                  key={groupIndex}
                  custom={direction}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 28 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -28 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.36,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col gap-3.5 sm:gap-4"
                >
                  {activeItems.map((item) => {
                    const Icon = REASON_ICONS[item.index % REASON_ICONS.length];
                    return (
                      <div
                        key={item.index}
                        className="min-h-[96px] sm:min-h-[86px] rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-4 sm:p-5 shadow-xl transition-colors duration-300 hover:border-bronze/60 flex items-center gap-3.5 sm:gap-4 group"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(0,0,0,0.45)] text-bronze group-hover:border-bronze/60 transition-colors">
                          <Icon className="h-4 w-4 stroke-[1.75]" />
                        </div>
                        <div className="min-w-0 space-y-0.5 sm:space-y-1">
                          <span className="font-doto text-[11px] text-neutral-300 block">
                            {String(item.index + 1).padStart(2, '0')}
                          </span>
                          <p className="font-sans text-sm text-[#efeae2] leading-snug sm:leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimal Controls: Pagination Dots, Prev/Next & View All Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {/* Pagination Dots (24x24px accessible hit targets) */}
              <div className="flex items-center gap-1" role="tablist" aria-label="Highlight groups">
                {GROUPS.map((_, i) => {
                  const isActive = i === groupIndex;
                  return (
                    <button
                      key={i}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goToGroup(i, i >= groupIndex ? 1 : -1, true)}
                      className="min-h-[24px] min-w-[24px] flex items-center justify-center cursor-pointer"
                      aria-label={`Show highlights ${i * 3 + 1} to ${Math.min((i + 1) * 3, WHY_CHOOSE_US.points.length)}`}
                    >
                      <span
                        className={`h-1.5 rounded-full transition-all duration-300 block ${
                          isActive
                            ? 'w-8 bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)]'
                            : 'w-2 bg-white/25 hover:bg-white/45'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Action Controls: More + Prev/Next */}
              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-bronze/60 text-[11px] font-mono uppercase tracking-wider text-foreground/90 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>View All ({WHY_CHOOSE_US.points.length})</span>
                  <ChevronDown className="h-3.5 w-3.5 text-bronze" />
                </button>

                <button
                  type="button"
                  onClick={() => handlePrev(true)}
                  className="ios-glass-btn-circle !h-9 !w-9 hover:border-white/40"
                  aria-label="Previous 3 reasons"
                >
                  <ChevronLeft className="h-4 w-4 text-white" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNext(true)}
                  className="ios-glass-btn-circle !h-9 !w-9 hover:border-white/40"
                  aria-label="Next 3 reasons"
                >
                  <ChevronRight className="h-4 w-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Expanded View (All 9 Cards) */
          <div className="mx-auto max-w-3xl space-y-5">
            <div className="flex flex-col gap-3.5 sm:gap-4">
              {WHY_CHOOSE_US.points.map((point, index) => {
                const Icon = REASON_ICONS[index % REASON_ICONS.length];
                return (
                  <div
                    key={point}
                    className="min-h-[92px] sm:min-h-[84px] rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-4 sm:p-5 shadow-xl transition-colors duration-300 hover:border-bronze/60 flex items-center gap-3.5 sm:gap-4 group"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_14px_rgba(0,0,0,0.45)] text-bronze group-hover:border-bronze/60 transition-colors">
                      <Icon className="h-4 w-4 stroke-[1.75]" />
                    </div>
                    <div className="min-w-0 space-y-0.5 sm:space-y-1">
                      <span className="font-doto text-[11px] text-muted-foreground block">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <p className="font-sans text-sm text-foreground/90 leading-snug sm:leading-relaxed">
                        {point}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  setShowAll(false);
                  elapsedRef.current = 0;
                  setProgressRatio(0);
                }}
                className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-bronze/60 text-[11px] font-mono uppercase tracking-wider text-foreground/90 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Show Less</span>
                <ChevronUp className="h-3.5 w-3.5 text-bronze" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
