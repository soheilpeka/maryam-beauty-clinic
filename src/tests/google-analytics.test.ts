import { describe, expect, it } from "vitest";
import { analyticsLandingLocation, analyticsLocation, analyticsMeasurementId, isAnalyticsPage } from "@/lib/google-analytics";

const origin = "https://maryamcbeaute.ca";

describe("analytics measurement ID", () => {
  it("uses the salon's production property only on its HTTPS domains by default", () => {
    expect(analyticsMeasurementId(origin, "")).toBe("G-41KX3ECBFR");
    expect(analyticsMeasurementId("https://www.maryamcbeaute.ca", "")).toBe("G-41KX3ECBFR");
    expect(analyticsMeasurementId("http://localhost:3000", "")).toBeUndefined();
    expect(analyticsMeasurementId("https://preview.example.com", "")).toBeUndefined();
    expect(analyticsMeasurementId("https://maryamcbeaute.ca.example.com", "")).toBeUndefined();
  });

  it("allows an explicitly configured property for testing or future changes", () => {
    expect(analyticsMeasurementId("http://localhost:3000", "G-TEST123")).toBe("G-TEST123");
    expect(analyticsMeasurementId(origin, "invalid")).toBeUndefined();
  });
});

describe("public analytics locations", () => {
  it.each(["/en", "/fr/booking", "/en/contact", "/fr/service-page/haircuts", "/en/store/shampoo"])("allows public page %s", (path) => {
    expect(isAnalyticsPage(path)).toBe(true);
    expect(analyticsLocation(path, origin)).toBe(`${origin}${path}`);
  });

  it.each(["/en/admin", "/fr/admin/customers", "/en/booking/private-ref", "/en/store/cart", "/fr/store/checkout", "/fr/store/order", "/en/store/order/private-ref", "/api/contact", "/en/pricing-plans/packages/preview"])("rejects private or non-public page %s", (path) => {
    expect(isAnalyticsPage(path)).toBe(false);
    expect(analyticsLocation(path, origin)).toBeUndefined();
  });

  it("keeps controlled advertising attribution and drops sensitive or unrelated query parameters", () => {
    const url = analyticsLandingLocation("/en", origin, "?utm_source=google&utm_medium=cpc&utm_campaign=brossard_salon&gclid=ad-click_123&email=private%40example.com&token=secret");
    expect(url).toBe(`${origin}/en?utm_source=google&utm_medium=cpc&utm_campaign=brossard_salon&gclid=ad-click_123`);
    expect(analyticsLandingLocation("/en", origin, "?utm_source=private%40example.com&utm_campaign=unknown")).toBe(`${origin}/en`);
  });
});
