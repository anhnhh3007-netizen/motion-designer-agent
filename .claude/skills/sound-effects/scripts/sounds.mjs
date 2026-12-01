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
//   crackle: { rate, width, mix } -- nhân lớp với chuỗi xung ngẫu nhiên (có seed): rate xung/giây, mỗi xung tắt trong
//            `width` giây; mix 0..1 (1 = chỉ còn xung). Cho giấy sột soạt, băng dính bóc, khoá kéo, phấn, que diêm.
//   trem   : { f: [f0, f1], depth } -- rung biên độ, tần số trượt f0 -> f1 theo len của lớp (động cơ, đồng xu xoay)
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
// ---- TIẾNG XÚC GIÁC (tactile, 2026-11-27): vật thật trên bàn — giấy, băng dính, máy chữ, máy ảnh, gỗ, công tắc.
// Hợp với style vox (bàn hồ sơ giấy, tư liệu, lưu trữ); bảng ánh xạ sự kiện hình → tiếng: motion-styles/vox/sound.md.
// Mỗi tiếng ghi `tier` = tiếng cũ cùng bậc độ to (dùng cho LOUDNESS_ORDER và kiểm thứ bậc). `ends: true` = tiếng KẾT THÚC đúng
// thời điểm cue (như whoosh / rise); còn lại bắt đầu ở thời điểm cue (chuyển cảnh: cue đặt ở lúc chuyển cảnh bắt đầu).
const nz = (lo, hi) => ({ osc: 'noise', filter: { type: 'bp', f: [lo, hi] } });
export const TACTILE = {
  paper_place:   { use: 'ảnh / mảnh giấy đặt xuống bàn (paper movement)', tier: 'swipe', len: 0.28, gain: 0.211, lufs: -35, layers: [
                   { ...nz(900, 5000), env: { type: 'swell' }, crackle: { rate: 180, width: 0.004, mix: 0.6 }, gain: 1.4 },
                   { osc: 'sine', f: [160, 90], curve: 'exp', rate: 30, env: { type: 'perc', a: 0.002, d: 30 }, gain: 0.35, delay: 0.16, len: 0.12 }] },
  page_flick:    { use: 'lật / đẩy trang nhanh (quick page flick)', tier: 'whoosh', len: 0.2, gain: 0.341, lufs: -31, layers: [
                   { ...nz(1500, 7000), env: { type: 'swell' }, crackle: { rate: 420, width: 0.002, mix: 0.65 }, gain: 1.6 },
                   { osc: 'noise', filter: { type: 'lp', f: [3000, 800] }, env: { type: 'perc', a: 0.001, d: 40 }, gain: 0.6, delay: 0.14, len: 0.08 }] },
  paper_tear:    { use: 'giấy xé lộ lớp sau', tier: 'whoosh', len: 0.45, gain: 0.123, lufs: -31, layers: [
                   { ...nz(800, 6000), env: { type: 'hold', a: 0.02, h: 0.33, r: 0.08 }, crackle: { rate: 900, width: 0.0015, mix: 0.85 }, gain: 1.8 }] },
  sticky_peel:   { use: 'bóc / dán nhãn băng dính (sticky note peel)', tier: 'toggle', len: 0.32, gain: 0.206, lufs: -34, layers: [
                   { ...nz(2000, 8000), env: { type: 'ramp' }, crackle: { rate: 1200, width: 0.0008, mix: 0.9 }, gain: 1.8 },
                   { osc: 'sine', f: [2500, 2400], env: { type: 'perc', a: 0.0005, d: 120 }, gain: 0.25, delay: 0.3, len: 0.04 }] },
  velcro_rip:    { use: 'giật mạnh, khối màu quét qua (velcro rip)', tier: 'whoosh', len: 0.42, gain: 0.105, lufs: -31, layers: [
                   { ...nz(600, 5000), env: { type: 'hold', a: 0.01, h: 0.32, r: 0.08 }, crackle: { rate: 2200, width: 0.0012, mix: 1 }, gain: 2 }] },
  shutter_snap:  { use: 'màn trập máy ảnh: ảnh hiện ra, jump zoom (film camera shutter snap)', tier: 'pop', len: 0.14, gain: 1.123, lufs: -32.5, layers: [
                   { ...nz(2000, 9000), env: { type: 'perc', a: 0.0003, d: 300 }, gain: 1.2, len: 0.04 },
                   { ...nz(2000, 9000), env: { type: 'perc', a: 0.0003, d: 260 }, gain: 0.9, delay: 0.055, len: 0.05 },
                   { osc: 'sine', f: [900, 500], curve: 'exp', rate: 60, env: { type: 'perc', a: 0.0005, d: 120 }, gain: 0.3 },
                   { ...nz(3000, 6000), env: { type: 'perc', a: 0.001, d: 60 }, gain: 0.2, delay: 0.02 }] },
  polaroid_eject:{ use: 'thẻ ảnh trượt ra (polaroid eject pop)', tier: 'pop', len: 0.85, gain: 0.304, lufs: -32.5, layers: [
                   { osc: 'saw', f: [95, 95], filter: { type: 'lp', f: [600, 600] }, env: { type: 'hold', a: 0.03, h: 0.5, r: 0.08 }, trem: { f: [28, 28], depth: 0.4 }, gain: 0.7 },
                   { ...nz(1500, 4000), env: { type: 'hold', a: 0.05, h: 0.45, r: 0.1 }, gain: 0.3 },
                   { osc: 'triangle', f: [600, 1100], curve: 'exp', rate: 40, env: { type: 'perc', a: 0.002, d: 25 }, gain: 0.8, delay: 0.66, len: 0.15 }] },
  typewriter:    { use: 'gõ từng ký tự (typewriter)', tier: 'count', len: 0.09, gain: 0.337, lufs: -42, layers: [
                   { ...nz(1800, 6500), env: { type: 'perc', a: 0.0003, d: 260 }, gain: 1.2 },
                   { osc: 'sine', f: [220, 150], curve: 'exp', rate: 60, env: { type: 'perc', a: 0.001, d: 60 }, gain: 0.4 },
                   { osc: 'sine', f: [3100, 3100], env: { type: 'perc', a: 0.0005, d: 90 }, gain: 0.12 }] },
  typewriter_bell:{ use: 'gõ xong một dòng (chuông máy chữ)', tier: 'shimmer', len: 0.8, gain: 0.089, lufs: -38, layers: [
                   { osc: 'sine', f: [2200, 2200], env: { type: 'perc', a: 0.001, d: 6 } },
                   { osc: 'sine', f: [3310, 3310], env: { type: 'perc', a: 0.001, d: 8 }, gain: 0.5 }] },
  button_click:  { use: 'chữ / từ bật, bấm nút cơ (mechanical button click)', tier: 'click', len: 0.07, gain: 1.228, lufs: -36, layers: [
                   { ...nz(2500, 7000), env: { type: 'perc', a: 0.0003, d: 500 }, gain: 1.2 },
                   { ...nz(1500, 5000), env: { type: 'perc', a: 0.0003, d: 400 }, gain: 0.7, delay: 0.025 },
                   { osc: 'sine', f: [1200, 1100], env: { type: 'perc', a: 0.0005, d: 200 }, gain: 0.3 }] },
  wood_tap:      { use: 'nhãn / số bật, gõ nhẹ (wood block tap)', tier: 'click', len: 0.2, gain: 0.252, lufs: -36, layers: [
                   { osc: 'sine', f: [1050, 980], curve: 'exp', rate: 40, env: { type: 'perc', a: 0.0008, d: 45 } },
                   { osc: 'sine', f: [2500, 2500], env: { type: 'perc', a: 0.0005, d: 90 }, gain: 0.3 },
                   { ...nz(1000, 4000), env: { type: 'perc', a: 0.0003, d: 400 }, gain: 0.3 }] },
  pencil_scratch:{ use: 'nét vẽ tay: khoanh, X, mũi tên, gạch chân (pencil scratch)', tier: 'swipe', len: 0.35, gain: 0.196, lufs: -35, layers: [
                   { ...nz(3000, 9000), env: { type: 'swell' }, crackle: { rate: 300, width: 0.003, mix: 0.5 }, gain: 1.4 },
                   { ...nz(600, 1500), env: { type: 'swell' }, gain: 0.4 }] },
  chalk_drag:    { use: 'vệt tô / nét trên nền tối (chalk drag)', tier: 'swipe', len: 0.4, gain: 0.201, lufs: -35, layers: [
                   { ...nz(1200, 5000), env: { type: 'swell' }, crackle: { rate: 120, width: 0.006, mix: 0.7 }, gain: 1.5 },
                   { osc: 'sine', f: [1900, 2100], curve: 'lin', env: { type: 'swell' }, trem: { f: [18, 24], depth: 0.6 }, gain: 0.04 }] },
  zipper:        { use: 'dây đỏ chạy nối các điểm (zipper)', tier: 'swipe', len: 0.4, gain: 0.128, lufs: -35, layers: [
                   { ...nz(1500, 6000), env: { type: 'swell' }, crackle: { rate: 350, width: 0.003, mix: 1 }, gain: 1.8 }] },
  cloth_swish:   { use: 'khối lớn quét, blob, wipe, camera bay (cloth movement)', tier: 'whoosh', len: 0.45, gain: 0.661, lufs: -31, layers: [
                   { osc: 'noise', filter: { type: 'lp', f: [400, 1800] }, env: { type: 'swell' }, gain: 1.5 },
                   { ...nz(200, 800), env: { type: 'swell' }, gain: 0.7 }] },
  coin_spin:     { use: 'bộ đếm số cuộn rồi dừng (coin spin on table)', tier: 'shimmer', len: 1.1, gain: 0.042, lufs: -38, layers: [
                   { osc: 'sine', f: [2800, 2800], env: { type: 'hold', a: 0.005, h: 0.8, r: 0.3 }, trem: { f: [6, 34], depth: 0.9 } },
                   { osc: 'sine', f: [4200, 4200], env: { type: 'hold', a: 0.005, h: 0.8, r: 0.3 }, trem: { f: [6, 34], depth: 0.9 }, gain: 0.4 },
                   { ...nz(1500, 5000), env: { type: 'perc', a: 0.0005, d: 200 }, gain: 0.6, delay: 1.0, len: 0.08 }] },
  drawer_slam:   { use: 'khoảnh khắc lớn, chốt kết luận (drawer slam)', tier: 'thump', len: 0.7, gain: 1.129, lufs: -23, layers: [
                   { osc: 'sine', f: [120, 55], curve: 'exp', rate: 20, env: { type: 'perc', a: 0.001, d: 9 } },
                   { osc: 'noise', filter: { type: 'lp', f: [2500, 600] }, env: { type: 'perc', a: 0.0005, d: 30 }, gain: 0.7 },
                   { ...nz(1500, 4000), env: { type: 'perc', a: 0.001, d: 25 }, crackle: { rate: 300, width: 0.003, mix: 0.6 }, gain: 0.4, delay: 0.03 }] },
  switch_flick:  { use: 'hộp nhãn mở, bật đổi trạng thái (light switch flick)', tier: 'toggle', len: 0.07, gain: 1.114, lufs: -34, layers: [
                   { ...nz(1500, 6000), env: { type: 'perc', a: 0.0003, d: 450 }, gain: 1.3 },
                   { osc: 'sine', f: [600, 560], env: { type: 'perc', a: 0.0005, d: 150 }, gain: 0.45 }] },
  breaker_on:    { use: 'bật chương tối / màn hình lưu trữ (circuit breaker on)', tier: 'stamp', len: 0.55, gain: 1.549, lufs: -25, layers: [
                   { ...nz(800, 5000), env: { type: 'perc', a: 0.0003, d: 180 }, gain: 1.2 },
                   { osc: 'sine', f: [180, 90], curve: 'exp', rate: 25, env: { type: 'perc', a: 0.001, d: 25 }, gain: 0.7 },
                   { osc: 'sine', f: [100, 100], env: { type: 'hold', a: 0.05, h: 0.25, r: 0.15 }, gain: 0.12, delay: 0.05 }] },
  vhs_snap:      { use: 'cắt sang cảnh lưu trữ, khối khớp vào (VHS cassette snap-in)', tier: 'land', len: 0.4, gain: 1.156, lufs: -27, layers: [
                   { ...nz(2000, 6000), env: { type: 'perc', a: 0.0003, d: 350 }, gain: 1 },
                   { osc: 'sine', f: [160, 90], curve: 'exp', rate: 30, env: { type: 'perc', a: 0.001, d: 30 }, gain: 0.8, delay: 0.06 },
                   { osc: 'noise', filter: { type: 'lp', f: [1500, 400] }, env: { type: 'perc', a: 0.001, d: 40 }, gain: 0.5, delay: 0.06 },
                   { ...nz(2500, 6000), env: { type: 'perc', a: 0.001, d: 30 }, crackle: { rate: 400, width: 0.002, mix: 0.8 }, gain: 0.4, delay: 0.1 }] },
  box_lid_pop:   { use: 'thẻ / hộp lớn bật mở, lộ đáp án (box lid pop open)', tier: 'pop', len: 0.3, gain: 0.305, lufs: -32.5, layers: [
                   { osc: 'sine', f: [220, 700], curve: 'exp', rate: 60, env: { type: 'perc', a: 0.001, d: 25 } },
                   { ...nz(800, 3000), env: { type: 'perc', a: 0.0005, d: 120 }, gain: 0.35 },
                   { osc: 'sine', f: [140, 120], env: { type: 'perc', a: 0.001, d: 30 }, gain: 0.35, delay: 0.02 }] },
  match_strike:  { use: 'dồn trước khoảnh khắc nóng, đánh dấu điểm nóng (match strike)', tier: 'rise', ends: true, len: 0.6, gain: 0.245, lufs: -33, layers: [
                   { ...nz(2000, 8000), env: { type: 'hold', a: 0.005, h: 0.11, r: 0.05 }, crackle: { rate: 500, width: 0.002, mix: 0.8 }, gain: 1.6, len: 0.17 },
                   { osc: 'noise', filter: { type: 'lp', f: [800, 3000] }, env: { type: 'swell' }, gain: 0.9, delay: 0.1, len: 0.5 }] },
};
Object.assign(LIB, TACTILE);

