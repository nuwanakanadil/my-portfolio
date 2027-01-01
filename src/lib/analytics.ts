/**
 * Privacy-conscious, zero-cost conversion & event tracking layer.
 * - Never sends personal form data (name, email, phone, message).
 * - Uses opt-in free analytics providers (Plausible / Umami) when configured,
 *   otherwise runs cleanly as a no-op without throwing or requiring paid services.
 */

export type PortfolioEventName =
  | 'project_view'
  | 'live_demo_click'
  | 'github_click'
  | 'fiverr_profile_click'
  | 'fiverr_gig_click'
  | 'contact_form_start'
  | 'contact_form_submit_success'
  | 'resume_download'
  | 'estimator_used'
  | 'service_page_view';

export type SafeEventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: SafeEventProps }) => void;
    umami?: { track: (eventName: string, props?: SafeEventProps) => void };
  }
}

export function trackEvent(eventName: PortfolioEventName, props?: SafeEventProps): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, props ? { props } : undefined);
      return;
    }
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(eventName, props);
    }
  } catch {
    // Analytics must never interrupt user interactions.
  }
}
