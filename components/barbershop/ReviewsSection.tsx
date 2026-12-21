'use client';

import React from 'react';
import { Star, ExternalLink, MapPin } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/data';
import { trackEvent } from '@/lib/analytics';
import { GoogleLogoIcon } from './GoogleReviewButton';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      aria-label="Google Business Profile Reviews"
      className="relative z-10 px-4 py-6 sm:py-8 md:py-12 sm:px-8 md:px-16 overflow-hidden"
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
      </div>
    </section>
  );
};
