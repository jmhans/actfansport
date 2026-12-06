import { GAMES, getGame, type GameId } from './games';

// One session serves every game, so it carries every game's role claims. Kept in sync with the
// Auth0 Action's namespaces; amp-pickem's roles were historically also written under the
// playoff-fantasy namespace, which is covered because that namespace is listed anyway.
export const ROLE_NAMESPACES = [...new Set(GAMES.map((g) => g.roleNamespace))];

type Claims = Record<string, unknown> | undefined | null;

/** Every role on the user, across all games' namespaces. */
export function rolesOf(user: Claims): string[] {
  if (!user) return [];
  return ROLE_NAMESPACES.flatMap((ns) => {
    const roles = user[`${ns}/roles`];
    return Array.isArray(roles) ? roles.filter((r): r is string => typeof r === 'string') : [];
  });
}

export function hasRole(user: Claims, role: string): boolean {
  return rolesOf(user).includes(role);
}

/** Admin of one specific game — admins are per game, never global. */
export function isGameAdmin(user: Claims, game: GameId): boolean {
  const roles = rolesOf(user);
  return getGame(game).adminRoles.some((r) => roles.includes(r));
}