// thứ bậc độ to (to -> nhỏ). lufs = độ to cảm nhận đã đo (EBU R128, cửa sổ 1,5 s) ở gain mặc định;
// gain mặc định được chỉnh để thứ bậc này đúng. Kiểm tra trong sound_report dùng các số này.
const BASE_ORDER = ['thump', 'stamp', 'land', 'whoosh', 'pop', 'rise', 'toggle', 'swipe', 'click', 'shimmer', 'count', 'tick'];
// tiếng xúc giác đứng ngay sau tiếng cũ cùng bậc (`tier`)
export const LOUDNESS_ORDER = BASE_ORDER.flatMap((k) => [k, ...Object.keys(TACTILE).filter((n) => TACTILE[n].tier === k)]);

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
    let ph = 0, lp = 0, lp2 = 0, hp = 0, prev = 0, cr = 0, tph = 0;
    const ck = ly.crackle, tr = ly.trem;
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
      if (ck) { // xung ngẫu nhiên: mỗi mẫu có xác suất rate/SR khởi một xung, xung tắt theo width
        cr *= Math.exp(-1 / (Math.max(1e-4, ck.width) * SR));
        if ((noise() + 1) / 2 < ck.rate / SR) cr = 0.6 + 0.4 * Math.abs(noise());
        const m = ck.mix ?? 0.7; v *= (1 - m) + m * cr * 2.2;
      }
      if (tr) { const tf = tr.f[0] + (tr.f[1] - tr.f[0]) * q; tph += tf / SR; v *= 1 - tr.depth * (0.5 + 0.5 * Math.sin(TAU * tph)); }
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
