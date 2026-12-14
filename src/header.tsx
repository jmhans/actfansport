import type { CSSProperties } from 'react';
import { GAMES, gameHref, type GameId } from './games';
import { LOGOUT_HREF, loginHref } from './paths';
import { THEME } from './theme';

// Thin site-wide bar above each app's own header: home, game switcher, login/logout. Inline
// styles on purpose — Tailwind (v4) doesn't scan node_modules, so classes here wouldn't exist.
// Every link is a plain <a>: crossing between apps is a full page load (see Next multi-zones),
// and plain <a> never gets a game's basePath prepended.

export interface ActfanHeaderProps {
  game?: GameId;                                   // current game; omitted on the hub itself
  user?: { name?: string | null; nickname?: string | null } | null;
  returnTo?: string;                               // path within the current app to come back to after login
}

const bar: CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
  padding: '10px 16px', background: THEME.navy, color: THEME.onNavy,
  font: '500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif',
};
const link: CSSProperties = { color: THEME.onNavyMuted, textDecoration: 'none' };

export function ActfanHeader({ game, user, returnTo = '/' }: ActfanHeaderProps) {
  return (
    <nav aria-label="Actuarial Fantasy Sports" style={bar}>
      <a href="/" style={{ ...link, color: THEME.onNavy, fontWeight: 800, fontSize: 16, letterSpacing: 0.3 }}>
        Actuarial Fantasy Sports
      </a>
      <span style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
        {GAMES.map((g) => {
          const current = g.id === game;
          return (
            <a
              key={g.id}
              href={gameHref(g)}
              aria-current={current ? 'page' : undefined}
              style={{
                ...link,
                color: current ? THEME.onNavy : link.color,
                borderBottom: `2px solid ${current ? THEME.onNavy : 'transparent'}`,
                paddingBottom: 2,
              }}
            >
              {g.name}
            </a>
          );
        })}
      </span>
      <span style={{ marginLeft: 'auto' }}>
        {user ? (
          <>
            <span style={{ color: THEME.onNavyMuted, marginRight: 12 }}>{user.name ?? user.nickname}</span>
            <a href={LOGOUT_HREF} style={link}>Log out</a>
          </>
        ) : (
          <a href={loginHref(returnTo)} style={link}>Log in</a>
        )}
      </span>
    </nav>
  );
}
