// Every game on actfansports. Whether a game is served under the hub's address yet varies by
// environment (local and previews move first, production at launch), so it's not hard-coded:
// each app lists the games on the hub in NEXT_PUBLIC_GAMES_ON_HUB, e.g. "f1,playoffs". Games not
// listed link to their own `legacyUrl`.

export type GameId = 'playoffs' | 'f1' | 'pickem';

export interface Game {
  id: GameId;
  name: string;
  path: `/${string}`;          // its basePath under the hub
  legacyUrl: string;           // its own Vercel address
  roleNamespace: string;       // claim namespace the Auth0 Action writes this game's roles under
  adminRoles: string[];
  commissioners: string[];     // shown on the hub's game cards
}

export const GAMES: Game[] = [
  {
    id: 'playoffs',
    name: 'Playoff Fantasy',
    path: '/playoffs',
    legacyUrl: 'https://fantasyplayofffootball.vercel.app',
    roleNamespace: 'https://fantasyplayofffootball.vercel.app',
    adminRoles: ['fpf_admin'],
    commissioners: ['John Bullock'],
  },
  {
    id: 'f1',
    name: 'AMP F1',
    path: '/f1',
    legacyUrl: 'https://ampf1.vercel.app',
    // ampf1 shares playoff-fantasy's namespace; its admins are told apart by role name.
    roleNamespace: 'https://fantasyplayofffootball.vercel.app',
    adminRoles: ['ampf1_admin'],
    commissioners: ['Lucas Honold', 'Rachel Theis'],
  },
  {
    id: 'pickem',
    name: "AMP Pick'em",
    path: '/pickem',
    legacyUrl: 'https://amp-pickem.vercel.app',
    roleNamespace: 'https://amp-pickem.vercel.app',
    adminRoles: ['pickem_admin'],
    commissioners: ['Michael Shoup'],
  },
];

export function getGame(id: GameId): Game {
  const game = GAMES.find((g) => g.id === id);
  if (!game) throw new Error(`Unknown game: ${id}`);
  return game;
}

/** Whether this environment serves the game under the hub (NEXT_PUBLIC_GAMES_ON_HUB). */
export function isOnHub(game: Game): boolean {
  const ids = (process.env.NEXT_PUBLIC_GAMES_ON_HUB ?? '').split(',').map((s) => s.trim());
  return ids.includes(game.id);
}

/** Where to send someone for a game: its hub path once it's on the hub, else its own address. */
export function gameHref(game: Game): string {
  return isOnHub(game) ? game.path : game.legacyUrl;
}
