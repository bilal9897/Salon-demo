'use client';

import React, { useState } from 'react';
import { AuraBackground } from '@/components/barbershop/AuraBackground';
import { Header } from '@/components/barbershop/Header';
import { ScrollHeroVideo } from '@/components/barbershop/ScrollHeroVideo';
import { MarqueeTicker } from '@/components/barbershop/MarqueeTicker';
import { CraftSection } from '@/components/barbershop/CraftSection';
import { ServicesSection } from '@/components/barbershop/ServicesSection';
import { BarbersSection } from '@/components/barbershop/BarbersSection';
import { ReviewsSection } from '@/components/barbershop/ReviewsSection';
import { GallerySection } from '@/components/barbershop/GallerySection';
import { FloatingBottomBar } from '@/components/barbershop/FloatingBottomBar';
import { GoogleReviewButton } from '@/components/barbershop/GoogleReviewButton';
import { GoogleReviewModal } from '@/components/barbershop/GoogleReviewModal';
import { BookingModal } from '@/components/barbershop/BookingModal';
import { Footer } from '@/components/barbershop/Footer';

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [isInHero, setIsInHero] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedBarberId, setSelectedBarberId] = useState<string | null>(null);

  const isAnyModalOpen = isMediaModalOpen || isBookingOpen || isReviewOpen;

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleSelectBarber = (barberId: string) => {
    setSelectedBarberId(barberId);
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

      {/* The Club / Craft Philosophy */}
      <CraftSection onOpenBooking={handleOpenBooking} />

      {/* Categorized Services with Left-Swipe Carousel & Pricing */}
      <ServicesSection onSelectService={handleSelectService} />

      {/* Master Barbers & Direct Chair Booking */}
      <BarbersSection onSelectBarber={handleSelectBarber} />

      {/* Visual Proof / Gallery */}
      <GallerySection
        onOpenBooking={handleOpenBooking}
        onModalStateChange={setIsMediaModalOpen}
      />

      {/* Real Auto-Rotating Client Reviews - Directly before Footer */}
      <ReviewsSection />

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

      {/* Interactive Google Review Modal */}
      <GoogleReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Interactive Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialServiceId={selectedServiceId}
        initialBarberId={selectedBarberId}
      />
    </main>
  );
}
