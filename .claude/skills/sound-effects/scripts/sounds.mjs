// Thư viện tiếng + bộ máy "công thức tiếng" (recipe). Mọi tiếng, kể cả tiếng trong thư viện, đều là một công thức JSON:
//   { len, gain, layers: [ { osc, f, curve, rate, env, filter, gain, delay } ] }
//   osc    : 'sine' | 'triangle' | 'square' | 'saw' | 'noise'
//   f      : [f0, f1] Hz -- cao độ trượt từ f0 tới f1 (bỏ qua với noise)
//   curve  : 'exp' (về f1 rất nhanh, tốc độ = rate) | 'lin' (thẳng theo len của lớp)
//   env    : { type: 'perc', a, d } (đánh rồi tắt, d = tốc độ tắt) | { type: 'swell' } (to dần rồi nhỏ dần, mềm)
//            | { type: 'ramp' } (to dần, dừng ở cuối) | { type: 'hold', a, h, r }
//   filter : { type: 'lp' | 'hp', f: [fc0, fc1] } -- tần số cắt trượt fc0 -> fc1 theo len của lớp
//            { type: 'bp', f: [thấp, cao] }        -- chỉ giữ dải giữa hai mép (cố định)
//   len    : độ dài lớp (giây, mặc định = len của tiếng); delay: lớp bắt đầu muộn bao nhiêu giây
// Thông số theo hình (sfx.mjs truyền vào): pitch (nhân mọi tần số), bright (nhân tần số cắt), gain, len (giãn độ dài).
// Nhiễu dùng seed cố định nên mỗi lần chạy ra đúng cùng một tiếng.
export const SR = 48000;
const TAU = Math.PI * 2;

// ---- THƯ VIỆN: mỗi tiếng gắn với một loại sự kiện hình (xem references/library.md) ----
export const LIB = {
  click:   { use: 'con trỏ nhấn, bấm nút', len: 0.06, gain: 0.345, lufs: -36, layers: [
             { osc: 'sine', f: [1700, 1700], env: { type: 'perc', a: 0.0005, d: 130 } },
             { osc: 'sine', f: [3800, 3800], env: { type: 'perc', a: 0.0005, d: 260 }, gain: 0.4 }] },
  pop:     { use: 'vật nhỏ bật ra / phóng lên', len: 0.25, gain: 0.34, lufs: -32.5, layers: [
             { osc: 'triangle', f: [520, 1250], curve: 'exp', rate: 40, env: { type: 'perc', a: 0.002, d: 22 } }] },
  land:    { use: 'vật rơi / đáp xuống, dừng lại', len: 0.35, gain: 0.69, lufs: -27, layers: [
             { osc: 'sine', f: [180, 70], curve: 'exp', rate: 25, env: { type: 'perc', a: 0.002, d: 14 } },
             { osc: 'noise', filter: { type: 'lp', f: [1200, 400] }, env: { type: 'perc', a: 0.001, d: 45 }, gain: 0.35 }] },
  whoosh:  { use: 'khối lớn quét / lia / biến hình, chuyển cảnh', len: 0.5, gain: 0.71, lufs: -31, layers: [
             { osc: 'noise', filter: { type: 'lp', f: [260, 1500] }, env: { type: 'swell' }, gain: 1.6 }] },
  swipe:   { use: 'vật nhỏ trượt ngắn', len: 0.22, gain: 0.36, lufs: -35, layers: [
             { osc: 'noise', filter: { type: 'bp', f: [700, 2600] }, env: { type: 'swell' }, gain: 1.6 }] },
  tick:    { use: 'mỗi ký tự khi chữ tự gõ', len: 0.025, gain: 0.17, lufs: -46, layers: [
             { osc: 'sine', f: [3200, 3000], env: { type: 'perc', a: 0.0003, d: 420 } }] },
  count:   { use: 'bộ đếm số chạy (macro: chuỗi tick nhanh dần rồi chậm lại)', macro: 'count', len: 0.6, gain: 0.12, lufs: -41 },
  toggle:  { use: 'bật/tắt công tắc, đổi chế độ (pitch < 1 cho chiều tắt)', len: 0.16, gain: 0.285, lufs: -34, layers: [
             { osc: 'triangle', f: [700, 700], env: { type: 'perc', a: 0.001, d: 45 }, len: 0.08 },
             { osc: 'triangle', f: [1050, 1050], env: { type: 'perc', a: 0.001, d: 40 }, len: 0.1, delay: 0.06 }] },
  stamp:   { use: 'đóng dấu, khoá lại, chốt', len: 0.5, gain: 0.8, lufs: -25, layers: [
             { osc: 'sine', f: [140, 55], curve: 'exp', rate: 20, env: { type: 'perc', a: 0.001, d: 11 } },
             { osc: 'noise', filter: { type: 'bp', f: [1500, 3000] }, env: { type: 'perc', a: 0.001, d: 35 }, gain: 0.45 }] },
  shimmer: { use: 'lấp lánh, loá sáng, hiện ra nhẹ', len: 0.6, gain: 0.06, lufs: -38, layers: [2093, 2637, 3136, 3951, 4186].map((f, i) => (
             { osc: 'sine', f: [f, f], env: { type: 'perc', a: 0.003, d: 9 }, delay: i * 0.045, gain: 1 - i * 0.12 })) },
  rise:    { use: 'dồn trước khoảnh khắc lớn', len: 1.0, gain: 0.29, lufs: -33, layers: [
             { osc: 'noise', filter: { type: 'lp', f: [300, 3200] }, env: { type: 'ramp' }, gain: 1.2 },
             { osc: 'sine', f: [200, 820], curve: 'lin', env: { type: 'ramp' }, gain: 0.35 }] },
  thump:   { use: 'khoảnh khắc lớn: logo, CTA (trên phách mạnh)', len: 0.9, gain: 1.0, lufs: -23, layers: [
             { osc: 'sine', f: [110, 45], curve: 'exp', rate: 18, env: { type: 'perc', a: 0.002, d: 7 } },
             { osc: 'noise', filter: { type: 'lp', f: [2500, 2500] }, env: { type: 'perc', a: 0.0005, d: 160 }, gain: 0.25 }] },
};
// thứ bậc độ to (to -> nhỏ). lufs = độ to cảm nhận đã đo (EBU R128, cửa sổ 1,5 s) ở gain mặc định;
// gain mặc định được chỉnh để thứ bậc này đúng. Kiểm tra trong sound_report dùng các số này.
export const LOUDNESS_ORDER = ['thump', 'stamp', 'land', 'whoosh', 'pop', 'rise', 'toggle', 'swipe', 'click', 'shimmer', 'count', 'tick'];

