// Lõi của engine collage: màu (theme), nhịp giật từng 2 khung, nhiễu có seed, mép xé.
// Mọi thứ là hàm thuần: không Math.random, không trạng thái giữa các khung.
import React from "react";
import { random } from "remotion";

/** Màu của video. LẤY TỪ style_guide.md; giá trị mặc định chỉ là ví dụ (bảng "giấy ấm" trong STYLE.md §3). */
export type CollageTheme = {
  table: string; // mặt bàn (nền texture được nhân với màu này)
  card: string; // giấy kem của cut-out và mẩu giấy
  ink: string; // mực ấm
  edge: string; // mép cắt (giấy sẫm hơn)
  back: string; // mặt sau giấy
  fringe: string; // viền sợi trắng của giấy màu xé
  shadow: string; // "r,g,b" của bóng đổ (nâu ấm, không đen tuyền)
};
export const EXAMPLE_THEME: CollageTheme = {
  table: "#EFE6D2",
  card: "#F7F0E3",
  ink: "#231C16",
  edge: "#B59C76",
  back: "#E8DEC6",
  fringe: "#FBF7EE",
  shadow: "62,40,22",
};
export const ThemeCtx = React.createContext<CollageTheme>(EXAMPLE_THEME);
export const useTheme = () => React.useContext(ThemeCtx);
/** z cộng thêm của tầng kính đang chứa mảnh (Plane ghi, Piece đọc). */
export const PlaneZCtx = React.createContext<number>(0);

/** Mảnh giấy chuyển động 12 hình/giây. Camera KHÔNG dùng hàm này. */
export const STEP = 1 / 12;
export const onTwos = (t: number) => Math.floor(t / STEP + 1e-6) * STEP;
export const drawingIndex = (t: number) => Math.floor(t / STEP + 1e-6);

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/** Nhiễu giá trị 1D, liên tục, trong [-1, 1]. */
export const noise1 = (seed: string | number, x: number) => {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  const a = random(`${seed}:${i}`) * 2 - 1, b = random(`${seed}:${i + 1}`) * 2 - 1;
  return a + (b - a) * u;
};
/** Nhiễu fractal 1D (mép xé: sóng to + răng cưa nhỏ). */
export const fbm1 = (seed: string | number, x: number, oct = 4) => {
  let s = 0, amp = 1, f = 1, norm = 0;
  for (let o = 0; o < oct; o++) {
    s += noise1(`${seed}/${o}`, x * f) * amp;
    norm += amp; amp *= 0.5; f *= 2.3;
  }
  return s / norm;
};

export type Pt = [number, number];
export const rectPts = (w: number, h: number): Pt[] => [[0, 0], [w, 0], [w, h], [0, h]];
export const ellipsePts = (rx: number, ry: number, n = 48): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [rx + rx * Math.cos(a), ry + ry * Math.sin(a)] as Pt;
  });

/**
 * Mép xé: chia nhỏ mỗi cạnh (mỗi ~`step` px) rồi dời theo pháp tuyến bằng nhiễu fractal.
 * `rough` = biên độ px (giấy màu 4–7, viền cut-out 1–2). Đa giác phải theo chiều kim đồng hồ (màn hình).
 */
export const tornPolygon = (pts: Pt[], seed: string | number, rough = 5, step = 6, outset = 0): Pt[] => {
  const out: Pt[] = [];
  let dist = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length];
    const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / step));
    const nx = (y1 - y0) / (len || 1), ny = -(x1 - x0) / (len || 1); // pháp tuyến hướng ra ngoài
    for (let k = 0; k < n; k++) {
      const u = k / n, d = dist + u * len;
      // viền sợi (outset > 0) đi theo đúng mép xé (cùng seed) và chỉ dày mỏng quanh `outset`, không bao giờ thành dải to
      const fr = outset > 0 ? outset * (0.45 + 1.1 * (fbm1(`${seed}~fr`, d / 14) * 0.5 + 0.5)) : 0;
      const off = fr + rough * (fbm1(seed, d / 38) * 0.75 + (random(`${seed}#${Math.round(d)}`) - 0.5) * 0.5);
      out.push([x0 + (x1 - x0) * u + nx * off, y0 + (y1 - y0) * u + ny * off]);
    }
    dist += len;
  }
  return out;
};
export const ptsToPath = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") + "Z";
