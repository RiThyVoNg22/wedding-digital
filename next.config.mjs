const cacheHeaders = [
  {
    key: 'Cache-Control',
    value: 'public, max-age=604800, stale-while-revalidate=86400',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Render's free instance is too slow to resize every photo on first view.
    unoptimized: true,
  },
  async headers() {
    return [
      { source: '/photos/:path*', headers: cacheHeaders },
      { source: '/theme/:path*', headers: cacheHeaders },
      { source: '/video/:path*', headers: cacheHeaders },
      { source: '/audio/:path*', headers: cacheHeaders },
    ];
  },
};

export default nextConfig;
