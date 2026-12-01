// Font của vox: một KHO font có đủ dấu tiếng Việt (subset vietnamese của Google Fonts, kiểm 2026-11-26), bảng phong cách
// (looks.ts) chọn tên trong kho. Font chỉ được tải khi được dùng (nạp lười, có cache), nên kho lớn không làm render chậm.
// Không dùng: Avenir Next, Didot, Bodoni 72, Futura, Gill Sans, Bebas Neue, DM Serif, Instrument Serif (thiếu dấu).
import { loadFont as loadMont } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPJS } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadArchivo } from "@remotion/google-fonts/Archivo";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadBVP } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadSpace } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadBodoni } from "@remotion/google-fonts/LibreBodoni";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadFraunces } from "@remotion/google-fonts/Fraunces";
import { useLook } from "./looks";

type Loader = () => string;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const L = (fn: any, style: string, weights: string[]): Loader => () =>
  fn(style, { weights, subsets: ["latin", "vietnamese"] }).fontFamily as string;

/** Kho font: tên → (kiểu, các độ đậm). Sans cho tiêu đề / câu / nhãn / số; serif nghiêng cho ngày, trích dẫn, từ khoá (09). */
export const FONT_POOL = {
  sans: {
    Montserrat: L(loadMont, "normal", ["700", "800", "900"]),
    PlusJakartaSans: L(loadPJS, "normal", ["700", "800"]),
    Inter: L(loadInter, "normal", ["600", "700", "800"]),
    Archivo: L(loadArchivo, "normal", ["700", "800", "900"]),
    Anton: L(loadAnton, "normal", ["400"]),
    Oswald: L(loadOswald, "normal", ["600", "700"]),
    BeVietnamPro: L(loadBVP, "normal", ["700", "800", "900"]),
    SpaceGrotesk: L(loadSpace, "normal", ["600", "700"]),
  },
  serif: {
    LibreBodoni: L(loadBodoni, "italic", ["500", "600"]),
    PlayfairDisplay: L(loadPlayfair, "italic", ["500", "600"]),
    Fraunces: L(loadFraunces, "italic", ["500", "600"]),
  },
} as const;
export type SansName = keyof typeof FONT_POOL.sans;
export type SerifName = keyof typeof FONT_POOL.serif;

const cache = new Map<string, string>();
const family = (kind: "sans" | "serif", name: string): string => {
  const key = `${kind}:${name}`;
  if (!cache.has(key)) {
    const pool = FONT_POOL[kind] as Record<string, Loader>;
    const fn = pool[name] ?? (kind === "sans" ? FONT_POOL.sans.Montserrat : FONT_POOL.serif.LibreBodoni);
    cache.set(key, fn());
  }
  return cache.get(key)!;
};
export const sansFamily = (name: string) => family("sans", name);
export const serifFamily = (name: string) => family("serif", name);

/** Font của bảng phong cách hiện tại. */
export const useLookFonts = () => {
  const l = useLook();
  const serif = serifFamily(l.serif);
  return {
    sans: sansFamily(l.sans),
    weight: l.sansWeight,
    upper: l.upper,
    serif,
    serifStyle: { fontFamily: serif, fontStyle: "italic" as const, fontWeight: 500 },
    serifScaleX: l.serifScaleX,
  };
};

// ---- hằng cũ (video làm trước khi có bảng phong cách import thẳng): Montserrat + Libre Bodoni Italic ----
export const FONT_SANS = sansFamily("Montserrat");
export const FONT_SERIF = serifFamily("LibreBodoni");
/** Dùng kèm FONT_SERIF: style chữ nghiêng phải khai báo `fontStyle: "italic"`, `fontWeight: 500`. */
export const SERIF_STYLE = { fontFamily: FONT_SERIF, fontStyle: "italic", fontWeight: 500 } as const;
export const FONT_A = FONT_SANS;
export const FONT_C = FONT_SANS;
export const FONT_GROTESK = FONT_SANS;
export const FONT_SERIF_ITALIC = FONT_SERIF;
/** @deprecated Dùng look.serifScaleX. */
export const B_SERIF_SCALE_X = 1;
