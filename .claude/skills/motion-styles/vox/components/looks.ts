// Bảng phong cách (look) của vox: MỌI component đọc look qua context để biết nền, nhịp hình, cách xử lý ảnh, font,
// cách nhấn từ khoá, lớp phủ và bộ chuyển cảnh. Bốn chế độ (rules.md "Chế độ"):
//   vox-08 (flat cutout) · vox-09 (archive screen) · vox-10 (bàn hồ sơ giấy) · tự do (scripts/vox_look.py bốc theo seed).
// Ba chế độ đầu là ba preset dưới đây, giữ nguyên cả video. Chế độ tự do: look.json có `threads` (sợi chỉ chung, cố định cả
// video) + `chapters` (mỗi chương một look); dùng mergeLook(threads, chapter) rồi bọc chương bằng <VoxLookProvider>.
import React from "react";

export type BgKind = "paper" | "flat" | "archive" | "charcoal" | "kraft" | "newsprint";
export type PhotoKind = "sticker" | "cut" | "archive" | "card";
export type KeyKind = "brush" | "color" | "serif";
export type Transition = "blob" | "push" | "tear" | "wipe" | "jump" | "blurcut" | "whip" | "cut" | "fly";

export type VoxLook = {
  id: string; // "vox-08" | "vox-09" | "vox-10" | "free:<seed>:<chương>"
  step: number; // khung 60 fps giữ mỗi bậc: 1 = mượt, 5 = 12 hình/giây (08), 6 = 10 hình/giây (09)
  bg: { kind: BgKind; color: string; alt?: string; split?: { side: "left" | "right"; at: number; color: string } };
  dark: boolean; // nền tối chữ sáng (đổi màu chữ, dấu lệch RGB)
  photo: PhotoKind; // sticker viền trắng (10) · cắt sát không viền (08) · lưu trữ halftone (09) · thẻ ảnh + băng dính
  tone: "bw" | "sepia";
  disc: "halo" | "brush" | "none"; // hình màu phía sau ảnh B&W (luật màu nhấn)
  sans: string; // tên font trong FONT_POOL (fonts.ts)
  sansWeight: number;
  upper: boolean; // chữ HOA cho tiêu đề
  serif: string;
  serifScaleX: number;
  key: KeyKind; // MỘT kênh nhấn từ khoá cho cả video
  keyColor: string; // màu chữ từ khoá khi key = color / serif
  ink: string;
  inkOnDark: string;
  accent: string; // vàng (tô, đĩa, cọ)
  alert: string; // đỏ (dấu, khoanh, X, wipe)
  theme: string; // màu phụ theo chủ đề
  label: { bg: string; fg: string }; // hộp nhãn
  overlay: { scanline: boolean; rgb: number; grain: number; halftone: boolean };
  overshoot: boolean; // true = lò xo vượt (10); false = ease-out không vượt (08, 09)
  transitions: Transition[]; // bộ chuyển cảnh được phép (cái đầu = chuyển cảnh chính)
  dossier: boolean; // dây đỏ, con dấu, nhãn đánh máy
};

const Y = "#F0C800", R = "#E02030";

export const LOOKS: Record<"vox-08" | "vox-09" | "vox-10", VoxLook> = {
  // flat cutout · vox-08 (README "Biến thể A"; colors.md §2 A; typography.md §4; motion.md §1)
  "vox-08": {
    id: "vox-08", step: 5,
    bg: { kind: "flat", color: "#D3CA8A", alt: "#D7D365", split: { side: "left", at: 0.445, color: "#A61C00" } },
    dark: false, photo: "cut", tone: "sepia", disc: "halo",
    sans: "PlusJakartaSans", sansWeight: 800, upper: false, serif: "LibreBodoni", serifScaleX: 1,
    key: "color", keyColor: "#7B0700", ink: "#313224", inkOnDark: "#F2EFCC",
    accent: "#EAD556", alert: "#A61C00", theme: "#76A581", label: { bg: "#EBD648", fg: "#7B0700" },
    overlay: { scanline: false, rgb: 0, grain: 0.04, halftone: false }, overshoot: false,
    transitions: ["wipe", "cut", "fly"], dossier: false,
  },
  // archive screen · vox-09 (README "Biến thể B"; colors.md §2 B; textures.md §7–§11; transitions.md §8–§10)
  "vox-09": {
    id: "vox-09", step: 6,
    bg: { kind: "archive", color: "#C1C1C1", alt: "#090909" },
    dark: false, photo: "archive", tone: "bw", disc: "none",
    sans: "Inter", sansWeight: 700, upper: true, serif: "PlayfairDisplay", serifScaleX: 0.8,
    key: "serif", keyColor: R, ink: "#15151A", inkOnDark: "#C9CBCD",
    accent: Y, alert: R, theme: "#127CB9", label: { bg: "#117EBE", fg: "#F2F2EE" },
    overlay: { scanline: true, rgb: 0.0012, grain: 0.06, halftone: true }, overshoot: false,
    transitions: ["jump", "blurcut", "whip", "cut"], dossier: false,
  },
  // bàn hồ sơ giấy · vox-10 (hệ gộp 2026-11-26; README "Hệ thống nhất")
  "vox-10": {
    id: "vox-10", step: 1,
    bg: { kind: "paper", color: "#F0EADF" },
    dark: false, photo: "sticker", tone: "bw", disc: "halo",
    sans: "Montserrat", sansWeight: 900, upper: true, serif: "LibreBodoni", serifScaleX: 1,
    key: "brush", keyColor: "#100808", ink: "#100808", inkOnDark: "#F0EADF",
    accent: Y, alert: R, theme: "#2E737A", label: { bg: "#EBD648", fg: "#7B0700" },
    overlay: { scanline: false, rgb: 0, grain: 0, halftone: false }, overshoot: true,
    transitions: ["blob", "push", "tear", "wipe"], dossier: true,
  },
};

export const DEFAULT_LOOK = LOOKS["vox-10"];

/** Chế độ tự do: sợi chỉ chung (cố định cả video) đè lên look của chương. */
export const mergeLook = (threads: Partial<VoxLook>, chapter: Partial<VoxLook>): VoxLook =>
  ({ ...DEFAULT_LOOK, ...chapter, ...threads } as VoxLook);

/** Đọc look.json của video (scripts/vox_look.py): trả look của chương thứ i (chế độ 08/09/10: preset, mọi chương như nhau). */
export const lookFromJson = (j: { mode: string; threads?: Partial<VoxLook>; chapters?: Partial<VoxLook>[] }, i = 0): VoxLook => {
  if (j.mode in LOOKS) return LOOKS[j.mode as keyof typeof LOOKS];
  const chs = j.chapters ?? [{}];
  return mergeLook(j.threads ?? {}, chs[Math.min(i, chs.length - 1)]);
};

/** Nền archive (09) xen kẽ xám / đen theo số thứ tự cảnh: trả look đã đổi nền + dark. */
export const archiveFor = (look: VoxLook, sceneIndex: number): VoxLook =>
  look.bg.kind !== "archive" ? look : { ...look, dark: sceneIndex % 2 === 1 };

const Ctx = React.createContext<VoxLook>(DEFAULT_LOOK);
export const useLook = () => React.useContext(Ctx);
export const VoxLookProvider: React.FC<{ look: VoxLook; children: React.ReactNode }> = ({ look, children }) =>
  React.createElement(Ctx.Provider, { value: look }, children);

/** Màu chữ thường theo nền của look. */
export const textColor = (l: VoxLook) => (l.dark ? l.inkOnDark : l.ink);
