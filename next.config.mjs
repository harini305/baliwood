/** @type {import('next').NextConfig} */
const nextConfig = {
  // No Vercel image optimisation: web copies are pre-sized in public/images.
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // Old WordPress routes land on the matching section of the single page.
  async redirects() {
    const r = (source, hash) => ({ source, destination: `/#${hash}`, permanent: true });
    return [
      r('/the-resort', 'resort'),
      r('/accommodations/the-resort', 'villa'),
      r('/accommodations', 'rooms'),
      r('/accommodations/:room', 'rooms'),
      r('/:p(spa|yoga|retreats|occasions)', 'wellness'),
      r('/experiences', 'bingin'),
      r('/:p(contact-us|book-now|exclusive-offers-and-packages)', 'stay'),
      { source: '/news', destination: '/', permanent: true },
      { source: '/were-open-baliwood-bingin-is-now-welcoming-guests', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
