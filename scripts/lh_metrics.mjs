// Метрики mobile Lighthouse: что тянет вниз.
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync('qa-shots/lh-home-mobile.json', 'utf8'));
for (const id of ['largest-contentful-paint', 'total-blocking-time', 'cumulative-layout-shift', 'speed-index', 'interactive', 'server-response-time']) {
  const a = j.audits[id];
  if (a) console.log(`${id}: ${a.displayValue} (score=${a.score})`);
}
const m = j.audits['lcp-breakdown-insight'];
if (m && m.details) {
  for (const it of (m.details.items || []).slice(0, 3)) console.log('LCP item:', JSON.stringify(it).slice(0, 220));
}
