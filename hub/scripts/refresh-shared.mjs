// The shared package (repo root) is installed as a copy (see .npmrc), and npm only re-copies it
// when its version changes, so an edit to ../src without a version bump would build against a
// stale copy, locally and on Vercel (which restores node_modules from its build cache). Delete
// the copy and reinstall before every build and dev start, so the hub always uses the repo's src/.
import { rmSync } from 'node:fs';
import { execSync } from 'node:child_process';

rmSync('node_modules/@actfan/shared', { recursive: true, force: true });
execSync('npm install --no-audit --no-fund', { stdio: 'inherit' });
