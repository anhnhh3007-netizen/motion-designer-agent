// Lõi engine vox. Thời gian tính bằng GIÂY (studio). Nhịp hình và kiểu vào của vật theo BẢNG PHONG CÁCH (looks.ts):
// vox-10 / mặc định: mượt 60 fps + lò xo vượt nhẹ; vox-08: bậc 12 hình/giây, ease-out không vượt; vox-09: bậc 10 hình/giây.
// Camera và chuyển cảnh luôn ease-out không nảy (rules.md "Chuyển động"; motion.md).
import React from "react";
import { Easing, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { useLook } from "./looks";

/**
 * Token màu = colors.md §2 (một bảng cho cả video). `VOX.U` là nhóm hợp nhất: dùng nhóm này cho code mới.
 * Nhóm A/B/C/K chỉ còn là BÍ DANH để file cũ import không vỡ: key cũ trỏ về màu hệ mới khi vai trò còn
 * (vd A.brick → đỏ, K.highlighter → vàng duy nhất); hex cũ chỉ giữ ở vài key thuần dữ liệu ref (B.gray, B.caBlue…).
 */
const U = {
  paper: "#E5E0D7", // màu KẾT QUẢ của giấy kem nhàu (đo), không tô phẳng
  paperBase: "#F0EADF", // nền dựng trước lớp nếp multiply
  crease: "#C5C2BE",
  charcoal: "#181718", // nền chương tối (tối đa 1 chương / video, luôn kèm màu nhấn)
  ink: "#100808", // mực đen ấm: mọi chữ trên giấy
  inkOnDark: "#F0EADF", // chữ trên than tối = màu giấy
  yellow: "#F0C800", // MỘT vàng: cọ, vệt tô, đĩa, băng dính
  red: "#E02030", // MỘT đỏ: dây, dấu, khoanh, X, gạch dưới từ khoá, wipe chương
  label: "#EBD648", // hộp nhãn vàng (P14)
  oxblood: "#7B0700", // chữ trên hộp nhãn vàng (P14)
  teal: "#2E737A", // màu phụ theo chủ đề (mặc định cho địa lý / nước / công nghệ); mỗi video chọn MỘT màu phụ
  kraft: "#CEBFA3",
  kraftLight: "#DBD0BA",
  newsprint: "#B7AD9D",
  stripBlack: "#141413", // giấy đen xé (có vân)
  stickerWhite: "#F4F0E8", // viền sticker, viền thẻ ảnh, giấy nhãn đánh máy
  inkOutline: "#E0D8C8", // viền kem quanh phụ đề
  tape: "rgba(240,200,0,.72)", // băng dính vàng
  tapeClear: "rgba(240,232,210,.6)", // băng dính kem trong (tuỳ chọn)
  shadow: "rgba(40,30,20,.3)",
} as const;

export const VOX = {
  U,
  // ---- bí danh (không dùng cho code mới) ----
  A: { bgOchre: U.kraft, bgLime: U.kraftLight, bgBrick: U.red, brick: U.red, ink: U.ink, oxblood: U.oxblood,
    orange: U.yellow, teal: U.teal, sun: U.yellow, star: U.yellow, ground: U.kraft, bgPetri: U.kraftLight,
    label: U.label, cream: U.inkOnDark, saffron: U.yellow, leaderDark: U.ink, leaderLight: U.inkOnDark },
  B: { gray: "#C1C1C1", black: U.charcoal, paper: U.kraft, inkDark: U.ink, ink: U.ink, inkLight: U.inkOnDark,
    caBlue: "#2F6BFF", caRed: "#FF5A2A", tealGlow: "#0B2626", waveRed: U.red, tag: U.teal, tagShadow: U.ink,
    select: U.teal, frameGold: U.yellow },
  C: { paper: U.paper, paperBase: U.paperBase, crease: U.crease, newsprint: U.newsprint, black: U.stripBlack, ink: U.ink,
    inkOutline: U.inkOutline, yellow: U.yellow, red: U.red, labelLight: U.stickerWhite, stickerWhite: U.stickerWhite,
    tape: U.tape, shadow: U.shadow },
  K: { cream: U.paper, charcoal: U.charcoal, navy: U.charcoal, highlighter: U.yellow, circleYellow: U.yellow,
    dataRed: U.red, mapTeal: U.teal, ink: U.ink },
} as const;

/**
 * Lò xo chuẩn của hệ (motion.md §2): damping 13, stiffness 240, mass 0,6 → vượt 13 % quãng, đỉnh khung 11,
 * lắng ±1 % ở khung 26 (60 fps). Khoảng cho phép: damping 11–13, vượt 8–16 % (bảng đo trong motion.md §2).
 */
export const VOX_SPRING = { damping: 13, stiffness: 240, mass: 0.6 } as const;

/** Easing có tên. Camera và chuyển cảnh: ease-out KHÔNG nảy. Vật vào: dùng usePop / popAt (lò xo), không dùng bảng này. */
export const EASE = {
  linear: (k: number) => k,
  out: Easing.out(Easing.cubic),
  outQuad: Easing.out(Easing.quad),
  in: Easing.in(Easing.cubic), // chỉ cho lớp cũ bị đẩy RA trong push
  inOut: Easing.inOut(Easing.cubic), // chỉ cho vệt tô / nét vẽ, không cho camera
  cam: Easing.bezier(0.22, 1, 0.36, 1), // camera đẩy / lia / lùi / bay xuyên: ease-out đuôi dài, dừng mềm
  transition: Easing.bezier(0.25, 0.8, 0.25, 1), // wipe, push, blob-zoom
  outLong: Easing.bezier(0.1, 0.8, 0.2, 1),
  rise: Easing.bezier(0.16, 1, 0.3, 1),
  // bí danh cũ (camera A, in-out): nay đều trỏ về ease-out của hệ mới
  push: Easing.bezier(0.22, 1, 0.36, 1),
  zoomIn: Easing.bezier(0.22, 1, 0.36, 1),
  zoomOut: Easing.bezier(0.22, 1, 0.36, 1),
  pan: Easing.bezier(0.22, 1, 0.36, 1),
  box: Easing.bezier(0.35, 0, 0.25, 1), // hộp nhãn mở (clip-path)
  pop: Easing.bezier(0.2, 0.8, 0.3, 1),
  draw: Easing.inOut(Easing.quad), // nét vẽ tay
  sin: Easing.inOut(Easing.sin), // camera trôi rất chậm (Ken Burns)
} as const;
export type EaseName = keyof typeof EASE;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Tiến độ 0..1 của đoạn [t0, t0 + dur] với easing. */
export const seg = (t: number, t0: number, dur: number, ease: EaseName = "out") => EASE[ease](clamp01((t - t0) / Math.max(dur, 1e-6)));

/** Lò xo theo giây: 0 → 1 (vượt ~13 %) bắt đầu ở t0. Dùng cho mọi vật / chữ vào. */
export const popAt = (t: number, t0: number, fps: number, config: Partial<typeof VOX_SPRING> = {}) =>
  t < t0 ? 0 : spring({ frame: (t - t0) * fps, fps, config: { ...VOX_SPRING, ...config } });

/** @deprecated Hệ đã gộp: không còn biến thể. Giữ kiểu để file cũ không vỡ. */
export type Variant = "A" | "B" | "C" | "K" | "U";
/** @deprecated Không còn nhịp bậc 12/10 fps (rules.md: mượt 60 fps, không giật bậc). Mọi giá trị = 0 (mượt). */
export const STEP_FPS: Record<Variant, number> = { A: 0, B: 0, C: 0, K: 0, U: 0 };

type Ctx = { variant: Variant };
const VoxCtx = React.createContext<Ctx>({ variant: "U" });
/** @deprecated Trả về giá trị đã truyền cho VoxScene; không component nào còn đổi hành vi theo nó. */
export const useVariant = () => React.useContext(VoxCtx).variant;

/**
 * Bọc một chương (tuỳ chọn). `variant` và `stepFps` BỊ BỎ QUA, chỉ giữ để code cũ không vỡ: không còn biến thể,
 * không lượng tử khung. Bỏ hẳn VoxScene thì các component vẫn chạy như nhau.
 */
export const VoxScene: React.FC<{ variant?: Variant; stepFps?: number; children: React.ReactNode }> = ({ variant = "U", children }) =>
  React.createElement(VoxCtx.Provider, { value: { variant } }, children);

/** Giây cục bộ (trong Sequence), lượng tử theo `look.step` (khung 60 fps mỗi bậc; 1 = mượt). */
export const useVoxT = () => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const step = useLook().step;
  if (step <= 1) return t;
  const q = step / 60;
  return Math.floor(t / q + 1e-6) * q;
};
/** Giây thật, không lượng tử (gõ ký tự, hạt, bụi: motion.md §1 "không áp cho"). */
export const useRawT = () => useCurrentFrame() / useVideoConfig().fps;
/** Như useVoxT (giữ tên cũ). */
export const useSmoothT = useVoxT;

/** Lò xo có vượt cho mọi vật vào: (t, t0) → 0..1 (đỉnh ~1,13). Tham số `_dur` của bản cũ bị bỏ qua. */
export const usePop = () => {
  const { fps } = useVideoConfig();
  const over = useLook().overshoot;
  return (t: number, t0: number, _dur?: number, config?: Partial<typeof VOX_SPRING>) =>
    over ? popAt(t, t0, fps, config) : easeIn(t, t0);
};
/** Vào không vượt (08, 09): ease-out đuôi dài 0,3 s, 0 → 1 (typography.md §4–§5). */
export const easeIn = (t: number, t0: number, dur = 0.3) => (t < t0 ? 0 : EASE.outLong(clamp01((t - t0) / dur)));
