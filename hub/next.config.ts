import type { NextConfig } from 'next';

// The hub owns the address; each game is its own Vercel project served under a path prefix
// (Next "multi-zones" — see node_modules/next/dist/docs/01-app/02-guides/multi-zones.md).
// Each game's address comes from an env var that every environment sets separately
// (Production -> the game's production deploy, Preview -> its dev/preview deploy, local ->
// localhost). A game with no address set isn't routed, so it can be added one at a time.
const ZONES: { prefix: string; urlVar: string }[] = [
  { prefix: '/f1', urlVar: 'F1_ZONE_URL' },
  { prefix: '/playoffs', urlVar: 'PLAYOFFS_ZONE_URL' },
];

const nextConfig: NextConfig = {
  transpilePackages: ['@actfan/shared'],
  async rewrites() {
    return ZONES.flatMap(({ prefix, urlVar }) => {
      const url = process.env[urlVar];
      if (!url) return [];
      return [
        { source: prefix, destination: `${url}${prefix}` },
        { source: `${prefix}/:path*`, destination: `${url}${prefix}/:path*` },
      ];
    });
  },
};

export default nextConfig;
