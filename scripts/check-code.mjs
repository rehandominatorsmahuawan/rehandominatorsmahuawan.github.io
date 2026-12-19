import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const skipDirs = new Set(['node_modules', 'dist', 'dist-android', 'android', 'ota', '.git', '.aistudio']);
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skipDirs.has(entry.name)) continue;
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(abs);
    } else if (/\.(js|mjs)$/i.test(entry.name) && !entry.name.endsWith('.min.js')) {
      files.push(abs);
    }
  }
}

walk(root);

let failed = 0;
for (const file of files.sort()) {
  const rel = path.relative(root, file);
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    failed++;
    console.error(`SYNTAX ERROR: ${rel}`);
    console.error(String(err.stderr || err.message).trim());
  }
}

if (failed > 0) {
  console.error(`\nCheck failed: ${failed} file(s) have syntax errors.`);
  process.exit(1);
}

console.log(`OK: syntax-checked ${files.length} JS/MJS file(s) with zero errors.`);
