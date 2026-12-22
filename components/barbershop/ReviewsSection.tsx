'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ExternalLink, MapPin, ChevronDown } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/data';
import { trackEvent } from '@/lib/analytics';
import { GoogleLogoIcon } from './GoogleReviewButton';

const HOME_QUICK_ANSWERS = [
  {
    q: 'Where is Apsara Salon located in Faridabad?',
    a: '5B/20, NIT 5, Sardar Kulbir Marg, Near Banke Bihari Mandir, Faridabad, Haryana 121001. Walk-ins and advance WhatsApp enquiries are welcome.',
  },
  {
    q: 'Is Apsara Salon open on Tuesdays and what are daily hours?',
    a: 'Yes. Apsara Salon Unisex & Academy is open daily from 8:30 AM to 9:00 PM IST, Monday to Sunday, including Tuesdays.',
  },
  {
    q: 'Is Apsara Salon a unisex salon for both men and women?',
    a: 'Yes. Established in 1970 and carried forward across three generations, Apsara serves both men and women across hair, colour, skin, makeup and grooming.',
  },
  {
    q: 'Do you offer keratin, nanoplastia, bridal makeup and academy enquiries?',
    a: 'Yes. Explore our verified rate card for Haircuts, Colour, Keratin, Nanoplastia, Facials, Bridal & Pre-Bridal Packages, or contact +91 9911011193 for Academy training enquiries.',
  },
];

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-label="Google Business Profile Reviews"
      className="relative z-10 px-4 py-6 sm:py-8 md:py-12 sm:px-8 md:px-16 overflow-hidden section-surface-reviews"
    >
      <div className="mx-auto max-w-7xl space-y-5 sm:space-y-6">
        {/* Top Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="w-10 h-0.5 bg-[#d4d8de]" />
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#d4d8de] uppercase font-semibold block">
              REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
              Verified Google<br />
              <span className="font-serif italic font-normal text-white/90">
                client feedback
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_review_click', { source: 'reviews_view_maps' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-bronze text-xs font-semibold text-white transition-all shadow-sm"
            >
              <MapPin className="h-3.5 w-3.5 text-bronze" />
              <span>Read Live Reviews on Google</span>
              <ExternalLink className="h-3 w-3 text-[#d4d8de]" />
            </a>

            <a
              href={BRAND_CONFIG.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_review_click', { source: 'reviews_write' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-bronze/40 bg-white/[0.06] hover:bg-white/15 text-xs font-semibold text-white transition-all shadow-sm"
            >
              <GoogleLogoIcon className="h-3.5 w-3.5" />
              <span>Write a Review on Google</span>
              <ExternalLink className="h-3 w-3 text-[#d4d8de]" />
            </a>
          </div>
        </div>

        {/* Verified Google Business Profile Card (No unverified or fabricated quotes) */}
        <div className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-7 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-bronze">
              <GoogleLogoIcon className="h-3.5 w-3.5" />
              <span>Verified Google Business Profile</span>
            </div>

            <p className="font-sans text-sm sm:text-base text-foreground/90 leading-relaxed">
              We publish only authentic feedback hosted directly on our official Google Maps listing for {BRAND_CONFIG.fullName} ({BRAND_CONFIG.shortAddress}) rather than reproducing unverified testimonials here.
            </p>

            <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground pt-1">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <span>View real client ratings, photos &amp; recent experiences directly on Google Maps.</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
            <a
              href={BRAND_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_review_click', { source: 'reviews_card_maps' })}
              className="ios-btn-dark-pill !py-2.5 !px-5 text-xs font-semibold justify-center hover:border-bronze"
            >
              <span>Open Google Maps Profile</span>
              <ExternalLink className="h-3.5 w-3.5 text-bronze" />
            </a>
            <a
              href={BRAND_CONFIG.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('google_review_click', { source: 'reviews_card_write' })}
              className="px-5 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-bronze text-center text-xs font-mono text-foreground/90 transition-colors"
            >
              Submit Your Review →
            </a>
          </div>
        </div>

        {/* Compact Accessible AEO Quick Answers Accordion (Preserves compact homepage length) */}
        <div className="rounded-2xl border border-white/10 bg-[#141417] p-4 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze font-semibold">
              QUICK STUDIO ANSWERS (AEO)
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground">
              <Link href="/services" className="hover:text-bronze transition-colors">Services</Link>
              <Link href="/academy" className="hover:text-bronze transition-colors">Academy</Link>
              <Link href="/contact" className="hover:text-bronze transition-colors">Contact</Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {HOME_QUICK_ANSWERS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5"
              >
                <summary className="flex items-center justify-between gap-2 cursor-pointer list-none font-sans text-xs sm:text-sm font-medium text-foreground">
                  <span>{faq.q}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-bronze shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-2 font-sans text-xs text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
