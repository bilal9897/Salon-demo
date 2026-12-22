import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Scissors, MapPin, Phone } from 'lucide-react';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { BUSINESS_ENTITY } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Page Not Found | Apsara Salon Unisex & Academy, Faridabad',
  description:
    'The page you are looking for could not be found. Explore hair services, pre-bridal packages, academy courses, and contact details at Apsara Salon Unisex & Academy.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-foreground relative flex flex-col justify-center px-4 sm:px-8 py-16 selection:bg-accent selection:text-background">
      <AuraBackground />
      <div className="relative z-10 max-w-2xl mx-auto w-full rounded-3xl border border-white/10 bg-[#141417]/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/15 font-mono text-[10px] uppercase tracking-[0.25em] text-bronze">
          <Scissors className="h-3 w-3 text-bronze" />
          <span>404 • ROUTE NOT FOUND</span>
        </div>

        <h1 className="display text-5xl sm:text-7xl text-foreground leading-[0.9]">
          Page Not Found.
        </h1>

        <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-md mx-auto leading-relaxed">
          The page you requested has moved or does not exist. Explore our official studio rate card, lookbook reels, academy admissions, or visit us in NIT 5, Faridabad.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
          <Link
            href="/"
            className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-bronze transition-colors flex items-center justify-between text-xs font-mono uppercase tracking-wider"
          >
            <span>Return to Home</span>
            <ArrowLeft className="h-3.5 w-3.5 text-bronze" />
          </Link>
          <Link
            href="/services"
            className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-bronze transition-colors flex items-center justify-between text-xs font-mono uppercase tracking-wider"
          >
            <span>Services &amp; Pricing</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze" />
          </Link>
          <Link
            href="/academy"
            className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-bronze transition-colors flex items-center justify-between text-xs font-mono uppercase tracking-wider"
          >
            <span>Hair &amp; Beauty Academy</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze" />
          </Link>
          <Link
            href="/contact"
            className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-bronze transition-colors flex items-center justify-between text-xs font-mono uppercase tracking-wider"
          >
            <span>Studio Contact &amp; Map</span>
            <ArrowRight className="h-3.5 w-3.5 text-bronze" />
          </Link>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2.5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-bronze" />
              <span>{BUSINESS_ENTITY.shortAddress}</span>
            </span>
            <a
              href={BUSINESS_ENTITY.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-bronze" />
              <span>{BUSINESS_ENTITY.phone}</span>
            </a>
          </div>
          <p className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono text-neutral-400">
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
      </div>
    </main>
  );
}
