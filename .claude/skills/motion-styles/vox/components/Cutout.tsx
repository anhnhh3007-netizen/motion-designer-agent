// Ảnh tư liệu (textures.md §6, §8, §12–§13). Kiểu xử lý ảnh lấy từ BẢNG PHONG CÁCH (`useLook().photo`), prop `kind` đè được:
//   sticker (10): viền sticker trắng 1–1,5 %W + bóng mềm + nghiêng ±1–3° (seed)
//   cut     (08): cắt sát, không viền, không bóng
//   archive (09): không viền, khử màu, phủ halftone chéo 45° (chỉ lên ảnh, không lên nền / chữ)
//   card        : thẻ ảnh viền giấy trắng dày + băng dính hai góc + bóng
// Tông (bw / sepia) mặc định theo look. Luôn đặt một hình màu phía sau ảnh B&W (HaloDisc / cọ) để thoả luật màu nhấn,
// trừ khi look.disc = "none" (09: màu nhấn nằm ở chữ / nhãn). Vào bằng usePop (lò xo hoặc ease-out theo look); không có
// hoạt cảnh ra (rời khung bằng cắt / chuyển cảnh).
import React from "react";
import { Img, random, staticFile, useVideoConfig } from "remotion";
import { usePop, useVoxT, VOX } from "./vox";
import { PhotoKind, useLook } from "./looks";

type Enter = { type: "pop" | "rise" | "slide" | "none"; at: number; from?: "left" | "right" | "bottom"; dist?: number; dur?: number };

/** Bộ lọc tông ảnh (textures.md §6). */
export const TONE_FILTER = {
  bw: "grayscale(1) contrast(1.25)",
  sepia: "grayscale(1) sepia(0.6) contrast(1.15)",
  none: undefined,
} as const;

/** Lớp chấm halftone chéo 45° phủ multiply lên ảnh (textures.md §8, bản "nhanh"). */
export const Halftone: React.FC<{ cell?: number; opacity?: number }> = ({ cell = 9, opacity = 0.35 }) => (
  <div style={{ position: "absolute", inset: "-25%", pointerEvents: "none", mixBlendMode: "multiply", opacity, transform: "rotate(45deg)",
    background: `radial-gradient(circle, rgba(0,0,0,.28) 34%, transparent 36%) 0 0 / ${cell}px ${cell}px` }} />
);

export const Cutout: React.FC<{
  src: string; // đường dẫn trong public/
  x: number; y: number; // tâm (toạ độ cha / thế giới)
  w: number; h: number;
  kind?: PhotoKind; // mặc định theo look
  look?: "sticker" | "none" | "flat"; // @deprecated: tên cũ của `kind` ("none"/"flat" = cut)
  tone?: "bw" | "sepia" | "none"; // mặc định theo look
  rotate?: number; // mặc định ±1–3° theo seed (cut / archive: 0)
  enter?: Enter;
  border?: number; // px viền sticker; mặc định 0,012 × bề rộng khung
  shadow?: boolean;
  seed?: string;
  style?: React.CSSProperties;
}> = ({ src, x, y, w, h, kind, look, tone, rotate, enter = { type: "none", at: 0 }, border, shadow = true, seed, style }) => {
  const t = useVoxT();
  const pop = usePop();
  const L = useLook();
  const { width: W } = useVideoConfig();
  if (enter.type !== "none" && t < enter.at) return null;
  const k: PhotoKind = kind ?? (look === "sticker" ? "sticker" : look ? "cut" : L.photo);
  const tn = tone ?? (k === "archive" ? "bw" : L.tone);
  const sd = seed ?? src;
  const tilt = k === "cut" || k === "archive" ? 0 : (random(`rot-${sd}`) > 0.5 ? 1 : -1) * (1 + 2 * random(`rotm-${sd}`));
  const rot = rotate ?? tilt;
  const p = enter.type === "none" ? 1 : pop(t, enter.at);
  let dx = 0, dy = 0, sc = 1;
  if (enter.type === "pop") sc = p;
  if (enter.type === "rise") dy = (1 - p) * (enter.dist ?? h * 0.8);
  if (enter.type === "slide") {
    const d = (1 - p) * (enter.dist ?? w * 1.2);
    if (enter.from === "right") dx = d; else if (enter.from === "bottom") dy = d; else dx = -d;
  }
  const box: React.CSSProperties = { position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h,
    transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg) scale(${sc})`, ...style };
  const img = (fit: "contain" | "cover") => (
    <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: fit, display: "block", filter: TONE_FILTER[tn] }} />
  );

  if (k === "card") {
    const pad = Math.round(0.014 * W);
    const tape = (side: "left" | "right"): React.CSSProperties => ({ position: "absolute", top: -pad * 1.1, [side]: w * 0.06, width: w * 0.22,
      height: pad * 2.2, background: VOX.U.tapeClear, transform: `rotate(${side === "left" ? -7 : 6}deg)` });
    return (
      <div style={box}>
        <div style={{ position: "absolute", inset: -pad, background: VOX.U.stickerWhite, boxShadow: shadow ? `4px 8px 14px ${VOX.U.shadow}` : undefined }} />
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>{img("contain")}</div>
        <div style={tape("left")} /><div style={tape("right")} />
      </div>
    );
  }
  if (k === "archive") {
    // chấm halftone chỉ phủ đúng hình (mask bằng chính ảnh): ảnh cắt nền trong suốt không bị chấm tràn ra ngoài nhân vật
    const url = `url(${staticFile(src)})`;
    const mask: React.CSSProperties = { WebkitMaskImage: url, maskImage: url, WebkitMaskSize: "contain", maskSize: "contain",
      WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center" };
    return (
      <div style={box}>
        {img("contain")}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", ...mask }}><Halftone /></div>
      </div>
    );
  }
  const rim = k === "sticker" ? Math.round(border ?? 0.012 * W) : 0;
  const fid = `vox-rim-${String(sd).replace(/[^a-zA-Z0-9]/g, "")}-${rim}`;
  const filters = [rim > 0 ? `url(#${fid})` : "", shadow && rim > 0 ? `drop-shadow(4px 6px 8px ${VOX.U.shadow})` : ""].filter(Boolean).join(" ");
  return (
    <div style={box}>
      {rim > 0 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={fid} x="-15%" y="-15%" width="130%" height="130%">
            <feMorphology in="SourceAlpha" operator="dilate" radius={rim} result="fat" />
            <feGaussianBlur in="fat" stdDeviation={0.6} result="soft" />
            <feFlood floodColor={VOX.U.stickerWhite} />
            <feComposite in2="soft" operator="in" result="rimc" />
            <feMerge><feMergeNode in="rimc" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </svg>
      )}
      <div style={{ width: "100%", height: "100%", filter: filters || undefined }}>{img("contain")}</div>
    </div>
  );
};
