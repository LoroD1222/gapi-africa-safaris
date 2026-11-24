import fs from 'node:fs';
import { spawnSync } from 'node:child_process';

const checks = JSON.parse(fs.readFileSync('design-refs/manifest.json', 'utf8'));
const rows = [];
for (const c of checks) {
  const args = ['scripts/compare.mjs', c.route, c.ref, String(c.width)];
  if (c.selector) args.push(c.selector);
  const run = spawnSync('node', args, { encoding: 'utf8' });
  try {
    const r = JSON.parse(run.stdout);
    rows.push({ ref: c.ref, width: c.width, diff: r.mismatchPercent + '%', heightOff: r.heightDifference, pass: r.pass ? 'PASS' : 'FAIL' });
  } catch {
    rows.push({ ref: c.ref, width: c.width, diff: 'ERROR', heightOff: '-', pass: 'FAIL' });
    console.error(run.stderr);
  }
}
console.table(rows);
fs.writeFileSync('design-diff/summary.json', JSON.stringify(rows, null, 2));
process.exit(rows.every(r => r.pass === 'PASS') ? 0 : 1);
