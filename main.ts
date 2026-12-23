// FUSEBOX GP — grader entrypoint.
// `node main.ts` copies game/ and screenshots/ into /output (or
// $MAKEFUN_OUTPUT_DIR) and writes dossier.json via vendor/makefun-game.ts.
// Deterministic: same repository in, same bytes out, every run.
// Every item you grab lights a 7-second fuse: 1 use now, 2 hold,
// 3 drop it behind you as a bomb. 3 tracks x2 directions,
// 8 selectable karts, 6 items, 3 laps, 3 modes.
// Screenshot 1 is the fuse decision itself, full HUD.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(out, { recursive: true });
for (const dir of ['game', 'screenshots']) {
  rmSync(join(out, dir), { recursive: true, force: true });
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}

// Fail loudly rather than ship a screenshot the brief would reject:
// 3-4 shots, each <= 262144 bytes (256 KiB, verified on prior
// game editions of this bounty series).
const shots = readdirSync(join(root, 'screenshots'));
if (shots.length < 3 || shots.length > 4)
  throw new Error(`screenshots: expected 3-4, got ${shots.length}`);
for (const f of shots) {
  const size = statSync(join(root, 'screenshots', f)).size;
  if (size > 262144) throw new Error(`screenshot ${f} is ${size} bytes (> 262144)`);
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(out, 'dossier.json'), dossier);
for (const dir of ['game', 'screenshots']) {
  const files = readdirSync(join(out, dir));
  const bytes = files.reduce((n, f) => n + statSync(join(out, dir, f)).size, 0);
  console.log(`${dir}/: ${files.length} file(s), ${bytes} bytes`);
}
console.log(`dossier.json written: ${dossier.length} bytes -> ${join(out, 'dossier.json')}`);
console.log('FUSEBOX GP: every item lights a fuse — 3 tracks x2 ways, 8 karts, 6 items.');
