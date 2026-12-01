// Một mảnh giấy trên bàn: mép cắt (độ dày), bóng đổ theo độ cao z, mặt sau khi lật.
// Bóng và mép đặt theo toạ độ MÀN HÌNH (nguồn sáng cố định góc trên trái), không xoay theo mảnh:
// lớp ngoài chỉ dời vị trí và mang filter, lớp trong mới xoay / lật.
import React from "react";
import { Img, staticFile } from "remotion";
import { useTheme, PlaneZCtx } from "./collage";
import type { Pose } from "./pose";

/** Mảnh đứng yên (không keyframe). */
export const still = (x: number, y: number, r = 0, z = 0): Pose => ({ x, y, r, z, sx: 1, s: 1, visible: true, moving: false });

/** Bóng + mép cắt của một mảnh ở độ cao z và độ lật sx. Xuất ra để mảnh tự vẽ (SVG…) dùng chung. */
export const paperFilter = (z: number, sx: number, edge: string, shadow: string, enabled = true) => {
  if (!enabled) return undefined;
  const zz = Math.max(0, z);
  const side = Math.sqrt(Math.max(0, 1 - sx * sx)); // giữa lúc lật mép dày hơn
  const ex = 1 + 2.4 * side, ey = 1.3;
  const dx = 3 + 4.2 * zz, dy = 4 + 5.4 * zz, blur = 1.6 + 3.6 * zz;
  const a = 0.3 - 0.035 * Math.min(zz, 4);
  return `drop-shadow(${ex.toFixed(2)}px ${ey}px 0 ${edge}) drop-shadow(${dx.toFixed(2)}px ${dy.toFixed(2)}px ${blur.toFixed(2)}px rgba(${shadow},${a.toFixed(3)}))`;
};

type PieceProps = {
  p: Pose;
  /** bỏ trống w / h thì mảnh lấy cỡ theo nội dung (mẩu giấy chữ) */
  w?: number;
  h?: number;
  /** điểm neo (0..1) = tâm xoay và điểm đặt (x, y). Khớp ghim của rối giấy đặt ở đây. */
  anchor?: [number, number];
  /** mặt sau khi sx < 0; mặc định là giấy trơn màu `back` */
  back?: React.ReactNode;
  shadow?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

export const Piece: React.FC<PieceProps> = ({ p, w, h, anchor = [0.5, 0.5], back, shadow = true, style, children }) => {
  const th = useTheme();
  const planeZ = React.useContext(PlaneZCtx);
  if (!p.visible) return null;
  const [ax, ay] = anchor;
  const showBack = p.sx < 0;
  const flipW = Math.abs(p.sx) < 0.04 ? 0.04 * Math.sign(p.sx || 1) : p.sx;
  return (
    <div style={{ position: "absolute", left: p.x, top: p.y, width: 0, height: 0, filter: paperFilter(p.z + planeZ, p.sx, th.edge, th.shadow, shadow), ...style }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, width: w, height: h, whiteSpace: "nowrap",
          transformOrigin: `${ax * 100}% ${ay * 100}%`,
          transform: `translate(${-ax * 100}%, ${-ay * 100}%) rotate(${p.r}deg) scale(${flipW * p.s}, ${p.s})`,
        }}
      >
        {showBack ? back ?? <div style={{ width: "100%", height: "100%", background: th.back }} /> : children}
      </div>
    </div>
  );
};

type CutOutProps = Omit<PieceProps, "children" | "back"> & {
  /** đường dẫn trong public/ (vd "assets/collage/cup.png"), PNG nền trong đã nướng bằng bake_collage.py cutout */
  src: string;
};

/** Cut-out từ ảnh: mặt sau là bóng hình giấy + 10 % mực in thấm ngược (tự lật gương vì scaleX âm). */
export const CutOut: React.FC<CutOutProps> = ({ src, w, h, ...rest }) => {
  const url = staticFile(src);
  const img = (f?: string, o = 1) => (
    <Img src={url} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", filter: f, opacity: o }} />
  );
  const back = (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {img("brightness(0) invert(0.9) sepia(0.35)")}
      {img("grayscale(1) contrast(1.4)", 0.1)}
    </div>
  );
  return (
    <Piece w={w} h={h} back={back} {...rest}>
      {img()}
    </Piece>
  );
};
