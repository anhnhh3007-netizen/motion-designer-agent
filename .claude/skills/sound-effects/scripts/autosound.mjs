// Phân tích hình để chọn tiếng tự động: "nghe bằng mắt".
//   import { analyzeMotion, analyzeVideo, autoCues } from './autosound.mjs';
// analyzeMotion(trang.html) tua trang canvas (window.seek) ở 30 fps; analyzeVideo(video.mp4) đọc khung bằng ffmpeg.
// Cả hai thu nhỏ mỗi khung thành lưới 64×36 ô và đo mỗi khung:
//   E  = mức thay đổi trung bình (0–255), A = tỉ lệ diện tích thay đổi rõ, cx/cy = trọng tâm vùng thay đổi
//   (0–1), full = tỉ lệ ô đổi rất mạnh (dấu hiệu cắt cảnh).
// autoCues(motion, cues khai báo, beats) suy ra sự kiện và tiếng phù hợp:
//   cắt cảnh / khối lớn đổi đột ngột  -> whoosh (có chuyển động trước đó) hoặc thump (trên phách mạnh)
//   chuyển động lớn, kéo dài, di chuyển -> whoosh: dài bằng chuyển động, pan chạy theo trọng tâm, sáng theo tốc độ
//   vùng nhỏ bật ra nhanh               -> pop: vật càng nhỏ tiếng càng cao, càng to tiếng càng lớn
//   vật rơi xuống rồi dừng              -> land (tiếng đáp, nặng nhẹ theo cỡ vật)
//   vật nhỏ trượt ngang                 -> swipe (whoosh ngắn, nhẹ, chạy theo hướng)
// Cue Claude khai báo (window.CUES) luôn được giữ: loại tiếng giữ nguyên, các thông số còn thiếu (pan, pitch,
// gain, len) được điền từ hình quanh thời điểm đó. Sự kiện hình chưa có cue thì được thêm (auto: true).
// Mọi cue kèm "why" để đọc lại được vì sao chọn tiếng đó.
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

export async function analyzeMotion(pageFile, { fps = 30, gw = 64, gh = 36 } = {}) {
  const { chromium } = await import('playwright');   // chỉ cần khi phân tích trang canvas
  const browser = await chromium.launch();
  const probe = await browser.newPage(); await probe.goto('file://' + resolve(pageFile));
  const film = await probe.evaluate(() => window.FILM || { w: 1920, h: 1080, dur: 15 }); await probe.close();
  const page = await browser.newPage({ viewport: { width: film.w, height: film.h } });
  await page.goto('file://' + resolve(pageFile));
  await page.evaluate(async (d) => { for (const t of [0, d / 2]) { window.seek(t); await document.fonts.ready; } }, film.dur);
  const r = await page.evaluate(({ fps, gw, gh, dur }) => {
    const src = document.querySelector('canvas'), sm = document.createElement('canvas');
    sm.width = gw * 4; sm.height = gh * 4; const sx = sm.getContext('2d', { willReadFrequently: true });
    const N = Math.floor(dur * fps), out = []; let prev = null;
    for (let f = 0; f < N; f++) {
      window.seek(f / fps); sx.drawImage(src, 0, 0, sm.width, sm.height);
      const d = sx.getImageData(0, 0, sm.width, sm.height).data, L = new Float32Array(gw * gh);
      for (let y = 0; y < sm.height; y++) for (let x = 0; x < sm.width; x++) {
        const i = (y * sm.width + x) * 4; L[(y >> 2) * gw + (x >> 2)] += (0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]) / 16;
      }
      if (prev) {
        let e = 0, a = 0, full = 0, wx = 0, wy = 0, w = 0;
        for (let c = 0; c < gw * gh; c++) { const v = Math.abs(L[c] - prev[c]); e += v; if (v > 6) a++; if (v > 60) full++;
          if (v > 6) { wx += (c % gw + 0.5) * v; wy += (Math.floor(c / gw) + 0.5) * v; w += v; } }
        out.push({ t: f / fps, E: e / (gw * gh), A: a / (gw * gh), full: full / (gw * gh), cx: w ? wx / w / gw : 0.5, cy: w ? wy / w / gh : 0.5 });
      } else out.push({ t: 0, E: 0, A: 0, full: 0, cx: 0.5, cy: 0.5 });
      prev = L;
    }
    return out;
  }, { fps, gw, gh, dur: film.dur });
  await browser.close();
  return { fps, dur: film.dur, frames: r };
}

