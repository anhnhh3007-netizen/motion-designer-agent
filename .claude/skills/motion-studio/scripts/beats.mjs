// node beats.mjs <track.(mp3|wav|m4a|mp4)> --name <video> [--bpm <known bpm>] [--downbeat <s>] [--min 70] [--max 180]
//                 [--dir <thư mục>] [--no-wav]   (ref_analyze.mjs dùng 2 tuỳ chọn này để chỉ đo tempo của video mẫu)
//
// Với bài nhạc NGƯỜI DÙNG ĐƯA: đo lưới nhịp và ghi ra
//   out/<video>/beats.json  { bpm, offset, source: 'track', beats: [...], downbeats: [...], onsets: [...] }
//   out/<video>/audio.wav   bài nhạc dạng WAV stereo 48k (render.mjs tự ghép vào)
// Cách làm: đường bao độ mạnh khởi âm (mức tăng năng lượng log đã chỉnh lưu, 2 dải) -> tự tương quan để tìm
// tempo (ưu tiên quanh 120) -> pha khớp lưới với các khởi âm mạnh nhất. Kiểm tra lại bằng tai so với
// hình; truyền --bpm nếu đã biết tempo và chỉ cần tìm pha.
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const file = argv.find((a, i) => !a.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
const name = opt('name');
if (!file || !(name || opt('dir'))) { console.error('usage: node beats.mjs <track> --name <video> [--bpm n]'); process.exit(1); }
const DIR = opt('dir', `out/${name}`); mkdirSync(DIR, { recursive: true });

const SR = 22050, HOP = 256, WIN = 1024;
const raw = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-vn', '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
if (raw.status) { console.error(raw.stderr.toString()); process.exit(1); }
const x = new Float32Array(raw.stdout.buffer, raw.stdout.byteOffset, raw.stdout.length / 4);
const dur = x.length / SR;

// hai dải: thấp (lọc thông thấp một cực) cho kick, cao (phần còn lại) cho snare/hat
const lo = new Float32Array(x.length); let s = 0;
for (let i = 0; i < x.length; i++) { s += (x[i] - s) * 0.03; lo[i] = s; }
const nF = Math.floor((x.length - WIN) / HOP), env = new Float32Array(nF), envL = new Float32Array(nF);
let pl = 0, ph = 0;
for (let f = 0; f < nF; f++) {
  let el = 0, eh = 0;
  for (let i = f * HOP; i < f * HOP + WIN; i++) { el += lo[i] * lo[i]; const h = x[i] - lo[i]; eh += h * h; }
  const l = Math.log(1e-9 + el), h = Math.log(1e-9 + eh);
  env[f] = (f ? Math.max(0, l - pl) + Math.max(0, h - ph) : Math.max(0, l + 20) + Math.max(0, h + 20)); envL[f] = f ? Math.max(0, l - pl) : Math.max(0, l + 20); pl = l; ph = h;
}
// trừ trung bình cục bộ để tự tương quan thấy nhịp đập, không phải độ to
const k = 16, on = new Float32Array(nF);
for (let f = 0; f < nF; f++) { let m = 0, c = 0; for (let j = Math.max(0, f - k); j < Math.min(nF, f + k); j++) { m += env[j]; c++; } on[f] = Math.max(0, env[f] - m / c); }

const fps = SR / HOP;
let period;
if (opt('bpm')) period = fps * 60 / Number(opt('bpm'));
else {
  const lagMin = Math.floor(fps * 60 / Number(opt('max', 180))), lagMax = Math.ceil(fps * 60 / Number(opt('min', 70)));
  let best = -1, bl = lagMin; const ac = [];
  for (let lag = lagMin; lag <= lagMax; lag++) {
    let a = 0; for (let f = 0; f + lag < nF; f++) a += on[f] * on[f + lag];
    a /= (nF - lag); const bpm = fps * 60 / lag;
    const w = Math.exp(-0.5 * Math.pow(Math.log2(bpm / 120) / 0.9, 2)); ac[lag] = a;
    if (a * w > best) { best = a * w; bl = lag; }
  }
  const y0 = ac[bl - 1] ?? ac[bl], y1 = ac[bl], y2 = ac[bl + 1] ?? ac[bl];
  const d = (y0 - 2 * y1 + y2) ? 0.5 * (y0 - y2) / (y0 - 2 * y1 + y2) : 0;
  period = bl + clampN(d, -0.5, 0.5);
}
function clampN(v, a, b) { return Math.min(b, Math.max(a, v)); }
// pha: độ lệch lưới có nhiều năng lượng khởi âm nhất (lấy mẫu một cửa sổ nhỏ quanh mỗi điểm lưới)
// tìm tinh đồng thời chu kỳ (±1,5%, bỏ qua khi có --bpm) và pha, để lưới không bị trôi
let bestP = 0, bestS = -1; const p0 = period;
const at = (t) => { const i = Math.floor(t), fr = t - i; return (on[i] || 0) * (1 - fr) + (on[i + 1] || 0) * fr; };
const pers = []; if (opt('bpm')) pers.push(p0); else for (let per = p0 * 0.985; per <= p0 * 1.015; per += 0.01) pers.push(per);
for (const per of pers) {
  for (let p = 0; p < per; p += 0.25) {
    let sc = 0, n = 0; for (let t = p; t < nF - 1; t += per, n++) sc += Math.max(at(t), 0.6 * at(t - 1), 0.6 * at(t + 1));
    sc /= n || 1; // trung bình, không phải tổng: tổng thiên vị tempo nhanh (lọt được nhiều điểm lưới hơn)
    if (sc > bestS) { bestS = sc; bestP = p; period = per; }
  }
}
// tinh chỉnh bình phương tối thiểu: khớp t = pha + k * chu kỳ với các đỉnh khởi âm nằm gần đường lưới
if (!opt('bpm')) for (let it = 0; it < 3; it++) {
  const pk = []; for (let f = 2; f < nF - 2; f++) if (on[f] > 0 && on[f] >= on[f - 1] && on[f] > on[f + 1]) pk.push(f);
  const top = pk.map((f) => on[f]).sort((a, b) => b - a)[Math.min(pk.length - 1, Math.floor(pk.length * 0.3))] || 0;
  let n = 0, sk = 0, st = 0, skk = 0, skt = 0;
  for (const f of pk) { if (on[f] < top) continue; const k = Math.round((f - bestP) / period);
    if (Math.abs(f - bestP - k * period) > period * 0.12) continue; n++; sk += k; st += f; skk += k * k; skt += k * f; }
  if (n < 8) break;
  const per = (n * skt - sk * st) / (n * skk - sk * sk); if (!(per > 0)) break;
  period = per; bestP = (st - per * sk) / n;
}
const hopT = 1 / fps, offset = (bestP * HOP + WIN / 2) / SR, beatT = period * hopT, bpm = 60 / beatT;
let first = offset; while (first - beatT > -0.04) first -= beatT; first = Math.max(0, first);   // lưới bắt đầu từ phách sớm nhất
const beats = []; for (let t = first; t < dur; t += beatT) beats.push(+t.toFixed(4));
// phách mạnh (chỉ là ước lượng -- kiểm tra bằng tai, hoặc truyền --downbeat <giây>): pha ô nhịp có nhiều
// năng lượng khởi âm dải thấp (kick/bass) nhất; mặc định là phách đầu tiên, đúng với hầu hết trường hợp.
let db = 0, dbS = -1;
const lowAt = (t) => { const i = Math.round(t * fps - WIN / 2 / HOP); return Math.max(envL[i] || 0, envL[i - 1] || 0, envL[i + 1] || 0); };
// Chỉ rời phách đầu khi bằng chứng rõ ràng (gấp 1,5 lần); nhạc có kick ở mọi phách thì không có bằng chứng.
for (let q = 0; q < 4; q++) { let sc = 0; for (let b = q; b < beats.length; b += 4) sc += lowAt(beats[b]); if (q === 0 ? (dbS = sc, false) : sc > dbS * 1.5) { dbS = sc; db = q; } }
if (opt('downbeat')) { const d = Number(opt('downbeat')); db = beats.reduce((bi, t, i) => Math.abs(t - d) < Math.abs(beats[bi] - d) ? i : bi, 0) % 4; }
const downbeats = beats.filter((_, i) => i % 4 === db);
// khởi âm: các cực đại cục bộ cao hẳn trên trung vị, để đặt tiếng nhấn vào chỗ nhấn
const sorted = Array.from(on).sort((a, b) => a - b), thr = sorted[Math.floor(sorted.length * 0.95)];
const onsets = [];
for (let f = 2; f < nF - 2; f++) if (on[f] > thr && on[f] >= on[f - 1] && on[f] >= on[f + 1] && on[f] >= on[f - 2] && on[f] >= on[f + 2])
  if (!onsets.length || f * hopT + WIN / 2 / SR - onsets[onsets.length - 1] > 0.09) onsets.push(+(f * hopT + WIN / 2 / SR).toFixed(4));

writeFileSync(`${DIR}/beats.json`, JSON.stringify({ bpm: +bpm.toFixed(2), offset: beats[0], source: 'track', file, beats, downbeats, onsets }, null, 1));
if (!argv.includes('--no-wav')) {
  const conv = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', file, '-vn', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', `${DIR}/audio.wav`]);
  if (conv.status) console.error(conv.stderr.toString());
}
console.log(`${DIR}/beats.json  bpm ${bpm.toFixed(2)}  first beat ${beats[0].toFixed(3)}s  first downbeat ${downbeats[0]}s (estimate)  ${beats.length} beats  ${onsets.length} accents`);
if (!argv.includes('--no-wav')) console.log(`${DIR}/audio.wav  (${dur.toFixed(1)}s)`);
