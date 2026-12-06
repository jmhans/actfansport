import type { NextConfig } from 'next';

// The hub owns the address; each game is its own Vercel project served under a path prefix
// (Next "multi-zones" — see node_modules/next/dist/docs/01-app/02-guides/multi-zones.md).
// Each game's address comes from an env var that every environment sets separately
// (Production -> the game's production deploy, Preview -> its dev/preview deploy, local ->
// localhost). A game with no address set isn't routed, so it can be added one at a time.
//
// Vercel preview deployments are behind Deployment Protection, so a hub preview pointed at a
// game's preview would just get Vercel's login page. Set that game project's "Protection Bypass
// for Automation" secret as <GAME>_ZONE_BYPASS (Preview env only) and it's sent along.
const ZONES: { prefix: string; urlVar: string; bypassVar: string }[] = [
  { prefix: '/f1', urlVar: 'F1_ZONE_URL', bypassVar: 'F1_ZONE_BYPASS' },
  { prefix: '/playoffs', urlVar: 'PLAYOFFS_ZONE_URL', bypassVar: 'PLAYOFFS_ZONE_BYPASS' },
];

const nextConfig: NextConfig = {
  transpilePackages: ['@actfan/shared'],
  async rewrites() {
    return ZONES.flatMap(({ prefix, urlVar, bypassVar }) => {
      const url = process.env[urlVar];
      if (!url) return [];
      const bypass = process.env[bypassVar];
      const query = bypass ? `?x-vercel-protection-bypass=${encodeURIComponent(bypass)}` : '';
      return [
        { source: prefix, destination: `${url}${prefix}${query}` },
        { source: `${prefix}/:path*`, destination: `${url}${prefix}/:path*${query}` },
      ];
    });
  },
};

export default nextConfig;
