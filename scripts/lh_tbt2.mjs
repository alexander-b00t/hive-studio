// Все perf-аудиты <0.9 + attribution TBT по фреймам/задачам.
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync('qa-shots/lh-home-mobile.json', 'utf8'));
const perf = j.categories.performance;
for (const r of perf.auditRefs) {
  const a = j.audits[r.id];
  if (!a || a.score === null || a.score >= 0.9) continue;
  console.log(`${r.id} score=${a.score} ${a.displayValue || ''} weight=${r.weight}`);
}
const at = j.audits['tbt-breakdown'] || j.audits['long-tasks'];
if (at?.details?.items) {
  console.log('\ntbt attribution:');
  for (const it of at.details.items.slice(0, 10)) console.log(' ', JSON.stringify(it).slice(0, 200));
}
const m = j.audits.metrics;
console.log('\nmetrics:', JSON.stringify({ ...m.details.items[0] }).slice(0, 400));
