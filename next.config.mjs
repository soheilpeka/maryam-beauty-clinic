import createNextIntlPlugin from "next-intl/plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async rewrites() {
    // Keep existing CMS records and shared links working.
    return [
      { source: "/example-pics/hair-look-1.png", destination: "/media/salon/img_5888.webp" },
      { source: "/preview/hero-trends-2026.png", destination: "/media/salon/salon.webp" },
      { source: "/preview/salon-generated.png", destination: "/media/salon/salon.webp" },
    ];
  },
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
