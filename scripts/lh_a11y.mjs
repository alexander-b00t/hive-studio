// Все проваленные a11y-аудиты с элементами.
import { readFileSync } from 'node:fs';
for (const f of ['qa-shots/lh-home-mobile.json']) {
  const j = JSON.parse(readFileSync(f, 'utf8'));
  const acc = j.categories.accessibility;
  console.log(f, 'a11y=', Math.round(acc.score * 100));
  for (const r of acc.auditRefs) {
    const a = j.audits[r.id];
    if (!a || a.score === null || a.score >= 1) continue;
    console.log(`  ! ${r.id}: ${a.title}`);
    for (const it of (a.details?.items || []).slice(0, 5)) {
      console.log('     ', (it.node?.snippet || it.explanation || JSON.stringify(it)).replace(/\s+/g, ' ').slice(0, 170));
    }
  }
}
