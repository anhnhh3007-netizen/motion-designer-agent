// Cue SFX cho src/cues.ts lấy từ chính mốc của component vox. Tiếng XÚC GIÁC (vật thật: giấy, gỗ, máy chữ, máy ảnh…),
// bảng sự kiện → tiếng: ../sound.md; công thức tiếng: sound-effects/scripts/sounds.mjs (TACTILE, 2026-11-27).
// Mọi tiếng bắt đầu ở `t` (trừ match_strike: kết thúc ở `t`).
import { typeOnTimes, wordTimes } from "./Words";

export type Cue = { t: number; type: string; cause: string; pan?: number; pitch?: number; len?: number; vol?: number };

/** Từ bật: chỉ từ khoá + từ cuối câu có tiếng (`button_click`; vox-08 nên `wood_tap`), từ thường im để không dày. */
export const wordCues = (text: string, name: string, o: { at?: number; gap?: number; times?: number[]; keywords?: number[]; pan?: number; sound?: "button_click" | "wood_tap"; all?: boolean; mode?: string /* @deprecated, bỏ qua */ } = {}): Cue[] => {
  const n = text.split(/\s+/).filter(Boolean).length;
  const T = o.times ?? wordTimes(n, o.at ?? 0, o.gap ?? 0.2);
  return T.flatMap((t, i) => {
    const key = (o.keywords ?? []).includes(i) || i === n - 1;
    if (!key && !o.all) return [];
    return [{ t, type: o.sound ?? "button_click", pan: o.pan, pitch: 1 + i * 0.02, vol: key ? 1 : 0.6, cause: `${name}: từ ${i + 1}${key ? " (từ khoá / cuối câu)" : ""}` }];
  });
};

/** Gõ ký tự (`TypeOn`, `TapeLabel`): `typewriter`, gom mỗi `every` ký tự; `bell` = chuông cuối dòng. */
export const typeOnCues = (text: string, at: number, name: string, o: { cps?: number; every?: number; pan?: number; bell?: boolean } = {}): Cue[] => {
  const T = typeOnTimes(text, at, o.cps ?? 16).filter((_, i) => i % (o.every ?? 2) === 0);
  const cues: Cue[] = T.map((t, i) => ({ t, type: "typewriter", pan: o.pan, pitch: 0.97 + ((i * 7) % 5) * 0.015, cause: `${name}: phím gõ` }));
  if (o.bell && T.length) cues.push({ t: T[T.length - 1] + 0.08, type: "typewriter_bell", pan: o.pan, cause: `${name}: hết dòng` });
  return cues;
};

/** Nét vẽ tay (`HandDrawnMark`): `pencil_scratch` dài đúng thời gian vẽ; trên nền tối / vệt dạ quang: `chalk_drag`. */
export const markCue = (at: number, dur: number, name: string, pan?: number, dark = false): Cue =>
  ({ t: at, type: dark ? "chalk_drag" : "pencil_scratch", len: dur, pan, cause: `${name} vẽ ra` });
export const highlightCue = (at: number, dur: number, name: string, pan?: number): Cue => ({ t: at, type: "chalk_drag", len: dur, pan, vol: 0.8, cause: `${name}: vệt tô` });

/** Nhãn hộp (`CalloutBox`): đường dẫn vẽ ra (`pencil_scratch`) rồi hộp mở (`switch_flick`). */
export const calloutCues = (at: number, name: string, lead = 0.27, pan?: number): Cue[] => [
  { t: at, type: "pencil_scratch", len: lead, pan, vol: 0.7, cause: `${name}: đường dẫn` },
  { t: at + lead, type: "switch_flick", pan, cause: `${name}: hộp nhãn mở` },
];

/** Ảnh / mảnh giấy đặt xuống bàn (`Cutout`): `paper_place`; thẻ ảnh (`kind="card"`): `polaroid_eject` (bắt đầu 0,66 s trước khi ảnh bật). */
export const placeCue = (at: number, name: string, pan?: number, card = false): Cue =>
  card ? { t: Math.max(0, at - 0.66), type: "polaroid_eject", pan, cause: `${name}: thẻ ảnh trượt ra` } : { t: at, type: "paper_place", pan, cause: `${name} đặt xuống` };
/** @deprecated tên cũ: nay là paper_place. */
export const popCue = (at: number, name: string, pan?: number, _pitch?: number): Cue => placeCue(at, name, pan);

/** Nhãn băng dính dán lên (`TapeLabel`). */
export const peelCue = (at: number, name: string, pan?: number): Cue => ({ t: at, type: "sticky_peel", pan, cause: `${name}: băng dính dán` });
/** Dây đỏ chạy (`RedString`): `zipper` dài bằng tổng thời gian dây chạy. */
export const stringCue = (at: number, segs: number, segDur: number, name: string): Cue => ({ t: at, type: "zipper", len: segs * segDur, cause: `${name}: dây đỏ chạy` });
/** Con dấu (`Stamp`). */
export const stampCue = (at: number, name: string, pan?: number): Cue => ({ t: at, type: "stamp", pan, cause: `${name}: con dấu dập` });
/** Bộ đếm số (`Counter`): `coin_spin` dài bằng thời gian đếm. */
export const countCue = (at: number, dur: number, name: string, pan?: number): Cue => ({ t: at, type: "coin_spin", len: dur + 0.1, pan, cause: `${name}: số cuộn` });

/** Chuyển cảnh theo kiểu (LookTransition): tiếng bắt đầu đúng lúc chuyển cảnh bắt đầu. */
export const TRANSITION_SOUND: Record<string, string> = {
  blob: "cloth_swish", fly: "cloth_swish", push: "page_flick", blurcut: "page_flick", tear: "paper_tear",
  wipe: "velcro_rip", whip: "vhs_snap", cut: "vhs_snap", jump: "shutter_snap",
};
export const transitionCue = (kind: string, at: number, name = "chuyển cảnh"): Cue =>
  ({ t: at, type: TRANSITION_SOUND[kind] ?? "cloth_swish", cause: `${name} (${kind})` });
/** @deprecated tên cũ. */
export const wipeCue = (at: number, name = "wipe khối màu"): Cue => transitionCue("wipe", at, name);
export const jumpCue = (at: number, name = "jump zoom"): Cue => transitionCue("jump", at, name);

/** Chương tối / màn hình lưu trữ bật lên. */
export const darkChapterCue = (at: number, name = "vào chương tối"): Cue => ({ t: at, type: "breaker_on", cause: name });
/** Thẻ / hộp lớn bật mở, lộ đáp án. */
export const revealCue = (at: number, name: string, pan?: number): Cue => ({ t: at, type: "box_lid_pop", pan, cause: `${name} bật mở` });
/** Dồn trước điểm nóng: que diêm, KẾT THÚC đúng `t`. */
export const strikeCue = (t: number, name: string): Cue => ({ t, type: "match_strike", cause: `dồn trước ${name}` });
/** Khoảnh khắc lớn / câu kết: một lần, trên phách mạnh. */
export const slamCue = (t: number, name: string): Cue => ({ t, type: "drawer_slam", cause: name });
