import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next.js 16 allows only 75 by default; 90 keeps the home banner lettering crisp.
    qualities: [75, 90],
  },
  async rewrites() {
    return [
      // Unlisted static case study. Served from public/case-studies without showing .html.
      {
        source: "/case-studies/wealth-integration-assessment",
        destination: "/case-studies/wealth-integration-assessment.html",
      },
    ];
  },
};

export default nextConfig;
