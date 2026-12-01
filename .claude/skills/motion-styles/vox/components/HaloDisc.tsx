// Hình màu phẳng phía sau ảnh tư liệu B&W/sepia (rules.md "Ảnh": cách mặc định thoả luật màu nhấn) + hào quang nở
// (3 vòng, opacity .35/.2/.1). Vào bằng lò xo nảy nhẹ (vượt ~13 %). Đặt TRƯỚC ảnh trong DOM (nằm dưới).
// Màu mặc định: vàng duy nhất của hệ; màu phụ theo chủ đề (vd teal) dùng khi ảnh thuộc mạch địa lý / công nghệ.
import React from "react";
import { usePop, useVoxT, lerp, VOX } from "./vox";
import { useLook } from "./looks";

export const HaloDisc: React.FC<{
  x: number; y: number; r: number; color?: string;
  at: number; dur?: number; // dur: @deprecated (lò xo tự quyết thời lượng)
  halo?: boolean; haloAt?: number; // hào quang nở một lần (mặc định 0,25 s sau khi đĩa bật)
  pulse?: number; // > 0: hào quang lặp mỗi `pulse` giây (thêm sự kiện cho cảnh dài)
}> = ({ x, y, r, color, at, halo = true, haloAt, pulse = 0 }) => {
  const t = useVoxT();
  const L = useLook();
  color = color ?? (L.dark ? L.alert : L.accent);
  const pop = usePop();
  if (t < at) return null;
  const k = pop(t, at);
  const h0 = haloAt ?? at + 0.25;
  const ht = pulse > 0 && t > h0 ? h0 + Math.floor((t - h0) / pulse) * pulse : h0;
  const hk = t >= ht ? Math.min(1, (t - ht) / 0.47) : -1;
  return (
    <>
      {halo && hk >= 0 && hk < 1 && [0.35, 0.2, 0.1].map((o, i) => {
        const s = lerp(1, 1.25 + i * 0.12, hk);
        return <div key={i} style={{ position: "absolute", left: x - r * s, top: y - r * s, width: 2 * r * s, height: 2 * r * s, borderRadius: "50%", background: color, opacity: o * (1 - hk) }} />;
      })}
      <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: color, transform: `scale(${k})` }} />
    </>
  );
};

/** Vệt cọ vàng sau ảnh (textures.md §5): mảng tròn méo có mép cọ xơ, bật bằng usePop. Thay HaloDisc khi look.disc = "brush". */
export const BrushBlob: React.FC<{ x: number; y: number; r: number; color?: string; at: number; seed?: string }> = ({ x, y, r, color, at, seed = "bb" }) => {
  const t = useVoxT();
  const pop = usePop();
  const L = useLook();
  if (t < at) return null;
  const k = pop(t, at);
  const id = `vox-bb-${seed.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg style={{ position: "absolute", left: x - r * 1.3, top: y - r * 1.3, overflow: "visible", transform: `scale(${k}) rotate(-8deg)` }} width={r * 2.6} height={r * 2.6}>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={3} seed={7} result="w" />
        <feDisplacementMap in="SourceGraphic" in2="w" scale={r * 0.35} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <ellipse cx={r * 1.3} cy={r * 1.3} rx={r * 1.15} ry={r * 0.92} fill={color ?? L.accent} filter={`url(#${id})`} />
    </svg>
  );
};

/** Hình màu sau ảnh theo bảng phong cách: halo → HaloDisc, brush → BrushBlob, none → không gì (màu nhấn nằm ở chữ/nhãn). */
export const PhotoBacker: React.FC<{ x: number; y: number; r: number; at: number; color?: string; pulse?: number; seed?: string }> = (p) => {
  const L = useLook();
  if (L.disc === "none") return null;
  return L.disc === "brush" ? <BrushBlob x={p.x} y={p.y} r={p.r} at={p.at} color={p.color} seed={p.seed} /> : <HaloDisc x={p.x} y={p.y} r={p.r} at={p.at} color={p.color} pulse={p.pulse} />;
};
