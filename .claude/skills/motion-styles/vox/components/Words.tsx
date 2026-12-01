// Chữ vào theo đơn vị lời (P8); không có hoạt cảnh ra (P7). Font, màu, chữ hoa, kiểu vào (lò xo / ease-out) và KÊNH NHẤN
// TỪ KHOÁ lấy từ bảng phong cách (looks.ts), prop đè được. Ba kênh, mỗi video MỘT kênh:
//   brush (10): cọ vàng sau từ khoá + 4–6 gạch đỏ dưới (typography.md §6); cụm từ khoá liền nhau = một vệt cọ
//   color (08): từ khoá đổi màu (look.keyColor, đỏ sẫm)
//   serif (09): từ khoá đổi sang serif nghiêng (co ngang look.serifScaleX), màu look.keyColor
// WordByWord: "pop" (mặc định, từng từ bật lò xo tại chỗ) · "rise" (trồi 0,35em bằng lò xo) · "single" (mỗi lúc một
// từ ở tâm, cắt cứng sang từ sau). "fade" = bí danh cũ của "rise". TypeOn: gõ từng ký tự (nhãn đánh máy, tiêu đề).
import React from "react";
import { random, useVideoConfig } from "remotion";
import { popAt, usePop, useVoxT, useRawT, clamp01, VOX } from "./vox";
import { textColor, useLook } from "./looks";
import { useLookFonts } from "./fonts";

export const wordTimes = (n: number, at: number, gap: number) => Array.from({ length: n }, (_, i) => at + i * gap);

/** Vệt cọ vàng + gạch đỏ đứt sau một từ / cụm từ (đặt trong một span inline-block có position relative). */
export const KeyMark: React.FC<{ k: number; seed: string; dashes?: number }> = ({ k, seed, dashes = 5 }) => {
  const id = `vox-brush-${seed.replace(/[^a-zA-Z0-9]/g, "")}`;
  const rot = -2 - 2 * random(`${seed}-r`);
  return (
    <>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={3} seed={11} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={14} xChannelSelector="R" yChannelSelector="G" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="0.002 0.15" numOctaves={2} seed={5} result="streak" />
          <feComponentTransfer in="streak" result="mask"><feFuncA type="discrete" tableValues="0 1 1 1 1" /></feComponentTransfer>
          <feComposite in="shape" in2="mask" operator="in" />
        </filter>
      </svg>
      {/* cọ: rộng 110 % chữ, cao 70 % cỡ chữ, lệch trái ~6 %, xuống ~15 %, xoay −2…−4° */}
      <span style={{
        position: "absolute", left: "-6%", width: "110%", top: "28%", height: "0.7em", background: VOX.U.yellow, borderRadius: "0.2em",
        transform: `rotate(${rot}deg) scale(${k})`, transformOrigin: "50% 50%", filter: `url(#${id})`, zIndex: -1,
      }} />
      {/* 4–6 gạch đỏ đứt dưới chữ: cao ~0,065em, rộng 10–14 % chữ, xoay ±3° */}
      {Array.from({ length: dashes }, (_, i) => (
        <span key={i} style={{
          position: "absolute", top: "1.02em", left: `${4 + (i * 92) / dashes}%`, width: `${10 + 4 * random(`${seed}-w${i}`)}%`, height: "0.065em",
          borderRadius: "0.03em", background: VOX.U.red, transform: `rotate(${(random(`${seed}-d${i}`) - 0.5) * 6}deg) scale(${k})`,
        }} />
      ))}
    </>
  );
};

