'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Scissors,
  Palette,
  Atom,
  Sparkles,
  Droplets,
  UserCheck,
  GraduationCap,
  BookOpen,
  Briefcase,
  Award,
  MapPin,
} from 'lucide-react';
import { ARTIST_PROFILE, BRAND_CONFIG } from '@/lib/data';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Footer } from '@/components/barbershop/Footer';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { Reveal } from '@/components/barbershop/Reveal';

const EXPERTISE_ICONS = [
  Scissors,
  Palette,
  Atom,
  Sparkles,
  Droplets,
  UserCheck,
  GraduationCap,
  BookOpen,
  Briefcase,
];

export default function MeetArtistClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const isAnyModalOpen = isBookingOpen || isReviewOpen;

  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const displayName = ARTIST_PROFILE.name;

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        isHidden={isAnyModalOpen}
      />

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto space-y-12 sm:space-y-16 relative z-10"
      >
        <div className="space-y-5 sm:space-y-7">
          {/* Breadcrumb Bar */}
          <div className="flex items-center justify-between border-b border-border/30 pb-3.5">
            <Link
              href="/"
              className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <span className="eyebrow text-bronze text-[10px] sm:text-xs">PROFESSIONAL PROFILE</span>
          </div>

          {/* Section A — Professional Profile Hero */}
          <section aria-label="Professional Profile Hero" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="eyebrow text-bronze block">{ARTIST_PROFILE.profileHeroEyebrow}</span>
            <h1 className="display text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] text-foreground leading-[0.9]">
              {ARTIST_PROFILE.profileHeroTitle}
            </h1>

            {displayName && (
              <p className="font-cinzel text-lg sm:text-xl text-foreground font-bold tracking-[0.18em] uppercase pt-1">
                {displayName}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="eyebrow bg-white/5 border border-white/15 px-3.5 py-1.5 rounded-full text-[10px] text-bronze font-bold">
                {ARTIST_PROFILE.designation}
              </span>
              <span className="font-mono text-xs px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-foreground/90">
                Career: {ARTIST_PROFILE.careerSpan}
              </span>
            </div>

            <p className="font-sans text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl pt-2">
              {ARTIST_PROFILE.profileHeroSub}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsBookingOpen(true)}
                className="ios-btn-dark-pill !py-2.5 !pl-5 !pr-2.5 text-xs sm:text-sm font-semibold hover:border-bronze group shadow-xl"
              >
                <span>Book a Consultation</span>
                <span className="ios-nested-arrow-circle">
                  <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
              <a
                href={BRAND_CONFIG.phoneHref}
                className="btn-line !py-2.5 !px-5 text-xs flex items-center gap-2"
              >
                <Phone className="h-3.5 w-3.5 text-bronze" />
                <span>{BRAND_CONFIG.phone}</span>
              </a>
            </div>
          </div>

          {/* Portrait / Studio Emblem Frame */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl group">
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
                    priority
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover object-top grayscale contrast-115 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080707] via-transparent to-black/25" />
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <Image
                    src="/images/gallery/gallery-tools.webp"
                    alt="Precision hairdressing instruments at Apsara Salon Unisex & Academy"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover object-center grayscale brightness-[0.28] contrast-125 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-[#0c0c0e]/70 to-[#0c0c0e]/50" />

                  <div className="relative z-10 flex flex-col items-center space-y-5">
                    <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full border border-white/15 bg-black/55 backdrop-blur-md shadow-2xl">
                      <Image
                        src={BRAND_CONFIG.emblemUrl}
                        alt="Apsara Salon Unisex & Academy Emblem"
                        fill
                        sizes="128px"
                        className="object-contain p-4 filter brightness-110"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="eyebrow text-[10px] text-bronze block">
                        {ARTIST_PROFILE.careerSpan}
                      </span>
                      <span className="font-cinzel text-base sm:text-lg text-foreground tracking-[0.18em] uppercase font-bold block">
                        {BRAND_CONFIG.fullName}
                      </span>
                      <span className="font-mono text-[11px] text-muted-foreground block">
                        {BRAND_CONFIG.location}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5 z-10 border-t border-white/10 bg-[#0e0e11]/85 backdrop-blur-md flex items-center justify-between text-[11px] font-mono">
                <span className="text-bronze uppercase tracking-wider">Est. {BRAND_CONFIG.established}</span>
                <span className="text-muted-foreground">{BRAND_CONFIG.promise}</span>
              </div>
            </div>
          </div>
          </section>
        </div>

        {/* Section B — About the Artist */}
        <section aria-label="About the Artist" className="border-t border-border/30 pt-10 sm:pt-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="eyebrow text-bronze block">ABOUT THE ARTIST</span>
              <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[0.95]">
                {ARTIST_PROFILE.aboutHeading}
              </h2>
              <p className="font-serif italic text-xl text-foreground/85 pt-1">
                {ARTIST_PROFILE.supportingHeadline}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {ARTIST_PROFILE.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Section C — Professional Education */}
        <section aria-label="Education & Technical Foundation" className="border-t border-border/30 pt-14 sm:pt-20 space-y-8">
          <Reveal className="space-y-2.5 max-w-2xl">
            <span className="eyebrow text-bronze block">ACADEMIC &amp; TECHNICAL ROOTS</span>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground">
              {ARTIST_PROFILE.educationHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTIST_PROFILE.education.map((item, idx) => (
              <Reveal key={item.institution} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-6 sm:p-8 shadow-2xl transition-colors duration-300 hover:border-bronze flex flex-col justify-between space-y-4 group">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-bronze group-hover:border-bronze/60 transition-colors">
                        <Award className="h-5 w-5" />
                      </div>
                      <h3 className="font-archivo text-xl sm:text-2xl text-foreground tracking-wide">
                        {item.institution}
                      </h3>
                    </div>
                    <span className="font-doto text-lg font-bold text-bronze/80">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Section D — Interactive Scroll-Based Professional Career Journey */}
        <section aria-label="Professional Career Journey" className="border-t border-border/30 pt-14 sm:pt-20 space-y-10 sm:space-y-14">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <span className="eyebrow text-bronze block">CAREER CHRONOLOGY • 2013 – PRESENT</span>
              <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground leading-[0.95]">
                {ARTIST_PROFILE.careerHeading}
              </h2>
            </div>
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
              07 Industry Milestones
            </span>
          </Reveal>

          <div ref={timelineRef} className="relative pl-6 sm:pl-12">
            {/* Static Hairline Rail */}
            <div
              aria-hidden="true"
              className="absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-px bg-white/10"
            />
            {/* Scroll-Driven Metallic Silver Progress Rail */}
            <motion.div
              aria-hidden="true"
              style={shouldReduceMotion ? { scaleY: 1 } : { scaleY: lineScaleY }}
              className="origin-top absolute left-[11px] sm:left-[19px] top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-bronze via-white/80 to-bronze"
            />

            <ol className="divide-y divide-white/10">
              {ARTIST_PROFILE.careerTimeline.map((item, idx) => (
                <li key={item.num} className="relative py-8 first:pt-2 last:pb-2 pl-4 sm:pl-8 group">
                  {/* Chronological Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] sm:-left-[34px] top-9 first:top-3 flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-bronze/60 bg-[#0c0c0e] shadow-[0_0_12px_rgba(212,216,222,0.2)] transition-transform duration-300 group-hover:scale-110"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze" />
                  </span>

                  <Reveal delay={Math.min(idx * 0.04, 0.2)}>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                      {/* Left Column: Step Index, Company, Role */}
                      <div className="lg:col-span-5 space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="font-doto text-2xl sm:text-3xl font-bold text-bronze">
                            {item.num}
                          </span>
                          {item.role && (
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground border border-white/10 bg-white/[0.03] px-2.5 py-1 rounded-full">
                              {item.role}
                            </span>
                          )}
                        </div>
                        <h3 className="font-archivo text-lg sm:text-xl md:text-2xl text-foreground tracking-wide leading-snug">
                          {item.company}
                        </h3>
                      </div>

                      {/* Right Column: Responsibilities, Regions & Notes */}
                      <div className="lg:col-span-7 space-y-3.5">
                        <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>

                        {item.regions && item.regions.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-bronze mr-1">
                              <MapPin className="h-3 w-3" />
                              Regions:
                            </span>
                            {item.regions.map((region) => (
                              <span
                                key={region}
                                className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-foreground/85"
                              >
                                {region}
                              </span>
                            ))}
                          </div>
                        )}

                        {item.note && (
                          <p className="font-sans text-xs sm:text-sm text-foreground/80 border-l-2 border-bronze/40 pl-3.5 py-0.5">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Section E — Professional Expertise */}
        <section aria-label="Expertise Beyond Styling" className="border-t border-border/30 pt-14 sm:pt-20 space-y-8">
          <Reveal className="space-y-2.5 max-w-2xl">
            <span className="eyebrow text-bronze block">CORE CAPABILITIES</span>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground">
              {ARTIST_PROFILE.expertiseHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {ARTIST_PROFILE.expertise.map((skill, idx) => {
              const Icon = EXPERTISE_ICONS[idx % EXPERTISE_ICONS.length];
              return (
                <Reveal key={skill} delay={Math.min(idx * 0.04, 0.25)}>
                  <div className="rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-5 sm:p-6 shadow-xl transition-colors duration-300 hover:border-bronze flex items-center gap-4 group">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-bronze group-hover:border-bronze/60 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-archivo text-sm sm:text-base text-foreground tracking-wide">
                      {skill}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Section F — Professional Brand Experience */}
        <section aria-label="Professional Industry Experience" className="border-t border-border/30 pt-14 sm:pt-20 space-y-8">
          <Reveal className="space-y-2.5 max-w-2xl">
            <span className="eyebrow text-bronze block">EDUCATION &amp; WORK BACKGROUND</span>
            <h2 className="display text-4xl sm:text-5xl md:text-6xl text-foreground">
              {ARTIST_PROFILE.brandsHeading}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
              {ARTIST_PROFILE.brands.map((brand, idx) => (
                <div
                  key={brand}
                  className="rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card px-5 py-6 flex flex-col justify-between space-y-3 hover:border-bronze/50 transition-colors"
                >
                  <span className="font-doto text-xs text-muted-foreground">
                    0{idx + 1}
                  </span>
                  <span className="font-cinzel text-sm sm:text-base font-bold tracking-[0.14em] text-foreground uppercase">
                    {brand}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] sm:text-xs text-muted-foreground/80 leading-relaxed max-w-3xl">
              {ARTIST_PROFILE.brandsDisclaimer}
            </p>
          </Reveal>
        </section>

        {/* Section G — Professional Philosophy */}
        <section aria-label="Professional Philosophy" className="border-t border-border/30 pt-14 sm:pt-20">
          <Reveal>
            <div className="relative rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-8 sm:p-12 md:p-14 shadow-2xl overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              <div className="max-w-3xl space-y-6">
                <span className="eyebrow text-bronze block">PHILOSOPHY</span>
                <h2 className="display text-4xl sm:text-6xl text-foreground">
                  {ARTIST_PROFILE.philosophyHeading}
                </h2>
                <blockquote className="space-y-4 border-l-2 border-bronze/50 pl-5 sm:pl-6">
                  {ARTIST_PROFILE.philosophyQuote.map((quote, idx) => (
                    <p
                      key={idx}
                      className="font-serif italic text-lg sm:text-2xl text-foreground/90 leading-relaxed"
                    >
                      {idx === 0 ? `“${quote}` : `${quote}”`}
                    </p>
                  ))}
                </blockquote>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Section H — Closing CTA */}
        <section aria-label="Experience Professional Expertise" className="border-t border-border/30 pt-14 sm:pt-20">
          <Reveal>
            <div className="rounded-2xl border border-white/10 bg-[#141417] ios-hardware-card p-8 sm:p-12 text-center space-y-6 shadow-2xl">
              <span className="eyebrow text-bronze block">{BRAND_CONFIG.fullName}</span>
              <h2 className="display text-4xl sm:text-6xl md:text-7xl text-foreground">
                {ARTIST_PROFILE.closingHeading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
                {ARTIST_PROFILE.closingDesc}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link
                  href="/services"
                  className="ios-btn-dark-pill w-full sm:w-auto justify-center !py-3 !pl-6 !pr-3 text-xs sm:text-sm font-semibold hover:border-bronze group shadow-xl"
                >
                  <span>Explore Our Services</span>
                  <span className="ios-nested-arrow-circle">
                    <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="btn-line w-full sm:w-auto !py-3 !px-6 text-xs flex items-center justify-center gap-2"
                >
                  <Phone className="h-3.5 w-3.5 text-bronze" />
                  <span>Call the Salon</span>
                </a>

                <Link
                  href="/"
                  className="btn-line w-full sm:w-auto !py-3 !px-6 text-xs flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-bronze" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </motion.div>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      <GoogleReviewButton
        isVisible={!isAnyModalOpen}
        onClick={() => setIsReviewOpen(true)}
      />

      <GoogleReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </main>
  );
}
