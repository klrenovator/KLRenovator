// ─────────────────────────────────────────────────────────────────────────
// GA4 conversion events.
//
// Audit finding: GA4 (G-5V6TDZ48W0) and Microsoft Clarity were both loaded,
// but the codebase contained ZERO `gtag('event', ...)` calls. Every lead
// action — WhatsApp click, phone click, booking submit, quote form submit,
// calculator use — was completely untracked, so there was no way to tell
// which installation page actually produced business.
//
// These helpers are safe to call from anywhere: they no-op during SSR and
// when the gtag script has been blocked.
//
// Canonical GA4 event names:
//   • click_whatsapp — WhatsApp CTA click (contact intent, not a confirmed lead)
//   • click_phone    — tel: link click (contact intent, not a completed call)
//   • generate_lead  — successful booking or quote/contact form submission
//
// Each real interaction emits ONE event per action. Legacy aliases were
// previously fired in parallel and inflated event counts when combined; they
// have been retired in new code. Existing historical GA4 data is unchanged.
// ─────────────────────────────────────────────────────────────────────────

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: GtagParams) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: GtagParams = {}) {
  if (typeof window === "undefined") return;
  try {
    window.gtag?.("event", name, {
      // Always include the page so events can be attributed to the exact
      // installation landing that produced them.
      page_path: window.location.pathname,
      ...params,
    });
  } catch {
    // Analytics must never break the UI.
  }
}

/** WhatsApp CTA click — the site's primary conversion. */
export function trackWhatsAppClick(context: string, extra: GtagParams = {}) {
  trackEvent("click_whatsapp", { event_category: "lead_intent", context, ...extra });
}

/** Phone / tel: link click. */
export function trackCallClick(context: string, extra: GtagParams = {}) {
  trackEvent("click_phone", { event_category: "lead_intent", context, ...extra });
}

/** Booking form successfully submitted (/book) — one qualified lead event. */
export function trackBookingSubmit(params: GtagParams = {}) {
  trackEvent("generate_lead", { event_category: "lead", lead_type: "booking", ...params });
}

/** Quote/contact form successfully submitted — one qualified lead event. */
export function trackQuoteSubmit(context: string, extra: GtagParams = {}) {
  trackEvent("generate_lead", {
    event_category: "lead",
    lead_type: "quote",
    context,
    ...extra,
  });
}

/** Interactive tool completed (BTU calculator, price calculator, diagnostic). */
export function trackToolUse(tool: string, extra: GtagParams = {}) {
  trackEvent("tool_use", { event_category: "engagement", tool, ...extra });
}
