# actfansports

The hub for the AMP pools: one address, one login, one header. Each game stays its own repo, Vercel
project, and database schema, served under a path on this site (Next.js multi-zones):

| Path | Served by |
|---|---|
| `/` | this hub: landing page, "My games" |
| `/auth/*` | this hub: Auth0 login, callback, logout (the only app that runs these) |
| `/f1/*` | ampf1 (basePath `/f1`) |
| `/playoffs/*` | amp-playoff-fantasy (basePath `/playoffs`) |
| `/pickem/*` | amp-pickem (planned) |

Shared code (Auth0 setup, per-game roles, path helpers, game list, header) lives in
[`@actfan/shared`](https://github.com/jmhans/amp-shared).

## Environment

| Variable | Notes |
|---|---|
| `AUTH0_DOMAIN`, `AUTH0_CLIENT_ID`, `AUTH0_CLIENT_SECRET` | the shared Auth0 application |
| `AUTH0_SECRET` | **must be identical in every app**: they all read the one session cookie |
| `APP_BASE_URL` | this hub's address; every game's `APP_BASE_URL` points here too |
| `F1_ZONE_URL`, `PLAYOFFS_ZONE_URL` | where each game is deployed, per environment (unset = not routed) |

Locally: hub on `:3000`, ampf1 on `:3001`, playoff-fantasy on `:3002`, all on dev databases.
