// Tiếng hiệu ứng (SFX) hợp với hình, tổng hợp hoàn toàn bằng code. Chạy từ thư mục gốc của project.
//
//   node sfx.mjs <trang.html>                 trang canvas có window.seek(t) (+ window.CUES, window.SOUNDS, window.FILM)
//   node sfx.mjs <video.mp4> [--cues c.json] [--mux]   video bất kỳ; cue khai báo (nếu có) trong file JSON
//   node sfx.mjs --cues c.json --dur 15       chỉ tổng hợp từ cue có sẵn, không xem hình
// Tuỳ chọn: --name <tên> (mặc định tên file)  --out <thư mục> (mặc định out/<tên>)  --beats <beats.json>
//           --sounds <sounds.json> (tiếng tự thiết kế)  --no-auto (không xem hình)  --whoosh 1 (nhân độ to whoosh)
//           --mux --sfx-vol 1 --orig-vol 1  (video: trộn SFX với tiếng gốc của video -> <tên>_sfx.mp4, -14 LUFS)
// Kết quả trong thư mục ra: cues.json (mỗi cue có why), audio/sfx.wav, sound_report.md (bảng hình ↔ tiếng + cảnh báo).
//
// Tiếng lấy từ thư viện (sounds.mjs, references/library.md). Không có tiếng nào hợp thì theo thứ tự:
//   1. tự thiết kế công thức (window.SOUNDS / --sounds) rồi dùng tên đó làm type
//   2. file của người dùng: { t, type: 'file', src, gain, pan }
//   3. im lặng có chủ đích: { t, type: 'silence', why }
// Thông số cue: gain (tuyệt đối) hoặc vol (tương đối, 1 = mặc định), pan / panFrom->panTo, pitch, bright, len, cause.
// whoosh / swipe / rise KẾT THÚC đúng t (bắt đầu t - len); các tiếng khác bắt đầu ở t.
import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, basename, extname, dirname } from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { LIB, render, SR } from './sounds.mjs';
import { analyzeMotion, analyzeVideo, autoCues } from './autosound.mjs';
import { checkSound } from './soundcheck.mjs';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const flag = (k) => argv.includes('--' + k);
const SRC = argv.find((a, i) => !a.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
const isPage = SRC && SRC.endsWith('.html'), isVideo = SRC && !isPage;
const readJSON = (f) => JSON.parse(readFileSync(f, 'utf8'));
const name = opt('name', SRC ? basename(SRC, extname(SRC)) : basename(opt('cues', 'sfx'), '.json'));
const OUT = opt('out', `out/${name}`);
mkdirSync(`${OUT}/audio`, { recursive: true });

// ---- 1. cue khai báo + tiếng tự thiết kế + thời lượng ----
let declared = [], recipes = {}, dur = Number(opt('dur', 0)), motion = null;
if (isPage) {
  const { chromium } = await import('playwright');
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + resolve(SRC));
  const r = await p.evaluate(() => ({ cues: window.CUES || [], sounds: window.SOUNDS || {}, dur: (window.FILM || {}).dur || 15 }));
  await b.close(); declared = r.cues; recipes = r.sounds; dur ||= r.dur;
}
if (opt('cues')) declared = declared.concat(readJSON(opt('cues')));
for (const f of [opt('sounds'), `${OUT}/sounds.json`]) if (f && existsSync(f)) Object.assign(recipes, readJSON(f));
if (!SRC && !declared.length) { console.error('usage: node sfx.mjs <trang.html | video.mp4> [--cues c.json] [--mux] | --cues c.json --dur s'); process.exit(1); }

// ---- 2. xem hình -> điền thông số + thêm tiếng còn thiếu, khớp nhịp nếu có beats.json ----
let cues = declared, events = [];
if (SRC && !flag('no-auto')) {
  const bj = opt('beats', `${OUT}/beats.json`), beats = existsSync(bj) ? readJSON(bj) : null;
  motion = isPage ? await analyzeMotion(SRC) : analyzeVideo(SRC);
  dur ||= motion.dur;
  const res = autoCues(motion, declared, beats);
  cues = res.cues; events = res.events;
  console.log(`xem hình: ${events.length} sự kiện (ngưỡng ${res.threshold}), ${declared.length} cue khai báo, thêm ${cues.filter((c) => c.auto).length} cue tự động${beats ? '' : '  (không có beats.json: không khớp nhịp)'}`);
} else if (isVideo) { const info = spawnSync(ffmpeg, ['-hide_banner', '-i', SRC], { encoding: 'utf8' }).stderr; const [h, m, s] = ((info.match(/Duration: ([\d:.]+)/) || [])[1] || '0:0:0').split(':').map(Number); dur ||= h * 3600 + m * 60 + s; }
dur ||= Math.max(...cues.map((c) => c.t)) + 2;
if (!cues.length) { console.error('không có cue nào: hình không có sự kiện rõ và không có cue khai báo'); process.exit(1); }
writeFileSync(`${OUT}/cues.json`, JSON.stringify(cues, null, 1));