let seed = 11;
const noise = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2147483648 - 1;
const frac = (x) => x - Math.floor(x);
const oscs = { sine: (p) => Math.sin(TAU * p), triangle: (p) => 1 - 4 * Math.abs(frac(p) - 0.5), square: (p) => (frac(p) < 0.5 ? 1 : -1) * 0.6, saw: (p) => (2 * frac(p) - 1) * 0.7 };
const coef = (fc) => 1 - Math.exp(-TAU * Math.min(fc, SR * 0.45) / SR);

function envAt(env = { type: 'perc', a: 0.002, d: 20 }, t, len) {
  const p = t / len;
  if (env.type === 'swell') return Math.pow(Math.sin(Math.PI * Math.min(1, p)), 3);
  if (env.type === 'ramp') return p * p * Math.min(1, (1 - p) / 0.04);
  if (env.type === 'hold') { const { a = 0.01, h = 0.1, r = 0.2 } = env; return t < a ? t / a : t < a + h ? 1 : Math.max(0, 1 - (t - a - h) / r); }
  const { a = 0.002, d = 20 } = env; return (t < a ? t / a : 1) * Math.exp(-(t - Math.min(t, a)) * d) * Math.min(1, (len - t) / 0.004);
}

// render(recipe, { pitch, bright, len }) -> Float32Array mono ở 48 kHz
export function render(recipe, { pitch = 1, bright = 1, len: L } = {}) {
  if (recipe.macro === 'count') return renderCount(recipe, { pitch, len: L });
  const stretch = L ? L / recipe.len : 1, total = (recipe.len * stretch) + Math.max(0, ...recipe.layers.map((l) => (l.delay || 0) * stretch));
  const out = new Float32Array(Math.ceil(total * SR) + 1);
  for (const ly of recipe.layers) {
    const len = (ly.len ?? recipe.len) * stretch, d0 = Math.round((ly.delay || 0) * stretch * SR), n = Math.ceil(len * SR);
    const [f0, f1] = (ly.f || [440, 440]).map((f) => f * pitch), [c0, c1] = ly.filter ? ly.filter.f.map((f) => f * bright) : [0, 0];
    let ph = 0, lp = 0, lp2 = 0, hp = 0, prev = 0;
    for (let i = 0; i < n && d0 + i < out.length; i++) {
      const t = i / SR, q = t / len;
      let v;
      if (ly.osc === 'noise') v = noise();
      else { const f = ly.curve === 'lin' ? f0 + (f1 - f0) * q : f1 + (f0 - f1) * Math.exp(-(ly.rate || 30) * t); ph += f / SR; v = oscs[ly.osc](ph); }
      if (ly.filter) {
        const ty = ly.filter.type;
        // lp/hp: tần số cắt trượt c0 -> c1 theo thời gian; bp: c0 = mép dưới (hp), c1 = mép trên (lp), cố định
        const cH = coef(ty === 'bp' ? c0 : c0 + (c1 - c0) * q), cL = coef(ty === 'bp' ? c1 : c0 + (c1 - c0) * q);
        if (ty === 'hp' || ty === 'bp') { hp = (1 - cH) * (hp + v - prev); prev = v; v = hp; }
        if (ty === 'lp' || ty === 'bp') { lp += (v - lp) * cL; lp2 += (lp - lp2) * cL; v = lp2; }
      }
      out[d0 + i] += v * envAt(ly.env, t, len) * (ly.gain ?? 1);
    }
  }
  return out;
}
function renderCount(recipe, { pitch = 1, len: L }) {
  const len = L || recipe.len, n = Math.max(4, Math.round(len * 22)), out = new Float32Array(Math.ceil((len + 0.05) * SR));
  for (let k = 0; k < n; k++) {           // nhanh dần rồi chậm lại khi về số cuối
    const q = k / (n - 1), t = len * (0.5 - 0.5 * Math.cos(Math.PI * q)), tick = render(LIB.tick, { pitch: pitch * (0.95 + 0.1 * q) });
    const s = Math.round(t * SR); for (let i = 0; i < tick.length && s + i < out.length; i++) out[s + i] += tick[i] * (k === n - 1 ? 1.6 : 1);
  }
  return out;
}
export const rms = (x) => { let s = 0; for (const v of x) s += v * v; return Math.sqrt(s / Math.max(1, x.length)); };
