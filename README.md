# actfansports

The hub for the AMP pools: one address, one login, one header. Each game stays its own repo, Vercel
project, and database schema, served under a path on this site (Next.js multi-zones).

This repo holds two things:

| Folder | What |
|---|---|
| `hub/` | the hub website (Vercel project with **Root Directory = `hub`**) |
| repo root (`src/`, `package.json`) | `@actfan/shared`, the code every app shares |

## The site

| Path | Served by |
|---|---|
| `/` | hub: landing page, "My games" |
| `/auth/*` | hub: Auth0 login, callback, logout (the only app that runs these) |
| `/f1/*` | ampf1 (basePath `/f1`) |
| `/playoffs/*` | amp-playoff-fantasy (basePath `/playoffs`) |
| `/pickem/*` | amp-pickem (planned) |

### Hub environment (`hub/.env.local`, and per environment in Vercel)

| Variable | Notes |
|---|---|
| `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET` | the shared Auth0 application |
| `AUTH0_SECRET` | **must be identical in every app**: they all read the one session cookie |
| `APP_BASE_URL` | the hub's address; every game's `APP_BASE_URL` points here too |
| `F1_ZONE_URL`, `PLAYOFFS_ZONE_URL` | where each game is deployed, per environment (unset = not routed) |
| `NEXT_PUBLIC_GAMES_ON_HUB` | games served under the hub in this environment, e.g. `f1,playoffs` |
| `F1_ZONE_BYPASS`, `PLAYOFFS_ZONE_BYPASS` | Preview only: that game project's Vercel "Protection Bypass for Automation" secret, so the hub can reach its protected previews |

Locally: hub on `:3000`, ampf1 on `:3001`, playoff-fantasy on `:3002`, all on dev databases.

## `@actfan/shared`

| Import | What |
|---|---|
| `@actfan/shared/auth` | `createAuth0Client()`: the one Auth0 setup every app uses (server only) |
| `@actfan/shared/roles` | `isGameAdmin(user, game)`, `hasRole`, `rolesOf`: per-game admins from the shared session |
| `@actfan/shared/paths` | `withBasePath`, `loginHref`, `loginUrl`, `LOGOUT_HREF`: paths that work under a game's basePath |
| `@actfan/shared/games` | `GAMES`: every game, its path, legacy address, roles, and whether it's on the hub yet |
| `@actfan/shared/header` | `<ActfanHeader>`: the site-wide bar with the game switcher |
| `@actfan/shared/game-bar` | `<GameBar>`: a game's own slim nav strip under the site header (title, page links; no login) |
| `@actfan/shared/contracts` | `HubSummary`: what each game's `/api/hub/summary` returns for "My games" |
| `@actfan/shared/theme` | `THEME`: the site colours (navy `#063d76`), shared by the hub and the header |

In a game:

```jsonc
// package.json: pin a tag; each game upgrades on its own schedule
"@actfan/shared": "github:jmhans/actfansport#v0.1.0"
```

```ts
// next.config.ts
transpilePackages: ['@actfan/shared'],   // the package ships TypeScript source
env: { NEXT_PUBLIC_BASE_PATH: '/f1' },   // same value as basePath
```

**Releasing:** commit, then `git tag v0.2.0 && git push --tags`; games pick it up by bumping the tag.
The hub itself always uses the repo's current `src/` (`file:..`).

**Which games are on the hub** is per environment, not code: every app (hub and games) sets
`NEXT_PUBLIC_GAMES_ON_HUB`, e.g. `f1,playoffs`, in each Vercel environment and `.env.local`. Listed games
link to their hub path; the rest link to their own address.
