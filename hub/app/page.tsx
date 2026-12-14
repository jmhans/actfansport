import { loginHref } from '@actfan/shared/paths';
import { THEME } from '@actfan/shared/theme';
import { auth0 } from './lib/auth0';
import MyGames from './MyGames';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const session = await auth0.getSession();

  if (!session?.user) {
    return (
      <main className="space-y-6">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Actuarial Fantasy Sports</h1>
          <p className="mt-1 text-gray-600">One login for every AMP pool. Log in to see your games.</p>
        </div>
        <a
          href={loginHref('/')}
          className="inline-block rounded-lg px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
          style={{ background: THEME.navy }}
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
