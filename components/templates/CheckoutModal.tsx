'use client';

import React, { useState } from 'react';
import { X, Check, Lock, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';
import { Template } from '@/lib/types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  template: Template;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, template }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-card border border-border shadow-2xl p-6 sm:p-8 font-sans">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close checkout"
        >
          <X className="h-5 w-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-6">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bronze/20 text-bronze border border-bronze">
              <Check className="h-7 w-7" />
            </div>
            <div className="space-y-2">
              <span className="eyebrow text-bronze">ORDER COMPLETED</span>
              <h3 className="display text-3xl sm:text-4xl text-foreground">
                Source Code Unlocked!
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                We sent your GitHub repository invite and template files to <strong className="text-foreground">{email}</strong>.
              </p>
            </div>

            <div className="border border-border/40 bg-elevated/40 p-4 text-left font-mono text-xs space-y-1">
              <div className="text-muted-foreground">PRODUCT: {template.name} + Source Code</div>
              <div className="text-muted-foreground">AMOUNT CHARGED: ${template.price} USD</div>
              <div className="text-bronze font-bold">STATUS: LICENSED &amp; DELIVERED</div>
            </div>

            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="btn-solid w-full !py-3.5 text-xs"
            >
              Close &amp; Return
            </button>
          </div>
        ) : (
          <form onSubmit={handleCheckout} className="space-y-6">
            <div className="space-y-2 border-b border-border/40 pb-4">
              <div className="flex items-center gap-2 text-bronze text-xs font-mono">
                <Lock className="h-3.5 w-3.5" />
                <span>SECURE INSTANT CHECKOUT</span>
              </div>
              <h2 className="display text-2xl sm:text-3xl text-foreground">
                Get {template.name}
              </h2>
              <div className="flex justify-between items-center font-mono text-sm pt-2">
                <span className="text-muted-foreground">Full Codebase &amp; Assets:</span>
                <span className="text-foreground font-bold font-doto text-lg">${template.price}</span>
              </div>
            </div>

            {/* Email First Input */}
            <div className="space-y-4">
              <div>
                <label className="eyebrow text-[11px] block mb-1 text-muted-foreground">
                  Where should we email your files &amp; license?
                </label>
                <input
                  type="email"
                  required
                  placeholder="chandni@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-elevated border border-border p-3 text-sm text-foreground focus:border-bronze focus:outline-none"
                />
              </div>

              <div>
                <label className="eyebrow text-[11px] block mb-1 text-muted-foreground">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Chandni"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-elevated border border-border p-3 text-sm text-foreground focus:border-bronze focus:outline-none"
                />
              </div>

              <div className="p-3 border border-border/40 bg-elevated/40 space-y-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-foreground">
                  <CreditCard className="h-4 w-4 text-bronze shrink-0" />
                  <span>Stripe Instant Secure Processing (Sandbox)</span>
                </div>
                <div className="text-[10px] text-muted-foreground">
                  Card details are encrypted via Stripe Elements. One-time payment, no recurring fee.
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="btn-solid w-full !py-4 text-xs font-mono justify-center"
            >
              {isProcessing ? 'Authorizing Payment...' : `Complete Order — $${template.price}`}
            </button>

            <div className="flex justify-center items-center gap-2 text-[10px] font-mono text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-bronze" />
              <span>30-Day Money-Back Guarantee • Unlimited Commercial License</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
