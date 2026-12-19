// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.hoisted(() => { process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID = "G-TEST123"; });
vi.mock("next/navigation", () => ({ usePathname: () => "/en" }));

import { GoogleAnalytics } from "@/components/google-analytics";
import { ANALYTICS_CONSENT_KEY, trackAnalyticsEvent } from "@/lib/google-analytics";

function commands() {
  return window.dataLayer?.map((entry) => Array.from(entry as ArrayLike<unknown>)) ?? [];
}

afterEach(() => {
  window.localStorage.clear();
  delete window.gtag;
  delete window.dataLayer;
  document.querySelectorAll('script[src*="googletagmanager.com"]').forEach((script) => script.remove());
});

describe("optional analytics measurement", () => {
  it("loads no Google tag until consent and sends only generic successful request events", () => {
    render(<GoogleAnalytics locale="en" />);
    expect(document.querySelector('script[src*="googletagmanager.com"]')).toBeNull();
    expect(window.gtag).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Allow measurement" }));
    expect(window.localStorage.getItem(ANALYTICS_CONSENT_KEY)).toBe("granted");
    expect(document.querySelector('script[src*="googletagmanager.com"]')).not.toBeNull();
    expect(commands()).toContainEqual(["event", "page_view", expect.objectContaining({ send_to: "G-TEST123" })]);
    window.history.replaceState({}, "", "/en/booking?token=private");
    trackAnalyticsEvent("booking_request");
    expect(commands()).toContainEqual(["event", "booking_request", { send_to: "G-TEST123", page_location: `${window.location.origin}/en/booking`, page_referrer: "" }]);
    fireEvent.click(screen.getByRole("button", { name: "Privacy preferences" }));
    fireEvent.click(screen.getByRole("button", { name: "Only necessary" }));
    expect(window.localStorage.getItem(ANALYTICS_CONSENT_KEY)).toBe("denied");
    const count = commands().length;
    trackAnalyticsEvent("contact_request");
    expect(commands()).toHaveLength(count);
  });
});
