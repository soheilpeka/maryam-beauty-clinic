"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getBrowserAnalyticsId, ANALYTICS_CONSENT_EVENT, getAnalyticsConsent, saveAnalyticsConsent,
  analyticsLocation, analyticsLandingLocation, isAnalyticsPage, type AnalyticsConsent,
} from "@/lib/google-analytics";

const copy = {
  en: { title: "Privacy preferences", description: "Allow Google Analytics to measure website visits, advertising performance and appointment requests. Optional measurement starts only with your permission.", accept: "Allow measurement", reject: "Only necessary", settings: "Privacy preferences" },
  fr: { title: "Préférences de confidentialité", description: "Autorisez Google Analytics à mesurer les visites du site, les résultats publicitaires et les demandes de rendez-vous. La mesure facultative commence uniquement avec votre accord.", accept: "Autoriser la mesure", reject: "Essentiels uniquement", settings: "Préférences de confidentialité" },
};

function subscribe(callback: () => void) {
  window.addEventListener(ANALYTICS_CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ANALYTICS_CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// The document origin is constant until the browser loads a new document.
function subscribeToOrigin() {
  return () => {};
}

export function GoogleAnalytics({ locale }: { locale: "en" | "fr" }) {
  const pathname = usePathname();
  const measurementId = useSyncExternalStore(subscribeToOrigin, getBrowserAnalyticsId, () => undefined);
  const consent = useSyncExternalStore(subscribe, getAnalyticsConsent, () => null);
  const [settings, setSettings] = useState(false);
  const lastPage = useRef<string | undefined>(undefined);
  const t = copy[locale];

  useEffect(() => {
    if (!measurementId) return;
    const location = analyticsLocation(pathname, window.location.origin);
    Reflect.set(window, `ga-disable-${measurementId}`, consent !== "granted" || !location);
    if (consent !== "granted" || !location) {
      lastPage.current = undefined;
      return;
    }
    if (!window.gtag) {
      window.dataLayer = window.dataLayer ?? [];
      // Google's tag loader recognizes the command queue's Arguments objects.
      // eslint-disable-next-line prefer-rest-params
      window.gtag = function () { window.dataLayer?.push(arguments); };
      window.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "denied", ad_personalization: "denied" });
      window.gtag("js", new Date());
      window.gtag("config", measurementId, { send_page_view: false, page_location: location, page_referrer: "", allow_google_signals: false, allow_ad_personalization_signals: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script);
    }
    window.gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "denied", ad_personalization: "denied" });
    window.gtag("set", { page_location: location, page_referrer: "" });
    if (lastPage.current !== location) {
      window.gtag("event", "page_view", { send_to: measurementId, page_location: analyticsLandingLocation(pathname, window.location.origin, window.location.search), page_referrer: "" });
      lastPage.current = location;
    }
  }, [consent, measurementId, pathname]);

  if (!measurementId || !isAnalyticsPage(pathname)) return null;

  function choose(choice: AnalyticsConsent) {
    saveAnalyticsConsent(choice);
    setSettings(false);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-3 text-center text-xs text-muted-foreground">
      {consent && !settings && <button type="button" className="underline underline-offset-4" onClick={() => setSettings(true)}>{t.settings}</button>}
      {(!consent || settings) && (
        <section aria-label={t.title} className="fixed inset-x-4 bottom-4 z-[110] mx-auto max-w-lg rounded-2xl border border-border bg-background p-5 text-left text-foreground shadow-xl sm:inset-x-auto sm:right-6">
          <h2 className="font-serif text-lg">{t.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="rounded-full border border-border px-4 py-2 text-sm" onClick={() => choose("denied")}>{t.reject}</button>
            <button type="button" className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground" onClick={() => choose("granted")}>{t.accept}</button>
          </div>
        </section>
      )}
    </div>
  );
}
