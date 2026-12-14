// sync-deploy-gh: site-app/dist -> deploy-gh (полная замена, .git не трогаем)
import { rmSync, cpSync, readdirSync } from 'node:fs';
const DST = process.argv[2] || '../../deploy-gh';
for (const e of readdirSync(DST)) {
  if (e === '.git') continue;
  rmSync(DST + '/' + e, { recursive: true, force: true });
}
cpSync('.', DST, { recursive: true });
const count = (dir) => {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git') continue;
    n += e.isDirectory() ? count(dir + '/' + e.name) : 1;
  }
  return n;
};
console.log('files in deploy-gh (excl .git):', count(DST));
console.log('has ru:', readdirSync(DST).includes('ru'));
