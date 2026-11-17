// Nhạc nền + hiệu ứng âm thanh tổng hợp bằng code. Tất định (nhiễu có seed), stereo 48k, ghi out/<video>/audio.wav + beats.json.
//
//   import { studio } from '<skill>/scripts/synth.mjs';
//   const S = studio({ dur: 15, bpm: 120 });
//   S.add(t, len, S.kick, gain, pan);          // nhạc cụ bất kỳ: fn(t, state, len) -> mẫu âm
//   S.add(t, len, S.pluck(S.n2f(72)), 0.1, 0, S.P);   // P = bus pluck, có delay ping-pong
//   S.master('<video>', { out: 'audio/music.wav' });   // -> out/<video>/audio/music.wav
//
// Mỗi nhạc cụ giữ trạng thái bộ lọc trong `s`; luôn đọc dạng (s.x || 0) -- trạng thái chưa gán
// sẽ thành NaN và cả bản mix bị câm (-inf LUFS).
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export function studio({ dur = 15, bpm = 120, sr = 48000, tail = 1, seed = 7 } = {}) {
  const SR = sr, LEN = dur + tail, N = Math.ceil(LEN * SR), TAU = Math.PI * 2;
  const L = new Float32Array(N), R = new Float32Array(N), P = new Float32Array(N);
  let sd = seed; const noise = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
  const frac = x => x - Math.floor(x);
  const beat = 60 / bpm, bar = beat * 4;

  function add(t0, len, fn, gain = 1, pan = 0, bus = null) {
    const s = Math.round(t0 * SR), a = (pan + 1) * Math.PI / 4, gl = gain * Math.cos(a) * Math.SQRT2, gr = gain * Math.sin(a) * Math.SQRT2, st = {};
    for (let i = 0; i < len * SR && s + i < N; i++) {
      if (s + i < 0) continue; const v = fn(i / SR, st, len);
      if (bus) bus[s + i] += v * gain; else { L[s + i] += v * gl; R[s + i] += v * gr; }
    }
  }
  const n2f = n => 440 * Math.pow(2, (n - 69) / 12);

  // ---- trống ----
  const kick = (t, s) => { s.ph = (s.ph || 0) + (44 + 130 * Math.exp(-t * 32)) / SR * TAU;
    return Math.sin(s.ph) * Math.exp(-t * 6) * Math.min(1, t / 0.002) + (t < 0.004 ? noise() * 0.4 * (1 - t / 0.004) : 0); };
  const clap = (t, s) => { const n = noise(); s.lp = (s.lp || 0) + (n - (s.lp || 0)) * 0.3; const hp = n - s.lp;
    let e = 0; for (const k of [0, 0.011, 0.022]) if (t >= k) e += Math.exp(-(t - k) * (k < 0.02 ? 70 : 13));
    return hp * e * 0.6; };
  const hat = (t, s) => { const n = noise(), v = n - (s.p || 0); s.p = n; return v * Math.exp(-t * 55); };
  // ---- nhạc cụ có cao độ ----
  const bass = f => (t, s, len) => { s.ph = (s.ph || 0) + f / SR; const saw = 2 * frac(s.ph) - 1;
    s.lp = (s.lp || 0) + (saw - (s.lp || 0)) * (0.03 + 0.18 * Math.exp(-t * 14));
    return s.lp * Math.min(1, t / 0.003) * Math.min(1, (len - t) / 0.02); };
  const pluck = (f, dec = 7) => (t, s) => { s.ph = (s.ph || 0) + f / SR; const tri = 1 - 4 * Math.abs(frac(s.ph) - 0.5);
    return (tri + 0.3 * Math.sin(TAU * 2 * s.ph)) * Math.exp(-t * dec) * Math.min(1, t / 0.002); };
  const pad = fs => (t, s, len) => { let v = 0;
    for (let i = 0; i < fs.length; i++) v += (2 * frac(fs[i] * 1.002 * t) - 1) + (2 * frac(fs[i] * 0.998 * t + 0.3) - 1);
    s.lp = (s.lp || 0) + (v - (s.lp || 0)) * 0.025;
    return s.lp * Math.min(1, t / 0.35) * Math.min(1, (len - t) / 0.4); };
  // ---- hiệu ứng âm thanh ----
  const whoosh = (t, s, len) => { const n = noise(), p = t / len; s.lp = (s.lp || 0) + (n - (s.lp || 0)) * (0.01 + 0.35 * p * p);
    return s.lp * Math.pow(Math.sin(Math.PI * Math.min(1, p * 1.05)), 2) * 2.2; };
  const impact = (t, s) => { s.ph = (s.ph || 0) + (38 + 40 * Math.exp(-t * 10)) / SR * TAU; const n = noise();
    s.lp = (s.lp || 0) + (n - (s.lp || 0)) * 0.2; return Math.sin(s.ph) * Math.exp(-t * 3.5) + s.lp * Math.exp(-t * 9) * 1.4; };
  const click = (f = 2400, d = 120) => t => Math.sin(TAU * f * t) * Math.exp(-t * d);
  const riser = (t, s, len) => { const p = t / len, n = noise(); s.lp = (s.lp || 0) + (n - (s.lp || 0)) * (0.02 + 0.5 * p);
    s.ph = (s.ph || 0) + (180 * Math.pow(9, p)) / SR; return (s.lp * 1.5 + Math.sin(TAU * s.ph) * 0.4) * p * p; };
  const blip = (f0, f1, d = 18) => (t, s) => { s.ph = (s.ph || 0) + (f1 + (f0 - f1) * Math.exp(-t * 40)) / SR;
    return (1 - 4 * Math.abs(frac(s.ph) - 0.5)) * Math.exp(-t * d); };       // tiếng pop có cao độ (phần tử giao diện xuất hiện)
  const boing = (t, s) => { s.ph = (s.ph || 0) + (220 + 160 * Math.sin(t * 38) * Math.exp(-t * 7)) / SR;
    return Math.sin(TAU * s.ph) * Math.exp(-t * 5); };                       // lò xo / nảy
  const zip = (f0 = 400, rate = 1400, d = 6) => (t, s) => { s.ph = (s.ph || 0) + (f0 + rate * t) / SR * TAU;
    return Math.sin(s.ph) * Math.exp(-t * d); };                              // vẽ đường, biến hình
  const wub = (t, s) => { s.ph = (s.ph || 0) + (55 + 90 * Math.exp(-t * 6)) / SR; return Math.sin(TAU * s.ph) * Math.exp(-t * 4); };
  // thump: cú đập trầm, gọn (logo, CTA): sine trượt từ 110 xuống 45 Hz + lớp click mỏng ở đầu
  const thump = (t, s) => { s.ph = (s.ph || 0) + (45 + 65 * Math.exp(-t * 18)) / SR * TAU;
    return Math.sin(s.ph) * Math.exp(-t * 7) * Math.min(1, t / 0.002) + (t < 0.006 ? noise() * 0.25 * (1 - t / 0.006) : 0); };
  const pop = blip(520, 1250, 22);   // pop: phần tử giao diện bật ra

  // Groove cơ bản: kick mọi phách, clap phách 2 & 4, hat phách nghịch, bass móc đơn theo nốt gốc hợp âm.
  function groove(from, to, roots, { hats16 = false, bassGain = 0.42 } = {}) {
    for (let t = from; t < to - 1e-9; t += beat) {
      const b = Math.round(t / beat), c = roots[Math.floor(t / bar) % roots.length];
      add(t, beat, kick, 0.95);
      if (b % 2 === 1) add(t, 0.4, clap, 0.42, 0.05);
      add(t + beat / 2, 0.08, hat, 0.17, b % 2 ? 0.35 : -0.35);
      if (hats16) { add(t + beat / 4, 0.05, hat, 0.07, -0.5); add(t + beat * 3 / 4, 0.05, hat, 0.07, 0.5); }
      for (const o of [0, beat / 2]) add(t + o, beat * 0.44, bass(n2f(c + (o ? 12 : 0))), bassGain * (o ? 1 : 0.55));
    }
  }

  // master(name)                                -> out/<name>/audio.wav + beats.json lưới đều (cách cũ)
  // master(name, { out: 'audio/music.wav' })   -> chỉ ghi file đó; lưới nhịp sẽ do beats.py đo từ chính file này
  function master(name, { delay = 0.375, out = 'audio.wav', beats: writeBeats = out === 'audio.wav', peakTo = 0.89 } = {}) {
    const D = Math.round(delay * beat * SR);
    for (let i = 0; i < N; i++) {
      const d1 = i >= D ? P[i - D] : 0, d2 = i >= 2 * D ? P[i - 2 * D] : 0, d3 = i >= 3 * D ? P[i - 3 * D] : 0;
      L[i] += P[i] + d2 * 0.3; R[i] += P[i] + d1 * 0.4 + d3 * 0.18;
    }
    let peak = 0, bad = 0;
    for (let i = 0; i < N; i++) { if (!Number.isFinite(L[i]) || !Number.isFinite(R[i])) { L[i] = R[i] = 0; bad++; }
      L[i] = Math.tanh(L[i] * 1.1); R[i] = Math.tanh(R[i] * 1.1); peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
    if (bad) console.warn(`WARNING: ${bad} NaN/Inf samples zeroed -- an instrument reads uninitialised state`);
    if (peak < 1e-4) throw new Error('mix is silent -- check instrument state (s.x || 0) and add() times');
    const g = peakTo / peak, b = Buffer.alloc(44 + N * 4);
    b.write('RIFF', 0); b.writeUInt32LE(36 + N * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16);
    b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28);
    b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 4, 40);
    for (let i = 0; i < N; i++) { b.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); b.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); }
    const dir = `out/${name}`, file = `${dir}/${out}`; mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, b);
    if (!writeBeats) { console.log(`${file}  ${LEN}s`); return file; }
    const beats = []; for (let t = 0; t < dur - 1e-9; t += beat) beats.push(+t.toFixed(4));
    writeFileSync(`${dir}/beats.json`, JSON.stringify({ bpm, offset: 0, source: 'synth', beats }, null, 1));
    console.log(`${file}  ${LEN}s  +  ${dir}/beats.json (${beats.length} beats @ ${bpm} BPM)`);
    return file;
  }

  return { SR, N, L, R, P, beat, bar, noise, frac, add, n2f, kick, clap, hat, bass, pluck, pad,
    whoosh, impact, click, riser, blip, boing, zip, wub, thump, pop, groove, master };
}
