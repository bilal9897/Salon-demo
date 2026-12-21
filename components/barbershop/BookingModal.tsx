'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Check, Calendar as CalendarIcon, Clock, Scissors, User, Phone, Mail, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { SERVICES, STUDIO_PREFERENCES, BRAND_CONFIG } from '@/lib/data';
import { BookingState } from '@/lib/types';
import { trackEvent } from '@/lib/analytics';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string | null;
}

const AVAILABLE_TIMES = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:30 PM', '2:30 PM', '3:30 PM', '4:30 PM', '5:30 PM', '6:30 PM'
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: 'hair-services', label: 'Hair Services' },
  { id: 'hair-coloring', label: 'Hair Coloring' },
  { id: 'hair-spa', label: 'Hair Spa & Massage' },
  { id: 'hair-protein', label: 'Hair Protein' },
  { id: 'hair-texture', label: 'Hair Texture' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'facial-menu', label: 'Facial Menu' },
  { id: 'advanced-facials', label: 'Advanced Facials' },
  { id: 'detan-bleach', label: 'De-Tan / Bleach' },
  { id: 'waxing-menu', label: 'Waxing Menu' },
  { id: 'mask-body', label: 'Mask & Body Care' },
  { id: 'hand-foot', label: 'Hand & Foot Care' },
  { id: 'packages', label: 'Pre-Bridal Packages' },
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = null,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [booking, setBooking] = useState<BookingState>({
    serviceId: initialServiceId || SERVICES[0]?.id || 'hair-cut',
    preferenceId: 'available-specialist',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '11:00 AM',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

  // Sync initial props whenever modal opens or props change (supports base IDs and -normal/-white/-rica/-hands/-legs suffixes)
  useEffect(() => {
    if (isOpen) {
      if (initialServiceId) {
        const directMatch = SERVICES.find(s => s.id === initialServiceId);
        if (directMatch) {
          setBooking(prev => ({ ...prev, serviceId: directMatch.id }));
          setSelectedVariantId(directMatch.variantOptions?.[0]?.id || null);
          setStep(2);
          return;
        }
        const suffixMatch = initialServiceId.match(/^(.*)-(normal|white|rica|hands|legs)$/);
        if (suffixMatch) {
          const [, baseId, variantId] = suffixMatch;
          const baseSvc = SERVICES.find(s => s.id === baseId);
          if (baseSvc) {
            setBooking(prev => ({ ...prev, serviceId: baseSvc.id }));
            setSelectedVariantId(variantId);
            setStep(2);
            return;
          }
        }
        setBooking(prev => ({ ...prev, serviceId: initialServiceId }));
        setSelectedVariantId(null);
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [isOpen, initialServiceId]);

  // Lock body scroll and handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedService = SERVICES.find(s => s.id === booking.serviceId) || SERVICES[0];
  const selectedPreference =
    STUDIO_PREFERENCES.find(p => p.id === booking.preferenceId) || STUDIO_PREFERENCES[0];

  const activeVariant = selectedService.variantOptions
    ? selectedService.variantOptions.find(v => v.id === selectedVariantId) ||
      selectedService.variantOptions[0]
    : null;

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  const effectiveServiceName = activeVariant
    ? `${selectedService.name} (${activeVariant.label})`
    : selectedService.name;
  const selectedPriceLabel = activeVariant
    ? activeVariant.price
    : selectedService.priceDisplay || `₹${selectedService.price}`;
  const effectiveNumericPrice = activeVariant
    ? activeVariant.numericPrice
    : selectedService.price;

  const getWhatsAppMessage = () => {
    return `Hello Apsara Salon Unisex & Academy, I would like to book an appointment:

*Customer:* ${booking.name || 'Valued Client'}
*Phone:* ${booking.phone || 'Provided upon visit'}
*Service:* ${effectiveServiceName} (${selectedPriceLabel})
*Studio Section:* ${selectedPreference.name}
*Date:* ${booking.date}
*Time:* ${booking.time}

Please confirm my appointment slot. Thank you!`;
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = '919911011193';
    const message = encodeURIComponent(getWhatsAppMessage());
    trackEvent('whatsapp_booking_click', {
      source: 'booking_modal',
      service: effectiveServiceName,
      price: effectiveNumericPrice,
    });
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank', 'noopener,noreferrer');
    setIsConfirmed(true);
  };

  const handleDirectConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    trackEvent('booking_modal_submit', {
      service: effectiveServiceName,
      price: effectiveNumericPrice,
    });
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Appointment Reservation"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-xl sm:max-w-2xl rounded-3xl border border-white/15 bg-[#121215]/95 backdrop-blur-2xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-5 sm:p-7 md:p-8 font-sans max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* Atmospheric Blurry Salon Studio Background Image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <Image
            src="/images/gallery/gallery-chair.webp"
            alt="Apsara Salon Sanctuary"
            fill
            sizes="700px"
            className="object-cover object-center grayscale contrast-125 brightness-[0.28] blur-[2.5px] opacity-25 scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#121215]/85 via-[#121215]/92 to-[#121215]/95" />
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-5 right-5 sm:top-6 sm:right-6 h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:border-bronze/40 flex items-center justify-center text-neutral-400 hover:text-white transition-all shadow-md z-20"
          aria-label="Close booking modal"
        >
          <X className="h-4 w-4" />
        </button>

        {isConfirmed ? (
          /* Confirmation Success Screen */
          <div className="relative z-10 text-center py-8 sm:py-12 space-y-6 overflow-y-auto pr-1 scrollbar-none animate-in fade-in duration-300">
            <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-bronze/15 text-bronze border border-bronze/40 shadow-[0_0_30px_rgba(205,162,116,0.2)]">
              <Check className="h-8 w-8 sm:h-10 sm:w-10 stroke-[2.5]" />
            </div>

            <div className="space-y-2">
              <span className="eyebrow text-bronze text-xs font-bold tracking-widest uppercase">
                CHAIR RESERVED
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-white tracking-tight">
                You&apos;re on the schedule.
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto pt-1 leading-relaxed">
                Your appointment reservation has been prepared for <span className="text-white font-medium">{booking.name || 'you'}</span> at {BRAND_CONFIG.fullName}, 5B/20, NIT 5, Faridabad.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 max-w-md mx-auto text-left space-y-3 font-mono text-xs shadow-inner">
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-neutral-400">SERVICE</span>
                <span className="text-white font-bold">{effectiveServiceName}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-neutral-400">SECTION</span>
                <span className="text-white font-bold">{selectedPreference.name}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/5">
                <span className="text-neutral-400">DATE &amp; TIME</span>
                <span className="text-bronze font-bold">{booking.date} at {booking.time}</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-neutral-400">TOTAL RATE</span>
                <span className="text-white font-bold text-sm">{selectedPriceLabel}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 max-w-md mx-auto">
              <a
                href={`https://wa.me/919911011193?text=${encodeURIComponent(getWhatsAppMessage())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto ios-btn-dark-pill !py-3 !px-6 text-xs font-semibold hover:border-bronze flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Notify via WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5 text-bronze" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsConfirmed(false);
                  setStep(1);
                  onClose();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Multi-Step Reservation Flow */
          <div className="relative z-10 flex flex-col h-full overflow-hidden space-y-5">
            {/* Modal Header & Stepper */}
            <div className="space-y-3.5 border-b border-white/10 pb-4 shrink-0">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded-full bg-white/5 border border-white/10 p-0.5 flex items-center justify-center shrink-0">
                  <img
                    src="/images/apsara-logo-icon.webp"
                    alt="Apsara Emblem"
                    className="h-full w-full object-contain filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
                  />
                </div>
                <span className="eyebrow text-bronze text-[10px] font-bold tracking-[0.2em]">
                  APPOINTMENT RESERVATION
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h2 className="font-serif text-2xl sm:text-3xl text-white tracking-tight">
                  Book your chair
                </h2>
                <span className="text-[11px] font-mono text-neutral-400">
                  NIT 5, Faridabad • Unisex Salon
                </span>
              </div>

              {/* Step Navigation Tabs */}
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2 pt-1 font-mono text-[11px]">
                {[
                  { n: 1, label: 'Service' },
                  { n: 2, label: 'Section' },
                  { n: 3, label: 'Time' },
                  { n: 4, label: 'Confirm' },
                ].map(s => {
                  const isActive = step === s.n;
                  const isDone = step > s.n;
                  return (
                    <button
                      key={s.n}
                      type="button"
                      onClick={() => setStep(s.n as any)}
                      className={`flex items-center justify-center sm:justify-start gap-1 sm:gap-1.5 py-1.5 px-2 rounded-lg border transition-all text-center ${
                        isActive
                          ? 'border-bronze bg-bronze/10 text-white font-bold shadow-sm'
                          : isDone
                          ? 'border-white/10 bg-white/[0.02] text-neutral-300 hover:border-white/20'
                          : 'border-transparent text-neutral-500 hover:text-neutral-400'
                      }`}
                    >
                      <span className={`text-[10px] ${isActive ? 'text-bronze' : 'text-neutral-400'}`}>0{s.n}</span>
                      <span className="hidden sm:inline text-xs">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="flex flex-col flex-1 overflow-hidden space-y-3.5 animate-in fade-in duration-200">
                {/* Category Pills Filter */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none shrink-0">
                  {CATEGORY_FILTERS.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
                        activeCategory === cat.id
                          ? 'bg-bronze text-black font-bold shadow-sm'
                          : 'bg-white/5 border border-white/10 text-neutral-400 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Service Cards Scrollable List */}
                <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 scrollbar-none max-h-[44vh]">
                  {filteredServices.map(svc => {
                    const isSelected = booking.serviceId === svc.id;
                    return (
                      <div
                        key={svc.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setBooking({ ...booking, serviceId: svc.id });
                          setSelectedVariantId(svc.variantOptions?.[0]?.id || null);
                        }}
                        onKeyDown={e => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setBooking({ ...booking, serviceId: svc.id });
                            setSelectedVariantId(svc.variantOptions?.[0]?.id || null);
                          }
                        }}
                        className={`flex items-center justify-between p-3.5 sm:p-4 border rounded-2xl cursor-pointer transition-all duration-200 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${
                          isSelected
                            ? 'border-bronze bg-bronze/10 shadow-[0_0_20px_rgba(205,162,116,0.12)] ring-1 ring-bronze/30'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20'
                        }`}
                      >
                        <div className="space-y-1 pr-3 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="whitespace-nowrap inline-block text-[10px] font-mono tracking-wider text-bronze uppercase bg-white/5 border border-white/10 px-2.5 py-0.5 rounded-full">
                              {svc.categoryLabel}
                            </span>
                            <span className="font-archivo text-sm sm:text-[15px] text-white font-bold group-hover:text-bronze transition-colors truncate">
                              {svc.name}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                            <span className="font-mono text-neutral-300 font-medium">{svc.minutes} MIN</span> • {svc.desc}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pl-2">
                          <span className="font-mono text-sm sm:text-base font-bold text-white whitespace-nowrap">
                            {svc.priceDisplay || `₹${svc.price}`}
                          </span>
                          <div
                            className={`h-5 w-5 rounded-full flex items-center justify-center text-xs transition-all ${
                              isSelected
                                ? 'bg-bronze text-black font-bold shadow-sm'
                                : 'border border-white/20 group-hover:border-white/40'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom CTA */}
                <div className="pt-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="ios-btn-dark-pill w-full justify-center !py-3.5 text-xs sm:text-sm font-bold hover:border-bronze shadow-xl group flex items-center gap-2"
                  >
                    <span>Continue to Section Selection</span>
                    <ArrowRight className="h-4 w-4 text-bronze transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Select Studio Section */}
            {step === 2 && (
              <div className="flex flex-col flex-1 overflow-hidden space-y-3 animate-in fade-in duration-200">
                {/* Header & Selected Service Recap */}
                <div className="shrink-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                        STEP 02 OF 04
                      </span>
                      <h3 className="text-base sm:text-lg font-serif text-white font-semibold">
                        Select Studio Preference
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-[11px] font-mono text-bronze hover:underline font-semibold flex items-center gap-1"
                    >
                      <span>Change Service</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  {/* Selected Service Recap Pill */}
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs">
                    <div className="flex items-center gap-2 truncate">
                      <span className="text-[9.5px] font-mono text-bronze uppercase bg-white/5 border border-white/10 px-2 py-0.5 rounded-full shrink-0">
                        {selectedService.categoryLabel}
                      </span>
                      <span className="font-bold text-white truncate">{effectiveServiceName}</span>
                    </div>
                    <span className="text-bronze font-mono font-bold shrink-0 ml-2">{selectedPriceLabel}</span>
                  </div>

                  {/* Interactive Variant Option Selector when service offers tiers (Waxing / Hands & Legs) */}
                  {selectedService.variantOptions && selectedService.variantOptions.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                        SELECT OPTION / PRICING TIER
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.variantOptions.map(opt => {
                          const isVarActive = activeVariant?.id === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSelectedVariantId(opt.id)}
                              className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                                isVarActive
                                  ? 'bg-bronze text-black border-bronze font-bold shadow-sm'
                                  : 'bg-white/5 text-neutral-300 border-white/15 hover:border-white/40'
                              }`}
                            >
                              {opt.label} ({opt.price})
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Studio Section Preference Cards */}
                <div className="space-y-2.5 overflow-y-auto pr-1 scrollbar-none flex-1 max-h-[46vh]">
                  {STUDIO_PREFERENCES.map(pref => {
                    const isSelected = booking.preferenceId === pref.id;
                    return (
                      <div
                        key={pref.id}
                        onClick={() => setBooking({ ...booking, preferenceId: pref.id })}
                        className={`p-3.5 sm:p-4 border rounded-2xl cursor-pointer transition-all duration-200 group flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'border-bronze bg-bronze/10 shadow-[0_0_20px_rgba(212,216,222,0.16)] ring-1 ring-bronze/40'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20'
                        }`}
                      >
                        <div className="flex-1 text-left min-w-0 space-y-1">
                          <div className="font-archivo text-sm sm:text-base font-bold text-white tracking-wide">
                            {pref.name}
                          </div>
                          <div className="text-[9.5px] font-mono text-bronze uppercase tracking-wider bg-white/5 border border-white/10 px-2 py-0.5 rounded-full inline-block">
                            {pref.role}
                          </div>
                          <p className="text-xs text-neutral-400 leading-relaxed pt-0.5">
                            {pref.desc}
                          </p>
                        </div>

                        <div className="shrink-0">
                          <div
                            className={`h-7 px-3 rounded-full text-[10.5px] font-mono font-semibold flex items-center justify-center gap-1.5 transition-all ${
                              isSelected
                                ? 'bg-bronze text-black font-bold shadow-sm'
                                : 'border border-white/15 text-neutral-400 group-hover:text-white group-hover:border-white/30'
                            }`}
                          >
                            {isSelected ? (
                              <>
                                <Check className="h-3 w-3 stroke-[3]" />
                                <span>Selected</span>
                              </>
                            ) : (
                              <span>Select</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Back & Next Navigation */}
                <div className="flex gap-2.5 sm:gap-3 pt-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 flex items-center justify-center gap-1.5 transition-all active:scale-95"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="flex-[2] ios-btn-dark-pill !py-3 text-xs sm:text-sm font-bold hover:border-bronze shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Select Date &amp; Time</span>
                    <ArrowRight className="h-4 w-4 text-bronze" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div className="flex flex-col flex-1 overflow-hidden space-y-4 animate-in fade-in duration-200">
                <div className="shrink-0">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                    STEP 03 OF 04
                  </span>
                  <h3 className="text-base sm:text-lg font-serif text-white font-semibold">
                    Select Appointment Schedule
                  </h3>
                </div>

                <div className="flex-1 overflow-y-auto pr-1 scrollbar-none space-y-4 max-h-[44vh]">
                  {/* Date Input with Dark Luxury Theme */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-neutral-400 font-semibold block">
                      APPOINTMENT DATE
                    </label>
                    <div className="relative flex items-center bg-[#18181d] border border-white/15 rounded-xl px-3.5 py-3 focus-within:border-bronze focus-within:ring-1 focus-within:ring-bronze/40 transition-all shadow-inner">
                      <CalendarIcon className="h-4 w-4 text-bronze shrink-0" />
                      <input
                        type="date"
                        required
                        value={booking.date || ''}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={e => setBooking({ ...booking, date: e.target.value })}
                        className="[color-scheme:dark] bg-transparent text-sm text-white focus:outline-none w-full ml-2.5 font-mono cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Available Time Slots Grid */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-neutral-400 font-semibold block">
                        AVAILABLE CHAIR SLOTS
                      </label>
                      <span className="text-[11px] font-mono text-bronze">Walk-ins Also Welcome</span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                      {AVAILABLE_TIMES.map(t => {
                        const isSelected = booking.time === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setBooking({ ...booking, time: t })}
                            className={`py-3 px-2 rounded-xl font-mono text-xs font-semibold border transition-all text-center ${
                              isSelected
                                ? 'border-bronze bg-bronze text-black font-bold shadow-[0_0_20px_rgba(205,162,116,0.35)] scale-[1.02]'
                                : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-neutral-300 hover:border-white/20 hover:text-white'
                            }`}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Back & Next Navigation */}
                <div className="flex gap-2.5 sm:gap-3 pt-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex-1 py-3 px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 flex items-center justify-center gap-1.5 transition-all active:scale-95"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="flex-[2] ios-btn-dark-pill !py-3 text-xs sm:text-sm font-bold hover:border-bronze shadow-lg flex items-center justify-center gap-2"
                  >
                    <span>Enter Client Details</span>
                    <ArrowRight className="h-4 w-4 text-bronze" />
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Client Info & Submit */}
            {step === 4 && (
              <form onSubmit={handleDirectConfirm} className="flex flex-col flex-1 overflow-hidden space-y-4 animate-in fade-in duration-200">
                <div className="shrink-0">
                  <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                    STEP 04 OF 04
                  </span>
                  <h3 className="text-base sm:text-lg font-serif text-white font-semibold">
                    Client Details &amp; Confirmation
                  </h3>
                </div>

                <div className="flex-1 overflow-y-auto pr-1 scrollbar-none space-y-3.5 max-h-[44vh]">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-neutral-400 font-semibold block">
                      FULL NAME
                    </label>
                    <div className="relative flex items-center bg-[#18181d] border border-white/15 rounded-xl px-3.5 py-3 focus-within:border-bronze focus-within:ring-1 focus-within:ring-bronze/40 transition-all shadow-inner">
                      <User className="h-4 w-4 text-bronze shrink-0" />
                      <input
                        type="text"
                        required
                        placeholder="Full Name (e.g. Rahul Sharma)"
                        value={booking.name}
                        onChange={e => setBooking({ ...booking, name: e.target.value })}
                        className="bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none w-full ml-2.5 font-sans"
                      />
                    </div>
                  </div>

                  {/* Phone & Email (2 columns on sm) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-neutral-400 font-semibold block">
                        MOBILE PHONE
                      </label>
                      <div className="relative flex items-center bg-[#18181d] border border-white/15 rounded-xl px-3.5 py-3 focus-within:border-bronze focus-within:ring-1 focus-within:ring-bronze/40 transition-all shadow-inner">
                        <Phone className="h-4 w-4 text-bronze shrink-0" />
                        <input
                          type="tel"
                          required
                          placeholder="+91 99110 11193"
                          value={booking.phone}
                          onChange={e => setBooking({ ...booking, phone: e.target.value })}
                          className="bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none w-full ml-2.5 font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] tracking-[0.2em] font-mono uppercase text-neutral-400 font-semibold block">
                        EMAIL (OPTIONAL)
                      </label>
                      <div className="relative flex items-center bg-[#18181d] border border-white/15 rounded-xl px-3.5 py-3 focus-within:border-bronze focus-within:ring-1 focus-within:ring-bronze/40 transition-all shadow-inner">
                        <Mail className="h-4 w-4 text-bronze shrink-0" />
                        <input
                          type="email"
                          placeholder="client@gmail.com"
                          value={booking.email}
                          onChange={e => setBooking({ ...booking, email: e.target.value })}
                          className="bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none w-full ml-2.5 font-sans"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary Breakdown Card */}
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5 font-mono text-xs shadow-inner">
                    <div className="flex items-center justify-between text-neutral-400 text-[10px] uppercase tracking-wider pb-1 border-b border-white/5">
                      <span>APPOINTMENT SUMMARY</span>
                      <span className="text-bronze">APSARA SALON</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Service:</span>
                      <span className="text-white font-bold">{effectiveServiceName}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Section:</span>
                      <span className="text-white font-bold">{selectedPreference.name}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-neutral-400">Schedule:</span>
                      <span className="text-bronze font-bold">{booking.date} at {booking.time}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-white/5">
                      <span className="text-neutral-400">Estimated Total:</span>
                      <span className="text-white font-bold text-sm">{selectedPriceLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Submit & WhatsApp Buttons */}
                <div className="space-y-2 pt-2 shrink-0">
                  <div className="flex gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 py-3 px-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-neutral-300 flex items-center justify-center gap-1.5 transition-all active:scale-95"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-[2] ios-btn-dark-pill !py-3 text-xs sm:text-sm font-bold hover:border-bronze shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <span>{isSubmitting ? 'Reserving...' : 'Confirm Chair'}</span>
                      <ArrowRight className="h-4 w-4 text-bronze" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    className="w-full py-2.5 px-4 rounded-full bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
                  >
                    <svg className="h-4 w-4 fill-emerald-400" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    <span>Instant WhatsApp Confirmation</span>
                  </button>

                  <p className="text-[10px] font-sans text-neutral-400 text-center leading-tight pt-0.5">
                    Details stay in your browser to pre-fill WhatsApp; no booking database stored.{' '}
                    <Link href="/privacy" onClick={onClose} className="text-bronze underline hover:text-white">
                      Privacy Notice
                    </Link>
                  </p>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
