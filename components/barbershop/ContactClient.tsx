'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  HelpCircle,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { CONTACT_FAQS } from '@/lib/seo-pages';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Footer } from '@/components/barbershop/Footer';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import { BookingModal } from '@/components/barbershop/BookingModal';
import {
  BUSINESS_ENTITY,
  getSalonOpenStatusIST,
  IstOpenStatus,
} from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';

export default function ContactClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [istStatus, setIstStatus] = useState<IstOpenStatus>({
    isOpen: true,
    label: 'Daily 8:30 AM – 9:00 PM',
    detail: 'Open Daily · 8:30 AM – 9:00 PM IST',
  });

  useEffect(() => {
    setIstStatus(getSalonOpenStatusIST());
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header
        onOpenBooking={() => setIsBookingOpen(true)}
        isHidden={isBookingOpen || isReviewOpen}
      />

      <div className="pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-8 md:px-16 max-w-6xl mx-auto space-y-10 sm:space-y-12 relative z-10">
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
            <span className="text-bronze">Contact &amp; Directions</span>
          </div>
          <span className="eyebrow text-[10px] text-bronze hidden sm:inline">
            NIT 5, FARIDABAD • 121001
          </span>
        </nav>

        {/* Hero */}
        <section className="space-y-4 max-w-3xl">
          <span className="eyebrow text-bronze block">VISIT APSARA SALON</span>
          <h1 className="display text-4xl sm:text-6xl md:text-7xl text-foreground leading-[0.92]">
            Contact &amp; Studio Location.
          </h1>
          <p className="font-sans text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Visit {BUSINESS_ENTITY.fullName} in NIT 5, Faridabad, Haryana. Walk-ins are welcome daily from 8:30 AM to 9:00 PM (including Tuesdays), or reserve via WhatsApp and phone.
          </p>
        </section>

        {/* Main Studio Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-7 flex flex-col justify-between space-y-6 shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="eyebrow text-[10px] text-bronze">OFFICIAL STUDIO DETAILS</span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 ${
                    istStatus.isOpen ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  <Clock className="h-3 w-3" />
                  <span>{istStatus.label}</span>
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-archivo text-xl sm:text-2xl text-foreground">
                  {BUSINESS_ENTITY.fullName}
                </h2>
                <p className="font-sans text-sm text-foreground/90 leading-relaxed">
                  {BUSINESS_ENTITY.fullAddress}
                </p>
                <p className="font-mono text-xs text-bronze">
                  Landmark: {BUSINESS_ENTITY.landmark}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  Coordinates: {BUSINESS_ENTITY.coordinates.latitude}, {BUSINESS_ENTITY.coordinates.longitude}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
                <a
                  href={BUSINESS_ENTITY.phoneHref}
                  onClick={() => trackEvent('phone_call_click', { target: 'mobile', source: '/contact' })}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-bronze transition-colors space-y-1"
                >
                  <span className="font-mono text-[10px] uppercase text-muted-foreground block">Mobile</span>
                  <span className="font-mono text-sm font-bold text-foreground inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-bronze" />
                    <span>{BUSINESS_ENTITY.phone}</span>
                  </span>
                </a>

                <a
                  href={BUSINESS_ENTITY.landlineHref}
                  onClick={() => trackEvent('phone_call_click', { target: 'landline', source: '/contact' })}
                  className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-bronze transition-colors space-y-1"
                >
                  <span className="font-mono text-[10px] uppercase text-muted-foreground block">Landline</span>
                  <span className="font-mono text-sm font-bold text-foreground inline-flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5 text-bronze" />
                    <span>{BUSINESS_ENTITY.landline}</span>
                  </span>
                </a>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 space-y-1">
                <span className="font-mono text-[10px] uppercase text-muted-foreground block">Opening Hours</span>
                <p className="font-sans text-sm text-foreground font-medium">
                  {BUSINESS_ENTITY.hoursDisplay}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={BUSINESS_ENTITY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_booking_click', { source: '/contact' })}
                className="ios-btn-dark-pill justify-center !py-2.5 text-xs font-semibold hover:border-bronze"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                <span>WhatsApp Salon</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze" />
              </a>

              <a
                href={BUSINESS_ENTITY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { source: '/contact' })}
                className="ios-btn-dark-pill justify-center !py-2.5 text-xs font-semibold hover:border-bronze"
              >
                <Navigation className="h-3.5 w-3.5 text-bronze" />
                <span>Open Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-bronze" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/10 bg-[#131316] min-h-[320px] shadow-2xl">
            <iframe
              title="Apsara Salon Unisex & Academy Google Maps Location"
              src={BUSINESS_ENTITY.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{
                border: 0,
                filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)',
              }}
              className="w-full h-full min-h-[320px]"
            />
            <div className="absolute top-3 left-3 pointer-events-auto">
              <a
                href={BUSINESS_ENTITY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { source: 'contact_map_badge' })}
                className="ios-btn-dark-pill !py-1.5 !px-3 text-[11px] font-semibold backdrop-blur-md"
              >
                <MapPin className="h-3 w-3 text-bronze" />
                <span>NIT 5, Sardar Kulbir Marg</span>
                <ArrowUpRight className="h-3 w-3 text-bronze" />
              </a>
            </div>
          </div>
        </section>

        {/* Quick Internal Links & Direct Answers (AEO + Local Navigation) */}
        <section aria-label="Studio Questions and Quick Links" className="space-y-6 pt-2">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/services"
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-bronze font-mono text-xs text-foreground/90 transition-colors"
            >
              Full Service Menu &amp; Pricing →
            </Link>
            <Link
              href="/services/pre-bridal-packages"
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-bronze font-mono text-xs text-foreground/90 transition-colors"
            >
              Pre-Bridal Packages →
            </Link>
            <Link
              href="/academy"
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-bronze font-mono text-xs text-foreground/90 transition-colors"
            >
              Hair &amp; Beauty Academy →
            </Link>
            <Link
              href="/meet-the-artist"
              className="px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/10 border border-white/10 hover:border-bronze font-mono text-xs text-foreground/90 transition-colors"
            >
              Meet the Artist →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CONTACT_FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/10 bg-[#141417] p-5 space-y-2"
              >
                <div className="flex items-start gap-2">
                  <HelpCircle className="h-4 w-4 text-bronze shrink-0 mt-0.5" />
                  <h2 className="font-archivo text-sm font-semibold text-foreground">{faq.q}</h2>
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
