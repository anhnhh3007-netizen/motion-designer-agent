// Chuyển cảnh xuyên lỗ khoét: camera đẩy vào một hình khoét trên giấy của cảnh A; cảnh B đã nằm sẵn trong lỗ, lớn dần
// theo đúng cỡ lỗ trên màn hình, tới khi lỗ phủ kín khung thì chỉ còn B. Camera mượt (không giật).
import React from "react";
import { AbsoluteFill, Easing, useVideoConfig } from "remotion";
import { clamp } from "./collage";
import { Cam, worldToScreen } from "./Rostrum";

type Props = {
  t: number; // giây hiện tại (của Sequence chứa cả hai cảnh)
  t0: number; t1: number; // bắt đầu đẩy → lỗ phủ kín khung
  from: Cam; // camera của cảnh A lúc t0
  /** lỗ khoét trong toạ độ bàn của cảnh A (elip) */
  hole: { x: number; y: number; rx: number; ry: number };
  /** cảnh A nhận camera hiện tại (dựng bằng <Rostrum cam={cam}>) */
  a: (cam: Cam) => React.ReactNode;
  b: React.ReactNode;
};

export const ThroughHole: React.FC<Props> = ({ t, t0, t1, from, hole, a, b }) => {
  const { width: W, height: H } = useVideoConfig();
  if (t >= t1) return <AbsoluteFill>{b}</AbsoluteFill>;
  const k = Easing.in(Easing.cubic)(clamp((t - t0) / (t1 - t0)));
  // zoom cuối: bán trục nhỏ của lỗ ≥ nửa đường chéo khung → lỗ phủ kín
  const zEnd = Math.hypot(W, H) / 2 / Math.min(hole.rx, hole.ry) * 1.02;
  const cam: Cam = {
    x: from.x + (hole.x - from.x) * Math.min(1, k * 1.6),
    y: from.y + (hole.y - from.y) * Math.min(1, k * 1.6),
    zoom: from.zoom * Math.pow(zEnd / from.zoom, k),
    rot: from.rot,
  };
  const c = worldToScreen(cam, W, H, hole.x, hole.y);
  const rx = hole.rx * cam.zoom, ry = hole.ry * cam.zoom;
  const sB = Math.min(1, Math.max(rx, ry) / (Math.hypot(W, H) / 2)); // B lớn dần theo lỗ, tới 1:1 khi phủ kín
  return (
    <AbsoluteFill>
      {a(cam)}
      {t > t0 && (
        <AbsoluteFill style={{ clipPath: `ellipse(${rx}px ${ry}px at ${c.x}px ${c.y}px)` }}>
          <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${c.x}px, ${c.y}px) scale(${sB}) translate(${-W / 2}px, ${-H / 2}px)` }}>
            {b}
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
