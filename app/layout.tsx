import type { Metadata } from 'next';
import { ActfanHeader } from '@actfan/shared/header';
import { auth0 } from './lib/auth0';
import './globals.css';

export const metadata: Metadata = {
  title: 'actfansports',
  description: 'AMP pools: playoff fantasy, F1, pick\'em',
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await auth0.getSession();
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
        <ActfanHeader user={session?.user} />
        <div className="mx-auto max-w-4xl p-6">{children}</div>
      </body>
    </html>
  );
}
