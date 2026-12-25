// Lightweight CTA & interaction tracking hook.
// Swap console.debug for your preferred analytics provider (e.g. Plausible, PostHog, GA4).
export function trackCTA(event: string, metadata?: Record<string, string>) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('rijan:cta', { detail: { event, metadata } }));
  }
  if (import.meta.env.DEV) {
    console.debug('[CTA]', event, metadata ?? {});
  }
}
