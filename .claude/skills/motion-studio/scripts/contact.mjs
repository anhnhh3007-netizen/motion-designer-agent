// Xem video trước khi render.
//   node contact.mjs <trang.html>                         -> out/<video>/contact.png  mỗi phách một khung (giữa phách)
//   node contact.mjs <trang.html> --times 1.95,2.0,2.05   -> out/<video>/strip.png    các thời điểm chính xác (điểm cắt!)
//   node contact.mjs <trang.html> --phone                 -> out/<video>/phone.png    khung ở bề rộng điện thoại (360px)
// Tuỳ chọn: --step <s> (mặc định: một phách theo out/<video>/beats.json, không có thì 0.5)  --offset <s> (mặc định step/2)
//           --out <tên>  --tile <px>  --cols <n>  --name <video>
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, existsSync, readFileSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const flag = (k) => argv.includes('--' + k);
const PAGE = argv.find((a) => a.endsWith('.html'));
if (!PAGE) { console.error('usage: node contact.mjs <page.html> [--times a,b,c] [--phone] [--step s] [--offset s]'); process.exit(1); }
const base = basename(PAGE).replace(/\.html$/, ''), VIDEO = opt('name', base), DIR = `out/${VIDEO}`;

const browser = await chromium.launch();
const probe = await browser.newPage();
await probe.goto('file://' + resolve(PAGE));
const film = await probe.evaluate(() => window.FILM || { w: document.querySelector('canvas').width, h: document.querySelector('canvas').height, dur: 15 });
await probe.close();

let times, name, cols = Number(opt('cols', 6)), tile = Number(opt('tile', flag('phone') ? 360 : 480));
if (opt('times')) { times = opt('times').split(',').map(Number); name = 'strip'; cols = Math.min(cols, times.length); }
else {
  let beat = 0.5; const bj = `${DIR}/beats.json`;
  if (existsSync(bj)) { const b = JSON.parse(readFileSync(bj, 'utf8')); if (b.bpm) beat = 60 / b.bpm; }
  const step = Number(opt('step', beat)), off = Number(opt('offset', step / 2));
  times = []; for (let t = off; t < (film.dur ?? 15); t += step) times.push(+t.toFixed(3));
  name = flag('phone') ? 'phone' : 'contact';
}
name = (opt('out', name)).replace(/\.png$/, '');

const FR = `${DIR}/frames`;
rmSync(FR, { recursive: true, force: true }); mkdirSync(FR, { recursive: true });
const page = await browser.newPage({ viewport: { width: film.w, height: film.h } });
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file://' + resolve(PAGE));
await page.evaluate(() => document.fonts.ready);
// Khởi động: font hệ thống chỉ nạp khi được dùng lần đầu, nên lần vẽ đầu có thể dùng font dự phòng. Vẽ vài
// lần (và chờ các font vừa được gọi nạp xong) trước khi chụp, nếu không khung 0 sẽ sai font.
await page.evaluate(async (d) => { for (const t of [0, d * 0.25, d * 0.5, d * 0.75]) { window.seek(t); await document.fonts.ready; } }, film.dur ?? 15);
for (let i = 0; i < times.length; i++) {
  await page.evaluate((t) => window.seek(t), times[i]);
  if (errors.length) { console.error(`page error at t=${times[i]}s: ${errors[0]}`); process.exit(1); }
  await page.locator('canvas').first().screenshot({ path: `${FR}/f${String(i).padStart(3, '0')}.png` });
}
await browser.close();
const rows = Math.ceil(times.length / cols);
execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', `${FR}/f%03d.png`,
  '-vf', `scale=${tile}:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', `${DIR}/${name}.png`]);
console.log(`${DIR}/${name}.png  (${cols} cols, row-major)  t = ${times.join(' ')}`);
