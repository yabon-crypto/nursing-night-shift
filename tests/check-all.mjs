// npm test: runs check-data.mjs once for every night listed in game/nights/index.js.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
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
if (bad) process.exit(1);
console.log(`共 ${NIGHTS.length} 晚，全部通過`);
