// Сборка интерфейса пилотной версии: src/* → ../server/public
// Запуск: node pilot/web/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = f => fs.readFileSync(path.join(here, 'src', f), 'utf8');
const out = path.join(here, '..', 'server', 'public');
const ORDER = ['data', 'app', 'views', 'new', 'social_data', 'shared', 'social_ui', 'journal', 'td', 'ext', 'more', 'exam', 'gos', 'map', 'pilotview', 'main'];

const bundle = ORDER.map(n => src(n + '.js')).join('\n');
const build = crypto.createHash('sha1').update(bundle + src('head.html')).digest('hex').slice(0, 10);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'app.js'), bundle);
fs.writeFileSync(path.join(out, 'index.html'),
  src('head.html') + `\n<script>window.DENSAU_BUILD='${build}'</script>\n<script src="pilot.js?v=${build}"></script>\n` + src('tail.html'));
fs.copyFileSync(path.join(here, 'pilot.js'), path.join(out, 'pilot.js'));
for (const f of fs.readdirSync(path.join(here, 'static'), { recursive: true })) {
  const p = path.join(here, 'static', f);
  if (fs.statSync(p).isDirectory()) { fs.mkdirSync(path.join(out, f), { recursive: true }); continue; }
  let c = fs.readFileSync(p);
  if (f === 'sw.js') c = Buffer.from(c.toString().replace('__BUILD__', build));
  fs.writeFileSync(path.join(out, f), c);
}
console.log('Собрано: pilot/server/public, версия ' + build);
