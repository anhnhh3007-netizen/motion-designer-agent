// node ref_analyze.mjs <mẫu.mp4 | thư_mục_khung_hình> --video <tên> [--every 0.5] [--scene 0.3]
//
// Nghiên cứu một video MẪU trước khi học theo phong cách của nó. Chạy từ thư mục gốc của project.
// Mọi thứ nằm trong thư mục riêng của video: out/<tên>/ref/ (không có --video thì refs/<mẫu>/). Ghi ra:
//   frames/f000.png ...   mỗi --every giây một khung độ phân giải gốc (khung i = i * every giây)
//   contact_1.png ...     các khung ghép 6 cột, 36 khung mỗi tấm, đánh số theo hàng
//   crops/                ảnh cắt chính giữa tỉ lệ 100% của 4 khung: xem kiểu chữ và độ hạt ở kích thước thật
//   analysis.json         số đo: thời lượng, kích thước, fps, thời điểm cắt, độ dài shot, bảng màu (hex + tỉ lệ),
//                         độ sáng, mức chuyển động mỗi giây, tempo/phách nếu video mẫu có tiếng
// Một thư mục ảnh PNG/JPG cũng dùng được (chỉ bảng màu + contact sheet; không có điểm cắt, chuyển động hay tempo).
// Con số là dẫn chứng cho style guide, không phải bản thân style guide: hãy xem khung hình.
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, readdirSync, writeFileSync, readFileSync, existsSync, statSync, copyFileSync } from 'node:fs';
import { basename, dirname, join, extname, resolve } from 'node:path';
import ffmpeg from 'ffmpeg-static';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const SRC = argv.find((a, i) => !a.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
if (!SRC || !existsSync(SRC)) { console.error('usage: node ref_analyze.mjs <ref.mp4 | frames_dir> [--every 0.5] [--scene 0.3]'); process.exit(1); }
const EVERY = Number(opt('every', 0.5)), SCENE = Number(opt('scene', 0.3));
const isDir = statSync(SRC).isDirectory();
// thư mục khung hình tên "frames" (refs/frames/, refs/launch/frames/) được đặt tên theo thư mục cha
const base = isDir && basename(resolve(SRC)) === 'frames' && basename(dirname(resolve(SRC))) !== 'refs' ? basename(dirname(resolve(SRC))) : basename(SRC, isDir ? '' : extname(SRC));
const NAME = (base === 'frames' ? 'ref_frames' : base).replace(/[^\w-]+/g, '_');
const VIDEO = opt('video');
const DIR = VIDEO ? `out/${VIDEO}/ref` : `refs/${NAME}`, CR = `${DIR}/crops`;
// khung hình người dùng đưa được đọc tại chỗ và không bao giờ bị xoá; khung trích ra thì vào DIR/frames
const FR = isDir && resolve(SRC) === resolve(`${DIR}/frames`) ? SRC : `${DIR}/frames`;
if (!(isDir && FR === SRC)) rmSync(FR, { recursive: true, force: true });
rmSync(CR, { recursive: true, force: true });
mkdirSync(FR, { recursive: true }); mkdirSync(CR, { recursive: true });
const ff = (args, opts = {}) => spawnSync(ffmpeg, ['-hide_banner', '-v', 'error', ...args], { maxBuffer: 1 << 30, ...opts });
const A = { source: SRC, every: EVERY };

// ---- 1. đọc thông tin + trích khung ----
if (!isDir) {
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', SRC], { encoding: 'utf8' }).stderr;
  const [h, m, s] = (info.match(/Duration: ([\d:.]+)/) || [, '0:0:0'])[1].split(':').map(Number);
  const v = info.match(/Video:.*?(\d{2,5})x(\d{2,5})/), fps = info.match(/([\d.]+) fps/);
  Object.assign(A, { duration: +(h * 3600 + m * 60 + s).toFixed(3), width: v && +v[1], height: v && +v[2], fps: fps && +fps[1], hasAudio: /Audio:/.test(info) });
  // khung i lấy tại t = i * EVERY (chọn theo mốc thời gian, không theo cách làm tròn của bộ lọc fps)
  const r = ff(['-i', SRC, '-vf', `select='isnan(prev_selected_t)+gte(t-prev_selected_t\\,${EVERY - 0.001})'`, '-vsync', 'vfr', `${FR}/f%03d.png`]);
  if (r.status) { console.error(r.stderr.toString()); process.exit(1); }
  readdirSync(FR).sort().forEach((f, i) => { const n = `${FR}/f${String(i).padStart(3, '0')}.png`; if (`${FR}/${f}` !== n) execFileSync('mv', [`${FR}/${f}`, n]); });
} else if (FR !== SRC) {
  readdirSync(SRC).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort().forEach((f, i) =>
    copyFileSync(join(SRC, f), `${FR}/f${String(i).padStart(3, '0')}${extname(f).toLowerCase() === '.png' ? '.png' : '.jpg'}`));
}
const frames = readdirSync(FR).sort();
A.frames = frames.length;
if (!frames.length) { console.error('no frames found'); process.exit(1); }
const ext = extname(frames[0]);

// ---- 2. contact sheet (36 khung mỗi tấm) + ảnh cắt 100% ----
const PER = 36, sheets = [];
for (let k = 0; k * PER < frames.length; k++) {
  const n = Math.min(PER, frames.length - k * PER), cols = Math.min(6, n), rows = Math.ceil(n / cols), out = `${DIR}/contact_${k + 1}.png`;
  ff(['-y', '-start_number', String(k * PER), '-i', `${FR}/f%03d${ext}`, '-frames:v', String(n),
    '-vf', `scale=480:-2,tile=${cols}x${rows}:padding=6:color=white`, '-update', '1', out]);
  sheets.push({ file: out, frames: `${k * PER}-${k * PER + n - 1}`, times: isDir ? null : `${(k * PER * EVERY).toFixed(1)}-${((k * PER + n - 1) * EVERY).toFixed(1)}s` });
}
A.contactSheets = sheets;
for (const q of [0.15, 0.4, 0.65, 0.9]) {
  const i = Math.min(frames.length - 1, Math.floor(frames.length * q)), f = `${FR}/${frames[i]}`;
  ff(['-y', '-i', f, '-vf', 'crop=min(iw\\,960):min(ih\\,540)', `${CR}/crop_f${String(i).padStart(3, '0')}.png`]);
}

// ---- 3. bảng màu (k-means trên điểm ảnh đã thu nhỏ) + độ sáng ----
const SW = 96;
const raw = isDir
  ? Buffer.concat(frames.map((f) => ff(['-i', `${FR}/${f}`, '-vf', `scale=${SW}:${SW}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']).stdout))
  : ff(['-i', SRC, '-vf', `fps=${1 / EVERY},scale=${SW}:${SW}`, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']).stdout;
const px = []; for (let i = 0; i + 2 < raw.length; i += 3 * 2) px.push([raw[i], raw[i + 1], raw[i + 2]]); // cứ 2 điểm ảnh lấy 1
const K = 10; let C = []; // khởi tạo cố định: rải đều trên các mẫu đã sắp theo độ sáng
const byL = px.map((p) => [0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2], p]).sort((a, b) => a[0] - b[0]);
for (let k = 0; k < K; k++) C.push([...byL[Math.floor((k + 0.5) / K * byL.length)][1]]);
let assign = new Int32Array(px.length);
for (let it = 0; it < 12; it++) {
  const sum = C.map(() => [0, 0, 0, 0]);
  for (let i = 0; i < px.length; i++) { let best = 0, bd = Infinity; const p = px[i];
    for (let k = 0; k < K; k++) { const d = (p[0] - C[k][0]) ** 2 + (p[1] - C[k][1]) ** 2 + (p[2] - C[k][2]) ** 2; if (d < bd) { bd = d; best = k; } }
    assign[i] = best; const s = sum[best]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++; }
  C = C.map((c, k) => sum[k][3] ? [sum[k][0] / sum[k][3], sum[k][1] / sum[k][3], sum[k][2] / sum[k][3]] : c);
}
const count = new Array(K).fill(0); for (const a of assign) count[a]++;
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
const sat = (c) => { const mx = Math.max(...c), mn = Math.min(...c); return mx ? (mx - mn) / mx : 0; };
A.palette = C.map((c, k) => ({ hex: hex(c), share: +(count[k] / px.length * 100).toFixed(1), saturation: +sat(c).toFixed(2),
  luma: Math.round(0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) })).filter((p) => p.share >= 0.5).sort((a, b) => b.share - a.share);
const lum = px.map((p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]);
A.luminance = { mean: Math.round(lum.reduce((a, b) => a + b, 0) / lum.length), darkShare: +(lum.filter((l) => l < 50).length / lum.length * 100).toFixed(1),
  brightShare: +(lum.filter((l) => l > 205).length / lum.length * 100).toFixed(1) };

if (!isDir) {
  // ---- 4. điểm cắt + độ dài shot ----
  const sc = spawnSync(ffmpeg, ['-hide_banner', '-i', SRC, '-vf', `select='gt(scene,${SCENE})',showinfo`, '-an', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1 << 28 }).stderr;
  const cuts = [...sc.matchAll(/pts_time:([\d.]+)/g)].map((m) => +(+m[1]).toFixed(3));
  const bounds = [0, ...cuts, A.duration], shots = [];
  for (let i = 1; i < bounds.length; i++) if (bounds[i] - bounds[i - 1] > 0.04) shots.push(+(bounds[i] - bounds[i - 1]).toFixed(3));
  const sorted = [...shots].sort((a, b) => a - b);
  A.cuts = cuts;
  A.shots = { count: shots.length, lengths: shots, min: sorted[0], median: sorted[Math.floor(sorted.length / 2)], max: sorted[sorted.length - 1],
    mean: +(shots.reduce((a, b) => a + b, 0) / shots.length).toFixed(3), note: `hard cuts at scene score > ${SCENE}; dissolves/morphs/masks may not register` };
  // ---- 5. mức chuyển động mỗi giây (thay đổi độ sáng trung bình giữa 2 khung cách nhau 0,1 s) ----
  const mv = ff(['-i', SRC, '-vf', 'fps=10,scale=48:27,format=gray', '-f', 'rawvideo', '-']).stdout, F = 48 * 27, perSec = [];
  for (let f = 1; (f + 1) * F <= mv.length; f++) { let d = 0; for (let j = 0; j < F; j++) d += Math.abs(mv[f * F + j] - mv[(f - 1) * F + j]);
    const sec = Math.floor(f / 10); perSec[sec] = (perSec[sec] || 0) + d / F / 10; }
  A.motionPerSecond = perSec.map((v) => +v.toFixed(1));
  // ---- 6. tempo của tiếng video mẫu (chỉ lấy cấu trúc; không bao giờ dùng lại âm thanh của mẫu) ----
  if (A.hasAudio) {
    const b = spawnSync(process.execPath, [new URL('./beats.mjs', import.meta.url).pathname, SRC, '--dir', DIR, '--no-wav'], { encoding: 'utf8' });
    A.audio = b.status ? { error: b.stderr.trim().split('\n').pop() } : { beatsFile: `${DIR}/beats.json`, summary: b.stdout.trim() };
    if (A.cuts.length && !b.status) { // bao nhiêu điểm cắt rơi đúng phách (±1 khung)?
      const bj = JSON.parse(readFileSync(`${DIR}/beats.json`, 'utf8')), tol = 1.5 / (A.fps || 30);
      const onBeat = A.cuts.filter((c) => bj.beats.some((t) => Math.abs(t - c) <= tol) || bj.beats.some((t, i) => i && Math.abs((t + bj.beats[i - 1]) / 2 - c) <= tol));
      A.cutsOnBeatOrHalfBeat = `${onBeat.length}/${A.cuts.length}`;
    }
  }
}
writeFileSync(`${DIR}/analysis.json`, JSON.stringify(A, null, 1));

// ---- tóm tắt ----
console.log(`${DIR}/  (${A.frames} frames every ${EVERY}s)`);
if (!isDir) console.log(`  ${A.width}x${A.height} ${A.fps}fps ${A.duration}s  audio: ${A.hasAudio ? 'yes' : 'no'}`);
console.log(`  contact: ${sheets.map((s) => s.file).join(', ')}   crops: ${CR}/`);
console.log(`  palette: ${A.palette.map((p) => `${p.hex} ${p.share}%`).join('  ')}`);
console.log(`  luminance mean ${A.luminance.mean}/255, dark ${A.luminance.darkShare}%, bright ${A.luminance.brightShare}%`);
if (A.shots) console.log(`  ${A.shots.count} shots: median ${A.shots.median}s (min ${A.shots.min}, max ${A.shots.max})  cuts at ${A.cuts.slice(0, 12).join(', ')}${A.cuts.length > 12 ? ' …' : ''}`);
if (A.audio) console.log(`  audio: ${A.audio.summary || A.audio.error}${A.cutsOnBeatOrHalfBeat ? `  cuts on beat/half-beat: ${A.cutsOnBeatOrHalfBeat}` : ''}`);
console.log(`  -> ${DIR}/analysis.json`);
