'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ArrowUpRight, MapPin, Scissors, ArrowRight, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/data';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Ultra-Slim iOS Floating Capsule Header */}
      <header className="fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300">
        <div
          className={`pointer-events-auto w-full max-w-4xl rounded-full ios-glass-capsule px-3 py-1.5 sm:px-4 sm:py-2 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'scale-[0.98] shadow-2xl' : 'scale-100'
          }`}
        >
          {/* Left Brand: Silver Laurel Emblem + Apsara Salon */}
          <Link href="#top" className="flex items-center gap-2.5 group" aria-label="Apsara Salon home">
            {/* Elegant Silver Laurel Wreath Emblem */}
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/5 border border-white/10 p-0.5 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-bronze/40 transition-all shadow-md">
              <img
                src="/images/apsara-logo-icon.webp"
                alt="Apsara Salon Emblem"
                className="h-full w-full object-contain filter drop-shadow-[0_2px_8px_rgba(255,255,255,0.15)]"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel font-bold text-xs sm:text-sm tracking-[0.2em] text-white uppercase group-hover:text-[#d4d8de] transition-colors leading-tight">
                APSARA SALON
              </span>
              <span className="hidden sm:inline-block font-mono text-[7.5px] tracking-[0.24em] text-neutral-400 uppercase -mt-0.5">
                {BRAND_CONFIG.descriptor}
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (Hidden on small screens) */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-7 font-mono text-[11px]">
            <Link
              href="#club"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              ABOUT
            </Link>
            <Link
              href="/services"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              SERVICES
            </Link>
            <Link
              href="#barbers"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              STYLISTS
            </Link>
            <Link
              href="/gallery"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              LOOKBOOK
            </Link>
            <Link
              href="/templates?p=north-blade"
              className="text-bronze hover:text-foreground transition-colors tracking-wider flex items-center gap-1 font-semibold"
            >
              <span>TEMPLATES</span>
              <ArrowUpRight className="h-2.5 w-2.5" />
            </Link>
          </nav>

          {/* Right Side: Saloon Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Saloon Direct Call Button (Transparent Blurry Glass) */}
            <a
              href={`tel:${BRAND_CONFIG.phone}`}
              className="h-8 px-2.5 sm:px-3 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 backdrop-blur-xl text-white font-sans text-xs font-semibold tracking-wide shadow-md flex items-center gap-1.5 transition-all duration-200"
              title={`Call Apsara Salon ${BRAND_CONFIG.phone}`}
              aria-label={`Call Apsara Salon ${BRAND_CONFIG.phone}`}
            >
              <Phone className="h-3 w-3 text-bronze shrink-0" />
              <span>Call</span>
            </a>

            {/* 1. Saloon Location Pin */}
            <a
              href="#contact"
              className="ios-glass-btn-circle hidden sm:flex"
              title="Saloon Location & Studio"
              aria-label="Location"
            >
              <MapPin className="h-3.5 w-3.5 text-white/90" />
            </a>

            {/* 2. Saloon Instagram / Lookbook */}
            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="ios-glass-btn-circle"
              title="Instagram Lookbook"
              aria-label="Instagram"
            >
              <svg className="h-3.5 w-3.5 fill-none stroke-current stroke-2 text-white/90" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
              </svg>
            </a>

            {/* 3. Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="ios-glass-btn-circle"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-3.5 w-3.5 text-white" /> : <Menu className="h-3.5 w-3.5 text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* iOS-Style Glass Dropdown Menu Sheet */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-4 top-16 sm:top-20 z-50 mx-auto max-w-md rounded-3xl ios-glass-capsule p-5 sm:p-7 space-y-5 animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <img
                src="/images/apsara-logo-icon.webp"
                alt="Apsara Salon Logo"
                className="h-6 w-6 object-contain"
              />
              <span className="eyebrow text-bronze text-[10px]">APSARA SALON MENU</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col space-y-2 font-mono text-xs">
            <Link
              href="#club"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>THE STUDIO PHILOSOPHY</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>SERVICES &amp; PRICE LIST</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
            <Link
              href="#barbers"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>MASTER STYLISTS</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>HAIR &amp; BEAUTY LOOKBOOK</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
            <Link
              href="/templates?p=north-blade"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-bronze font-bold transition-colors flex items-center justify-between"
            >
              <span>TEMPLATES CATALOG</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-bronze" />
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10 space-y-2">
            <a
              href={`tel:${BRAND_CONFIG.phone}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full justify-center !py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-xl text-xs font-semibold text-white flex items-center gap-2 shadow-sm transition-all"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" />
              <span>Call Salon ({BRAND_CONFIG.phone})</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold hover:border-bronze shadow-md group"
            >
              <span>Book Appointment at Apsara</span>
              <ArrowRight className="h-3.5 w-3.5 text-bronze transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