// Video bất kỳ: ffmpeg thu về xám 64×36 ở 30 fps, rồi đo đúng các chỉ số như với trang canvas
export function analyzeVideo(file, { fps = 30, gw = 64, gh = 36 } = {}) {
  const info = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' }).stderr;
  const [h, m, sec] = ((info.match(/Duration: ([\d:.]+)/) || [])[1] || '0:0:0').split(':').map(Number), dur = h * 3600 + m * 60 + sec;
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-vf', `fps=${fps},scale=${gw}:${gh}:flags=area,format=gray`, '-f', 'rawvideo', '-'], { maxBuffer: 1 << 30 });
  if (r.status) throw new Error(`ffmpeg không đọc được ${file}: ${r.stderr}`);
  const px = r.stdout, n = Math.floor(px.length / (gw * gh)), out = [];
  for (let f = 0; f < n; f++) {
    if (!f) { out.push({ t: 0, E: 0, A: 0, full: 0, cx: 0.5, cy: 0.5 }); continue; }
    let e = 0, a = 0, full = 0, wx = 0, wy = 0, w = 0;
    for (let c = 0; c < gw * gh; c++) { const v = Math.abs(px[f * gw * gh + c] - px[(f - 1) * gw * gh + c]); e += v; if (v > 6) a++; if (v > 60) full++;
      if (v > 6) { wx += (c % gw + 0.5) * v; wy += (Math.floor(c / gw) + 0.5) * v; w += v; } }
    out.push({ t: f / fps, E: e / (gw * gh), A: a / (gw * gh), full: full / (gw * gh), cx: w ? wx / w / gw : 0.5, cy: w ? wy / w / gh : 0.5 });
  }
  return { fps, dur, frames: out };
}

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const pct = (arr, p) => { const s = [...arr].sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(p / 100 * s.length))] || 0; };

