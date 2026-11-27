'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ArrowUpRight, Check, ShieldCheck, Code, Sparkles, BookOpen } from 'lucide-react';
import { Template } from '@/lib/types';
import { CheckoutModal } from './CheckoutModal';

interface TemplateDrawerProps {
  template: Template | null;
  onClose: () => void;
}

export const TemplateDrawer: React.FC<TemplateDrawerProps> = ({ template, onClose }) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  if (!template) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 flex justify-end bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl bg-card border-l border-border h-full overflow-y-auto p-6 sm:p-8 md:p-10 font-sans shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-border/40 pb-4">
              <span className="eyebrow text-bronze text-xs">TEMPLATE SPECIFICATION</span>
              <button
                onClick={onClose}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close template drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Hero Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-border/40 bg-elevated">
              <Image
                src={template.image}
                alt={template.name}
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <span className="eyebrow text-[10px] text-bronze">{template.kind}</span>
                  <h2 className="display text-3xl sm:text-4xl text-foreground">{template.name}</h2>
                </div>
                <div className="text-right">
                  <div className="font-doto text-2xl font-bold text-foreground">${template.price}</div>
                  <div className="font-mono text-xs text-muted-foreground line-through">${template.was}</div>
                </div>
              </div>
            </div>

            {/* Value Proposition */}
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Finished cinematic website with full source code. Ready to deploy directly to Vercel/Netlify, or use with AI website builders like Lovable, Cursor, and v0.
              </p>

              <div className="space-y-2 border-y border-border/40 py-4 font-mono text-xs">
                <div className="flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>Cinematic scroll-controlled timeline video scrubber</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>Interactive stamped thermal receipt price ticket</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>4-Step Appointment Booking wizard with calendar slots</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>Custom dark theme OKLCH tokens, grain &amp; aura shaders</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-bronze shrink-0" />
                  <span>Full Next.js 16 + React 19 + Tailwind CSS codebase included</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="btn-solid w-full !py-4 text-xs font-mono justify-center"
              >
                <span>Get Source Code — ${template.price}</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/"
                  className="btn-line !py-3 text-[11px] justify-center flex items-center gap-1.5"
                >
                  <span>Launch Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href="https://tmvdesigns.com/barbershop-scroll-video-guide"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-line !py-3 text-[11px] justify-center flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Build Guide ($4.99)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Footer Guarantee */}
          <div className="pt-8 border-t border-border/30 mt-8 flex items-center gap-3 text-xs text-muted-foreground font-mono">
            <ShieldCheck className="h-5 w-5 text-bronze shrink-0" />
            <span>Instant GitHub repository download &amp; license for unlimited client builds.</span>
          </div>
        </div>
      </div>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        template={template}
      />
    </>
  );
};
