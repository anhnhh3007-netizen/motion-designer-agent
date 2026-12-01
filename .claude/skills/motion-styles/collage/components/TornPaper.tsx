// Tờ giấy màu xé tay: màu phẳng có loang nhẹ (texture nhân), mép dời theo nhiễu fractal, viền sợi trắng bên ngoài.
// Vẽ bằng SVG lúc chạy, có seed nên mọi khung giống nhau. Dùng như một Piece (có bóng, có thể trượt / lật).
import React from "react";
import { staticFile } from "remotion";
import { useTheme, tornPolygon, rectPts, ellipsePts, ptsToPath, Pt } from "./collage";
import { Piece, still } from "./Piece";
import type { Pose } from "./pose";

type Props = {
  /** tâm tờ giấy (toạ độ bàn); hoặc truyền `p` (pose) để tờ giấy chuyển động */
  x?: number; y?: number; r?: number; z?: number; p?: Pose;
  w: number; h: number;
  color: string;
  shape?: "rect" | "ellipse" | Pt[]; // Pt[]: đa giác tuỳ ý trong khung w×h, theo chiều kim đồng hồ
  seed: string | number;
  rough?: number; // biên độ mép xé, px (4–7 cho giấy màu)
  fringe?: number; // bề rộng viền sợi trắng, px (0 = không có)
  /** texture giấy (đường dẫn trong public/), nhân lên màu; vd "assets/collage/paper.png" */
  texture?: string;
  textureOpacity?: number;
  shadow?: boolean;
  children?: React.ReactNode; // nội dung in trên tờ giấy (chữ, hoa văn), bị cắt theo mép
};

export const TornPaper: React.FC<Props> = ({
  x = 0, y = 0, r = 0, z = 0, p, w, h, color, shape = "rect", seed, rough = 5, fringe = 3,
  texture, textureOpacity = 0.55, shadow = true, children,
}) => {
  const th = useTheme();
  const pad = rough + fringe + 4;
  const base = (shape === "rect" ? rectPts(w, h) : shape === "ellipse" ? ellipsePts(w / 2, h / 2, 64) : shape)
    .map(([px, py]) => [px + pad, py + pad] as Pt);
  const outer = ptsToPath(tornPolygon(base, `${seed}-c`, rough, 6, fringe));
  const inner = ptsToPath(tornPolygon(base, `${seed}-c`, rough, 6, 0));
  const W = w + pad * 2, H = h + pad * 2, id = `tp-${String(seed).replace(/[^a-z0-9]/gi, "")}`;
  return (
    <Piece p={p ?? still(x, y, r, z)} w={W} h={H} shadow={shadow}>
      <svg width={W} height={H} style={{ display: "block", overflow: "visible" }}>
        <defs>
          <clipPath id={`${id}-clip`}><path d={inner} /></clipPath>
          {texture && (
            <pattern id={`${id}-tex`} patternUnits="userSpaceOnUse" width={512} height={512}>
              <image href={staticFile(texture)} width={512} height={512} />
            </pattern>
          )}
        </defs>
        {fringe > 0 && <path d={outer} fill={th.fringe} />}
        <path d={inner} fill={color} />
        {texture && (
          <rect width={W} height={H} fill={`url(#${id}-tex)`} clipPath={`url(#${id}-clip)`} style={{ mixBlendMode: "multiply" }} opacity={textureOpacity} />
        )}
        {children && (
          <foreignObject width={W} height={H} clipPath={`url(#${id}-clip)`}>
            <div style={{ width: W, height: H, padding: pad, boxSizing: "border-box" }}>{children}</div>
          </foreignObject>
        )}
      </svg>
    </Piece>
  );
};
