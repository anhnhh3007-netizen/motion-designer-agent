// Lớp phủ "màn hình lưu trữ" (09, textures.md §7, §9, §10, §11) và khung cảnh theo bảng phong cách.
// ArchiveOverlay: lệch RGB lên cả cảnh (dấu kênh theo nền sáng / tối: viền nhìn thấy luôn xanh trái-trên, đỏ phải-dưới),
// scanline overlay chu kỳ 0,424 %H (tự mất trên nền đen), hạt đổi mỗi 4 khung, bụi trên nền tối. Không vignette trên nền xám.
// LookScene: bọc một cảnh/chương = VoxLookProvider + LookBg + (ArchiveOverlay nếu look.overlay bật) + hạt nhẹ (08).
import React from "react";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { VoxLook, VoxLookProvider, useLook } from "./looks";
import { LookBg } from "./Bg";

export const ArchiveOverlay: React.FC<{ children: React.ReactNode; id?: string }> = ({ children, id = "arc" }) => {
  const L = useLook();
  const frame = useCurrentFrame();
  const { width: W, height: H } = useVideoConfig();
  const o = L.overlay;
  const d = o.rgb * W; // px mỗi kênh
  const sx = L.dark ? 1 : -1;
  const fid = `vox-rgb-${id}`;
  const gs = Math.floor(frame / 4);
  const half = (0.00424 * H) / 2;
  return (
    <AbsoluteFill>
      {d > 0 && (
        <svg width={0} height={0} style={{ position: "absolute" }}>
          <filter id={fid} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feOffset in="r" dx={sx * d} dy={sx * d * 0.5} result="r2" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feOffset in="b" dx={-sx * d} dy={-sx * d * 0.5} result="b2" />
            <feBlend in="r2" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b2" mode="screen" />
          </filter>
        </svg>
      )}
      <AbsoluteFill style={{ filter: d > 0 ? `url(#${fid})` : undefined }}>{children}</AbsoluteFill>
      {o.scanline && (
        <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "overlay",
          background: `repeating-linear-gradient(0deg, #606060 0 ${half}px, #A0A0A0 ${half}px ${2 * half}px)` }} />
      )}
      {o.grain > 0 && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, mixBlendMode: "overlay", opacity: L.dark ? o.grain + 0.02 : o.grain, pointerEvents: "none" }}>
          <filter id={`${fid}-g${gs}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={gs} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter={`url(#${fid}-g${gs})`} />
        </svg>
      )}
      {o.scanline && L.dark && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {Array.from({ length: 24 }, (_, i) => (
            <circle key={i} cx={random(`dx${gs}-${i}`) * W} cy={random(`dy${gs}-${i}`) * H} r={1 + 2 * random(`dr${gs}-${i}`)}
              fill="#fff" opacity={0.3 + 0.4 * random(`do${gs}-${i}`)} />
          ))}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Khung một cảnh / chương theo bảng phong cách: nền + nội dung + lớp phủ. `split` bật mảng chia khung của nền phẳng (08). */
export const LookScene: React.FC<{ look: VoxLook; children: React.ReactNode; seed?: number; split?: boolean; bottomStrip?: boolean; id?: string }> = ({
  look, children, seed, split, bottomStrip, id }) => {
  const body = (
    <AbsoluteFill>
      <LookBg seed={seed} split={split} bottomStrip={bottomStrip} />
      {children}
    </AbsoluteFill>
  );
  const arc = look.overlay.scanline || look.overlay.rgb > 0;
  return (
    <VoxLookProvider look={look}>
      {arc ? <ArchiveOverlay id={id ?? look.id.replace(/\W/g, "")}>{body}</ArchiveOverlay> : (
        <AbsoluteFill>
          {body}
          {look.overlay.grain > 0 && <Grain amount={look.overlay.grain} />}
        </AbsoluteFill>
      )}
    </VoxLookProvider>
  );
};

/** Hạt nhẹ đứng yên (08 mảng đỏ 0,04; kinh điển 0,06–0,1). */
export const Grain: React.FC<{ amount: number }> = ({ amount }) => {
  const { width: W, height: H } = useVideoConfig();
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0, mixBlendMode: "multiply", opacity: amount, pointerEvents: "none" }}>
      <filter id="vox-grain-static"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#vox-grain-static)" />
    </svg>
  );
};
