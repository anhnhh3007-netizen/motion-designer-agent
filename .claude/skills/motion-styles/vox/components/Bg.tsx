// Nền của hệ "bàn hồ sơ giấy" (textures.md §1–§3).
// PaperBg: giấy kem nhàu (mặc định, cả video) hoặc than tối (tối đa MỘT chương, luôn kèm màu nhấn). Đứng yên, không
// animate; đặt ngoài các Sequence cảnh nếu muốn nó không remount. ColorCard: mảng màu phẳng làm THẺ đặt trên giấy
// (phông cho chữ to), không bao giờ phủ cả khung. FlatBg: bí danh cũ, nay vẽ một ColorCard.
import React from "react";
import { AbsoluteFill, random, staticFile, useVideoConfig } from "remotion";
import { VOX } from "./vox";
import { useLook } from "./looks";

/** Mép trên của dải giấy đen xé đáy: sóng lớn (cao ở hai góc, hạ ở giữa) + răng nhỏ (check-c2, textures.md §3). */
const stripEdge = (W: number, H: number, seed: number) => {
  const pts: [number, number][] = [];
  let x = -20, i = 0;
  const ph = random(`strip-ph-${seed}`) * Math.PI * 2;
  while (x <= W + 20) {
    const u = Math.min(1, Math.max(0, x / W));
    const base = H * (0.945 + 0.04 * Math.sin(Math.PI * u)); // góc ~94,5 %, giữa ~98,5 %
    const wave = H * 0.012 * Math.sin((x / (0.09 * W)) * Math.PI + ph) + H * 0.007 * Math.sin((x / (0.035 * W)) * Math.PI + 2 * ph);
    const tooth = (random(`strip-t-${seed}-${i}`) - 0.5) * 2 * 5; // răng 4–6 px
    pts.push([x, base + wave + tooth]);
    x += 6 + random(`strip-s-${seed}-${i++}`) * 6;
  }
  return pts;
};

