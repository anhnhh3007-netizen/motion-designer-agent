// Wipe khối màu bo góc KHI SANG CHƯƠNG (transitions.md §4; hình dải đo từ vox-08 shot 3 → 4). Một DẢI màu nghiêng +20°,
// mũi tròn ló ở góc dưới phải, quét sang trái trong ~0,25 s, ease-out không nảy; chương mới lộ ngay sau mép sau.
// `edgeTo` = nơi mép sau dừng (tỉ lệ W): 0,445 giữ lại một THẺ màu bên trái làm phông cho chữ to (như vox-08);
// 0 = lộ trọn chương mới. Chủ thể nối cảnh (match cut) do cảnh gọi tự dời bằng wipeSubjectDx.
// Lớp: <CảnhCũ/> <ColorWipe at color>{<ChươngMới không chủ thể/>}</ColorWipe> <ChủThể dx={wipeSubjectDx(t, at)}/>
import React from "react";
import { AbsoluteFill, interpolate, useVideoConfig } from "remotion";
import { EASE, useVoxT, VOX } from "./vox";

const C = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Chủ thể nối cảnh dịch +20 %W từ t0+13 tới t0+30 khung, ease-out. */
export const wipeSubjectDx = (t: number, at: number, W = 1920) =>
  interpolate(t - at, [13 / 60, 30 / 60], [0, 0.2 * W], { ...C, easing: EASE.cam });
/** Thời điểm hợp để chữ đầu tiên của chương mới vào (chương mới đã đọng): t0 + ~1,07 s (bắt đầu pop ở t0+64 khung). */
export const wipeTextAt = (at: number) => at + 64 / 60;

export const ColorWipe: React.FC<{ at: number; color?: string; edgeTo?: number; children: React.ReactNode }> = ({ at, color = VOX.U.red, edgeTo = 0.445, children }) => {
  const t = useVoxT();
  const { width: W, height: H } = useVideoConfig();
  if (t < at) return null;
  const f = (t - at) * 60; // số đo theo khung 60 fps
  // mép trước (cạnh trái dải, đo ở đáy): 0,93W → −0,22W trong 15 khung, ease-out
  const x = interpolate(f, [0, 15], [0.93 * W, -0.22 * W], { ...C, easing: EASE.transition });
  // mép sau / ranh giới chương mới ở giữa khung: khoá theo check-a2 [5,18,22,26] → [.96,.58,.47,.445] (dời theo edgeTo)
  const m = interpolate(f, [5, 18, 22, 26], [0.96, edgeTo + 0.135, edgeTo + 0.025, edgeTo], { ...C, easing: EASE.out }) * W;
  const s = interpolate(f, [5, 15, 20, 26], [0, 0.11, 0.03, 0], C) * W; // nửa độ nghiêng của ranh giới
  const R = 0.3 * H;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <div style={{
          position: "absolute", left: 0, top: 1.05 * H - 1.65 * H, width: 1.6 * W, height: 1.65 * H, background: color,
          borderRadius: `0 0 0 ${R}px`, transform: `translateX(${x}px) rotate(20deg)`, transformOrigin: "0 100%",
        }} />
      </AbsoluteFill>
      {f >= 5 && (
        <AbsoluteFill style={{ clipPath: `polygon(${m + s}px 0, ${W + 2}px 0, ${W + 2}px ${H}px, ${m - s}px ${H}px)` }}>{children}</AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
