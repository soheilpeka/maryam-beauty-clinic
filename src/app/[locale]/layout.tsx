import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CartProvider } from "@/components/store/cart-context";
import { BUSINESS, HOURS } from "@/lib/content/business";
import { publicServices } from "@/lib/public-content";
import { ScrollReveal } from "@/components/scroll-reveal";
import { GoogleAnalytics } from "@/components/google-analytics";
import "../globals.css";
import "../site-motion.css";

// Navigation reads owner-managed content and must not be frozen at build time.
export const dynamic = "force-dynamic";
export const viewport: Viewport = { colorScheme: "light", themeColor: "#ffffff" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const base = process.env.NEXT_PUBLIC_BASE_URL || "https://maryamcbeaute.ca";
  const title = locale === "fr" ? "Salon de beauté à Brossard | Maryam C Beauté" : "Beauty Salon in Brossard | Maryam C Beauté";
  const description = locale === "fr"
    ? "Coiffure, maquillage et soins esthétiques chez Maryam C Beauté à Brossard, Québec."
    : "Hair, makeup and aesthetic services at Maryam C Beauté in Brossard, Québec.";
  return {
    title,
    description,
    metadataBase: new URL(base),
    openGraph: {
      title,
      description,
      siteName: "Maryam C Beauté",
      locale: locale === "fr" ? "fr_CA" : "en_CA",
      type: "website",
      images: [{ url: "/preview/hero-trends-2026.png", alt: "Maryam C Beauté" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const [messages, tNav] = await Promise.all([
    getMessages(),
    getTranslations({ locale, namespace: "Nav" }),
  ]);
  const base = (process.env.NEXT_PUBLIC_BASE_URL || "https://maryamcbeaute.ca").replace(/\/$/, "");
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${base}/#business`,
    name: BUSINESS.name,
    url: base,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    image: `${base}/preview/hero-trends-2026.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      postalCode: BUSINESS.postalCode,
      addressCountry: BUSINESS.country,
    },
    sameAs: BUSINESS.social.map((item) => item.href),
    hasMap: BUSINESS.mapsHref,
    openingHours: HOURS.filter((row) => row.open !== "Closed").map((row) => `${row.en.slice(0, 2)}${row.en.includes("–") ? `-${row.en.split("–")[1].slice(0, 2)}` : ""} ${row.open.replace("–", "-")}`),
    areaServed: BUSINESS.serviceAreas,
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <NextIntlClientProvider messages={messages}>
          <CartProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
            >
              {tNav("skipToContent")}
            </a>
            <SiteHeader services={await publicServices(locale === "fr" ? "fr" : "en")} />
            <main id="main" className="min-h-[calc(100dvh-6rem)]">
              {children}
            </main>
            <SiteFooter />
            <GoogleAnalytics locale={locale === "fr" ? "fr" : "en"} />
            <ScrollReveal />
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
