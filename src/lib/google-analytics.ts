const PRODUCTION_ANALYTICS_ID = "G-41KX3ECBFR";

export function analyticsMeasurementId(origin: string, configuredId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID) {
  if (configuredId) return /^G-[A-Z0-9]+$/.test(configuredId) ? configuredId : undefined;
  return origin === "https://maryamcbeaute.ca" || origin === "https://www.maryamcbeaute.ca"
    ? PRODUCTION_ANALYTICS_ID
    : undefined;
}

export function getBrowserAnalyticsId() {
  return analyticsMeasurementId(window.location.origin);
}

export const ANALYTICS_CONSENT_KEY = "maryam-analytics-consent";
export const ANALYTICS_CONSENT_EVENT = "maryam:analytics-consent";
export type AnalyticsConsent = "granted" | "denied";
type AnalyticsEvent = "booking_request" | "contact_request";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsPage(pathname: string) {
  if (/^\/(en|fr)\/store\/(?:cart|checkout|order)(?:\/|$)/.test(pathname)) return false;
  return /^\/(en|fr)(?:\/(?:about|gallery|contact|booking|book-online|pricing-plans\/packages|store|(?:service-page|store)\/[a-z0-9-]+))?\/?$/.test(pathname);
}

export function analyticsLocation(pathname: string, origin: string) {
  return isAnalyticsPage(pathname) ? `${origin}${pathname}` : undefined;
}

export function analyticsLandingLocation(pathname: string, origin: string, search: string) {
  const location = analyticsLocation(pathname, origin);
  if (!location) return undefined;
  const url = new URL(location);
  const query = new URLSearchParams(search);
  const source = query.get("utm_source");
  const medium = query.get("utm_medium");
  const campaign = query.get("utm_campaign");
  if (source && /^(google|facebook|instagram|meta)$/.test(source)) url.searchParams.set("utm_source", source);
  if (medium && /^(cpc|paid_social)$/.test(medium)) url.searchParams.set("utm_medium", medium);
  if (campaign && /^brossard_(brand|salon|hair|skin|meta)$/.test(campaign)) url.searchParams.set("utm_campaign", campaign);
  const clickId = query.get("gclid");
  if (clickId && /^[a-zA-Z0-9_-]{1,250}$/.test(clickId)) url.searchParams.set("gclid", clickId);
  return url.href;
}

export function getAnalyticsConsent(): AnalyticsConsent | null {
  try {
    const saved = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return null;
  }
}

export function saveAnalyticsConsent(choice: AnalyticsConsent) {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, choice);
  } catch {
    return;
  }
  if (choice === "denied") {
    window.gtag?.("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  }
  window.dispatchEvent(new Event(ANALYTICS_CONSENT_EVENT));
}

export function trackAnalyticsEvent(event: AnalyticsEvent) {
  const measurementId = getBrowserAnalyticsId();
  if (!measurementId || getAnalyticsConsent() !== "granted") return;
  const pageLocation = analyticsLocation(window.location.pathname, window.location.origin);
  if (!pageLocation) return;
  window.gtag?.("event", event, { send_to: measurementId, page_location: pageLocation, page_referrer: "" });
}
