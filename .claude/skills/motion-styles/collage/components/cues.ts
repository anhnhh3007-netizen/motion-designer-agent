// Sinh cue SFX cho src/cues.ts từ chính keyframe của mảnh giấy, để tiếng luôn khớp hình khi đổi mốc.
// Tên tiếng theo thư viện skill sound-effects. Mỗi cue có `cause` (vật nhìn thấy trên hình).
import type { Key } from "./pose";
import { ransomTimes, typeTimes, slipLandAt } from "./Slip";

export type Cue = { t: number; type: string; cause: string; pan?: number; pitch?: number; len?: number; vol?: number };

type Opt = { pan?: number; size?: "s" | "m" | "l"; vol?: number };
const PITCH = { s: 1.25, m: 1, l: 0.8 };

/** Mảnh giấy: trượt → swipe, chạm bàn → land, đập (slap) → stamp, lật → whoosh, rơi cao → thump khi chạm. */
export const pieceCues = (keys: Key[], name: string, o: Opt = {}): Cue[] => {
  const out: Cue[] = [], pitch = PITCH[o.size ?? "m"], vol = o.vol ?? 1;
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i], len = b.t - a.t;
    const isSlap = (a.s ?? 1) > 1.05 && len < 0.25;
    const isFlip = Math.sign(a.sx ?? 1) !== Math.sign(b.sx ?? 1) || (b.sx === 0);
    if (isFlip && (b.sx ?? 1) === 0) out.push({ t: a.t, type: "whoosh", len: len * 2, pan: o.pan, pitch: pitch * 1.3, vol: 0.5 * vol, cause: `${name} lật mặt` });
    else if (!isSlap && (a.z ?? 0) < 3 && Math.hypot(b.x - a.x, b.y - a.y) > 120 && i === 1)
      out.push({ t: a.t, type: "swipe", len, pan: o.pan, pitch, vol: 0.7 * vol, cause: `${name} trượt vào` });
    if (b.land) {
      const fell = (a.z ?? 0) >= 3 && !isSlap;
      out.push({ t: b.t, type: isSlap ? "stamp" : fell ? "thump" : "land", pan: o.pan, pitch, vol: (isSlap ? 0.8 : 0.6) * vol, cause: `${name} ${isSlap ? "đập xuống" : "chạm bàn"}` });
    }
  }
  return out;
};

/** Mẩu đánh máy: tiếng mẩu giấy chạm bàn (nếu Slip tự đập vào, `enter`), rồi một `tick` mỗi `every` ký tự. */
export const typeCues = (text: string, t0: number, cps: number, name: string, o: Opt & { every?: number; enter?: number | null } = {}): Cue[] => [
  ...(o.enter === null ? [] : [{ t: slipLandAt(t0, o.enter ?? 0.2), type: "land", pan: o.pan, pitch: 1.3, vol: 0.4 * (o.vol ?? 1), cause: `${name}: mẩu giấy đặt xuống` }]),
  ...typeTimes(text, t0, cps)
    .filter((_, i) => i % (o.every ?? (cps > 14 ? 2 : 1)) === 0)
    .map((t) => ({ t, type: "tick", pan: o.pan, vol: 0.35 * (o.vol ?? 1), cause: `${name}: phím gõ` })),
];

/** Chữ cắt báo: mỗi ký tự đập xuống một tiếng `stamp`, cao dần (một chuỗi đi lên). */
export const ransomCues = (text: string, t0: number, step: number, name: string, o: Opt = {}): Cue[] =>
  ransomTimes(text, t0, step).map((t, i) => ({ t, type: "stamp", pan: o.pan, pitch: 1 + i * 0.04, vol: 0.55 * (o.vol ?? 1), cause: `${name}: ký tự ${i + 1} đập xuống` }));

/** pan (-1..1) từ toạ độ x trên màn hình. */
export const panOf = (screenX: number, W = 1920) => Math.max(-0.8, Math.min(0.8, (screenX / W) * 2 - 1));
