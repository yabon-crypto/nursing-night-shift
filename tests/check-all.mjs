// npm test: runs check-data.mjs once for every night listed in game/nights/index.js.
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { lengthReport, clearlyLonger } from './option-length.mjs';
globalThis.location = { search: '' };
const { NIGHTS } = await import('../game/nights/index.js');
const script = fileURLToPath(new URL('check-data.mjs', import.meta.url));
let bad = 0;
for (const n of NIGHTS) {
  const r = spawnSync(process.execPath, [script], { env: { ...process.env, NIGHT_FILE: `game/nights/${n.id}.js` }, encoding: 'utf8' });
  process.stdout.write(r.stdout); process.stderr.write(r.stderr);
  if (r.status) bad++;
}
const ids = NIGHTS.map(n => n.id);
if (new Set(ids).size !== ids.length) { console.error('✗ index.js 裡 night id 重複'); bad++; }
// How often the best choice is the longest, over every night: near chance means length gives
// nothing away. Printed so a teacher adding beds can see the trend, not checked.
const all = { bed: [], test: [] };
for (const n of NIGHTS) {
  const r = lengthReport(await import(pathToFileURL(fileURLToPath(new URL(`../game/nights/${n.id}.js`, import.meta.url))).href));
  all.bed.push(...r.bed); all.test.push(...r.test);
}
const pct = (a, b) => `${a}/${b}（${Math.round(a / b * 100)}%）`;
for (const [k, name] of [['bed', '床邊題'], ['test', '前後測']]) {
  const qs = all[k];
  console.log(`選項長度・${name}：最佳答案最長 ${pct(qs.filter(q => q.best > q.other).length, qs.length)}，明顯最長 ${pct(qs.filter(q => clearlyLonger(q.best, q.other)).length, qs.length)}`);
}
if (bad) process.exit(1);
console.log(`共 ${NIGHTS.length} 晚，全部通過`);