export const PaperBg: React.FC<{
  tone?: "cream" | "charcoal";
  texture?: string; // ảnh giấy nhàu thật trong public/ (tốt hơn code), phủ multiply
  bottomStrip?: boolean; // dải giấy đen xé lượn sóng ở đáy (tuỳ chọn, khung dọc hay dùng)
  seed?: number;
  base?: string; // màu nền trước lớp nếp (mặc định giấy kem; kraft / báo cho chế độ tự do)
}> = ({ tone = "cream", texture, bottomStrip = false, seed = 7, base = VOX.U.paperBase }) => {
  const { width: W, height: H } = useVideoConfig();
  const id = `vox-paper-${tone}-${seed}`;
  if (tone === "charcoal") {
    return (
      <AbsoluteFill style={{ background: VOX.U.charcoal }}>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 0.08, mixBlendMode: "screen" }}>
          <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width="100%" height="100%" filter={`url(#${id})`} />
        </svg>
      </AbsoluteFill>
    );
  }
  const edge = bottomStrip ? stripEdge(W, H, seed) : [];
  const d = (dy: number) => `M-20,${H + 20} ` + edge.map(([x, y]) => `L${x.toFixed(1)},${(y + dy).toFixed(1)}`).join(" ") + ` L${W + 20},${H + 20} Z`;
  return (
    <AbsoluteFill style={{ background: base }}>
      {texture ? (
        <AbsoluteFill style={{ backgroundImage: `url(${staticFile(texture)})`, backgroundSize: "cover", mixBlendMode: "multiply" }} />
      ) : (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {/* textures.md §2: đích TB #E2DDD2–#E6E1D7, std độ sáng 6–8/255 */}
          <filter id={id} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.003" numOctaves={5} seed={seed} result="big" />
            <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={seed + 3} result="small" />
            <feComposite in="big" in2="small" operator="arithmetic" k2={0.75} k3={0.35} result="h" />
            <feDiffuseLighting in="h" surfaceScale={50} lightingColor="#FFFFFF">
              <feDistantLight azimuth={235} elevation={60} />
            </feDiffuseLighting>
          </filter>
          <rect width="100%" height="100%" filter={`url(#${id})`} style={{ mixBlendMode: "multiply" }} opacity={0.5} />
        </svg>
      )}
      {bottomStrip && (
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          <filter id={`${id}-grain`}><feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={2} seed={seed + 5} /><feColorMatrix type="saturate" values="0" /></filter>
          <clipPath id={`${id}-clip`}><path d={d(0)} /></clipPath>
          <path d={d(-3)} fill={VOX.U.stickerWhite} />
          <path d={d(0)} fill={VOX.U.stripBlack} />
          <rect width="100%" height="100%" filter={`url(#${id}-grain)`} clipPath={`url(#${id}-clip)`} opacity={0.12} style={{ mixBlendMode: "screen" }} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Mảng màu phẳng làm thẻ đặt trên giấy (phông cho chữ to). Toạ độ px của khung; mép thẳng, bóng mềm, nghiêng nhẹ. */
export const ColorCard: React.FC<{
  x: number; y: number; w: number; h: number; color?: string; rotate?: number; shadow?: boolean;
  children?: React.ReactNode; style?: React.CSSProperties;
}> = ({ x, y, w, h, color = VOX.U.red, rotate = 0, shadow = true, children, style }) => (
  <div style={{
    position: "absolute", left: x, top: y, width: w, height: h, background: color, transform: `rotate(${rotate}deg)`,
    boxShadow: shadow ? `4px 6px 10px ${VOX.U.shadow}` : undefined, ...style,
  }}>{children}</div>
);

/**
 * @deprecated Nền phẳng cả khung đã bỏ khỏi hệ (rules.md: mảng màu chỉ là thẻ trên giấy). Giữ để file cũ không vỡ:
 * vẽ giấy kem nhàu rồi mỗi `blocks` thành một ColorCard cao cả khung.
 */
export const FlatBg: React.FC<{ color?: string; blocks?: { x0: number; x1: number; color: string }[] }> = ({ blocks = [] }) => {
  const { width: W, height: H } = useVideoConfig();
  return (
    <AbsoluteFill>
      <PaperBg />
      {blocks.map((b, i) => <ColorCard key={i} x={(b.x0 / 100) * W} y={0} w={((b.x1 - b.x0) / 100) * W} h={H} color={b.color} shadow={false} />)}
    </AbsoluteFill>
  );
};

/**
 * Nền theo BẢNG PHONG CÁCH (looks.ts): paper (giấy kem nhàu, 10) · kraft / newsprint (giấy nâu / báo, tự do) ·
 * charcoal (than tối) · flat (nền phẳng màu đất cả khung, tuỳ chọn mảng chia khung, 08) · archive (xám / đen theo
 * look.dark, 09). Đứng yên, không animate.
 */
export const LookBg: React.FC<{ seed?: number; bottomStrip?: boolean; split?: boolean }> = ({ seed = 7, bottomStrip, split = false }) => {
  const L = useLook();
  const { width: W, height: H } = useVideoConfig();
  const b = L.bg;
  if (b.kind === "paper") return <PaperBg seed={seed} bottomStrip={bottomStrip} base={b.color} />;
  if (b.kind === "kraft") return <PaperBg seed={seed} bottomStrip={bottomStrip} base={b.color || VOX.U.kraft} />;
  if (b.kind === "newsprint") return <PaperBg seed={seed} bottomStrip={bottomStrip} base={b.color || "#D9D3C4"} />;
  if (b.kind === "charcoal" || (b.kind !== "flat" && L.dark)) {
    return b.kind === "archive" ? <AbsoluteFill style={{ background: b.alt ?? "#090909" }} /> : <PaperBg tone="charcoal" seed={seed} />;
  }
  if (b.kind === "archive") return <AbsoluteFill style={{ background: b.color }} />;
  // flat (08): nền phẳng std = 0; mảng chia khung mép thẳng sắc (textures.md §1)
  const sp = b.split;
  return (
    <AbsoluteFill style={{ background: L.dark ? (b.alt ?? b.color) : b.color }}>
      {split && sp && (
        <div style={{ position: "absolute", top: 0, height: H, background: sp.color,
          left: sp.side === "left" ? 0 : (1 - sp.at) * W, width: sp.at * W }} />
      )}
    </AbsoluteFill>
  );
};
