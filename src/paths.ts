// Path helpers for a game served under a basePath on the hub. Next's <Link>, router.push and
// redirect() add the basePath on their own; raw fetch() URLs and plain <a href> don't, so those
// go through withBasePath(). Each game exposes its basePath as NEXT_PUBLIC_BASE_PATH (set in
// its next.config `env`), so this works in client and server code alike.

export function basePath(): string {
  return process.env.NEXT_PUBLIC_BASE_PATH ?? '';
}

/** "/api/x" -> "/f1/api/x" inside the f1 game; unchanged in the hub. */
export function withBasePath(path: string): string {
  return `${basePath()}${path}`;
}

/**
 * Root-relative link to the hub's login, for <a href> and window.location (neither adds a
 * basePath). `returnTo` is a path within the current game, e.g. "/participants".
 */
export function loginHref(returnTo = '/'): string {
  return `/auth/login?returnTo=${encodeURIComponent(withBasePath(returnTo))}`;
}

export const LOGOUT_HREF = '/auth/logout';

/**
 * Absolute hub login URL, for server-side redirect(): a root-relative path there would get the
 * game's basePath prepended (landing on /f1/auth/login). APP_BASE_URL is the hub's address.
 */
export function loginUrl(returnTo = '/'): string {
  const hub = process.env.APP_BASE_URL;
  if (!hub) throw new Error('APP_BASE_URL (the hub address) is not set');
  return new URL(loginHref(returnTo), hub).toString();
}
