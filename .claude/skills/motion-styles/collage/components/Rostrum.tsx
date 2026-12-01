// Máy quay rostrum trên bàn giấy: camera MƯỢT từng khung (không giật theo mảnh), mặt bàn lát texture,
// và Plane (tầng kính) cho parallax: tầng cao trôi nhanh hơn, to hơn một chút, bóng xa hơn.
import React from "react";
import { AbsoluteFill, Easing, staticFile, useVideoConfig } from "remotion";
import { useTheme, clamp, lerp, PlaneZCtx } from "./collage";

export type Cam = { x: number; y: number; zoom: number; rot?: number };
export type CamKey = Cam & { t: number; ease?: "inOut" | "out" | "in" | "linear" | "whip" };

const CE = {
  inOut: Easing.inOut(Easing.cubic),
  out: Easing.out(Easing.cubic),
  in: Easing.in(Easing.cubic),
  linear: (k: number) => k,
  whip: Easing.inOut(Easing.poly(5)), // lia nhanh: chậm – vụt – chậm
};

/** Camera ở giây t (mượt, không giật). `ease` của keyframe là easing của đoạn đi tới nó. */
export const camAt = (keys: CamKey[], t: number): Cam => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t < b.t) {
      const e = CE[b.ease ?? "inOut"](clamp((t - a.t) / (b.t - a.t)));
      return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e), zoom: a.zoom * Math.pow(b.zoom / a.zoom, e), rot: lerp(a.rot ?? 0, b.rot ?? 0, e) };
    }
  }
  return keys[keys.length - 1];
};

const CamCtx = React.createContext<Cam>({ x: 0, y: 0, zoom: 1 });
export const useCam = () => React.useContext(CamCtx);

/** Toạ độ bàn → toạ độ màn hình (cho chuyển cảnh, pan của SFX). f = hệ số của tầng kính (1 = mặt bàn). */
export const worldToScreen = (cam: Cam, W: number, H: number, x: number, y: number, f = 1) => {
  const a = ((cam.rot ?? 0) * Math.PI) / 180, dx = (x - cam.x) * f * cam.zoom, dy = (y - cam.y) * f * cam.zoom;
  return { x: W / 2 + dx * Math.cos(a) - dy * Math.sin(a), y: H / 2 + dx * Math.sin(a) + dy * Math.cos(a) };
};

type RostrumProps = {
  cam: Cam;
  /** texture mặt bàn trong public/ (bake_collage.py paper), lát 512 px, nhân với theme.table */
  table?: string;
  /** vùng bàn (toạ độ bàn) phải lớn hơn mọi khung camera nhìn tới */
  world?: { x0: number; y0: number; x1: number; y1: number };
  /** ánh sáng bàn rất nhẹ từ góc trên trái (toạ độ màn hình) */
  light?: boolean;
  children: React.ReactNode;
};

export const Rostrum: React.FC<RostrumProps> = ({ cam, table, world = { x0: -4000, y0: -3000, x1: 6000, y1: 4000 }, light = true, children }) => {
  const th = useTheme();
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: th.table, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", left: 0, top: 0, transformOrigin: "0 0",
          transform: `translate(${W / 2}px, ${H / 2}px) scale(${cam.zoom}) rotate(${cam.rot ?? 0}deg) translate(${-cam.x}px, ${-cam.y}px)`,
        }}
      >
        <div
          style={{
            position: "absolute", left: world.x0, top: world.y0, width: world.x1 - world.x0, height: world.y1 - world.y0,
            backgroundColor: th.table,
            backgroundImage: table ? `url(${staticFile(table)})` : undefined,
            backgroundSize: "512px 512px",
            backgroundBlendMode: "multiply",
          }}
        />
        <CamCtx.Provider value={cam}>{children}</CamCtx.Provider>
      </div>
      {light && (
        <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(120% 120% at 18% 10%, rgba(255,250,235,0.10), rgba(60,40,20,0.10))" }} />
      )}
    </AbsoluteFill>
  );
};

/**
 * Tầng kính: h = độ cao tầng (0 mặt bàn; 0.1–0.4 tầng trên). Tầng cao trôi nhanh hơn khi camera lia (parallax)
 * và mọi mảnh bên trong có thêm z (bóng xa hơn). Toạ độ con vẫn là toạ độ bàn.
 */
export const Plane: React.FC<{ h: number; children: React.ReactNode }> = ({ h, children }) => {
  const cam = useCam();
  const f = 1 + h;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${cam.x}px, ${cam.y}px) scale(${f}) translate(${-cam.x}px, ${-cam.y}px)` }}>
      <PlaneZCtx.Provider value={h * 10}>{children}</PlaneZCtx.Provider>
    </div>
  );
};
