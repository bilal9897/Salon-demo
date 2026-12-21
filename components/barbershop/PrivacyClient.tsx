'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, MessageCircle, MapPin, BarChart3 } from 'lucide-react';
import { Header } from '@/components/barbershop/Header';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Footer } from '@/components/barbershop/Footer';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { BUSINESS_ENTITY } from '@/lib/site-config';

export default function PrivacyClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground relative selection:bg-accent selection:text-background">
      <AuraBackground />
      <Header onOpenBooking={() => setIsBookingOpen(true)} isHidden={isBookingOpen} />

      <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 md:px-16 max-w-4xl mx-auto space-y-10 relative z-10">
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
            <span className="text-bronze">Privacy Notice</span>
          </div>
          <span className="eyebrow text-[10px] text-bronze hidden sm:inline">
            APSARA SALON UNISEX &amp; ACADEMY
          </span>
        </nav>

        <section className="space-y-4">
          <span className="eyebrow text-bronze block">TRANSPARENT DATA PRACTICES</span>
          <h1 className="display text-4xl sm:text-6xl text-foreground leading-[0.92]">
            Privacy &amp; Enquiry Notice.
          </h1>
          <p className="font-sans text-sm sm:text-base text-muted-foreground leading-relaxed">
            This notice explains how {BUSINESS_ENTITY.fullName} ({BUSINESS_ENTITY.fullAddress}) handles appointment enquiries, WhatsApp booking links, third-party embeds, and optional analytics on this website.
          </p>
        </section>

        <div className="space-y-5">
          <section className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" />
              <h2>Appointment &amp; Academy Enquiries</h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              This website is statically hosted and does not operate an account system or server-side database to store booking forms. Any name, phone number, preferred date, time, or service notes you type into the reservation modal or footer booking form remain in your browser solely to pre-fill your WhatsApp message or confirmation preview.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <MessageCircle className="h-4 w-4" />
              <h2>WhatsApp &amp; Telephone Communications</h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Clicking &ldquo;Confirm on WhatsApp&rdquo;, &ldquo;Book via WhatsApp&rdquo;, or &ldquo;Enquire on WhatsApp&rdquo; opens WhatsApp directly to {BUSINESS_ENTITY.phone}. Once redirected to WhatsApp (`wa.me`), messages are processed under WhatsApp LLC’s own terms and privacy policy. Clicking telephone links (`{BUSINESS_ENTITY.phone}` or `{BUSINESS_ENTITY.landline}`) initiates a direct call through your device dialer.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <MapPin className="h-4 w-4" />
              <h2>Google Maps &amp; Google Reviews</h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Contact and footer location cards embed an interactive Google Map and link directly to our verified Google Business Profile and Google Review submission URL. Embedded maps and external Google or Instagram links follow those providers’ respective privacy practices.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center gap-2 text-bronze font-mono text-xs uppercase tracking-wider">
              <BarChart3 className="h-4 w-4" />
              <h2>Website Analytics &amp; Measurement</h2>
            </div>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              When configured by the studio owner using a Google Analytics 4 measurement ID, Google Analytics is loaded with IP anonymisation enabled (`anonymize_ip: true`) strictly to measure aggregate site visits, service interest, and outbound click events (WhatsApp bookings, phone taps, directions clicks, and academy enquiries). We do not sell, rent, or broker personal visitor information.
            </p>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#141417] p-5 sm:p-6 space-y-2">
            <h2 className="font-archivo text-sm text-foreground">Contact Regarding Privacy</h2>
            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
              For any question about enquiries or information displayed on this website, contact {BUSINESS_ENTITY.fullName} at{' '}
              <a href={BUSINESS_ENTITY.phoneHref} className="text-bronze underline">{BUSINESS_ENTITY.phone}</a>{' '}
              or visit {BUSINESS_ENTITY.fullAddress}.
            </p>
          </section>
        </div>
      </div>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />
      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </main>
  );
}
