// TBT-виновники: long-tasks, bootup-time, largest-language, DOM size.
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync('qa-shots/lh-home-mobile.json', 'utf8'));
for (const id of ['long-tasks', 'bootup-time', 'largest-contentful-paint-element', 'dom-size', 'critical-request-chains', 'unused-javascript', 'third-party-summary']) {
  const a = j.audits[id];
  if (!a || a.scoreDisplayMode === 'notApplicable' || a.score === 1) continue;
  console.log(`\n### ${id} ${a.displayValue || ''} score=${a.score}`);
  for (const it of (a.details?.items || []).slice(0, 8)) {
    console.log('  ', JSON.stringify(it).replace(/"details":\{[^}]*\},?/g, '').slice(0, 240));
  }
}
