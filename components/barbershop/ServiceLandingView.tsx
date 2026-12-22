'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  HelpCircle,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Footer } from '@/components/barbershop/Footer';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { ServiceLandingConfig } from '@/lib/seo-pages';
import { BUSINESS_ENTITY } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

interface ServiceLandingViewProps {
  config: ServiceLandingConfig;
}

export const ServiceLandingView: React.FC<ServiceLandingViewProps> = ({ config }) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    config.defaultBookingServiceId
  );
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  useEffect(() => {
    trackEvent('service_page_engagement', { page: config.path, slug: config.slug });
  }, [config.path, config.slug]);

  const handleBookItem = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        isHidden={isBookingOpen || isReviewOpen}
      />

      <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 md:px-16 max-w-6xl mx-auto space-y-10 sm:space-y-14 relative z-10">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center justify-between gap-2 border-b border-border/30 pb-3.5 text-xs font-mono text-muted-foreground"
        >
          <div className="flex items-center gap-2 min-w-0">
            <Link href="/" className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 shrink-0">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Home</span>
            </Link>
            <span className="opacity-40">/</span>
            <Link href="/services" className="hover:text-foreground transition-colors shrink-0">
              Services
            </Link>
            <span className="opacity-40">/</span>
            <span className="text-bronze truncate">{config.breadcrumb}</span>
          </div>
          <span className="eyebrow text-[10px] text-bronze hidden sm:inline">
            NIT 5, FARIDABAD • EST. 1970
          </span>
        </nav>

        {/* Editorial Hero Block */}
        <section className="space-y-5 max-w-4xl">
          <span className="eyebrow text-bronze block">{config.eyebrow}</span>
          <h1 className="display text-4xl sm:text-6xl md:text-7xl text-foreground leading-[0.92]">
            {config.h1}
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl">
            {config.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleBookItem(config.defaultBookingServiceId)}
              className="ios-btn-dark-pill !py-2.5 !pl-5 !pr-2.5 text-xs sm:text-sm font-semibold hover:border-bronze group shadow-xl cursor-pointer"
            >
              <span>Book via WhatsApp</span>
              <span className="ios-nested-arrow-circle">
                <Calendar className="h-3.5 w-3.5 text-bronze" />
              </span>
            </button>

            <a
              href={BUSINESS_ENTITY.phoneHref}
              onClick={() => trackEvent('phone_call_click', { source: config.path })}
              className="px-4 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/15 hover:border-bronze text-xs sm:text-sm font-mono text-foreground inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" />
              <span>{BUSINESS_ENTITY.phone}</span>
            </a>
          </div>
        </section>

        {/* Rate Card Tables Grid */}
        <section aria-label="Service Rates" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="eyebrow text-bronze text-[10px] block">TRANSPARENT STUDIO PRICING</span>
              <h2 className="display text-3xl sm:text-4xl text-foreground mt-1">
                Official Menu &amp; Rates.
              </h2>
            </div>
            <Link
              href="/services"
              className="text-xs font-mono text-bronze hover:underline shrink-0 inline-flex items-center gap-1"
            >
              <span>All 12 Menus</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#141417]/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="font-sans text-muted-foreground leading-relaxed">{config.pricingNote}</span>
            <span className="font-mono text-[11px] text-bronze shrink-0">{config.sessionEstimate}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {config.sections.map((section) => (
              <div
                key={section.heading}
                className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 shadow-2xl flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                    <h3 className="font-archivo text-lg sm:text-xl text-foreground font-bold tracking-wide">
                      {section.heading}
                    </h3>
                    <span className="font-mono text-[10px] text-bronze uppercase tracking-wider shrink-0">
                      {section.items.length} items
                    </span>
                  </div>

                  <div className="divide-y divide-white/5">
                    {section.items.map((item, idx) => (
                      <div
                        key={item.serviceId + '-' + idx}
                        className="py-2.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="text-xs sm:text-sm font-medium text-foreground block leading-snug">
                            {item.name}
                          </span>
                          {item.meta && (
                            <span className="font-mono text-[10px] text-muted-foreground block mt-0.5">
                              {item.meta}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleBookItem(item.serviceId)}
                          className="font-mono text-xs sm:text-sm font-bold text-bronze hover:text-white shrink-0 px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                          title={`Book ${item.name}`}
                        >
                          {item.priceText}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookItem(section.items[0]?.serviceId || config.defaultBookingServiceId)}
                  className="ios-btn-dark-pill w-full justify-center !py-2.5 text-xs font-bold hover:border-bronze cursor-pointer"
                >
                  <span>Reserve {section.heading}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Suitability, Appointment Flow & Aftercare Guidance */}
        <section aria-label="Consultation and Aftercare Guidance" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-bronze block">WHO IT SUITS</span>
            <h2 className="font-archivo text-base text-foreground font-bold">Suitability</h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {config.suitableFor}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-bronze block">STUDIO VISIT</span>
            <h2 className="font-archivo text-base text-foreground font-bold">What to Expect</h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {config.appointmentExpectation}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-bronze block">CARE TIPS</span>
            <h2 className="font-archivo text-base text-foreground font-bold">Aftercare Guidance</h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {config.aftercare}
            </p>
          </div>
        </section>

        {/* Studio Highlights & Real Client Photography */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-bronze font-mono text-[11px] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Why Book With Apsara Salon</span>
            </div>
            <h2 className="display text-3xl text-foreground">
              Expertise &amp; Standards.
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm font-sans text-foreground/85">
              {config.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs font-mono text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-bronze shrink-0 mt-0.5" />
                <span>{BUSINESS_ENTITY.fullAddress} ({BUSINESS_ENTITY.landmark})</span>
              </div>
              <p className="pl-5 text-bronze">{BUSINESS_ENTITY.hoursDisplay}</p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-3 gap-2.5 sm:gap-4">
            {config.photos.map((photo) => (
              <Link
                key={photo.src}
                href="/gallery"
                className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 bg-[#141417] group hover:border-bronze transition-colors"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 33vw, 260px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        {config.faqs.length > 0 && (
          <section aria-label="Frequently Asked Questions" className="space-y-5">
            <div>
              <span className="eyebrow text-bronze text-[10px] block">COMMON QUESTIONS</span>
              <h2 className="display text-3xl sm:text-4xl text-foreground mt-1">
                Frequently Asked Questions.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <HelpCircle className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                    <h3 className="font-archivo text-sm sm:text-base font-semibold text-foreground">
                      {faq.q}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-muted-foreground pl-6 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Service Guides */}
        <section aria-label="Related Services" className="space-y-4 border-t border-white/10 pt-8">
          <h2 className="display text-2xl sm:text-3xl text-foreground">
            Explore Related Services.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {config.related.map((rel) => (
              <Link
                key={rel.href}
                href={rel.href}
                className="rounded-2xl border border-white/10 bg-[#141417] p-4 sm:p-5 hover:border-bronze transition-colors flex flex-col justify-between gap-2 group"
              >
                <div>
                  <h3 className="font-archivo text-sm sm:text-base text-foreground group-hover:text-bronze transition-colors">
                    {rel.label}
                  </h3>
                  <p className="font-sans text-xs text-muted-foreground mt-1">{rel.desc}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-bronze inline-flex items-center gap-1 pt-1">
                  <span>View Pricing</span>
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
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
        initialServiceId={selectedServiceId}
      />
    </main>
  );
};
