// node render.mjs <page.html> [--name <video>] [--fps 60] [--sub 2] [--dur <s>] [--audio <file>] [--crf 16] [--dry]
//
// --dry tua qua mọi khung phụ mà không mã hoá (nhanh khoảng 20 lần): bắt lỗi như bán kính âm do
// lò xo vượt đích trước khi tốn vài phút cho một lần render thật.
//
// Tua trang từng khung trong Chromium headless (window.seek(t)), đẩy ảnh PNG vào ffmpeg,
// mã hoá H.264 yuv420p CRF 16. --sub N render N khung phụ mỗi khung rồi trộn lại (tmix) = motion blur.
// Âm thanh: nếu có out/<video>/audio/music.wav (+ audio/sfx.wav) thì trộn music + sfx (--music-vol, --sfx-vol)
// rồi chuẩn hoá về -14 LUFS; không thì dùng out/<video>/audio.wav (hoặc --audio) như cách cũ.
// Kết quả: out/<video>/silent.mp4, out/<video>/<video>.mp4. Chạy từ thư mục gốc của project.
// Kích thước và thời lượng lấy từ window.FILM = { w, h, dur } trên trang; tham số dòng lệnh ghi đè.
import { chromium } from 'playwright';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, existsSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const PAGE = argv.find((a) => a.endsWith('.html'));
if (!PAGE) { console.error('usage: node render.mjs <page.html> [--name video] [--fps 60] [--sub 2] [--dur s] [--audio file]'); process.exit(1); }
const NAME = opt('name', basename(PAGE).replace(/\.html$/, ''));
const FPS = Number(opt('fps', 60)), SUB = Number(opt('sub', 2)), CRF = opt('crf', '16');
const DIR = `out/${NAME}`, SILENT = `${DIR}/silent.mp4`, AUDIO = opt('audio', `${DIR}/audio.wav`), FINAL = `${DIR}/${NAME}.mp4`;
mkdirSync(DIR, { recursive: true });

const browser = await chromium.launch();
const probe = await browser.newPage();
await probe.goto('file://' + resolve(PAGE));
const film = await probe.evaluate(() => window.FILM || { w: document.querySelector('canvas').width, h: document.querySelector('canvas').height });
await probe.close();
const Wd = film.w, Ht = film.h, DUR = Number(opt('dur', film.dur ?? 15));
const page = await browser.newPage({ viewport: { width: Wd, height: Ht }, deviceScaleFactor: 1 });
const errors = []; page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file://' + resolve(PAGE));
await page.evaluate(() => document.fonts.ready);
// Khởi động: font hệ thống chỉ nạp khi được dùng lần đầu, nên lần vẽ đầu có thể dùng font dự phòng. Vẽ vài
// lần (và chờ các font vừa được gọi nạp xong) trước khi chụp, nếu không khung 0 sẽ sai font.
await page.evaluate(async (d) => { for (const t of [0, d * 0.25, d * 0.5, d * 0.75]) { window.seek(t); await document.fonts.ready; } }, film.dur ?? 15);

if (argv.includes('--dry')) {
  const total = Math.round(DUR * FPS * SUB);
  for (let i = 0; i < total; i++) { const t = i / (FPS * SUB); await page.evaluate((t) => window.seek(t), t);
    if (errors.length) { console.error(`page error at t=${t.toFixed(4)}s: ${errors[0]}`); await browser.close(); process.exit(1); } }
  await browser.close(); console.log(`dry run ok: ${total} subframes, no exceptions`); process.exit(0);
}

const vf = SUB > 1 ? `tmix=frames=${SUB},select='eq(mod(n\\,${SUB})\\,${SUB - 1})',setpts=N/${FPS}/TB` : 'null';
const ff = spawn(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS * SUB), '-i', '-',
  '-vf', vf, '-r', String(FPS), '-c:v', 'libx264', '-crf', CRF, '-preset', 'medium', '-pix_fmt', 'yuv420p', SILENT],
  { stdio: ['pipe', 'inherit', 'inherit'] });

const total = Math.round(DUR * FPS * SUB), t0 = Date.now();
for (let i = 0; i < total; i++) {
  const t = i / (FPS * SUB);
  await page.evaluate((t) => window.seek(t), t);
  if (errors.length) { console.error(`page error at t=${t.toFixed(3)}s: ${errors[0]}`); ff.stdin.end(); await browser.close(); process.exit(1); }
  const png = await page.locator('canvas').first().screenshot({ type: 'png' });
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r));
  if (i % (FPS * SUB) === 0) console.log(`rendered ${t.toFixed(0)}s / ${DUR}s  (${((Date.now() - t0) / 1000).toFixed(0)}s elapsed)`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));
await browser.close();
console.log(`silent: ${SILENT}`);

// Âm thanh: ưu tiên bộ đôi audio/music.wav + audio/sfx.wav (trộn lại), không thì audio.wav (cách cũ).
const MUSIC = `${DIR}/audio/music.wav`, SFX = `${DIR}/audio/sfx.wav`, MUSIC_VOL = opt('music-vol', '0.8'), SFX_VOL = opt('sfx-vol', '1.0');
const tail = ['-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', FINAL];
if (existsSync(MUSIC)) {
  const ins = ['-i', SILENT, '-i', MUSIC], fc = existsSync(SFX)
    ? `[1:a]volume=${MUSIC_VOL}[m];[2:a]volume=${SFX_VOL}[s];[m][s]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1:LRA=11[a]`
    : `[1:a]loudnorm=I=-14:TP=-1:LRA=11[a]`;
  if (existsSync(SFX)) ins.push('-i', SFX);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...ins, '-filter_complex', fc, '-map', '0:v', '-map', '[a]', ...tail]);
  console.log(`done: ${FINAL}  (music${existsSync(SFX) ? ' + sfx' : ''})`);
  execFileSync(process.execPath, [new URL('./check.mjs', import.meta.url).pathname, FINAL], { stdio: 'inherit' });
} else if (existsSync(AUDIO)) {
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', SILENT, '-i', AUDIO, '-af', 'loudnorm=I=-14:TP=-1:LRA=11', ...tail]);
  console.log(`done: ${FINAL}`);
  execFileSync(process.execPath, [new URL('./check.mjs', import.meta.url).pathname, FINAL], { stdio: 'inherit' });
} else console.log(`no audio (${MUSIC} / ${AUDIO}) -- final video is silent: ${SILENT}`);
