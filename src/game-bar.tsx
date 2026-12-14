'use client';

import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// A game's own navigation: a slim strip in the game's colour directly under <ActfanHeader>.
// The site header owns login/logout and the user's name, so games don't repeat them here.
// On narrow screens the links scroll sideways rather than hiding behind a menu button.
// Inline styles for the same reason as header.tsx (Tailwind doesn't scan node_modules); the
// one <style> rule hides the scrollbar, which inline styles can't reach.

export interface GameBarLink {
  href: string;          // path within the game, without its basePath (<Link> adds it)
  label: string;
}

export interface GameBarProps {
  title: ReactNode;      // the game's name, in its own font if it has one
  home: string;          // where the title links, e.g. "/participants"
  color: string;         // the game's brand colour (bar background)
  links: GameBarLink[];
}

const bar = (color: string): CSSProperties => ({
  display: 'flex', alignItems: 'center', gap: 20, minHeight: 44,
  padding: '0 16px', background: color, color: '#fff',
  font: '500 14px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif',
});

export function GameBar({ title, home, color, links }: GameBarProps) {
  const pathname = usePathname();
  // The most specific link that matches the current page is the active one.
  const active = links
    .filter((l) => pathname === l.href || pathname.startsWith(`${l.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav aria-label="Game" style={bar(color)}>
      <style>{'.actfan-gamebar-links::-webkit-scrollbar{display:none}'}</style>
      <Link href={home} style={{ color: '#fff', textDecoration: 'none', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>
        {title}
      </Link>
      <span
        className="actfan-gamebar-links"
        style={{ display: 'flex', gap: 18, overflowX: 'auto', scrollbarWidth: 'none', marginLeft: 'auto', alignSelf: 'stretch' }}
      >
        {links.map((l) => {
          const current = l.href === active;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current ? 'page' : undefined}
              style={{
                display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', textDecoration: 'none',
                color: current ? '#fff' : 'rgba(255,255,255,0.8)',
                borderBottom: `3px solid ${current ? '#fff' : 'transparent'}`,
                borderTop: '3px solid transparent',
              }}
            >
              {l.label}
            </Link>
          );
        })}
      </span>
    </nav>
  );
}
