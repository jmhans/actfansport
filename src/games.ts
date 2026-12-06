// Every game on actfansports. `onHub` flips to true (in a new package release) once a game is
// served under the hub's address at `path`; until then the switcher links to `legacyUrl`.

export type GameId = 'playoffs' | 'f1' | 'pickem';

export interface Game {
  id: GameId;
  name: string;
  path: `/${string}`;          // its basePath under the hub
  legacyUrl: string;           // its own Vercel address
  onHub: boolean;
  roleNamespace: string;       // claim namespace the Auth0 Action writes this game's roles under
  adminRoles: string[];
  accent: string;              // header/dashboard accent colour
}

export const GAMES: Game[] = [
  {
    id: 'playoffs',
    name: 'Playoff Fantasy',
    path: '/playoffs',
    legacyUrl: 'https://fantasyplayofffootball.vercel.app',
    onHub: false,
    roleNamespace: 'https://fantasyplayofffootball.vercel.app',
    adminRoles: ['fpf_admin'],
    accent: '#16a34a',
  },
  {
    id: 'f1',
    name: 'AMP F1',
    path: '/f1',
    legacyUrl: 'https://ampf1.vercel.app',
    onHub: false,
    // ampf1 shares playoff-fantasy's namespace; its admins are told apart by role name.
    roleNamespace: 'https://fantasyplayofffootball.vercel.app',
    adminRoles: ['ampf1_admin'],
    accent: '#dc2626',
  },
  {
    id: 'pickem',
    name: "AMP Pick'em",
    path: '/pickem',
    legacyUrl: 'https://amp-pickem.vercel.app',
    onHub: false,
    roleNamespace: 'https://amp-pickem.vercel.app',
    adminRoles: ['pickem_admin'],
    accent: '#2563eb',
  },
];

export function getGame(id: GameId): Game {
  const game = GAMES.find((g) => g.id === id);
  if (!game) throw new Error(`Unknown game: ${id}`);
  return game;
}

/** Where to send someone for a game: its hub path once it's on the hub, else its own address. */
export function gameHref(game: Game): string {
  return game.onHub ? game.path : game.legacyUrl;
}
