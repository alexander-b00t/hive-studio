// Детали конкретных проваленных аудитов Lighthouse: элементы/узлы + numbers.
import { readFileSync } from 'node:fs';
const j = JSON.parse(readFileSync('qa-shots/lh-home-mobile.json', 'utf8'));
for (const id of ['aria-allowed-attr', 'heading-order', 'image-delivery-insight', 'render-blocking-insight', 'modern-http-insight', 'network-dependency-tree-insight', 'font-display-insight', 'unused-css-rules-insight', 'bootup-time', 'mainthread-work-breakdown', 'cache-insight', 'prioritize-lcp-image-insight', 'lcp-breakdown-insight', 'forced-reflow-insight', 'dom-size-insight']) {
  const a = j.audits[id];
  if (!a || a.score === null || a.score >= 1) continue;
  console.log(`\n### ${id} — ${a.title} (score=${a.score}) ${a.displayValue || ''}`);
  const items = a.details?.items || [];
  for (const it of items.slice(0, 8)) {
    const node = it.node || it;
    const label = node.snippet || node.url || node.selector || JSON.stringify(it).slice(0, 160);
    console.log('  -', String(label).replace(/\s+/g, ' ').slice(0, 190), it.wastedMs ? `wastedMs=${Math.round(it.wastedMs)}` : '', it.totalBytes ? `bytes=${Math.round(it.totalBytes / 1024)}KB` : '');
  }
}
