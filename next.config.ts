import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
];

const nextConfig: NextConfig = {
  // Produces .next/standalone: a minimal Node server used by the Docker image.
  output: 'standalone',
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 80],
    // Optimised images are re-checked every 4 hours, so a replaced photo (same name) shows up the same day.
    minimumCacheTTL: 60 * 60 * 4,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        // Photos, videos and logo files: browsers keep them for a day, then re-check in the background.
        source: '/:dir(media|brand)/:file*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
};

export default nextConfig;
