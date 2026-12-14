// The shared package (repo root) is installed as a copy (see .npmrc), and npm only re-copies it
// when its version changes, so an edit to ../src without a version bump would build against a
// stale copy, locally and on Vercel (which restores node_modules from its build cache). Before
// every build and dev start, replace the copy with the repo's current files.
//
// A plain file copy, not `npm install`: on Vercel the build runs with NODE_ENV=production, where
// npm install prunes devDependencies (Tailwind, TypeScript) that the build itself needs. The
// shared package has no dependencies of its own, so copying its files is all npm would do.
import { cpSync, rmSync } from 'node:fs';

const target = 'node_modules/@actfan/shared';
rmSync(target, { recursive: true, force: true });
for (const file of ['package.json', 'README.md', 'src']) {
  cpSync(`../${file}`, `${target}/${file}`, { recursive: true });
}
console.log('Refreshed @actfan/shared from the repo');
