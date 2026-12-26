import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["pv-916dd25ca4b7-a37l-05fb5740-d105-4e47-aabf-c4ebecebe6bd.freebuff.site"],
  // The Docker image builds a self-contained server (`next start` and this
  // option are mutually exclusive, so it stays off elsewhere).
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  poweredByHeader: false,
  // Serve the cinematic portfolio at the domain root without changing the URL.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/film/flight.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    return [
      // SEO-safe redirects for the CEOOO case study under its earlier
      // spellings, so an older link never lands on a 404. The canonical
      // slug is "ceooo" (three o's).
      { source: "/projects/ceo-helper", destination: "/projects/ceooo", permanent: true },
      { source: "/projects/ceoooo", destination: "/projects/ceooo", permanent: true },
    ];
  },
};

export default nextConfig;
