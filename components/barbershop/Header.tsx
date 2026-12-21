'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, MapPin, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '@/lib/data';

interface HeaderProps {
  onOpenBooking: () => void;
  isHidden?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking, isHidden = false }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Ultra-Slim iOS Floating Capsule Header */}
      <header
        className={`fixed top-3 sm:top-4 inset-x-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none transition-all duration-300 ${
          isHidden ? 'opacity-0 -translate-y-8 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
      >
        <div
          className={`pointer-events-auto w-full max-w-4xl rounded-full ios-glass-capsule px-3 py-1.5 sm:px-4 sm:py-2 flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'scale-[0.98] shadow-2xl' : 'scale-100'
          }`}
        >
          {/* Left Brand: Silver Laurel Emblem + Apsara Salon */}
          <Link
            href="/"
            onClick={(e) => {
              if (typeof window !== 'undefined' && window.location.pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-2.5 group"
            aria-label="Apsara Salon home"
          >
            {/* Elegant Silver Laurel Wreath Emblem */}
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-white/5 border border-white/10 p-0.5 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-bronze/40 transition-all shadow-md">
              <img
                src="/images/apsara-logo-icon.webp"
                alt="Apsara Salon Emblem"
                width={36}
                height={36}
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
          <nav aria-label="Primary" className="hidden md:flex items-center gap-4 lg:gap-6 font-mono text-[11px]">
            <Link
              href="/services"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              SERVICES
            </Link>
            <Link
              href="/academy"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              ACADEMY
            </Link>
            <Link
              href="/meet-the-artist"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              ARTIST
            </Link>
            <Link
              href="/gallery"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              LOOKBOOK
            </Link>
            <Link
              href="/contact"
              className="text-foreground/75 hover:text-foreground link-underline transition-colors tracking-wider"
            >
              CONTACT
            </Link>
          </nav>

          {/* Right Side: Saloon Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* 1. Saloon Location Pin */}
            <Link
              href="/contact"
              className="ios-glass-btn-circle hidden sm:flex"
              title="Saloon Location & Contact"
              aria-label="Contact & Location"
            >
              <MapPin className="h-3.5 w-3.5 text-white/90" />
            </Link>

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
        <div className="fixed inset-x-4 top-16 sm:top-20 z-50 mx-auto max-w-md !rounded-3xl bg-[#141416]/95 backdrop-blur-2xl border border-white/15 p-5 sm:p-7 space-y-5 animate-in fade-in zoom-in-95 duration-300 shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <img
                src="/images/apsara-logo-icon.webp"
                alt="Apsara Salon Logo"
                width={24}
                height={24}
                className="h-6 w-6 object-contain"
              />
              <span className="eyebrow text-bronze text-[10px]">APSARA SALON MENU</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col space-y-2 font-mono text-xs">
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>ABOUT US (EST. 1970)</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
            <Link
              href="/meet-the-artist"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>MEET THE ARTIST</span>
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
              href="/academy"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>APSARA ACADEMY</span>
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
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-xl hover:bg-white/10 transition-colors flex items-center justify-between"
            >
              <span>CONTACT &amp; DIRECTIONS</span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </Link>
          </div>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="ios-btn-dark-pill w-full justify-center !py-3 text-xs font-bold hover:border-bronze shadow-md group cursor-pointer"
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
