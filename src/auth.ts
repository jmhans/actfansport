import { Auth0Client, filterDefaultIdTokenClaims } from '@auth0/nextjs-auth0/server';
import { ROLE_NAMESPACES } from './roles';

type Auth0Options = NonNullable<ConstructorParameters<typeof Auth0Client>[0]>;

/**
 * The Auth0 client every app (hub and games) uses, so all of them read and write the one shared
 * session cookie identically. AUTH0_SECRET must be the same in every app for that to work.
 *
 * Defining beforeSessionSaved disables the SDK's default claim filtering, so session.user would
 * otherwise carry every ID token claim and bloat the cookie (431 errors). Re-apply the default
 * filter and keep only the role claims, for every game's namespace. No app calls getAccessToken
 * or an Auth0-protected API, so the access/refresh tokens are dropped too; the ID token stays
 * (used as id_token_hint on logout).
 */
export function createAuth0Client(options: Omit<Auth0Options, 'beforeSessionSaved'> = {}) {
  return new Auth0Client({
    ...options,
    beforeSessionSaved: async (session) => {
      const claims = session.user as Record<string, unknown>;
      const user = filterDefaultIdTokenClaims(claims) as Record<string, unknown>;
      for (const namespace of ROLE_NAMESPACES) {
        const key = `${namespace}/roles`;
        if (claims[key]) user[key] = claims[key];
      }
      const { idToken, expiresAt } = session.tokenSet;
      return {
        ...session,
        user: { ...user, sub: session.user.sub },
        tokenSet: { accessToken: '', idToken, expiresAt },
      };
    },
  });
}
