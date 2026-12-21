'use client';

import { ANALYTICS_CONFIG } from './site-config';

export type AnalyticsEventName =
  | 'whatsapp_booking_click'
  | 'phone_call_click'
  | 'directions_click'
  | 'academy_enquiry_click'
  | 'booking_modal_submit'
  | 'service_page_engagement'
  | 'google_review_click';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Emits a GA4 conversion or engagement event when NEXT_PUBLIC_GA_ID is configured.
 * Safely no-ops when gtag is not initialized so unconfigured environments stay error-free.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (!ANALYTICS_CONFIG.gaMeasurementId) return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params || {});
  }
}
