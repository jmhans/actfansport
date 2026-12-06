import type { GameId } from './games';

/**
 * What each game returns from GET {basePath}/api/hub/summary for the logged-in user, shown as a
 * card on the hub's "My games" dashboard. 401 when not logged in; `entries: []` when the user
 * isn't playing that game.
 */
export interface HubSummary {
  game: GameId;
  entries: HubSummaryEntry[];
}

export interface HubSummaryEntry {
  name: string;       // the user's entry/team name in that game
  headline: string;   // one line, e.g. "3rd of 24 · 412 pts"
  href: string;       // path within the game (without basePath), e.g. "/participants/12"
}

export const HUB_SUMMARY_PATH = '/api/hub/summary';
