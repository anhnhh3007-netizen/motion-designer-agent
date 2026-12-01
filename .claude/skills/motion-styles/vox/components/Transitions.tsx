// Chuyển cảnh chung của Vox (rules.md "Chuyển cảnh"): blob-zoom (chính), push, giấy xé lộ lớp sau, bay xuyên lớp.
// Không dissolve. Thời gian bằng GIÂY. `from` = cảnh cũ, `to` = cảnh mới (mỗi cái là một lớp toàn khung).
import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { ColorWipe } from "./ColorWipe";
import { VOX, seg, useVoxT, usePop, lerp } from "./vox";

const U = VOX.U;

/** Đốm vàng nở từ (cx, cy) trong ~0,2 s; thẻ/trang mới phóng song song trong đốm (t0+2 → t0+12 khung), rồi tràn khung. */
export const BlobZoom: React.FC<{
  at: number; from: React.ReactNode; to: React.ReactNode; cx?: number; cy?: number; color?: string; dur?: number;
}> = ({ at, from, to, cx = 0.5, cy = 0.45, color = U.yellow, dur = 0.2 }) => {
  const t = useVoxT();
  const pop = usePop();
  if (t < at) return <AbsoluteFill>{from}</AbsoluteFill>;
  const r = seg(t, at, dur, "out"); // bán kính đốm 0..1 (1 = phủ khung)
  const grow = pop(t, at + 2 / 60); // thẻ mới phóng song song, có nảy
  const open = seg(t, at + dur, 0.18, "out"); // sau khi đốm đủ cỡ, trang mới tràn khung
  const R = lerp(0, 0.75, r) + open * 0.6; // theo tỉ lệ đường chéo
  const clip = `circle(${(R * 100).toFixed(2)}% at ${cx * 100}% ${cy * 100}%)`;
  const ring = `circle(${(Math.min(R + 0.012, 1.5) * 100).toFixed(2)}% at ${cx * 100}% ${cy * 100}%)`;
  return (
    <AbsoluteFill>
      {open < 1 && <AbsoluteFill>{from}</AbsoluteFill>}
      <AbsoluteFill style={{ background: color, clipPath: ring }} />
      <AbsoluteFill style={{ clipPath: clip, transform: `scale(${lerp(0.55, 1, grow)})`,
        transformOrigin: `${cx * 100}% ${cy * 100}%` }}>{to}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Đẩy trang: trang mới trượt vào và đẩy trang cũ ra cùng hướng, ease-out không nảy, ~0,25 s. */
export const PushTransition: React.FC<{
  at: number; from: React.ReactNode; to: React.ReactNode; dir?: "left" | "right" | "up" | "down"; dur?: number;
}> = ({ at, from, to, dir = "left", dur = 0.25 }) => {
  const t = useVoxT();
  const k = seg(t, at, dur, "out");
  const v = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[dir];
  const tf = (o: number) => `translate(${(v[0] * (k - o) * 100).toFixed(2)}%, ${(v[1] * (k - o) * 100).toFixed(2)}%)`;
  return (
    <AbsoluteFill>
      {k < 1 && <AbsoluteFill style={{ transform: tf(0) }}>{from}</AbsoluteFill>}
      {k > 0 && <AbsoluteFill style={{ transform: tf(1) }}>{to}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

/** Giấy xé lộ lớp sau: mép xé răng cưa chạy ngang khung (~0,35 s), lớp trên bị kéo đi, có viền giấy trắng ở mép xé. */
export const TearReveal: React.FC<{
  at: number; from: React.ReactNode; to: React.ReactNode; dur?: number; seed?: string; teeth?: number;
}> = ({ at, from, to, dur = 0.35, seed = "tear", teeth = 22 }) => {
  const t = useVoxT();
  const k = seg(t, at, dur, "inOut");
  if (k >= 1) return <AbsoluteFill>{to}</AbsoluteFill>;
  const edge = lerp(-8, 112, k); // % chiều ngang của mép xé
  const pts: string[] = [];
  for (let i = 0; i <= teeth; i++) {
    const y = (i / teeth) * 100;
    const x = edge + (random(`${seed}:${i}`) - 0.5) * 6 + (i % 2 ? 1.5 : -1.5);
    pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  const keep = `polygon(${pts.join(", ")}, 110% 100%, 110% 0%)`; // phần lớp cũ còn lại bên phải mép
  const rim = pts.map((p) => p.replace(/^(-?[\d.]+)%/, (_, a) => `${(parseFloat(a) - 0.6).toFixed(2)}%`));
  const rimClip = `polygon(${rim.join(", ")}, 110% 100%, 110% 0%)`;
  return (
    <AbsoluteFill>
      <AbsoluteFill>{to}</AbsoluteFill>
      <AbsoluteFill style={{ background: U.stickerWhite, clipPath: rimClip, filter: `drop-shadow(-4px 3px 5px ${U.shadow})` }} />
      <AbsoluteFill style={{ clipPath: keep, transform: `translateX(${(k * 4).toFixed(2)}%) rotate(${k * 1.5}deg)` }}>{from}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Camera bay xuyên lớp: các lớp (sau → trước) phóng to với tốc độ theo độ sâu; lớp trước vượt qua camera rồi mất,
 *  cảnh mới (lớp sau cùng) ổn định ở scale 1. Dùng khi sang chương. Không giả 3D người. */
export const FlyThrough: React.FC<{ at: number; layers: React.ReactNode[]; dur?: number; depth?: number }> = ({
  at, layers, dur = 0.6, depth = 2.2 }) => {
  const t = useVoxT();
  const k = seg(t, at, dur, "out");
  const n = layers.length;
  return (
    <AbsoluteFill>
      {layers.map((layer, i) => {
        const d = (i + 1) / n; // 0..1: lớp trước bay nhanh hơn
        const s = i === 0 ? lerp(0.7, 1, k) : 1 + k * depth * d * 4;
        if (s > 3.5) return null; // đã vượt qua camera
        return <AbsoluteFill key={i} style={{ transform: `scale(${s.toFixed(4)})` }}>{layer}</AbsoluteFill>;
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------------------------
// Thêm 2026-11-26 (bốn chế độ): blob sạch cho khung dọc, chuyển cảnh của 09, và bộ chọn theo bảng phong cách.

/** Blob sạch: đốm vàng nở từ (cx, cy) phủ cảnh cũ (~0,24 s), cảnh mới mở bằng vòng tròn cùng tâm trễ 0,1 s. Không thu
 *  nhỏ cảnh mới (BlobZoom thu nhỏ trang mới nên lộ mép giấy thành khung chữ "O" ở khung dọc: video france-protests). */
export const BlobReveal: React.FC<{ at: number; from: React.ReactNode; to: React.ReactNode; cx?: number; cy?: number; color?: string }> = ({
  at, from, to, cx = 0.5, cy = 0.5, color = U.yellow }) => {
  const t = useVoxT();
  if (t < at) return <AbsoluteFill>{from}</AbsoluteFill>;
  const r1 = seg(t, at, 0.24, "out") * 120, r2 = seg(t, at + 0.1, 0.32, "out") * 120;
  const pos = `at ${cx * 100}% ${cy * 100}%`;
  return (
    <AbsoluteFill>
      {r2 < 120 && <AbsoluteFill>{from}</AbsoluteFill>}
      {r2 < 120 && <AbsoluteFill style={{ background: color, clipPath: `circle(${r1.toFixed(2)}% ${pos})` }} />}
      {r2 > 0 && <AbsoluteFill style={{ clipPath: `circle(${r2.toFixed(2)}% ${pos})` }}>{to}</AbsoluteFill>}
    </AbsoluteFill>
  );
};

/** Jump zoom trong cảnh (09, transitions.md §8): ở `at` phóng 1 → k không nội suy, nhoè 0 → 8 px 4 khung trước, 10 → 0 px 12 khung sau. */
export const JumpZoom: React.FC<{ at: number; k?: number; origin?: string; children: React.ReactNode }> = ({ at, k = 2, origin = "50% 40%", children }) => {
  const t = useRawTime();
  const s = t < at ? 1 : k;
  const blur = t < at ? Math.max(0, 8 * (1 - (at - t) / (4 / 60))) : 10 * (1 - seg(t, at, 12 / 60, "outLong"));
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origin, filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined }}>{children}</AbsoluteFill>;
};

/** Blur cut (09, transitions.md §9): cảnh cũ nhoè 0 → 6 px trong 4 khung, cắt, cảnh mới nhoè 10 → 0 px + scale 1,25 → 1 trong 8 khung. */
export const BlurCut: React.FC<{ at: number; from: React.ReactNode; to: React.ReactNode }> = ({ at, from, to }) => {
  const t = useRawTime();
  if (t < at) {
    const b = Math.max(0, 6 * (1 - (at - t) / (4 / 60)));
    return <AbsoluteFill style={{ filter: b > 0.05 ? `blur(${b.toFixed(2)}px)` : undefined }}>{from}</AbsoluteFill>;
  }
  const k = seg(t, at, 8 / 60, "out");
  return <AbsoluteFill style={{ filter: k < 1 ? `blur(${(10 * (1 - k)).toFixed(2)}px)` : undefined, transform: `scale(${lerp(1.25, 1, k)})` }}>{to}</AbsoluteFill>;
};

/** Whip ngang nhoè (09, transitions.md §10): 4 khung cuối cảnh cũ dịch trái 4 %W + nhoè ngang, rồi cắt. */
export const WhipCut: React.FC<{ at: number; from: React.ReactNode; to: React.ReactNode }> = ({ at, from, to }) => {
  const t = useRawTime();
  if (t >= at) return <AbsoluteFill>{to}</AbsoluteFill>;
  const p = Math.max(0, 1 - (at - t) / (4 / 60));
  return (
    <AbsoluteFill style={{ transform: `translateX(${(-4 * p).toFixed(2)}%)`, filter: p > 0 ? `blur(${(10 * p).toFixed(1)}px)` : undefined }}>{from}</AbsoluteFill>
  );
};

const useRawTime = () => useCurrentFrame() / useVideoConfig().fps;

/** Thời lượng hiệu lực của mỗi kiểu chuyển cảnh (giây sau `at` còn cần render cả hai cảnh). */
export const TRANSITION_TAIL: Record<string, number> = { blob: 0.45, push: 0.3, tear: 0.4, wipe: 0.5, fly: 0.65, jump: 0, blurcut: 0.15, whip: 0, cut: 0 };

/** Chuyển cảnh theo tên (bảng phong cách liệt kê tên được phép). `wipe` cần ColorWipe: chương mới lộ sau dải màu. */
export const LookTransition: React.FC<{
  kind: string; at: number; from: React.ReactNode; to: React.ReactNode; dir?: "left" | "right" | "up" | "down"; cx?: number; cy?: number; color?: string;
}> = ({ kind, at, from, to, dir = "left", cx, cy, color }) => {
  const t = useRawTime();
  switch (kind) {
    case "blob": return <BlobReveal at={at} from={from} to={to} cx={cx} cy={cy} color={color} />;
    case "push": return <PushTransition at={at} from={from} to={to} dir={dir} dur={0.3} />;
    case "tear": return <TearReveal at={at} from={from} to={to} dur={0.4} />;
    case "blurcut": return <BlurCut at={at} from={from} to={to} />;
    case "whip": return <WhipCut at={at} from={from} to={to} />;
    case "fly": return <FlyThrough at={at} layers={[to, from]} />;
    case "wipe": return <AbsoluteFill>{from}<ColorWipe at={at} edgeTo={0} color={color}>{to}</ColorWipe></AbsoluteFill>;
    default: return <AbsoluteFill>{t < at ? from : to}</AbsoluteFill>; // cut, jump (jump nằm trong cảnh)
  }
};