export function autoCues(motion, declared = [], beats = null, { snap = 0.09 } = {}) {
  const F = motion.frames, fps = motion.fps, n = F.length;
  // ngưỡng tương đối: bỏ qua chuyển động nền (lắc lư nhẹ, hạt) bằng cách đặt mốc trên mức "yên" của chính video
  const quiet = pct(F.map((f) => f.E), 40), thr = Math.max(1.2, quiet * 2.5);
  // 1) điểm khởi chuyển động (giống bắt khởi âm trong nhạc): khung mà mức thay đổi tăng vọt so với
  //    3 khung trước, là cực đại cục bộ, cách điểm trước >= 0,12 s. Mỗi điểm khởi là một sự kiện.
  const E = F.map((f, i) => (F[Math.max(0, i - 1)].E + f.E + F[Math.min(n - 1, i + 1)].E) / 3);
  const rise = E.map((e, i) => i < 3 ? 0 : e - Math.min(E[i - 1], E[i - 2], E[i - 3]));
  const rthr = Math.max(thr * 0.6, pct(rise.filter((r) => r > 0), 60));
  const onsets = [];
  for (let i = 3; i < n - 3; i++) {
    if (rise[i] < rthr) continue;
    if (rise[i] < Math.max(rise[i - 1], rise[i - 2], rise[i + 1], rise[i + 2])) continue;
    if (onsets.length && (i - onsets[onsets.length - 1]) / fps < 0.12) continue;
    onsets.push(i);
  }
  const events = [];
  for (const a of onsets) {
    // cửa sổ của sự kiện: từ điểm khởi tới khi chuyển động lắng (< 30% đỉnh) hoặc gặp điểm khởi kế tiếp
    const nxt = onsets.find((o) => o > a) ?? n, lim = Math.min(nxt, a + Math.round(1.5 * fps));
    let pk = a; for (let i = a; i < lim; i++) if (E[i] > E[pk]) pk = i;
    let b = pk; while (b < lim - 1 && E[b] > E[pk] * 0.3) b++;
    // điểm bắt đầu chuyển động: lùi từ điểm khởi về lúc còn yên (cho whoosh bắt đầu sớm)
    let st = a; while (st > 0 && E[st - 1] > thr * 0.5 && (a - st) / fps < 1.2) st--;
    const sl = F.slice(a, b + 1), area = Math.max(...sl.map((f) => f.A)), peak = E[pk], dur = (b - a + 1) / fps;
    const cx0 = F[st].cx, cx1 = F[b].cx, travel = Math.abs(cx1 - cx0), drop = F[b].cy - F[st].cy, cut = sl.some((f) => f.full > 0.35);
    if (cut || area > 0.4 || travel > 0.25 && area > 0.12)
      events.push({ kind: cut ? 'cut' : 'sweep', t: F[cut ? a + sl.findIndex((f) => f.full > 0.35) : pk].t, start: F[st].t, area, peak, dur,
        panFrom: cx0 * 2 - 1, panTo: cx1 * 2 - 1 });
    else if (drop > 0.08 && area < 0.35 && dur > 0.12)        // rơi xuống rồi dừng -> tiếng đáp ở lúc dừng
      events.push({ kind: 'land', t: F[b].t, start: F[st].t, area, peak, dur, pan: F[b].cx * 2 - 1 });
    else if (travel > 0.1 && area < 0.12)                        // vật nhỏ trượt ngang
      events.push({ kind: 'slide', t: F[b].t, start: F[st].t, area, peak, dur, panFrom: cx0 * 2 - 1, panTo: cx1 * 2 - 1 });
    else events.push({ kind: 'appear', t: F[a].t, area, peak, dur, pan: F[pk].cx * 2 - 1 });
  }
  const downs = beats?.downbeats || [], hits = beats?.hits || [], bs = beats?.beats || [];
  const nearest = (t, list, win) => { let best = null, d = win; for (const x of list) { const e = Math.abs(x - t); if (e <= d) { d = e; best = x; } } return best; };
  const motionAt = (t, win = 0.25) => events.filter((e) => Math.abs(e.t - t) <= win || (e.start != null && e.start - win <= t && t <= e.t + win))
    .sort((x, y) => Math.abs(x.t - t) - Math.abs(y.t - t))[0];
  // 2) chuyển sự kiện hình -> tiếng
  // vol = độ to TƯƠNG ĐỐI quanh mức mặc định của tiếng (giữ thứ bậc thump > stamp > land > whoosh > pop > ...)
  const soundFor = (e) => {
    const pan = clamp(e.pan ?? (e.panFrom + e.panTo) / 2, -1, 1) * 0.7, pct0 = (x) => (x * 100).toFixed(0);
    if (e.kind === 'appear') {
      const pitch = clamp(1.45 - e.area * 3, 0.6, 1.5);                   // vật nhỏ -> cao, vật to -> trầm
      return { type: 'pop', vol: +clamp(0.6 + e.area * 4, 0.6, 1.4).toFixed(2), pan: +pan.toFixed(2), pitch: +pitch.toFixed(2),
        why: `vùng ${pct0(e.area)}% khung bật ra trong ${e.dur.toFixed(2)}s` };
    }
    if (e.kind === 'land')
      return { type: 'land', vol: +clamp(0.7 + e.area * 2, 0.7, 1.3).toFixed(2), pan: +pan.toFixed(2), pitch: +clamp(1.3 - e.area * 2, 0.7, 1.3).toFixed(2),
        why: `vật (${pct0(e.area)}%) rơi xuống rồi dừng` };
    if (e.kind === 'slide')
      return { type: 'swipe', len: +clamp(e.t - e.start, 0.15, 0.4).toFixed(2), vol: 1, panFrom: +(clamp(e.panFrom, -1, 1) * 0.7).toFixed(2), panTo: +(clamp(e.panTo, -1, 1) * 0.7).toFixed(2),
        why: `vật nhỏ (${pct0(e.area)}%) trượt ${e.panFrom > e.panTo ? 'phải→trái' : 'trái→phải'}` };
    const onDown = nearest(e.t, downs, 0.12) != null;
    if (e.kind === 'cut' && onDown && e.area > 0.5 && (e.t - e.start) < 0.12)
      return { type: 'thump', vol: 1, pan: 0, pitch: +clamp(1.15 - e.area * 0.3, 0.8, 1.1).toFixed(2),
        why: `khối lớn (${pct0(e.area)}%) đổi đột ngột trên phách mạnh` };
    const len = clamp(e.t - e.start, 0.35, 1.2);   // whoosh quá ngắn nghe như tiếng giật
    return { type: 'whoosh', len: +len.toFixed(2), vol: +clamp(0.7 + e.area * 0.8, 0.7, 1.2).toFixed(2),
      panFrom: +(clamp(e.panFrom, -1, 1) * 0.7).toFixed(2), panTo: +(clamp(e.panTo, -1, 1) * 0.7).toFixed(2),
      bright: +clamp(e.peak / 50, 0.5, 1.1).toFixed(2),
      why: `${e.kind === 'cut' ? 'cắt cảnh' : 'chuyển động lớn'} ${e.dur.toFixed(2)}s, vùng ${pct0(e.area)}%, trọng tâm ${e.panFrom > e.panTo ? 'phải→trái' : 'trái→phải'}` };
  };
  // 3) cue khai báo: giữ loại tiếng, điền thông số còn thiếu từ hình
  const out = declared.map((c) => {
    const e = motionAt(c.t), auto = e ? soundFor(e) : null, q = { ...c };
    const moving = c.type === 'whoosh' || c.type === 'swipe' || c.type === 'rise';
    if (c.type === 'silence' || c.type === 'file') { q.why = (q.why ?? '') || c.type; if (e) q.event = e; return q; }
    if (auto) {
      if (q.pan == null && q.panFrom == null) { if (auto.panFrom != null && moving) { q.panFrom = auto.panFrom; q.panTo = auto.panTo; } else q.pan = auto.pan ?? 0; }
      if (q.pitch == null && auto.pitch != null && !moving) q.pitch = auto.pitch;
      if (q.bright == null && auto.bright != null && moving) q.bright = auto.bright;
      if (q.len == null && moving && auto.len) q.len = auto.len;
      if (q.gain == null && q.vol == null && auto.vol != null) q.vol = auto.vol;
      q.why = (q.why ? q.why + '; ' : '') + 'khai báo, thông số theo hình: ' + auto.why;
    } else q.why = (q.why ? q.why + '; ' : '') + 'khai báo (không thấy chuyển động rõ quanh đó)';
    return q;
  });
  // 4) sự kiện hình chưa có tiếng -> thêm cue tự động (cách cue khai báo >= 0,15 s, pop cách nhau >= 0,12 s)
  let lastPop = -1;
  for (const e of events) {
    // đã có cue cho sự kiện này? (whoosh khai báo phủ cả quãng [t - len, t])
    if (out.some((c) => Math.abs(c.t - e.t) < 0.25 || (['whoosh', 'swipe', 'rise', 'silence'].includes(c.type) && e.t >= c.t - (c.len ?? 0.5) - 0.1 && e.t <= c.t + 0.1))) continue;
    const snd = soundFor(e);
    if (snd.type === 'pop') { if (e.t - lastPop < 0.12) continue; lastPop = e.t; }
    out.push({ t: e.t, ...snd, auto: true });
  }
  // 5) khớp nhịp: thump -> phách mạnh, còn lại -> hit gần nhất (hoặc beat)
  for (const c of out) {
    // tick/count đi theo nhịp gõ trên hình, không kéo vào hit; cue nào ghi snap: false cũng giữ nguyên
    if (c.t < 0.05 || c.snap === false || ['silence', 'tick', 'count'].includes(c.type)) continue;
    const target = c.type === 'thump' ? (nearest(c.t, downs, 0.12) ?? nearest(c.t, bs, 0.09)) : (nearest(c.t, hits, snap) ?? nearest(c.t, bs, snap / 2));
    if (target != null) { c.t = +target.toFixed(4); c.why += ' · khớp ' + (c.type === 'thump' ? 'phách' : 'hit'); }
    c.t = +c.t.toFixed(4);
  }
  out.sort((a, b) => a.t - b.t);
  return { cues: out, events, threshold: +thr.toFixed(2) };
}
