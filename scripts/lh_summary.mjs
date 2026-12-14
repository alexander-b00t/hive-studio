// Итоги Lighthouse JSON -> таблица категорий + ключевые упущения (<95).
import { readFileSync } from 'node:fs';
for (const f of ['qa-shots/lh-home-mobile.json', 'qa-shots/lh-home-desktop.json']) {
  const j = JSON.parse(readFileSync(f, 'utf8'));
  const s = Object.fromEntries(Object.entries(j.categories).map(([k, c]) => [k, Math.round(c.score * 100)]));
  console.log(`${j.finalUrl} [${j.configSettings.formFactor}${j.configSettings.screenEmulation?.mobile ? ' mobile-emulated' : ''}]`);
  console.log(`  perf=${s.performance} a11y=${s.accessibility} bp=${s['best-practices']} seo=${s.seo}`);
  for (const [k, c] of Object.entries(j.categories)) {
    if (c.score >= 0.95) continue;
    const audits = (c.auditRefs || [])
      .map((r) => j.audits[r.id])
      .filter((a) => a && a.score !== null && a.score < 1 && a.details?.type === 'table')
      .slice(0, 4);
    for (const a of audits) console.log(`    (${a.id}) ${a.title}`);
  }
}
