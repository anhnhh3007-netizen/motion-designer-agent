// Nhãn hộp vàng chữ đỏ sẫm (P14): đường dẫn gấp khúc vẽ ra trước (~0,27 s), hộp mở sau bằng clip-path (~0,6 s, khung đầu
// là một thanh vàng mảnh), nhãn gắn vào vật. Đặt trong thế giới của CameraRig để đi cùng ảnh.
import React from "react";
import { useVoxT, seg, VOX } from "./vox";
import { useLook } from "./looks";
import { useLookFonts } from "./fonts";

export const calloutTimes = (at: number, lead = 0.27) => ({ lineAt: at, boxAt: at + lead });

export const CalloutBox: React.FC<{
  anchor: [number, number]; // điểm trên vật
  box: [number, number]; // góc trên-trái của hộp
  text: string; at: number;
  font?: string; size?: number;
  bg?: string; color?: string; lineColor?: string; lineWidth?: number;
  lead?: number; open?: number; uppercase?: boolean;
}> = ({ anchor, box, text, at, font, size = 40, bg, color, lineColor, lineWidth = 5, lead = 0.27, open = 0.6, uppercase = true }) => {
  const t = useVoxT();
  const L = useLook();
  const F = useLookFonts();
  font = font ?? F.sans;
  bg = bg ?? L.label.bg; color = color ?? L.label.fg; lineColor = lineColor ?? (L.dark ? L.inkOnDark : L.ink);
  if (t < at) return null;
  const padY = size * 0.28, padX = size * 0.45, h = size * 1.15 + 2 * padY;
  const [ax, ay] = anchor, [bx, by] = box, cy = by + h / 2;
  const mx = ax + (bx - ax) * 0.55; // khúc gập
  const pts = [[ax, ay], [mx, ay], [mx, cy], [bx, cy]];
  const k = seg(t, at, lead, "out");
  const p = t < at + lead ? 0 : 0.03 + 0.97 * seg(t, at + lead, open, "box");
  return (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
        <polyline points={pts.map((q) => q.join(",")).join(" ")} fill="none" stroke={lineColor} strokeWidth={lineWidth} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
        <circle cx={ax} cy={ay} r={lineWidth * 1.4} fill={lineColor} opacity={k > 0 ? 1 : 0} />
      </svg>
      {p > 0 && (
        <div style={{
          position: "absolute", left: bx, top: by, height: h, padding: `${padY}px ${padX}px`, boxSizing: "border-box", background: bg, color,
          fontFamily: font, fontSize: size, fontWeight: 800, lineHeight: 1.15, whiteSpace: "nowrap", letterSpacing: "-0.01em",
          textTransform: uppercase ? "uppercase" : undefined, clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        }}>{text}</div>
      )}
    </>
  );
};
