'use client';

import React, { useState } from 'react';
import { X, Check, Calendar as CalendarIcon, Clock, Scissors, User, Phone, Mail } from 'lucide-react';
import { SERVICES, BARBERS, BRAND_CONFIG } from '@/lib/data';
import { BookingState } from '@/lib/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string | null;
  initialBarberId?: string | null;
}

const AVAILABLE_TIMES = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:30 PM', '2:30 PM', '3:30 PM', '4:30 PM', '5:30 PM', '6:30 PM'
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId = null,
  initialBarberId = null,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [booking, setBooking] = useState<BookingState>({
    serviceId: initialServiceId || 'signature',
    barberId: initialBarberId || 'alex',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '11:00 AM',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!isOpen) return null;

  const selectedService = SERVICES.find(s => s.id === booking.serviceId) || SERVICES[0];
  const selectedBarber = BARBERS.find(b => b.id === booking.barberId) || BARBERS[0];

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate booking API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-background/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-card border border-border shadow-2xl p-6 sm:p-8 md:p-10 font-sans max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close booking modal"
        >
          <X className="h-6 w-6" />
        </button>

        {isConfirmed ? (
          <div className="text-center py-12 space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-bronze/20 text-bronze border border-bronze">
              <Check className="h-8 w-8" />
            </div>
            <div className="space-y-2">
              <span className="eyebrow text-bronze">CHAIR RESERVED</span>
              <h3 className="display text-4xl sm:text-5xl text-foreground">
                You&apos;re on the schedule.
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto pt-2">
                A confirmation text &amp; calendar invite have been dispatched to {booking.phone || booking.email || 'your contact details'}.
              </p>
            </div>

            <div className="border border-border/40 bg-elevated/50 p-6 max-w-md mx-auto text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">SERVICE:</span>
                <span className="text-foreground font-bold">{selectedService.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">BARBER:</span>
                <span className="text-foreground font-bold">{selectedBarber.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">DATE &amp; TIME:</span>
                <span className="text-bronze font-bold">{booking.date} at {booking.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">TOTAL:</span>
                <span className="text-foreground font-bold">₹{selectedService.price}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsConfirmed(false);
                setStep(1);
                onClose();
              }}
              className="ios-btn-dark-pill !py-3.5 !px-8 text-xs font-semibold hover:border-bronze shadow-md"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Modal Header & Stepper */}
            <div className="space-y-4 border-b border-border/40 pb-6">
              <span className="eyebrow text-bronze">APPOINTMENT RESERVATION</span>
              <h2 className="display text-3xl sm:text-4xl text-foreground">
                Book your chair
              </h2>

              <div className="flex items-center gap-3 text-xs font-mono">
                {[
                  { n: 1, label: 'Service' },
                  { n: 2, label: 'Barber' },
                  { n: 3, label: 'Date' },
                  { n: 4, label: 'Details' },
                ].map(s => (
                  <button
                    key={s.n}
                    onClick={() => setStep(s.n as any)}
                    className={`flex items-center gap-1.5 pb-1 border-b-2 transition-colors ${
                      step === s.n
                        ? 'border-bronze text-foreground font-bold'
                        : step > s.n
                        ? 'border-muted text-muted-foreground'
                        : 'border-transparent text-muted-foreground/40'
                    }`}
                  >
                    <span>0{s.n}</span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 1: Select Service */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-2.5 max-h-[48vh] overflow-y-auto pr-1 scrollbar-none">
                  {SERVICES.map(svc => (
                    <div
                      key={svc.id}
                      onClick={() => setBooking({ ...booking, serviceId: svc.id })}
                      className={`flex items-center justify-between p-3.5 border cursor-pointer rounded-xl transition-all ${
                        booking.serviceId === svc.id
                          ? 'border-bronze bg-elevated shadow-lg'
                          : 'border-border/40 bg-background/50 hover:border-border'
                      }`}
                    >
                      <div className="space-y-1 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="eyebrow text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-bronze">
                            {svc.categoryLabel}
                          </span>
                          <span className="font-archivo text-sm sm:text-base text-foreground font-semibold">{svc.name}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">{svc.minutes} MIN • {svc.desc}</div>
                      </div>
                      <div className="font-doto text-lg sm:text-xl font-bold text-foreground shrink-0">
                        ₹{svc.price}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="ios-btn-dark-pill w-full justify-center !py-3.5 mt-4 text-xs font-semibold hover:border-bronze shadow-md"
                >
                  Continue to Barber Selection →
                </button>
              </div>
            )}

            {/* Step 2: Select Barber */}
            {step === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {BARBERS.map(barber => (
                    <div
                      key={barber.id}
                      onClick={() => setBooking({ ...booking, barberId: barber.id })}
                      className={`p-4 border cursor-pointer text-center space-y-2 transition-all ${
                        booking.barberId === barber.id
                          ? 'border-bronze bg-elevated'
                          : 'border-border/40 bg-background/50 hover:border-border'
                      }`}
                    >
                      <div className="display text-2xl text-foreground">{barber.name}</div>
                      <div className="eyebrow text-[10px] text-bronze">{barber.role}</div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="ios-glass-capsule !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="ios-btn-dark-pill !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze shadow-md"
                  >
                    Select Time →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Date & Time */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="eyebrow text-xs block mb-2 text-muted-foreground">Select Date</label>
                  <input
                    type="date"
                    value={booking.date || ''}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setBooking({ ...booking, date: e.target.value })}
                    className="w-full bg-elevated border border-border p-3 text-foreground font-mono focus:border-bronze focus:outline-none"
                  />
                </div>

                <div>
                  <label className="eyebrow text-xs block mb-2 text-muted-foreground">Select Chair Slot</label>
                  <div className="grid grid-cols-3 gap-2">
                    {AVAILABLE_TIMES.map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setBooking({ ...booking, time: t })}
                        className={`p-2.5 font-mono text-xs border text-center transition-all ${
                          booking.time === t
                            ? 'border-bronze bg-bronze text-background font-bold'
                            : 'border-border/40 bg-elevated/40 hover:border-border text-foreground'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="ios-glass-capsule !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze"
                  >
                    ← Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="ios-btn-dark-pill !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze shadow-md"
                  >
                    Enter Details →
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Client Info & Submit */}
            {step === 4 && (
              <form onSubmit={handleConfirm} className="space-y-4">
                <div>
                  <label className="eyebrow text-[11px] block mb-1 text-muted-foreground">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Liam Vance"
                    value={booking.name}
                    onChange={e => setBooking({ ...booking, name: e.target.value })}
                    className="w-full bg-elevated border border-border p-3 text-sm text-foreground focus:border-bronze focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="eyebrow text-[11px] block mb-1 text-muted-foreground">Mobile Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 99110 11193"
                      value={booking.phone}
                      onChange={e => setBooking({ ...booking, phone: e.target.value })}
                      className="w-full bg-elevated border border-border p-3 text-sm text-foreground focus:border-bronze focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="eyebrow text-[11px] block mb-1 text-muted-foreground">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="client@gmail.com"
                      value={booking.email}
                      onChange={e => setBooking({ ...booking, email: e.target.value })}
                      className="w-full bg-elevated border border-border p-3 text-sm text-foreground focus:border-bronze focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-4 border border-border/40 bg-elevated/40 space-y-1 font-mono text-xs">
                  <div className="text-muted-foreground uppercase text-[10px]">Summary:</div>
                  <div className="text-foreground">{selectedService.name} with {selectedBarber.name}</div>
                  <div className="text-bronze">{booking.date} at {booking.time} • ₹{selectedService.price}</div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="ios-glass-capsule !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="ios-btn-dark-pill !py-3.5 flex-1 justify-center text-xs font-semibold hover:border-bronze shadow-md disabled:opacity-50"
                  >
                    {isSubmitting ? 'Reserving...' : 'Confirm Chair'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
