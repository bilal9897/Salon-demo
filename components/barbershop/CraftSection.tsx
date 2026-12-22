'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ABOUT_LEGACY, BRAND_CONFIG } from '@/lib/data';
import { Reveal } from './Reveal';

interface CraftSectionProps {
  onOpenBooking?: () => void;
}

/** About Us & Three-Generation Family Heritage section (Est. 1970). */
export const CraftSection: React.FC<CraftSectionProps> = () => {
  const [isStoryExpanded, setIsStoryExpanded] = useState(false);
  const [isLineageExpanded, setIsLineageExpanded] = useState(false);

  const previewParagraphs = ABOUT_LEGACY.paragraphs.slice(0, 2);
  const remainingParagraphs = ABOUT_LEGACY.paragraphs.slice(2);

  return (
    <section
      id="about"
      aria-label="About Apsara Salon Unisex & Academy"
      className="relative z-10 px-4 pt-10 pb-8 sm:pt-14 sm:pb-10 md:pt-16 md:pb-12 sm:px-8 md:px-16 scroll-mt-20 overflow-hidden section-surface-heritage"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Story & Heritage Stats */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <Reveal className="space-y-2.5 sm:space-y-3">
              <span className="eyebrow text-bronze block">{ABOUT_LEGACY.eyebrow}</span>
              <h2 className="display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-foreground leading-[0.94]">
                A Legacy That<br />
                Began in <span className="text-muted-foreground">1970</span>
              </h2>
              <p className="font-serif italic text-xl sm:text-2xl text-foreground/90 pt-1">
                {ABOUT_LEGACY.supportingHeading}
              </p>
            </Reveal>

            {/* Family Legacy Narrative (Compact on mobile with Read More, full on desktop sm+) */}
            <Reveal delay={0.08} className="space-y-3 sm:space-y-3.5 max-w-2xl">
              {previewParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-sans text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className={`${isStoryExpanded ? 'block' : 'hidden'} sm:block space-y-3 sm:space-y-3.5`}>
                {remainingParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="font-sans text-sm sm:text-[15px] text-muted-foreground leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* Heritage Philosophy Callout (Visible on sm+ or when expanded on mobile) */}
            <div className={`${isStoryExpanded ? 'block' : 'hidden'} sm:block border-l-2 border-bronze/50 pl-4 py-1 space-y-1.5 max-w-xl`}>
              <p className="font-sans text-sm sm:text-base text-foreground font-medium leading-relaxed">
                Our philosophy is simple: <span className="text-bronze">{ABOUT_LEGACY.philosophy}</span>
              </p>
              <p className="font-sans text-xs sm:text-sm text-muted-foreground">
                {ABOUT_LEGACY.closingLine}
              </p>
            </div>

            {/* Mobile Read More / Read Less Toggle */}
            <div className="sm:hidden pt-0.5">
              <button
                type="button"
                onClick={() => setIsStoryExpanded((prev) => !prev)}
                aria-expanded={isStoryExpanded}
                className="px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-bronze/60 text-xs font-mono uppercase tracking-wider text-foreground/90 inline-flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{isStoryExpanded ? 'Show Less' : 'Read More'}</span>
                {isStoryExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5 text-bronze" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-bronze" />
                )}
              </button>
            </div>

            {/* Key Verified Heritage Metrics */}
            <Reveal delay={0.14} className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-border/40 pt-4 sm:pt-5 max-w-lg">
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">
                  {BRAND_CONFIG.established}
                </div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-1">
                  Established
                </div>
              </div>
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-foreground">55+</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-1">
                  Years of Trust
                </div>
              </div>
              <div className="p-1 sm:p-0">
                <div className="font-doto text-2xl sm:text-4xl font-bold text-bronze">03</div>
                <div className="eyebrow text-[9px] sm:text-[10px] text-muted-foreground mt-1">
                  Generations
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editorial Three-Generation Vertical Timeline */}
          <div className="lg:col-span-5 lg:pt-2">
            <Reveal
              delay={0.12}
              className="relative rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-5 sm:p-8 shadow-2xl overflow-hidden"
            >
              {/* Subtle metallic top sheen */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 sm:pb-4 mb-5 sm:mb-6">
                <span className="eyebrow text-bronze text-[10px]">FAMILY LINEAGE</span>
                <span className="font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                  1970 — PRESENT
                </span>
              </div>

              <ol className="relative space-y-4 sm:space-y-7 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-bronze/60 before:via-white/20 before:to-transparent">
                {ABOUT_LEGACY.timeline.map((item, idx) => (
                  <li key={item.step} className="relative pl-10 sm:pl-11 group">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-0.5 flex h-8 w-8 items-center justify-center rounded-full border font-doto text-xs font-bold transition-colors duration-300 ${
                        idx === ABOUT_LEGACY.timeline.length - 1
                          ? 'border-bronze bg-bronze/15 text-foreground shadow-[0_0_16px_rgba(212,216,222,0.2)]'
                          : 'border-white/15 bg-[#1b1b20] text-bronze group-hover:border-bronze/60'
                      }`}
                    >
                      {item.step}
                    </span>

                    <div className="space-y-0.5 sm:space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze block">
                        {item.title}
                      </span>
                      <h3 className="font-archivo text-sm sm:text-lg text-foreground tracking-wide">
                        {item.subtitle}
                      </h3>
                      <p
                        className={`${
                          isLineageExpanded ? 'block' : 'hidden'
                        } sm:block font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed pt-0.5`}
                      >
                        {item.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Mobile Read More Toggle for Lineage Details */}
              <div className="sm:hidden mt-4 pt-1">
                <button
                  type="button"
                  onClick={() => setIsLineageExpanded((prev) => !prev)}
                  aria-expanded={isLineageExpanded}
                  className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-bronze/60 text-[11px] font-mono uppercase tracking-wider text-foreground/90 inline-flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>{isLineageExpanded ? 'Show Less' : 'Read More'}</span>
                  {isLineageExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5 text-bronze" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 text-bronze" />
                  )}
                </button>
              </div>

              <div className="mt-6 sm:mt-7 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                <span>{BRAND_CONFIG.location}</span>
                <span className="text-bronze">{BRAND_CONFIG.tagline}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
