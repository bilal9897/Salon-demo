'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  ArrowUp,
  Star,
  User,
  Calendar,
  ChevronDown,
  Navigation
} from 'lucide-react';
import { BRAND_CONFIG, SERVICES } from '@/lib/data';
import { BUSINESS_ENTITY, getSalonOpenStatusIST, IstOpenStatus } from '@/lib/site-config';
import { trackEvent } from '@/lib/analytics';
import { GoogleLogoIcon } from './GoogleReviewButton';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.888 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const GreenWhatsAppIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="#25D366">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.888 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const PinkInstagramIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#E1306C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const InstagramColorIcon: React.FC<{ className?: string }> = ({ className = "h-4 w-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ig-real-gradient" x1="0" y1="24" x2="24" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#feda75" />
        <stop offset="25%" stopColor="#fa7e1e" />
        <stop offset="50%" stopColor="#d62976" />
        <stop offset="75%" stopColor="#962fbf" />
        <stop offset="100%" stopColor="#4f5bd5" />
      </linearGradient>
    </defs>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" fill="url(#ig-real-gradient)" />
    <path
      d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4z"
      fill="#ffffff"
    />
    <circle cx="16.5" cy="7.5" r="1.1" fill="#ffffff" />
  </svg>
);

interface FooterProps {
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });
  const [istStatus, setIstStatus] = useState<IstOpenStatus>({
    isOpen: true,
    label: 'Daily 8:30 AM – 9:00 PM',
    detail: 'Daily: 8:30 AM – 9:00 PM IST',
  });

  useEffect(() => {
    setIstStatus(getSalonOpenStatusIST());
  }, []);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, phone, service, date, time, message } = formData;
    
    const lines = [
      '✨ *Appointment Booking Request — Apsara Salon Unisex & Academy* ✨',
      '',
      `👤 *Name:* ${name.trim() || 'Guest'}`,
      `📞 *Phone:* ${phone.trim() || 'Not specified'}`,
      `✂️ *Service:* ${service || 'General Hair & Beauty Consultation'}`,
      `📅 *Date:* ${date || 'Earliest Available'}`,
      `⏰ *Time:* ${time || 'Flexible'}`,
      message.trim() ? `💬 *Preferences / Notes:* ${message.trim()}` : null,
      '',
      `📍 *Location:* ${BUSINESS_ENTITY.fullAddress} (${BUSINESS_ENTITY.landmark})`,
      '🔗 _Sent via Apsara Salon Unisex & Academy Website_',
    ].filter(Boolean);

    trackEvent('whatsapp_booking_click', {
      source: 'footer_form',
      service: service || 'consultation',
    });

    const waText = encodeURIComponent(lines.join('\n'));
    const waUrl = `${BUSINESS_ENTITY.whatsappUrl}?text=${waText}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-border/40 section-surface-footer text-foreground pt-12 sm:pt-16 md:pt-20 pb-28 sm:pb-16 px-4 sm:px-8 md:px-16 overflow-hidden">
      {/* Subtle background ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[240px] rounded-full" style={{ background: 'radial-gradient(ellipse, rgba(56,56,56,0.4) 0%, transparent 70%)' }} />

      <div className="mx-auto max-w-7xl space-y-12 sm:space-y-16 relative">
        {/* WhatsApp Direct Appointment Booking Form (Styled like Service & Price List Card) */}
        <div className="max-w-xl mx-auto w-full">
          <form
            onSubmit={handleWhatsAppSubmit}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze p-5 sm:p-7 flex flex-col justify-between group space-y-4"
          >
            {/* Atmospheric Blurry Black & White Background Image */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
              <Image
                src="/images/gallery/gallery-tools.webp"
                alt="Apsara Salon Unisex & Academy Studio"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover object-center grayscale contrast-115 brightness-[0.38] blur-[2px] opacity-25 scale-105 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#141417]/80 via-[#141417]/95 to-[#141417]" />
            </div>

            {/* Title & Subtitle */}
            <div className="relative z-10 pt-1 pb-1">
              <h3 className="font-archivo text-xl sm:text-2xl text-foreground font-bold tracking-wide">
                Direct Appointment Booking
              </h3>
              <span className="text-[11px] font-mono text-muted-foreground block">
                {BRAND_CONFIG.promise} • NIT 5, {BRAND_CONFIG.location}
              </span>
            </div>

            {/* Form Fields Container */}
            <div className="relative z-10 space-y-3.5 border-t border-b border-white/10 py-3 my-1">
              {/* YOUR NAME */}
              <div className="space-y-1">
                <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                  YOUR NAME
                </label>
                <div className="relative flex items-center bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2.5 sm:py-3 focus-within:border-bronze transition-all">
                  <User className="h-4 w-4 text-bronze shrink-0" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Full Name"
                    className="bg-transparent text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-full ml-2.5 font-sans"
                  />
                </div>
              </div>

              {/* PHONE NUMBER */}
              <div className="space-y-1">
                <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                  PHONE NUMBER
                </label>
                <div className="relative flex items-center bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2.5 sm:py-3 focus-within:border-bronze transition-all">
                  <Phone className="h-4 w-4 text-bronze shrink-0" />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 99110 11193"
                    className="bg-transparent text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none w-full ml-2.5 font-mono"
                  />
                </div>
              </div>

              {/* SELECT SERVICE */}
              <div className="space-y-1">
                <label htmlFor="footer-service-select" className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                  SELECT SERVICE
                </label>
                <div className="relative flex items-center bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2.5 sm:py-3 focus-within:border-bronze transition-all">
                  <select
                    id="footer-service-select"
                    aria-label="Select salon service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full bg-transparent text-xs sm:text-sm text-foreground focus:outline-none appearance-none cursor-pointer pr-6 [&>option]:bg-card [&>option]:text-foreground font-sans"
                  >
                    <option value="" className="text-muted-foreground">Choose a salon service</option>
                    <option value="Hair Services (Cut / Blow Dry / Styling)">Hair Services (Cut / Blow Dry / Styling)</option>
                    <option value="Hair Coloring Services">Hair Coloring Services</option>
                    <option value="Hair Spa / Head Massage">Hair Spa / Head Massage</option>
                    <option value="Hair Protein Treatment (Keratin / Botox / Nano)">Hair Protein Treatment (Keratin / Botox / Nano)</option>
                    <option value="Hair Texture Services (Rebounding / Smoothning)">Hair Texture Services (Rebounding / Smoothning)</option>
                    <option value="Facial Menu / Advanced Facials">Facial Menu / Advanced Facials</option>
                    <option value="De-Tan / Bleach &amp; Waxing Menu">De-Tan / Bleach &amp; Waxing Menu</option>
                    <option value="Tightening Mask &amp; Body Care / Hand &amp; Foot Care">Mask &amp; Body Care / Hand &amp; Foot Care</option>
                    <option value="Makeup (Bridal / Party / Engagement / Groom)">Makeup (Bridal / Party / Engagement / Groom)</option>
                    <option value="Pre-Bridal Packages (₹15999 / ₹20999)">Pre-Bridal Packages (₹15999 / ₹20999)</option>
                  </select>
                  <ChevronDown className="h-4 w-4 text-muted-foreground pointer-events-none absolute right-3.5" />
                </div>
              </div>

              {/* DATE & TIME (2 Columns) */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {/* DATE */}
                <div className="space-y-1">
                  <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                    DATE
                  </label>
                  <div className="relative flex items-center bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2.5 focus-within:border-bronze transition-all">
                    <Calendar className="h-3.5 w-3.5 text-bronze shrink-0" />
                    <input
                      type={formData.date ? "date" : "text"}
                      onFocus={(e) => (e.target.type = "date")}
                      onBlur={(e) => {
                        if (!formData.date) e.target.type = "text";
                      }}
                      placeholder="Pick date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="[color-scheme:dark] bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none w-full ml-2 cursor-pointer font-sans"
                    />
                  </div>
                </div>

                {/* TIME */}
                <div className="space-y-1">
                  <label htmlFor="footer-time-select" className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                    TIME
                  </label>
                  <div className="relative flex items-center bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2.5 focus-within:border-bronze transition-all" style={{paddingLeft:'0.75rem',paddingRight:'0.75rem',paddingTop:'0.625rem',paddingBottom:'0.625rem'}}>
                    <select
                      id="footer-time-select"
                      aria-label="Select preferred appointment time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-transparent text-xs text-foreground focus:outline-none appearance-none cursor-pointer pr-4 [&>option]:bg-card [&>option]:text-foreground font-sans"
                    >
                      <option value="" className="text-muted-foreground">Select time</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                      <option value="06:00 PM">06:00 PM</option>
                      <option value="07:00 PM">07:00 PM</option>
                      <option value="08:00 PM">08:00 PM</option>
                    </select>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground pointer-events-none absolute right-2.5" />
                  </div>
                </div>
              </div>

              {/* MESSAGE (OPTIONAL) */}
              <div className="space-y-1">
                <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-muted-foreground font-semibold block">
                  SPECIAL REQUESTS (OPTIONAL)
                </label>
                <textarea
                  rows={2}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hair length, styling preference, or specialist request..."
                  className="bg-background/70 backdrop-blur-md border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-bronze transition-all resize-none w-full font-sans"
                />
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="relative z-10 pt-1">
              <button
                type="submit"
                className="ios-btn-dark-pill w-full justify-center !py-3.5 text-xs sm:text-sm font-bold shadow-xl hover:border-bronze cursor-pointer group"
              >
                <WhatsAppIcon className="h-4 w-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Confirm on WhatsApp</span>
                <ArrowRight className="h-4 w-4 text-bronze transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-center text-[10px] font-mono text-muted-foreground mt-2">
                Direct booking via WhatsApp ·{' '}
                <Link href="/privacy" className="text-bronze underline hover:text-foreground">
                  Privacy Notice
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* CONTACT / Find us Section - Inspired by Luxury Studio Layout */}
        <div id="contact" className="space-y-6 pt-4 scroll-mt-24">
          {/* Section Header */}
          <div className="space-y-2">
            <span className="text-[11px] font-mono tracking-[0.25em] text-bronze uppercase font-semibold block">
              C O N T A C T
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white tracking-tight">
              Find <span className="italic font-serif font-normal">us</span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 font-sans max-w-xl leading-relaxed">
              Visit our unisex salon in NIT 5, Faridabad or reach out via WhatsApp &amp; call. Walk-ins always welcome.
            </p>
          </div>

          {/* 2-Column Grid: Contact Card (Left) & Map Card (Right) - Styled like Service & Price List Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Find Us Information Card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#141417] ios-hardware-card shadow-2xl transition-all duration-500 hover:border-bronze p-5 sm:p-7 flex flex-col justify-between group space-y-5">
              {/* Atmospheric Blurry Black & White Background Image */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <Image
                  src="/images/gallery/gallery-chair.webp"
                  alt="Apsara Salon Unisex & Academy Faridabad Studio"
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover object-center grayscale contrast-115 brightness-[0.38] blur-[2px] opacity-25 scale-105 transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#141417]/80 via-[#141417]/95 to-[#141417]" />
              </div>

              {/* Card Header (Pill Badge & Status) */}
              <div className="relative z-10 flex items-center justify-between pb-3 border-b border-white/10">
                <span className="eyebrow bg-background/80 backdrop-blur-md px-2.5 py-1 text-[10px] text-bronze border border-white/15 rounded-full font-bold">
                  STUDIO LOCATION
                </span>
                <div
                  className={`flex items-center gap-1.5 text-xs font-mono bg-background/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 ${
                    istStatus.isOpen ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      istStatus.isOpen ? 'bg-emerald-400 animate-pulse' : 'bg-amber-300'
                    }`}
                  />
                  <span className="uppercase">{istStatus.label}</span>
                </div>
              </div>

              {/* Title & Subtitle */}
              <div className="relative z-10 pt-1 pb-1">
                <h3 className="font-archivo text-xl sm:text-2xl text-foreground font-bold tracking-wide">
                  {BRAND_CONFIG.fullName}
                </h3>
                <span className="text-[11px] font-mono text-muted-foreground block">
                  {BRAND_CONFIG.promise}
                </span>
              </div>

              {/* Studio Details List */}
              <div className="relative z-10 border-t border-b border-white/10 py-3 my-1 space-y-4 divide-y divide-white/5">
                {/* LOCATION */}
                <div className="space-y-1 pt-1">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground uppercase font-semibold block">
                    STUDIO ADDRESS
                  </span>
                  <p className="font-serif text-base sm:text-lg font-medium text-foreground leading-snug">
                    {BRAND_CONFIG.address}
                  </p>
                  <p className="font-mono text-xs text-bronze">
                    Landmark: {BRAND_CONFIG.landmark}
                  </p>
                </div>

                {/* PHONE (Mobile + Landline) */}
                <div className="space-y-2.5 pt-3">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground uppercase font-semibold block">
                    MOBILE &amp; LANDLINE
                  </span>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground block uppercase">Mobile</span>
                      <a
                        href={BRAND_CONFIG.phoneHref}
                        onClick={() => trackEvent('phone_call_click', { target: 'mobile', source: 'footer' })}
                        className="font-mono text-base sm:text-lg font-medium text-foreground tracking-wide hover:text-bronze transition-colors"
                      >
                        {BRAND_CONFIG.phone}
                      </a>
                    </div>
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      onClick={() => trackEvent('phone_call_click', { target: 'mobile_btn', source: 'footer' })}
                      className="ios-btn-dark-pill !py-2 !px-4 text-xs font-semibold hover:border-bronze group flex items-center gap-1.5 shadow-md active:scale-95"
                    >
                      <Phone className="h-3 w-3 text-bronze" />
                      <span>Call Mobile</span>
                      <ArrowRight className="h-3 w-3 text-bronze transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <div>
                      <span className="text-[10px] font-mono text-muted-foreground block uppercase">Landline</span>
                      <a
                        href={BRAND_CONFIG.landlineHref}
                        onClick={() => trackEvent('phone_call_click', { target: 'landline', source: 'footer' })}
                        className="font-mono text-sm sm:text-base font-medium text-foreground/90 tracking-wide hover:text-bronze transition-colors"
                      >
                        {BRAND_CONFIG.landline}
                      </a>
                    </div>
                    <a
                      href={BRAND_CONFIG.landlineHref}
                      onClick={() => trackEvent('phone_call_click', { target: 'landline_btn', source: 'footer' })}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-mono text-foreground/90 hover:border-bronze transition-all flex items-center gap-1.5"
                    >
                      <Phone className="h-3 w-3 text-bronze" />
                      <span>Landline</span>
                    </a>
                  </div>
                </div>

                {/* OPENING HOURS */}
                <div className="space-y-1 pt-3">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground uppercase font-semibold block">
                    HOURS OF OPERATION
                  </span>
                  <p className="font-serif text-sm sm:text-base font-medium text-foreground">
                    Open Daily (Mon – Sun): 8:30 AM – 9:00 PM <span className="text-xs font-mono text-bronze ml-1">· Walk-ins Welcome</span>
                  </p>
                </div>
              </div>

              {/* DUAL PILL BUTTONS: WhatsApp & Instagram */}
              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3 pt-1">
                <a
                  href={BUSINESS_ENTITY.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('whatsapp_booking_click', { source: 'footer_pill' })}
                  className="ios-btn-dark-pill !py-2.5 !px-3 text-xs font-semibold justify-center hover:border-bronze group flex items-center gap-1.5 shadow-md active:scale-95"
                >
                  <GreenWhatsAppIcon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
                </a>

                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ios-btn-dark-pill !py-2.5 !px-3 text-xs font-semibold justify-center hover:border-bronze group flex items-center gap-1.5 shadow-md active:scale-95"
                >
                  <PinkInstagramIcon className="h-4 w-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>Instagram</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>

            {/* Map Card */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#131316] shadow-2xl transition-all duration-500 hover:border-bronze h-[260px] sm:h-[290px] lg:h-full min-h-[260px] flex flex-col justify-between group p-3.5 sm:p-5">
              {/* Interactive Google Map Iframe with Luxury Dark Filter (Full-fit Edge to Edge) */}
              <iframe
                title="Apsara Salon Unisex & Academy, NIT 5 Faridabad Location Map"
                src={BRAND_CONFIG.mapsEmbedUrl}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  minWidth: '100%',
                  minHeight: '100%',
                  border: 0,
                  filter: 'invert(90%) hue-rotate(180deg) brightness(85%) contrast(110%)',
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full z-0"
              />

              {/* Floating Top Location Tag */}
              <div className="relative z-10 self-start pointer-events-auto">
                <a
                  href={BRAND_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('directions_click', { source: 'map_pin' })}
                  className="ios-btn-dark-pill !py-1.5 !px-3 text-[11px] font-semibold hover:border-bronze group flex items-center gap-1.5 shadow-xl backdrop-blur-md"
                >
                  <MapPin className="h-3 w-3 text-bronze" />
                  <span>5B/20, NIT 5, Sardar Kulbir Marg</span>
                  <ArrowUpRight className="h-3 w-3 text-bronze" />
                </a>
              </div>

              {/* Floating Bottom Directions Button */}
              <div className="relative z-10 self-end pointer-events-auto">
                <a
                  href={BRAND_CONFIG.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('directions_click', { source: 'get_directions' })}
                  className="ios-btn-dark-pill !py-2 !px-4 text-xs font-semibold hover:border-bronze group flex items-center gap-1.5 shadow-2xl backdrop-blur-md"
                >
                  <Navigation className="h-3.5 w-3.5 text-bronze" />
                  <span>Get Directions</span>
                  <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links: Explore & Services */}
        <div className="pt-8 sm:pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Studio Overview */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/apsara-logo-full.webp"
                alt="Apsara Salon Emblem"
                width={48}
                height={48}
                className="h-12 w-12 object-contain drop-shadow-[0_2px_12px_rgba(255,255,255,0.18)] shrink-0"
              />
              <div className="space-y-0.5">
                <span className="font-serif italic text-2xl sm:text-3xl font-bold tracking-tight text-foreground block">
                  {BRAND_CONFIG.fullName || BRAND_CONFIG.name}
                </span>
                <span className="text-xs font-mono text-bronze block">
                  {BRAND_CONFIG.descriptor}
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              {BRAND_CONFIG.headline} {BRAND_CONFIG.promise} Serving {BRAND_CONFIG.location} since 1970.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-neutral-300 shadow-sm backdrop-blur-sm">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    istStatus.isOpen ? 'bg-emerald-400/80' : 'bg-amber-300/80'
                  }`}
                />
                <span className="tracking-wide uppercase">{istStatus.detail}</span>
              </div>
              <a
                href={BRAND_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('google_review_click', { source: 'footer_badge' })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-bronze/40 text-[11px] font-mono text-neutral-300 transition-all shadow-sm backdrop-blur-sm group"
              >
                <Star className="h-3 w-3 text-bronze group-hover:scale-110 transition-transform" />
                <span className="tracking-wide">Google Business Profile Reviews</span>
              </a>
            </div>
          </div>

          {/* Explore (Left) & Services (Right) in One Row */}
          <div className="md:col-span-7 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Quick Explore (Left Column) */}
            <div className="space-y-3.5">
              <span className="eyebrow text-bronze block text-[11px]">EXPLORE</span>
              <ul className="space-y-2 text-xs font-sans text-muted-foreground">
                <li>
                  <Link href="/#about" className="hover:text-foreground transition-colors">
                    About Us (Est. 1970)
                  </Link>
                </li>
                <li>
                  <Link href="/meet-the-artist" className="hover:text-foreground transition-colors">
                    Meet the Artist
                  </Link>
                </li>
                <li>
                  <Link href="/academy" className="hover:text-foreground transition-colors">
                    Salon Academy
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-foreground transition-colors">
                    Style Lookbook &amp; Reels
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact &amp; Directions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Notice
                  </Link>
                </li>
                {onOpenBooking && (
                  <li className="pt-1">
                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="text-bronze font-semibold flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <span>Book Appointment</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </button>
                  </li>
                )}
              </ul>
            </div>

            {/* Services Column (Right Column) */}
            <div className="space-y-3.5">
              <span className="eyebrow text-bronze block text-[11px]">SERVICES</span>
              <ul className="space-y-2 text-xs font-sans text-muted-foreground">
                <li>
                  <Link href="/services/haircut-and-styling" className="hover:text-foreground transition-colors">
                    Haircut &amp; Styling
                  </Link>
                </li>
                <li>
                  <Link href="/services/hair-colour" className="hover:text-foreground transition-colors">
                    Hair Colour &amp; Balayage
                  </Link>
                </li>
                <li>
                  <Link href="/services/keratin" className="hover:text-foreground transition-colors">
                    Keratin &amp; Nanoplastia
                  </Link>
                </li>
                <li>
                  <Link href="/services/skin-care" className="hover:text-foreground transition-colors">
                    Facials, De-Tan &amp; Waxing
                  </Link>
                </li>
                <li>
                  <Link href="/services/bridal-makeup" className="hover:text-foreground transition-colors">
                    Bridal &amp; Party Makeup
                  </Link>
                </li>
                <li>
                  <Link href="/services/pre-bridal-packages" className="hover:text-foreground transition-colors">
                    Pre-Bridal Packages
                  </Link>
                </li>
                <li className="pt-1">
                  <Link href="/services" className="text-bronze font-semibold flex items-center gap-1 hover:underline">
                    <span>Full Rate Card</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Legal Sub-Bar */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 text-[11px] font-mono text-muted-foreground">
          <div className="flex flex-col items-center sm:items-start gap-2 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <span>© {new Date().getFullYear()} APSARA SALON UNISEX &amp; ACADEMY. ALL RIGHTS RESERVED.</span>
              <span className="hidden sm:inline opacity-30">•</span>
              <span>5B/20, NIT 5, SARDAR KULBIR MARG, FARIDABAD 121001</span>
            </div>

            <p className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-[11px] font-mono text-neutral-400">
              <span>Designed &amp; Developed by</span>
              <a
                href="https://bilalsalmani.in"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono font-medium tracking-wide text-bronze hover:border-bronze/60 hover:bg-white/[0.09] hover:text-white transition-all duration-200 group"
              >
                <span>Bilal Salmani</span>
                <span
                  aria-hidden="true"
                  className="inline-block text-[10px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </p>
          </div>

          <div className="flex items-center gap-6 shrink-0">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              PRIVACY POLICY
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 text-bronze" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
