'use client';

import { useEffect, useState } from 'react';
import { GAMES, gameHref, isOnHub, type Game } from '@actfan/shared/games';
import { HUB_SUMMARY_PATH, type HubSummary } from '@actfan/shared/contracts';
import { THEME } from '@actfan/shared/theme';

type CardState = { status: 'loading' } | { status: 'ok'; summary: HubSummary } | { status: 'unavailable' };

// Each game's own database knows who plays it, so participation comes from its summary endpoint:
// a card is shown only when the game returns at least one entry for this user. Games on the hub
// are same-origin, so the browser sends the shared session cookie with these fetches. Games not on
// the hub yet can't be asked (different origin, no shared cookie), so until they move they get a
// plain link card.
export default function MyGames() {
  const legacyGames = GAMES.filter((g) => !isOnHub(g));
  const hubGames = GAMES.filter(isOnHub);
  const [cards, setCards] = useState<Record<string, CardState>>(() =>
    Object.fromEntries(hubGames.map((g) => [g.id, { status: 'loading' } as CardState])),
  );

  useEffect(() => {
    for (const game of GAMES.filter(isOnHub)) {
      fetch(`${game.path}${HUB_SUMMARY_PATH}`)
        .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
        .then((summary: HubSummary) => setCards((c) => ({ ...c, [game.id]: { status: 'ok', summary } })))
        .catch(() => setCards((c) => ({ ...c, [game.id]: { status: 'unavailable' } })));
    }
  }, []);

  const states = hubGames.map((game) => ({ game, state: cards[game.id] }));
  const playing = states.filter(
    (s): s is { game: Game; state: { status: 'ok'; summary: HubSummary } } =>
      s.state?.status === 'ok' && s.state.summary.entries.length > 0,
  );
  const loading = states.some((s) => s.state?.status === 'loading');
  const unavailable = states.filter((s) => s.state?.status === 'unavailable').map((s) => s.game.name);

  return (
    <div className="space-y-4">
      {playing.length + legacyGames.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {playing.map(({ game, state }) => (
            <li key={game.id}>
              <GameCard game={game} summary={state.summary} />
            </li>
          ))}
          {legacyGames.map((game) => (
            <li key={game.id}>
              <LinkCard game={game} />
            </li>
          ))}
        </ul>
      )}
      {loading && <p className="text-sm text-gray-500">Loading your games…</p>}
      {!loading && playing.length === 0 && legacyGames.length === 0 && unavailable.length === 0 && (
        <p className="text-gray-600">You&apos;re not in any games yet.</p>
      )}
      {unavailable.length > 0 && (
        <p className="text-sm text-gray-500">Couldn&apos;t reach {unavailable.join(', ')} right now.</p>
      )}
    </div>
  );
}

function LinkCard({ game }: { game: Game }) {
  return (
    <a
      href={gameHref(game)}
      className="block rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-gray-400"
      style={{ borderTop: `4px solid ${THEME.navy}` }}
    >
      <span className="text-lg font-semibold" style={{ color: THEME.navy }}>{game.name}</span>
      <p className="mt-2 text-sm text-gray-600">Open the game to see your entries.</p>
    </a>
  );
}

function GameCard({ game, summary }: { game: Game; summary: HubSummary }) {
  return (
    <div
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
      style={{ borderTop: `4px solid ${THEME.navy}` }}
    >
      <a href={game.path} className="text-lg font-semibold hover:underline" style={{ color: THEME.navy }}>
        {game.name}
      </a>
      <ul className="mt-2 space-y-1 text-sm text-gray-600">
        {summary.entries.map((e) => (
          <li key={e.href}>
            <a href={`${game.path}${e.href}`} className="font-medium text-gray-900 hover:underline">
              {e.name}
            </a>
            <span> · {e.headline}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
