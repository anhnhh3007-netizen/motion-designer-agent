// Chữ trong collage luôn nằm trên giấy: Slip (mẩu giấy, có chế độ đánh máy từng ký tự) và Ransom (chữ cắt báo:
// mỗi ký tự một mẩu, đổi font / giấy / mực, đập xuống lần lượt). Không có chữ trôi tự do, không viền, không bóng chữ.
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { useTheme, onTwos } from "./collage";
import { Piece, still } from "./Piece";
import { pose, slap, Key, Pose } from "./pose";

export const useSeconds = () => useCurrentFrame() / useVideoConfig().fps;

/** Số ký tự đã gõ ở giây t (giật từng 2 khung). */
export const typedCount = (text: string, t: number, t0: number, cps: number) =>
  Math.max(0, Math.min(text.length, Math.floor((onTwos(t) - t0) * cps + 1e-6) + 1));

/** Giây gõ từng ký tự (bỏ khoảng trắng): dùng cho SFX. */
export const typeTimes = (text: string, t0: number, cps: number) =>
  [...text].map((c, i) => ({ c, t: t0 + i / cps })).filter((x) => x.c.trim() !== "").map((x) => x.t);

type SlipProps = {
  text: string;
  x?: number; y?: number; r?: number; z?: number; p?: Pose;
  anchor?: [number, number];
  font: string; size: number; weight?: number | string;
  paper?: string; ink?: string;
  pad?: [number, number];
  /** đánh máy: bắt đầu gõ ở giây `type`, `cps` ký tự/giây. Mẩu giấy giữ nguyên khổ của cả câu ngay từ đầu. */
  type?: number; cps?: number;
  /** mẩu đánh máy không có `p`: tự đập xuống bàn `enter` giây trước khi gõ (mặc định 0,2 s; null = có sẵn từ đầu) */
  enter?: number | null;
  letterSpacing?: string;
  uppercase?: boolean;
};

/** Mốc mẩu đánh máy chạm bàn (cho SFX), cùng quy tắc với Slip. */
export const slipLandAt = (type: number, enter = 0.2) => type - enter;

export const Slip: React.FC<SlipProps> = ({
  text, x = 0, y = 0, r = 0, z = 0, p, anchor, font, size, weight = 400, paper, ink, pad = [0.35, 0.6],
  type, cps = 18, enter = 0.2, letterSpacing, uppercase,
}) => {
  const th = useTheme();
  const t = useSeconds();
  const n = type === undefined ? text.length : typedCount(text, t, type, cps);
  const shown = text.slice(0, n), rest = text.slice(n);
  // mẩu đánh máy không xuất hiện trống từ khung đầu: nó được đập xuống ngay trước khi gõ
  const pp = p ?? (type !== undefined && enter !== null
    ? pose(slap(slipLandAt(type, enter), { x, y, r }, 0.7), t, `slip:${x}:${y}:${text.length}`)
    : still(x, y, r, z));
  return (
    <Piece p={pp} anchor={anchor}>
      <div
        style={{
          background: paper ?? th.card, color: ink ?? th.ink, fontFamily: font, fontSize: size, fontWeight: weight,
          lineHeight: 1.1, padding: `${pad[0] * size}px ${pad[1] * size}px`, letterSpacing,
          textTransform: uppercase ? "uppercase" : undefined,
        }}
      >
        {shown}
        <span style={{ visibility: "hidden" }}>{rest}</span>
      </div>
    </Piece>
  );
};

type RansomProps = {
  text: string;
  /** tâm của cả từ (toạ độ bàn) */
  x: number; y: number;
  t0: number; // ký tự đầu chạm bàn
  step?: number; // giây giữa hai ký tự (nốt móc đơn = 60 / bpm / 2)
  size: number;
  fonts: string[]; // xoay vòng, nên có serif đậm, sans HOA, chữ số lining
  papers: string[]; // giấy nền từng mẩu
  inks: string[]; // màu chữ tương ứng (cùng độ dài với papers, hoặc 1)
  seed?: string;
  gap?: number; // khoảng cách giữa các mẩu (tỉ lệ size)
};

/** Mốc chạm bàn của từng ký tự (cho SFX `stamp`). */
export const ransomTimes = (text: string, t0: number, step = 0.12) =>
  [...text].filter((c) => c.trim() !== "").map((_, i) => t0 + i * step);

export const Ransom: React.FC<RansomProps> = ({ text, x, y, t0, step = 0.12, size, fonts, papers, inks, seed = "rs", gap = 0.08 }) => {
  const t = useSeconds();
  const chars = [...text];
  // ước bề rộng mỗi mẩu để căn giữa cả từ (đủ chính xác cho bố cục; mẩu giấy tự co theo chữ)
  const widths = chars.map((c, i) => (c.trim() === "" ? size * 0.45 : size * (0.62 + 0.18 * random(`${seed}w${i}`)) + size * 0.3));
  const total = widths.reduce((a, b) => a + b, 0) + gap * size * (chars.length - 1);
  let cx = x - total / 2, k = 0;
  return (
    <>
      {chars.map((c, i) => {
        const w = widths[i], mid = cx + w / 2;
        cx += w + gap * size;
        if (c.trim() === "") return null;
        const j = k++;
        const rot = (random(`${seed}r${i}`) - 0.5) * 14, dy = (random(`${seed}y${i}`) - 0.5) * size * 0.14;
        const sz = size * (0.9 + 0.2 * random(`${seed}s${i}`));
        const keys: Key[] = slap(t0 + j * step, { x: mid, y: y + dy, r: rot });
        return (
          <Slip
            key={i} text={c} p={pose(keys, t, `${seed}${i}`)} font={fonts[j % fonts.length]} size={sz} weight={800}
            paper={papers[j % papers.length]} ink={inks[j % inks.length]} pad={[0.12, 0.16]}
          />
        );
      })}
    </>
  );
};
