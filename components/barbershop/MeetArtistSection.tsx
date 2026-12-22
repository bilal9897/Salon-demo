'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ARTIST_PROFILE, BRAND_CONFIG } from '@/lib/data';
import { Reveal } from './Reveal';

/** Editorial introduction card for Apsara Salon's Professional Hair Artist & Technical Trainer. */
export const MeetArtistSection: React.FC = () => {
  const displayName = ARTIST_PROFILE.name;

  return (
    <section
      id="meet-the-artist"
      aria-label="Meet Our Professional Hair Artist"
      className="relative z-10 px-4 pt-6 pb-8 sm:pt-10 sm:pb-12 md:pt-12 md:pb-16 sm:px-8 md:px-16 scroll-mt-20 overflow-hidden section-surface-artist"
    >
      <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
        {/* Section Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="eyebrow text-bronze block">{ARTIST_PROFILE.eyebrow}</span>
            <h2 className="display text-4xl sm:text-6xl md:text-7xl text-foreground leading-[0.94]">
              {ARTIST_PROFILE.heading}
            </h2>
            <p className="font-serif italic text-xl sm:text-2xl text-foreground/85">
              {ARTIST_PROFILE.supportingHeadline}
            </p>
          </div>

          <span className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase hidden sm:inline-block">
            {ARTIST_PROFILE.careerSpan}
          </span>
        </Reveal>

        {/* Mobile Full-Card Image with Overlaid Explore Button (< lg) */}
        <Reveal delay={0.08} className="lg:hidden">
          <div className="relative w-full aspect-[3/4] min-h-[430px] max-h-[540px] rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-colors duration-500 hover:border-bronze flex flex-col justify-between p-5 group">
            {/* Full-Bleed Card Image */}
            {ARTIST_PROFILE.portraitUrl ? (
              <Image
                src={ARTIST_PROFILE.portraitUrl}
                alt={
                  displayName
                    ? `${displayName} — ${ARTIST_PROFILE.designation}`
                    : ARTIST_PROFILE.designation
                }
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover object-top grayscale contrast-115 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0 z-0"
              />
            ) : (
              <Image
                src="/images/gallery/gallery-scissors.webp"
                alt="Precision hairdressing craft tools at Apsara Salon Unisex & Academy"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover object-center grayscale brightness-[0.65] contrast-115 transition-transform duration-700 group-hover:scale-105 z-0"
              />
            )}

            {/* Smooth Gradient Overlay for Crisp Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080707] via-[#080707]/60 to-black/30 z-0 pointer-events-none" />

            {/* Top Pills Row */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="whitespace-nowrap font-mono uppercase tracking-[0.16em] bg-background/80 backdrop-blur-md px-2.5 py-1 text-[9.5px] text-bronze border border-white/15 rounded-full font-bold">
                {ARTIST_PROFILE.careerSpan}
              </span>
              <span className="whitespace-nowrap font-mono uppercase tracking-[0.16em] bg-background/80 backdrop-blur-md px-2.5 py-1 text-[9.5px] text-foreground/90 border border-white/15 rounded-full">
                {BRAND_CONFIG.location}
              </span>
            </div>

            {/* Center Emblem Watermark when Portrait Not Yet Supplied */}
            {!ARTIST_PROFILE.portraitUrl && (
              <div className="relative z-10 my-auto flex flex-col items-center pointer-events-none">
                <div className="relative h-20 w-20 rounded-full border border-white/15 bg-black/45 backdrop-blur-md shadow-2xl">
                  <Image
                    src={BRAND_CONFIG.emblemUrl}
                    alt="Apsara Salon Unisex & Academy Emblem"
                    fill
                    sizes="80px"
                    className="object-contain p-3 filter brightness-110"
                  />
                </div>
              </div>
            )}

            {/* Bottom Content + Single Explore Button Directly Above Card Image */}
            <div className="relative z-10 space-y-3.5 mt-auto pt-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-bronze font-semibold">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>{ARTIST_PROFILE.designation}</span>
                </div>
                <h3 className="display text-3xl text-foreground tracking-wide">
                  {displayName || BRAND_CONFIG.fullName}
                </h3>
                <p className="font-sans text-xs text-foreground/80 line-clamp-2 leading-relaxed">
                  {ARTIST_PROFILE.supportingHeadline} Technical training, advanced colour &amp; personalised care since 2013.
                </p>
              </div>

              <Link
                href="/meet-the-artist"
                className="ios-btn-dark-pill w-full justify-center !py-3 !px-5 text-xs font-bold shadow-2xl hover:border-bronze group/btn"
              >
                <span>Explore My Journey</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Desktop Spacious Side-by-Side Editorial Profile Card (lg+) */}
        <Reveal delay={0.08} className="hidden lg:block">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-colors duration-500 hover:border-bronze group">
            {/* Subtle background texture consistent with studio cards */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              <Image
                src="/images/gallery/gallery-chair.webp"
                alt=""
                fill
                sizes="1200px"
                className="object-cover object-center grayscale contrast-115 brightness-[0.3] blur-[2px] opacity-20 scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#141417]/85 via-[#141417]/95 to-[#0e0e11]" />
            </div>

            <div className="relative z-10 grid grid-cols-12 items-stretch">
              {/* Portrait / Studio Emblem Frame */}
              <div className="col-span-5 relative min-h-[460px] border-r border-white/10 overflow-hidden bg-[#0e0e11]">
                {ARTIST_PROFILE.portraitUrl ? (
                  <>
                    <Image
                      src={ARTIST_PROFILE.portraitUrl}
                      alt={
                        displayName
                          ? `${displayName} — ${ARTIST_PROFILE.designation}`
                          : ARTIST_PROFILE.designation
                      }
                      fill
                      sizes="45vw"
                      className="object-cover object-top grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-transparent to-black/30" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                    <Image
                      src="/images/gallery/gallery-scissors.webp"
                      alt="Precision hairdressing craft tools at Apsara Salon"
                      fill
                      sizes="45vw"
                      className="object-cover object-center grayscale brightness-[0.28] contrast-125 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e11] via-[#0e0e11]/70 to-[#0e0e11]/55" />

                    <div className="relative z-10 flex flex-col items-center space-y-4">
                      <div className="relative h-28 w-28 rounded-full border border-white/15 bg-black/50 backdrop-blur-md shadow-2xl transition-transform duration-500 group-hover:scale-105">
                        <Image
                          src={BRAND_CONFIG.emblemUrl}
                          alt="Apsara Salon Unisex & Academy Emblem"
                          fill
                          sizes="112px"
                          className="object-contain p-4 filter brightness-110"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] tracking-[0.26em] text-bronze uppercase block">
                          THIRD GENERATION ARTIST
                        </span>
                        <span className="font-cinzel text-base text-foreground tracking-[0.18em] uppercase font-bold block">
                          {BRAND_CONFIG.fullName}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between gap-2">
                  <span className="whitespace-nowrap font-mono uppercase tracking-[0.16em] bg-background/85 backdrop-blur-md px-3 py-1 text-[10px] text-bronze border border-white/15 rounded-full font-bold">
                    {ARTIST_PROFILE.careerSpan}
                  </span>
                  <span className="whitespace-nowrap font-mono uppercase tracking-[0.16em] bg-background/85 backdrop-blur-md px-3 py-1 text-[10px] text-foreground/85 border border-white/10 rounded-full">
                    {BRAND_CONFIG.location}
                  </span>
                </div>
              </div>

              {/* Content & Professional Highlights */}
              <div className="col-span-7 p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    {displayName && (
                      <h3 className="display text-4xl text-foreground tracking-wide">
                        {displayName}
                      </h3>
                    )}
                    <div className="inline-flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-bronze font-semibold">
                      <Sparkles className="h-3.5 w-3.5 shrink-0" />
                      <span>{ARTIST_PROFILE.designation}</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    {ARTIST_PROFILE.landingSummary.map((text, idx) => (
                      <p
                        key={idx}
                        className="font-sans text-[15px] text-muted-foreground leading-relaxed"
                      >
                        {text}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Professional Highlights Grid */}
                <div className="border-t border-b border-white/10 py-5 grid grid-cols-2 gap-3">
                  {ARTIST_PROFILE.highlights.map((highlight) => (
                    <div
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm font-sans text-foreground/90"
                    >
                      <CheckCircle2 className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Primary CTA -> /meet-the-artist */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Education • Career Timeline • Expertise
                  </span>

                  <Link
                    href="/meet-the-artist"
                    className="ios-btn-dark-pill !py-2.5 !pl-5 !pr-2.5 text-sm font-semibold hover:border-bronze group/btn shadow-xl"
                  >
                    <span>Explore My Journey</span>
                    <span className="ios-nested-arrow-circle">
                      <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover/btn:translate-x-0.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
