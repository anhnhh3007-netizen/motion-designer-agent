// Nét vẽ tay (bút dạ) tự vẽ ra: vòng khoanh, mũi tên, dấu X, gạch chân, gạch đứt. Nét hơi rung có seed; vẽ trong
// 0,2–0,5 s (motion.md §2). Nét khoanh nên bắt đầu 0,1–0,15 s TRƯỚC từ khoá được đọc (motion.md §8).
import React from "react";
import { random } from "remotion";
import { useVoxT, seg, VOX } from "./vox";
import { useLook } from "./looks";

type Box = { x: number; y: number; w: number; h: number }; // toạ độ cha / thế giới

const wob = (seed: string, i: number, amp: number) => (random(`${seed}:${i}`) - 0.5) * 2 * amp;

const circlePath = (b: Box, seed: string) => {
  const cx = b.x + b.w / 2, cy = b.y + b.h / 2, rx = b.w / 2, ry = b.h / 2, n = 40, turn = 1.12, a0 = -2.2;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2 * turn, grow = 1 + 0.06 * (i / n);
    return [cx + Math.cos(a) * rx * grow + wob(seed, i, rx * 0.025), cy + Math.sin(a) * ry * grow + wob(seed, i + 99, ry * 0.035)];
  });
  return "M" + pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join("L");
};
const arrowPath = (b: Box, seed: string) => {
  // từ góc trái-dưới tới góc phải-trên của hộp, cong nhẹ, đầu mũi tên hai nét
  const x0 = b.x, y0 = b.y + b.h, x1 = b.x + b.w, y1 = b.y;
  const mx = (x0 + x1) / 2 + b.h * 0.25 + wob(seed, 1, 6), my = (y0 + y1) / 2 + b.w * 0.12;
  const ang = Math.atan2(y1 - my, x1 - mx), L = Math.max(18, Math.hypot(b.w, b.h) * 0.12);
  const h1 = [x1 - L * Math.cos(ang - 0.5), y1 - L * Math.sin(ang - 0.5)], h2 = [x1 - L * Math.cos(ang + 0.5), y1 - L * Math.sin(ang + 0.5)];
  return `M${x0},${y0} Q${mx},${my} ${x1},${y1} M${h1[0]},${h1[1]} L${x1},${y1} L${h2[0]},${h2[1]}`;
};
const xPath = (b: Box, seed: string) =>
  `M${b.x + wob(seed, 1, 4)},${b.y} L${b.x + b.w},${b.y + b.h + wob(seed, 2, 4)} M${b.x + b.w + wob(seed, 3, 4)},${b.y} L${b.x},${b.y + b.h + wob(seed, 4, 4)}`;
const linePath = (b: Box, seed: string) => {
  const n = 8;
  return "M" + Array.from({ length: n + 1 }, (_, i) => `${b.x + (b.w * i) / n},${b.y + b.h + wob(seed, i, b.h * 0.15 + 1.5)}`).join("L");
};

export const HandDrawnMark: React.FC<{
  kind: "circle" | "arrow" | "x" | "underline" | "dashed";
  box: Box; at: number; dur?: number; color?: string; width?: number; seed?: string;
}> = ({ kind, box, at, dur, color, width = 7, seed = "mk" }) => {
  const t = useVoxT();
  const L = useLook();
  color = color ?? L.alert;
  if (t < at) return null;
  const d = dur ?? (kind === "circle" ? 0.3 : kind === "arrow" ? 0.35 : 0.25);
  const k = seg(t, at, d, "draw");
  const path = kind === "circle" ? circlePath(box, seed) : kind === "arrow" ? arrowPath(box, seed) : kind === "x" ? xPath(box, seed) : linePath(box, seed);
  const pad = 40;
  const common = { fill: "none", stroke: color, strokeWidth: width, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} width={1} height={1}>
      {kind === "dashed" ? (
        <>
          <clipPath id={`clip-${seed}`}><rect x={box.x - pad} y={box.y - pad} width={(box.w + 2 * pad) * k} height={box.h + 2 * pad} /></clipPath>
          <path d={path} {...common} strokeDasharray={`${width * 3} ${width * 2}`} clipPath={`url(#clip-${seed})`} />
        </>
      ) : (
        <path d={path} {...common} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      )}
    </svg>
  );
};