export const WordByWord: React.FC<{
  text: string;
  at?: number; gap?: number; // từ đầu ở `at`, mỗi từ cách `gap` giây…
  times?: number[]; // …hoặc giờ từng từ (wordAt của lời đọc)
  mode?: "pop" | "rise" | "single" | "fade";
  font?: string; size: number; color?: string; weight?: number | string;
  lineHeight?: number; letterSpacing?: string; uppercase?: boolean;
  keywords?: number[]; // chỉ số từ khoá; các chỉ số liền nhau = một cụm (một vệt cọ)
  keyColor?: string; // màu chữ của từ khoá (mặc định mực, vì nằm trên vàng)
  keyStyle?: unknown; // @deprecated: kênh nhấn cũ (đổi màu / đổi họ chữ) đã bỏ; bị bỏ qua
  align?: "left" | "center";
  seed?: string;
  style?: React.CSSProperties; // vị trí khối chữ (absolute left/top/width…)
}> = ({ text, at = 0, gap = 0.2, times, mode = "pop", font, size, color, weight, lineHeight = 1.0, letterSpacing = "-0.02em", uppercase, keywords = [], keyColor, align = "left", seed = "w", style }) => {
  const t = useVoxT();
  const { fps } = useVideoConfig();
  const L = useLook();
  const F = useLookFonts();
  const pop = usePop();
  const fam = font ?? F.sans;
  const col = color ?? textColor(L);
  const wt = weight ?? F.weight;
  const up = uppercase ?? L.upper;
  // từ khoá trên nền tối: kênh màu / serif dùng màu vàng nếu keyColor là màu tối (đỏ sẫm không đọc được trên than)
  const dim = (c: string) => { const n = parseInt(c.replace("#", ""), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 90; };
  const kc = keyColor ?? (L.key === "brush" ? VOX.U.ink : L.dark && dim(L.keyColor) ? L.accent : L.keyColor);
  const words = text.split(/\s+/).filter(Boolean);
  const T = times ?? wordTimes(words.length, at, gap);
  const m = mode === "fade" ? "rise" : mode;
  const isKey = (i: number) => keywords.includes(i);
  const word = (w: string, i: number, last: boolean) => {
    const p = pop(t, T[i]);
    const shown = t >= T[i];
    // lò xo (10): 0,4 → đỉnh ~1,08 → 1 · ease-out không vượt (08, 09): từ giữa câu 0,85 → 1, từ cuối / từ khoá 0,68 → 1
    const s0 = L.overshoot ? 0.4 : (i === words.length - 1 || isKey(i) ? 0.68 : 0.85);
    const sc = m === "rise" ? 1 : s0 + (1 - s0) * p;
    const dy = m === "rise" ? (1 - p) * 0.35 : 0;
    const serifKey = isKey(i) && L.key === "serif";
    return (
      <span key={i} style={{
        display: "inline-block", marginRight: last ? 0 : "0.25em", opacity: shown ? Math.min(1, p * 3) : 0,
        transform: `translateY(${dy}em) scale(${sc})${serifKey ? ` scaleX(${F.serifScaleX})` : ""}`, transformOrigin: "50% 70%",
        color: isKey(i) ? kc : col,
        ...(serifKey ? { ...F.serifStyle, textTransform: "none" as const, letterSpacing: "-0.03em" } : {}),
      }}>{w}</span>
    );
  };
  // gom từ khoá liền nhau thành cụm
  const groups: number[][] = [];
  words.forEach((_, i) => {
    const g = groups[groups.length - 1];
    if (g && isKey(i) && isKey(g[g.length - 1]) && g[g.length - 1] === i - 1) g.push(i); else groups.push([i]);
  });
  const render = (g: number[], gi: number, lastGroup: boolean) => {
    if (!isKey(g[0]) || L.key !== "brush") return <React.Fragment key={`g${gi}`}>{g.map((i, j) => word(words[i], i, lastGroup && j === g.length - 1))}</React.Fragment>;
    // vệt cọ + gạch đỏ bật khi TỪ CUỐI của cụm vào (cụm đã đủ chữ), scale theo lò xo của từ đó
    const tk = T[g[g.length - 1]];
    const k = Math.max(0, popAt(t, tk, fps));
    return (
      <span key={`g${gi}`} style={{ position: "relative", display: "inline-block", isolation: "isolate", marginRight: lastGroup ? 0 : "0.25em" }}>
        {t >= tk && <KeyMark k={k} seed={`${seed}-${gi}`} />}
        {g.map((i, j) => word(words[i], i, j === g.length - 1))}
      </span>
    );
  };
  const base: React.CSSProperties = { fontFamily: fam, fontSize: size, fontWeight: wt, lineHeight, letterSpacing, textAlign: align, textTransform: up ? "uppercase" : undefined, color: col, ...style };
  if (m === "single") {
    const cur = T.reduce((acc, ti, i) => (t >= ti ? i : acc), -1);
    if (cur < 0) return null;
    const gi = groups.findIndex((g) => g.includes(cur));
    return <div style={{ ...base, textAlign: "center", whiteSpace: "nowrap" }}>{isKey(cur) ? render([cur], gi, true) : word(words[cur], cur, true)}</div>;
  }
  return <div style={base}>{groups.map((g, gi) => render(g, gi, gi === groups.length - 1))}</div>;
};

/** Giây gõ từng ký tự (bỏ khoảng trắng), cho SFX. */
export const typeOnTimes = (text: string, at: number, cps = 16) =>
  [...text].map((c, i) => ({ c, t: at + i / cps })).filter((x) => x.c.trim() !== "").map((x) => x.t);

/** Gõ từng ký tự (3–4 khung / ký tự ở 16 cps); ký tự mới lệch xuống 0,5em một khung rồi về dòng. */
export const TypeOn: React.FC<{
  text: string; at: number; cps?: number;
  font?: string; size: number; color?: string; weight?: number | string;
  cursor?: boolean; letterSpacing?: string; style?: React.CSSProperties;
}> = ({ text, at, cps = 16, font, size, color, weight = 800, cursor = false, letterSpacing = "0.02em", style }) => {
  const t = useRawT(); // gõ ký tự theo nhịp gõ riêng, không lượng tử (motion.md §1)
  const L = useLook();
  const F = useLookFonts();
  font = font ?? F.sans;
  color = color ?? textColor(L);
  const n = t < at ? 0 : Math.min(text.length, Math.floor((t - at) * cps) + 1);
  const newest = n - 1, since = t - (at + newest / cps);
  const chars = [...text];
  const blinkOn = Math.floor(t / 0.5) % 2 === 0 || n < chars.length;
  return (
    <div style={{ fontFamily: font, fontSize: size, color, fontWeight: weight, letterSpacing, whiteSpace: "pre", ...style }}>
      {chars.map((c, i) => (
        <React.Fragment key={i}>
          {cursor && t >= at && i === n && <Cursor color={color} on={blinkOn} />}
          <span style={{ visibility: i < n ? "visible" : "hidden", display: "inline-block", transform: i === newest && since < 1 / 30 ? "translateY(0.12em)" : undefined }}>{c}</span>
        </React.Fragment>
      ))}
      {cursor && t >= at && n >= chars.length && <Cursor color={color} on={blinkOn} />}
    </div>
  );
};

const Cursor: React.FC<{ color: string; on: boolean }> = ({ color, on }) => (
  <span style={{ display: "inline-block", width: 0, overflow: "visible", verticalAlign: "-0.1em" }}>
    <span style={{ display: "inline-block", width: "0.08em", height: "0.9em", background: color, marginLeft: "0.05em", opacity: on ? 1 : 0 }} />
  </span>
);

/** Vị trí 0..1 của câu đang gõ (để vệt tô / khoanh đi theo nếu cần). */
export const typedFrac = (text: string, t: number, at: number, cps = 16) => clamp01((t - at) * cps / Math.max(1, text.length));
