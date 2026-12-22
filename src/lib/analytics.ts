export type AnalyticsEventName =
  | 'hero_explore_work'
  | 'hero_contact_click'
  | 'service_view'
  | 'case_study_view'
  | 'product_view'
  | 'product_demo_request'
  | 'consultation_request'
  | 'contact_form_start'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'whatsapp_click'
  | 'telephone_click'
  | 'email_click'
  | 'brochure_download';

interface ConsentState {
  necessary?: boolean;
  analytics?: boolean;
}

function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem('cookie-consent');
    if (!raw) return false;
    const parsed = JSON.parse(raw) as ConsentState;
    return Boolean(parsed.analytics);
  } catch {
    return false;
  }
}

/**
 * Consent-aware event tracker. Never forwards PII, form contents, or incident details.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (!hasAnalyticsConsent()) return;

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  };

  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params || {});
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event: eventName, ...(params || {}) });
  }
}
