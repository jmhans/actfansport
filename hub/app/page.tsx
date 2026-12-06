import { GAMES, gameHref } from '@actfan/shared/games';
import { loginHref } from '@actfan/shared/paths';
import { auth0 } from './lib/auth0';
import MyGames from './MyGames';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const session = await auth0.getSession();

  if (!session?.user) {
    return (
      <main className="space-y-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight">actfansports</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">One login for every AMP pool.</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {GAMES.map((g) => (
            <li key={g.id}>
              <a
                href={gameHref(g)}
                className="block rounded-xl border border-gray-200 bg-white p-5 shadow-sm hover:border-gray-400 dark:border-gray-800 dark:bg-gray-900"
                style={{ borderTop: `4px solid ${g.accent}` }}
              >
                <span className="font-semibold">{g.name}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={loginHref('/')}
          className="inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900"
        >
          Log in
        </a>
      </main>
    );
  }

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-black tracking-tight">My games</h1>
      <MyGames />
    </main>
  );
}
