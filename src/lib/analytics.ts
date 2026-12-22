export type AnalyticsEventName =
  | 'hero_primary_cta_clicked'
  | 'hero_secondary_cta_clicked'
  | 'hero_explore_work'
  | 'hero_contact_click'
  | 'hero_talk_to_team'
  | 'service_enquiry_clicked'
  | 'project_view'
  | 'service_view'
  | 'case_study_view'
  | 'product_view'
  | 'product_demo_request'
  | 'erp_demo_click'
  | 'erp_demo_start'
  | 'erp_demo_success'
  | 'shielddesk_early_access_click'
  | 'shielddesk_early_access_start'
  | 'shielddesk_early_access_success'
  | 'consultation_request'
  | 'contact_form_start'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'whatsapp_click'
  | 'telephone_click'
  | 'email_click'
  | 'language_changed'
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
