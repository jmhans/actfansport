'use client';

import { useEffect, useState } from 'react';
import { GAMES, gameHref, isOnHub, type Game } from '@actfan/shared/games';
import { HUB_SUMMARY_PATH, type HubSummary } from '@actfan/shared/contracts';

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
      {loading && <p className="text-sm text-muted">Loading your games…</p>}
      {!loading && playing.length === 0 && legacyGames.length === 0 && unavailable.length === 0 && (
        <p className="text-muted">You&apos;re not in any games yet.</p>
      )}
      {unavailable.length > 0 && (
        <p className="text-sm text-muted">Couldn&apos;t reach {unavailable.join(', ')} right now.</p>
      )}
    </div>
  );
}

const cardClass = 'block rounded-xl border border-card-border border-t-4 border-t-accent bg-card p-5 shadow-sm';

function Commissioners({ game }: { game: Game }) {
  if (game.commissioners.length === 0) return null;
  const label = game.commissioners.length === 1 ? 'Commissioner' : 'Commissioners';
  return (
    <p className="mt-1 text-xs text-muted">
      {label}: {game.commissioners.join(', ')}
    </p>
  );
}

function LinkCard({ game }: { game: Game }) {
  return (
    <a href={gameHref(game)} className={`${cardClass} hover:border-accent`}>
      <span className="text-lg font-semibold text-accent">{game.name}</span>
      <Commissioners game={game} />
      <p className="mt-2 text-sm text-muted">Open the game to see your entries.</p>
    </a>
  );
}

function GameCard({ game, summary }: { game: Game; summary: HubSummary }) {
  return (
    <div className={cardClass}>
      <a href={game.path} className="text-lg font-semibold text-accent hover:underline">
        {game.name}
      </a>
      <Commissioners game={game} />
      <ul className="mt-2 space-y-1 text-sm text-muted">
        {summary.entries.map((e) => (
          <li key={e.href}>
            <a href={`${game.path}${e.href}`} className="font-medium text-ink hover:underline">
              {e.name}
            </a>
            <span> · {e.headline}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
