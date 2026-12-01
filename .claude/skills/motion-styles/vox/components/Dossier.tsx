// Hồ sơ điều tra (rules.md "Hồ sơ", r5s2): dây đỏ nối chi tiết, con dấu đỏ, nhãn đánh máy dán băng dính.
// Thời gian bằng GIÂY; toạ độ px trong khung cha (thường là thế giới của CameraRig).
import React from "react";
import { random } from "remotion";
import { VOX, seg, useVoxT, usePop, clamp01 } from "./vox";
import { useLook } from "./looks";

const U = VOX.U;

/** Dây đỏ nối các điểm, chạy lần lượt từng đoạn (võng nhẹ như dây thật), ghim hiện khi dây tới. */
export const RedString: React.FC<{
  points: [number, number][]; at: number; segDur?: number; color?: string; width?: number; sag?: number; pin?: number;
}> = ({ points, at, segDur = 0.35, color, width = 4, sag = 0.08, pin = 9 }) => {
  const t = useVoxT();
  const L = useLook();
  color = color ?? L.alert;
  return (
    <svg style={{ position: "absolute", inset: 0, overflow: "visible", width: "100%", height: "100%" }}>
      {points.slice(1).map(([x2, y2], i) => {
        const [x1, y1] = points[i];
        const len = Math.hypot(x2 - x1, y2 - y1);
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + len * sag;
        const k = seg(t, at + i * segDur, segDur, "draw");
        return k <= 0 ? null : (
          <path key={i} d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} pathLength={1} strokeDasharray={1}
            strokeDashoffset={1 - k} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" />
        );
      })}
      {points.map(([x, y], i) => {
        const k = seg(t, at + Math.max(0, i - 0.1) * segDur, 0.12, "out");
        return k <= 0 ? null : (
          <g key={`p${i}`} transform={`translate(${x} ${y}) scale(${k})`}>
            <circle r={pin} fill={color} stroke={U.ink} strokeWidth={2} />
            <circle r={pin * 0.35} cx={-pin * 0.3} cy={-pin * 0.3} fill="#fff" opacity={0.5} />
          </g>
        );
      })}
    </svg>
  );
};

/** Con dấu đỏ dập xuống: to → đúng cỡ trong 0,12 s, mực loang có seed, khung đôi. */
export const Stamp: React.FC<{
  text: string; x: number; y: number; at: number; size?: number; rotate?: number; color?: string; seed?: string;
}> = ({ text, x, y, at, size = 56, rotate, color, seed = text }) => {
  const t = useVoxT();
  const L = useLook();
  color = color ?? L.alert;
  if (t < at) return null;
  const k = seg(t, at, 0.12, "in");
  const s = 1.45 - 0.45 * k;
  const rot = rotate ?? (random(`st:${seed}`) - 0.5) * 16;
  const fid = `stamp-${seed.replace(/\W/g, "")}`;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,
      opacity: clamp01(k * 3) * 0.92, mixBlendMode: "multiply" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={fid}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(random(seed) * 99)} />
          <feDisplacementMap in="SourceGraphic" scale={4} /><feComponentTransfer><feFuncA type="discrete" tableValues="0 1 1 1 1" /></feComponentTransfer></filter>
      </svg>
      <div style={{ filter: `url(#${fid})`, border: `${size * 0.07}px solid ${color}`, outline: `${size * 0.035}px solid ${color}`,
        outlineOffset: size * 0.06, padding: `${size * 0.12}px ${size * 0.3}px`, color, fontFamily: '"Courier New", monospace',
        fontWeight: 700, fontSize: size, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap", lineHeight: 1 }}>
        {text}
      </div>
    </div>
  );
};

/** Nhãn đánh máy trên mảnh giấy, hai đầu dán băng dính; chữ gõ dần `cps` ký tự/giây. */
export const TapeLabel: React.FC<{
  text: string; x: number; y: number; at: number; size?: number; rotate?: number; cps?: number; bg?: string; color?: string;
  font?: string; tape?: boolean;
}> = ({ text, x, y, at, size = 34, rotate = -2, cps = 22, bg = U.stickerWhite, color = U.ink,
  font = '"Courier New", monospace', tape = true }) => {
  const t = useVoxT();
  const pop = usePop();
  if (t < at) return null;
  const k = pop(t, at);
  const n = Math.floor(clamp01((t - at - 0.1) * cps / Math.max(1, text.length)) * text.length);
  const tapeStyle = (side: "left" | "right"): React.CSSProperties => ({ position: "absolute", top: -size * 0.25, [side]: -size * 0.6,
    width: size * 1.6, height: size * 0.75, background: U.tape, transform: `rotate(${side === "left" ? -8 : 7}deg)` });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${k})`,
      background: bg, color, fontFamily: font, fontSize: size, fontWeight: 700, padding: `${size * 0.3}px ${size * 0.6}px`,
      boxShadow: `3px 5px 8px ${U.shadow}`, whiteSpace: "nowrap", lineHeight: 1.1 }}>
      <span>{text.slice(0, n)}</span><span style={{ visibility: "hidden" }}>{text.slice(n)}</span>
      {tape && <><div style={tapeStyle("left")} /><div style={tapeStyle("right")} /></>}
    </div>
  );
};
