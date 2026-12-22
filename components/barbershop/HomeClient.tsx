'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Header } from '@/components/barbershop/Header';
import { ScrollHeroVideo } from '@/components/barbershop/ScrollHeroVideo';
import { MarqueeTicker } from '@/components/barbershop/MarqueeTicker';
import { CraftSection } from '@/components/barbershop/CraftSection';
import { ServicesSection } from '@/components/barbershop/ServicesSection';
import { Footer } from '@/components/barbershop/Footer';
import { FloatingBottomBar } from '@/components/barbershop/FloatingBottomBar';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';

const MeetArtistSection = dynamic(
  () => import('@/components/barbershop/MeetArtistSection').then((m) => m.MeetArtistSection)
);

const WhyChooseUsSection = dynamic(
  () => import('@/components/barbershop/WhyChooseUsSection').then((m) => m.WhyChooseUsSection)
);

const GallerySection = dynamic(
  () => import('@/components/barbershop/GallerySection').then((m) => m.GallerySection)
);

const ReviewsSection = dynamic(
  () => import('@/components/barbershop/ReviewsSection').then((m) => m.ReviewsSection)
);

const GoogleReviewModal = dynamic(
  () => import('@/components/barbershop/GoogleReviewModal').then((m) => m.GoogleReviewModal),
  { ssr: false }
);

const BookingModal = dynamic(
  () => import('@/components/barbershop/BookingModal').then((m) => m.BookingModal),
  { ssr: false }
);

export default function HomeClient() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [isInHero, setIsInHero] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const isAnyModalOpen = isMediaModalOpen || isBookingOpen || isReviewOpen;

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <main id="top" className="relative min-h-screen bg-background text-foreground">
      <AuraBackground />
      <Header
        onOpenBooking={handleOpenBooking}
        isHidden={isAnyModalOpen}
      />

      {/* Cinematic Hero Video Scrub Section */}
      <ScrollHeroVideo
        onOpenBooking={handleOpenBooking}
        onHeroActiveChange={setIsInHero}
      />

      {/* Ticker Tape */}
      <MarqueeTicker />

      {/* About Us & Three-Generation Legacy (Est. 1970) */}
      <CraftSection onOpenBooking={handleOpenBooking} />

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 650px' }}>
        {/* Categorized Services with Left-Swipe Carousel & Pricing */}
        <ServicesSection onSelectService={handleSelectService} />
      </div>

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 650px' }}>
        {/* Meet Our Professional Hair Artist */}
        <MeetArtistSection />
      </div>

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 550px' }}>
        {/* Why Choose Apsara */}
        <WhyChooseUsSection />
      </div>

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
        {/* Visual Proof / Gallery */}
        <GallerySection
          onOpenBooking={handleOpenBooking}
          onModalStateChange={setIsMediaModalOpen}
        />
      </div>

      <div style={{ contentVisibility: 'auto', containIntrinsicSize: '0 320px' }}>
        {/* Real Client Feedback via Verified Google Profile */}
        <ReviewsSection />
      </div>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Modern iOS Floating Dual Bottom Action Bar: Shown ONLY in Hero */}
      <FloatingBottomBar
        onOpenBooking={handleOpenBooking}
        isVisible={isInHero && !isAnyModalOpen}
      />

      {/* Google Reviews Pop Button: Pops in AFTER Hero and hides during any modal */}
      <GoogleReviewButton
        isVisible={!isInHero && !isAnyModalOpen}
        onClick={() => setIsReviewOpen(true)}
      />

      {/* Interactive Google Review Modal (lazy-loaded on open) */}
      {isReviewOpen && (
        <GoogleReviewModal
          isOpen={isReviewOpen}
          onClose={() => setIsReviewOpen(false)}
          onOpenBooking={handleOpenBooking}
        />
      )}

      {/* Interactive Booking Wizard Modal (lazy-loaded on open) */}
      {isBookingOpen && (
        <BookingModal
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          initialServiceId={selectedServiceId}
        />
      )}
    </main>
  );
}
