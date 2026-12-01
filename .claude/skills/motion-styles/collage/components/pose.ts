// Chuyển động cắt giấy: keyframe giật từng 2 khung (12 hình/giây), vượt đích rồi lắc khi chạm bàn, rung tay khi đang
// chạy, mảnh nằm yên thì đứng im. Thời gian tính bằng GIÂY.
import { Easing, random } from "remotion";
import { STEP, onTwos, drawingIndex, clamp, lerp } from "./collage";

export type Ease = "linear" | "out" | "in" | "inOut" | "back" | "hold";
/** Một keyframe. `ease` là easing của đoạn ĐI TỚI keyframe này. `land` = độ lắc (độ) khi chạm, 0 = không lắc. */
export type Key = {
  t: number; x: number; y: number;
  r?: number; // xoay (độ)
  z?: number; // độ cao trên bàn: 0 nằm bàn, 1 nhấc nhẹ, 3+ đang bay → bóng xa và nhoè
  sx?: number; // lật quanh trục dọc: 1 mặt trước, -1 mặt sau
  s?: number; // cỡ (chỉ dùng cho slap 2 bản vẽ; không phóng to mượt)
  ease?: Ease; land?: number;
};
export type Pose = { x: number; y: number; r: number; z: number; sx: number; s: number; visible: boolean; moving: boolean };

const EASE: Record<Ease, (k: number) => number> = {
  linear: (k) => k,
  out: Easing.out(Easing.cubic),
  in: Easing.in(Easing.quad),
  inOut: Easing.inOut(Easing.cubic),
  back: Easing.out(Easing.back(1.6)), // vượt đích rồi về
  hold: () => 0,
};

export type PoseOpts = { twos?: boolean; jitter?: number };

/** Vị trí của mảnh ở giây t. `id` làm seed cho rung tay (mỗi mảnh rung khác nhau). */
export function pose(keys: Key[], tRaw: number, id: string | number, o: PoseOpts = {}): Pose {
  const twos = o.twos ?? true, jit = o.jitter ?? 0.7;
  const t = twos ? onTwos(tRaw) : tRaw;
  const k0 = keys[0];
  const base = (k: Key) => ({ x: k.x, y: k.y, r: k.r ?? 0, z: k.z ?? 0, sx: k.sx ?? 1, s: k.s ?? 1 });
  if (t < k0.t) return { ...base(k0), visible: false, moving: false };
  let i = keys.length - 1;
  for (let j = 0; j < keys.length - 1; j++) if (t < keys[j + 1].t) { i = j; break; }
  let p = base(keys[i]), moving = false;
  if (i < keys.length - 1) {
    const a = keys[i], b = keys[i + 1], e = EASE[b.ease ?? "out"](clamp((t - a.t) / (b.t - a.t)));
    const A = base(a), B = base(b);
    p = { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), r: lerp(A.r, B.r, e), z: lerp(A.z, B.z, e), sx: lerp(A.sx, B.sx, e), s: lerp(A.s, B.s, e) };
    // chỉ "đang chạy" khi hai keyframe thật sự khác nhau: mảnh chờ giữa hai keyframe trùng nhau phải đứng im
    const differs = Math.abs(A.x - B.x) + Math.abs(A.y - B.y) + Math.abs(A.r - B.r) + Math.abs(A.z - B.z) * 10 + Math.abs(A.sx - B.sx) * 10 + Math.abs(A.s - B.s) * 10 > 0.01;
    moving = (b.ease ?? "out") !== "hold" && differs;
  }
  // lắc khi chạm: 2–4 bản vẽ, xoay qua lại giảm dần, nảy nhẹ lên
  for (const k of keys) {
    if (!k.land) continue;
    const s = t - k.t;
    if (s < 0 || s > 0.34) continue;
    const n = Math.round(s / STEP), dec = Math.pow(0.45, n);
    p.r += k.land * dec * (n % 2 ? -1 : 1);
    p.y += (n % 2 ? 0 : -2.2) * dec * Math.sign(k.land);
  }
  if (moving && jit > 0) {
    const n = drawingIndex(t);
    p.x += (random(`${id}x${n}`) - 0.5) * 2 * jit;
    p.y += (random(`${id}y${n}`) - 0.5) * 2 * jit;
    p.r += (random(`${id}r${n}`) - 0.5) * 0.5;
  }
  return { ...p, visible: true, moving };
}

type XY = { x: number; y: number; r?: number };

/** Trượt từ ngoài vào (lệch dx, dy so với đích), vượt đích rồi lắc. */
export const slide = (t0: number, t1: number, to: XY, from: { dx: number; dy: number; dr?: number }, land = 0.9): Key[] => [
  { t: t0, x: to.x + from.dx, y: to.y + from.dy, r: (to.r ?? 0) + (from.dr ?? 0), z: 1.6 },
  { t: t1, x: to.x, y: to.y, r: to.r ?? 0, z: 0, ease: "back", land },
];

/** Đập xuống trong 2 bản vẽ: bản trước to hơn, cao hơn, nghiêng hơn; rồi ụp xuống và lắc. */
export const slap = (t0: number, to: XY, land = 1.1): Key[] => [
  { t: t0 - 2 * STEP, x: to.x - 14, y: to.y - 22, r: (to.r ?? 0) - 5, z: 4, s: 1.12 },
  { t: t0, x: to.x, y: to.y, r: to.r ?? 0, z: 0, s: 1, ease: "in", land },
];

/** Rơi từ trên cao (lệch h px theo trục y màn hình), tăng tốc rồi nảy một lần. */
export const drop = (t0: number, dur: number, to: XY, h = 700, land = 1.4): Key[] => [
  { t: t0, x: to.x, y: to.y - h, r: (to.r ?? 0) + 8, z: 4 },
  { t: t0 + dur, x: to.x, y: to.y, r: to.r ?? 0, z: 0, ease: "in", land },
  { t: t0 + dur + 0.12, x: to.x, y: to.y - 14, r: to.r ?? 0, z: 0.5, ease: "out" },
  { t: t0 + dur + 0.24, x: to.x, y: to.y, r: to.r ?? 0, z: 0, ease: "in", land: land * 0.5 },
];

/** Lật quanh trục dọc tại chỗ (sx: 1 → -1), nhấc lên giữa chừng. Mặt sau hiện khi sx < 0. */
export const flip = (t0: number, dur: number, at: XY, back = true): Key[] => [
  { t: t0, x: at.x, y: at.y, r: at.r ?? 0, z: 0, sx: back ? 1 : -1 },
  { t: t0 + dur / 2, x: at.x, y: at.y - 10, r: at.r ?? 0, z: 1.5, sx: 0, ease: "in" },
  { t: t0 + dur, x: at.x, y: at.y, r: at.r ?? 0, z: 0, sx: back ? -1 : 1, ease: "out", land: 0.8 },
];

/** Khớp ghim: góc từ a0 tới a1 có vượt đích (dùng cho tay, chân, nắp hộp). Trả về góc (độ), giật từng 2 khung. */
export const hinge = (t: number, t0: number, t1: number, a0: number, a1: number, twos = true) => {
  const tt = twos ? onTwos(t) : t;
  return lerp(a0, a1, EASE.back(clamp((tt - t0) / (t1 - t0))));
};

/** Dao động rối giấy (đung đưa, vẫy) giật từng 2 khung: biên độ amp độ, chu kỳ period giây. */
export const swing = (t: number, amp: number, period: number, phase = 0) =>
  amp * Math.sin(((onTwos(t) + phase) / period) * Math.PI * 2);
