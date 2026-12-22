'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  GraduationCap,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Footer } from '@/components/barbershop/Footer';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { ARTIST_PROFILE, BRAND_CONFIG } from '@/lib/data';
import { BUSINESS_ENTITY } from '@/lib/site-config';
import { ACADEMY_FAQS } from '@/lib/seo-pages';
import { trackEvent } from '@/lib/analytics';

export default function AcademyClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  const enquiryUrl = `${BUSINESS_ENTITY.whatsappUrl}?text=${encodeURIComponent(
    'Hello Apsara Salon Unisex & Academy, I would like to enquire about upcoming academy training batches, curriculum, duration, and fee details.'
  )}`;

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        isHidden={isBookingOpen || isReviewOpen}
      />

      <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 md:px-16 max-w-6xl mx-auto space-y-10 sm:space-y-14 relative z-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between border-b border-border/30 pb-3.5 text-xs font-mono text-muted-foreground"
        >
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
            <span className="opacity-40">/</span>
            <span className="text-bronze">Academy</span>
          </div>
          <span className="eyebrow text-[10px] text-bronze hidden sm:inline">
            EST. 1970 • FARIDABAD
          </span>
        </nav>

        {/* Hero */}
        <section className="space-y-5 max-w-4xl">
          <span className="eyebrow text-bronze block">TECHNICAL HAIR &amp; BEAUTY EDUCATION</span>
          <h1 className="display text-4xl sm:text-6xl md:text-7xl text-foreground leading-[0.92]">
            Hair &amp; Beauty Academy in Faridabad.
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            Built on a five-decade family salon foundation since 1970 in NIT 5, Faridabad and led by a Professional Hair Artist &amp; Technical Trainer with industry education experience since 2013 across Looks Academy, L’Oréal Academy, Lisap and Wella Professionals.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('academy_enquiry_click', { source: 'academy_hero_whatsapp' })}
              className="ios-btn-dark-pill !py-2.5 !pl-5 !pr-3 text-xs sm:text-sm font-semibold hover:border-bronze group shadow-xl"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Request Course &amp; Fee Details</span>
              <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={BUSINESS_ENTITY.phoneHref}
              onClick={() => {
                trackEvent('academy_enquiry_click', { source: 'academy_hero_phone' });
                trackEvent('phone_call_click', { source: '/academy' });
              }}
              className="px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/15 hover:border-bronze text-xs sm:text-sm font-mono text-foreground inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" />
              <span>{BUSINESS_ENTITY.phone}</span>
            </a>
          </div>
        </section>

        {/* Verified Expertise & Honest Admissions Notice */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-7 space-y-5">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <GraduationCap className="h-4 w-4" />
              <span>Verified Technical Foundation</span>
            </div>
            <h2 className="display text-3xl sm:text-4xl text-foreground">
              Practical Salon Craft &amp; Discipline.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our lead trainer’s background spans foundational salon education, product science, regional salon workshops across Delhi-NCR and North India, and real client consultation on our NIT 5 salon floor. Core areas of salon expertise include:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ARTIST_PROFILE.expertise.map((topic) => (
                <div
                  key={topic}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-sans text-foreground/90"
                >
                  <Check className="h-3.5 w-3.5 text-bronze shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Enquiry Box for Unconfirmed Course Fees / Schedules */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <Award className="h-4 w-4" />
              <span>Admissions &amp; Counselling</span>
            </div>
            <h2 className="display text-2xl sm:text-3xl text-foreground">
              Syllabus, Fees &amp; Batch Dates on Enquiry.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Because workshop modules, batch timings, duration options and fee details vary by track, confirmed schedules, detailed syllabus documents and certification terms are shared directly by our studio desk rather than estimated online.
            </p>
            <div className="pt-2 space-y-2 border-t border-white/10 text-xs font-mono text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-bronze shrink-0 mt-0.5" />
                <span>{BUSINESS_ENTITY.fullAddress} ({BUSINESS_ENTITY.landmark})</span>
              </div>
              <p className="pl-5 text-bronze">{BUSINESS_ENTITY.hoursDisplay}</p>
            </div>
            <div className="pt-2 flex flex-col gap-2.5">
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('academy_enquiry_click', { source: 'academy_card_whatsapp' })}
                className="ios-btn-dark-pill w-full justify-center !py-2.5 text-xs font-bold hover:border-bronze"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze" />
              </a>
              <Link
                href="/meet-the-artist"
                className="w-full py-2.5 px-4 rounded-full border border-white/15 bg-white/[0.03] hover:border-bronze text-center text-xs font-mono text-foreground/90 transition-colors"
              >
                Read Trainer Journey ({ARTIST_PROFILE.careerSpan})
              </Link>
              <p className="text-[11px] font-sans text-muted-foreground text-center pt-1">
                Enquiries open WhatsApp directly without website database storage.{' '}
                <Link href="/privacy" className="text-bronze underline hover:text-foreground">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="display text-3xl sm:text-4xl text-foreground">
            Academy Frequently Asked Questions.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ACADEMY_FAQS.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2">
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                  <h3 className="font-archivo text-sm font-semibold text-foreground">{faq.q}</h3>
                </div>
                <p className="font-sans text-xs text-muted-foreground leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      <GoogleReviewButton
        isVisible={!isBookingOpen && !isReviewOpen}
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
