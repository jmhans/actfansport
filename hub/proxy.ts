import { auth0 } from './app/lib/auth0';

// The hub is the only app that runs login/callback/logout (/auth/*). Game paths are skipped:
// those requests are rewritten to the game, which keeps the shared session fresh itself.
export async function proxy(request: Request) {
  return await auth0.middleware(request);
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|f1|playoffs|pickem).*)',
  ],
};
