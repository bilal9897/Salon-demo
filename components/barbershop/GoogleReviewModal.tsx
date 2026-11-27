'use client';

import React, { useEffect } from 'react';
import { X, Star, CheckCircle, ExternalLink, Calendar, MessageSquare } from 'lucide-react';
import { GoogleLogoIcon } from './GoogleReviewButton';
import { BRAND_CONFIG } from '@/lib/data';

interface GoogleReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking?: () => void;
}

const REVIEWS = [
  {
    id: 1,
    name: 'Verified Customer',
    badge: 'Google Reviewer • 5.0 Rating',
    stars: 5,
    date: 'Recent',
    avatar: 'A',
    text: 'Clean environment, experienced staff, and excellent customer service.',
  },
  {
    id: 2,
    name: 'Hair Styling Client',
    badge: 'Local Guide • Faridabad',
    stars: 5,
    date: 'Recent',
    avatar: 'K',
    text: 'Nice work good service. Skilled hair styling, keratin, smoothening, and precision beard grooming.',
  },
  {
    id: 3,
    name: 'NIT 5 Resident',
    badge: 'Verified Client • Since 1970',
    stars: 5,
    date: 'Recent',
    avatar: 'F',
    text: 'Apsara Salon (Unisex) has been serving Faridabad since 1970. Beautiful hair colour, care, and confidence at honest prices.',
  },
];

export const GoogleReviewModal: React.FC<GoogleReviewModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Google Reviews"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl sm:rounded-3xl bg-[#121215] border border-white/15 p-5 sm:p-7 text-foreground shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto scrollbar-none animate-in zoom-in-95 duration-200"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
              <GoogleLogoIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-sm sm:text-base text-white flex items-center gap-1.5">
                <span>Google Customer Reviews</span>
                <CheckCircle className="h-4 w-4 text-emerald-400 fill-emerald-400/20" />
              </h3>
              <p className="text-[11px] font-mono text-muted-foreground">
                {BRAND_CONFIG.fullName || BRAND_CONFIG.name} • Faridabad, Haryana
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-muted-foreground hover:text-white transition-colors"
            aria-label="Close review dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rating Score Card */}
        <div className="rounded-2xl border border-white/10 bg-[#18181d] p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-doto text-4xl sm:text-5xl font-black text-white">4.6</span>
              <div className="space-y-0.5">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? 'fill-amber-400 text-amber-400' : 'fill-amber-400/60 text-amber-400'}`} />
                  ))}
                </div>
                <div className="text-[11px] font-mono text-muted-foreground">
                  {BRAND_CONFIG.googleReviewCount} reviews on Google
                </div>
              </div>
            </div>
          </div>

          <a
            href={BRAND_CONFIG.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black hover:bg-amber-400 hover:text-black text-xs font-bold transition-all shadow-md shrink-0"
          >
            <span>Rate Us</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Recent Client Reviews List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span className="uppercase tracking-wider text-[10px] text-bronze">
              VERIFIED CLIENT EXPERIENCES
            </span>
            <span>Sorted by Most Relevant</span>
          </div>

          <div className="space-y-3">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-xl border border-white/5 bg-white/[0.03] space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-full bg-bronze/20 border border-bronze/40 flex items-center justify-center font-bold text-bronze text-xs">
                      {rev.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-white text-xs">{rev.name}</div>
                      <div className="text-[10px] text-muted-foreground">{rev.badge}</div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center text-amber-400">
                      {[...Array(rev.stars)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {rev.date}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-xs text-foreground/80 leading-relaxed pt-1">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2.5">
          <a
            href={BRAND_CONFIG.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-3 px-4 rounded-full bg-white text-black hover:bg-amber-400 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg"
          >
            <GoogleLogoIcon className="h-4 w-4" />
            <span>Write a Review on Google</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          {onOpenBooking && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="py-3 px-5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md shrink-0"
            >
              <Calendar className="h-3.5 w-3.5 text-bronze" />
              <span>Book Appointment</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
