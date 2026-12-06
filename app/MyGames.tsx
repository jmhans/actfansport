'use client';

import { useEffect, useState } from 'react';
import { GAMES, gameHref, type Game } from '@actfan/shared/games';
import { HUB_SUMMARY_PATH, type HubSummary } from '@actfan/shared/contracts';

type CardState = { status: 'loading' } | { status: 'ok'; summary: HubSummary } | { status: 'unavailable' };

// Games on the hub are same-origin, so the browser sends the shared session cookie with these
// fetches. Games not on the hub yet just get a link card.
export default function MyGames() {
  const [cards, setCards] = useState<Record<string, CardState>>(() =>
    Object.fromEntries(GAMES.filter((g) => g.onHub).map((g) => [g.id, { status: 'loading' } as CardState])),
  );

  useEffect(() => {
    for (const game of GAMES.filter((g) => g.onHub)) {
      fetch(`${game.path}${HUB_SUMMARY_PATH}`)
        .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
        .then((summary: HubSummary) => setCards((c) => ({ ...c, [game.id]: { status: 'ok', summary } })))
        .catch(() => setCards((c) => ({ ...c, [game.id]: { status: 'unavailable' } })));
    }
  }, []);

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {GAMES.map((game) => (
        <li key={game.id}>
          <GameCard game={game} state={cards[game.id]} />
        </li>
      ))}
    </ul>
  );
}

function GameCard({ game, state }: { game: Game; state?: CardState }) {
  return (
    <div
      className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900"
      style={{ borderTop: `4px solid ${game.accent}` }}
    >
      <a href={gameHref(game)} className="text-lg font-semibold hover:underline">
        {game.name}
      </a>
      <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        {!game.onHub && <p>Open the game to see your entries.</p>}
        {state?.status === 'loading' && <p>Loading…</p>}
        {state?.status === 'unavailable' && <p>Couldn&apos;t load your summary right now.</p>}
        {state?.status === 'ok' &&
          (state.summary.entries.length === 0 ? (
            <p>You&apos;re not playing this one.</p>
          ) : (
            <ul className="space-y-1">
              {state.summary.entries.map((e) => (
                <li key={e.href}>
                  <a href={`${game.path}${e.href}`} className="font-medium text-gray-900 hover:underline dark:text-gray-100">
                    {e.name}
                  </a>
                  <span> · {e.headline}</span>
                </li>
              ))}
            </ul>
          ))}
      </div>
    </div>
  );
}