// ---- 3. tổng hợp ----
const N = Math.ceil((dur + 1.5) * SR), L = new Float32Array(N), R = new Float32Array(N);
const WHOOSH = Number(opt('whoosh', 1)), ENDS_AT_T = new Set(['whoosh', 'swipe', 'rise']);
function place(x, t0, gain, p0, p1 = p0) {   // tiếng mono -> stereo, pan chạy p0 -> p1
  const s0 = Math.round(t0 * SR), n = x.length;
  for (let i = 0; i < n && s0 + i < N; i++) { if (s0 + i < 0) continue;
    const a = (p0 + (p1 - p0) * (i / n) + 1) * Math.PI / 4, v = x[i] * gain;
    L[s0 + i] += v * Math.cos(a) * Math.SQRT2; R[s0 + i] += v * Math.sin(a) * Math.SQRT2; }
}
function loadFile(src) {   // file của người dùng -> mono 48 kHz
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', src, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 28 });
  if (r.status) throw new Error(`không đọc được ${src}: ${r.stderr}`);
  return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length / 4);
}
const count = {}, unknown = new Set();
for (const c of cues) {
  if (c.type === 'silence') { count.silence = (count.silence || 0) + 1; continue; }
  const pan = c.pan ?? 0, p0 = c.panFrom ?? pan, p1 = c.panTo ?? pan;
  if (c.type === 'file') { place(loadFile(c.src), c.t, (c.gain ?? 0.5) * (c.vol ?? 1), p0, p1); count.file = (count.file || 0) + 1; continue; }
  const rec = recipes[c.type] || LIB[c.type];
  if (!rec) { unknown.add(c.type); continue; }
  const x = render(rec, { pitch: c.pitch ?? 1, bright: c.bright ?? 1, len: c.len });
  let g = (c.gain ?? rec.gain ?? 0.4) * (c.vol ?? 1); if (c.type === 'whoosh') g *= WHOOSH;
  place(x, ENDS_AT_T.has(c.type) || rec.ends ? c.t - x.length / SR : c.t, g, p0, p1); // rec.ends: tiếng dồn kết thúc đúng t
  count[c.type] = (count[c.type] || 0) + 1;
}
if (unknown.size) console.warn(`chưa có tiếng cho: ${[...unknown].join(', ')} -> thêm công thức (window.SOUNDS / --sounds), dùng type 'file', hoặc 'silence'`);

// ---- 4. ghi WAV stereo 16-bit; đỉnh chuẩn hoá về 0,7 để còn chỗ khi trộn với nhạc ----
let peak = 0; for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const g = peak > 1e-6 ? 0.7 / peak : 0, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22);
buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) { buf.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); buf.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); }
writeFileSync(`${OUT}/audio/sfx.wav`, buf);
console.log(`${OUT}/audio/sfx.wav  ${(N / SR).toFixed(1)}s   ${OUT}/cues.json: ${cues.length} cue  (${Object.entries(count).map(([k, v]) => `${k} ${v}`).join(', ')})`);

// ---- 5. kiểm tra hình ↔ tiếng ----
if (events.length) {
  const { warn } = checkSound(cues, events, { recipes, name, out: `${OUT}/sound_report.md` });
  console.log(`${OUT}/sound_report.md: ${warn.length ? warn.length + ' cảnh báo' : 'không có cảnh báo'}`);
  warn.slice(0, 8).forEach((w) => console.log('  - ' + w)); if (warn.length > 8) console.log(`  … và ${warn.length - 8} cảnh báo khác trong báo cáo`);
}

// ---- 6. (video) trộn SFX với tiếng gốc và ghép lại ----
if (isVideo && flag('mux')) {
  const hasAudio = /Audio:/.test(spawnSync(ffmpeg, ['-hide_banner', '-i', SRC], { encoding: 'utf8' }).stderr), outVid = `${OUT}/${name}_sfx.mp4`;
  const fc = hasAudio ? `[0:a]volume=${opt('orig-vol', '1')}[o];[1:a]volume=${opt('sfx-vol', '1')}[s];[o][s]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1:LRA=11[a]`
    : `[1:a]volume=${opt('sfx-vol', '1')},loudnorm=I=-14:TP=-1:LRA=11[a]`;
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', SRC, '-i', `${OUT}/audio/sfx.wav`, '-filter_complex', fc, '-map', '0:v', '-map', '[a]',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', outVid]);
  console.log(`${outVid}  (${hasAudio ? 'tiếng gốc + SFX' : 'chỉ SFX'}, -14 LUFS)`);
}
