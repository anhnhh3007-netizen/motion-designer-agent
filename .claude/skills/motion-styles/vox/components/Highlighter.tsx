// Vệt dạ quang trong tài liệu (kênh nhấn từ khoá khi chữ nằm TRONG tài liệu, native move "tô theo lời"): vệt vàng chạy dưới đúng câu đang được đọc, scaleX 0 → 1 trong
// 0,3–0,6 s ease-in-out, multiply lên giấy. Bọc quanh chữ: <Highlighter at={…}>câu cần tô</Highlighter>.
import React from "react";
import { random } from "remotion";
import { useVoxT, seg, VOX } from "./vox";

export const Highlighter: React.FC<{ at: number; dur?: number; color?: string; seed?: string; children: React.ReactNode }> = ({
  at, dur = 0.45, color = VOX.U.yellow, seed = "hl", children,
}) => {
  const t = useVoxT();
  const k = t < at ? 0 : seg(t, at, dur, "inOut");
  const tilt = (random(`${seed}-r`) - 0.5) * 1.6; // vệt bút không thẳng tuyệt đối
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{
        position: "absolute", left: "-0.12em", right: "-0.12em", top: "18%", bottom: "4%", background: color,
        transformOrigin: "0 50%", transform: `rotate(${tilt}deg) scaleX(${k})`, mixBlendMode: "multiply", borderRadius: "0.12em 0.3em 0.18em 0.25em",
      }} />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};
