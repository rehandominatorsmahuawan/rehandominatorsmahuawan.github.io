import fs from 'node:fs';
import path from 'node:path';

const rawArg = (process.argv[2] || '').trim().replace(/^v/i, '');
if (!/^\d+\.\d+\.\d+$/.test(rawArg)) {
  console.error('Usage: npm run version:bump -- <major.minor.patch>  (example: 39.0.0)');
  process.exit(1);
}

const dotted = rawArg;
const compact = rawArg.replace(/\./g, '');
const root = process.cwd();

const targets = [
  'index.html',
  'portals.html',
  'android-web/index.html',
  'site.webmanifest',
  'android-web/site.webmanifest',
  'sw.js',
  'vite.config.js',
  'app.js',
  'v6.js',
  'rdm-pwa.js',
  'rdm-matchday-suite.js',
  'rdm-v6901.js',
  'rdm-v6902.js',
  'firebase-backend.js',
  'android-web/src/data/roster.js',
];

let changedFiles = 0;
for (const rel of targets) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) continue;
  const before = fs.readFileSync(abs, 'utf8');
  const after = before
    .replace(/\?v=\d+\.\d+\.\d+/g, `?v=${dotted}`)
    .replace(/\?v=\d{4,6}/g, `?v=${compact}`)
    .replace(/&v=\d{4,6}/g, `&v=${compact}`)
    .replace(/rdm-v\d{4,6}/g, `rdm-v${compact}`);
  if (after !== before) {
    fs.writeFileSync(abs, after, 'utf8');
    changedFiles++;
    console.log(`Updated ${rel}`);
  }
}

console.log(`Done: bumped cache-busting version to v${dotted} (${compact}) across ${changedFiles} file(s).`);
