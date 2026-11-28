// DealHunt 2026 — hand-in program for the make.fun Black Friday
// deal finder bounty (black-friday-deal-finder-01).
//
// The deal finder itself lives in app/ as plain static files with no
// build step. This program's only job is the hand-in: copy app/ and
// screenshots/ into the output folder, then write dossier.json with
// buildDossier from the vendored library. The vendored file stays
// byte-identical to the kit's, because the scorer rebuilds the
// dossier with its own copy and compares the two byte for byte.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(repoDir, 'screenshots');
if (existsSync(shotsDir)) {
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// The gate's caps, passed to the library so a local run fails the
// same way the server would: at most 4 screenshots of 256 KiB each,
// at most 993 entries and 16 MiB in app/, dossier text at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log('DealHunt 2026: dossier written to', join(outputDir, 'dossier.json'), `(${dossier.length} bytes)`);
