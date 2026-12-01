# Component · vox (Remotion)
**Bốn chế độ (2026-11-27):** mọi component đọc bảng phong cách (`looks.ts`). Bọc mỗi cảnh/chương bằng
`<LookScene look={lookFromJson(lookJson, chương)}>`; preset `LOOKS["vox-08" | "vox-09" | "vox-10"]`, tự do từ
`scripts/vox_look.py`. Không bọc gì thì mặc định là vox-10 (video cũ chạy như trước). Bài kiểm: `../example/modes/`.
Thêm: `looks.ts` (kiểu, preset, provider), `Archive.tsx` (`LookScene`, `ArchiveOverlay`, `Grain`), `fonts.ts` (kho 8 sans + 3
serif có dấu, `useLookFonts`), `Bg.tsx` `LookBg`, `Cutout` kiểu sticker / cut / archive / card + `Halftone`,
`HaloDisc.tsx` `BrushBlob` + `PhotoBacker`, `Words` kênh nhấn brush / color / serif, `vox.ts` `useRawT` + `usePop` theo
look, `Transitions.tsx` `BlobReveal`, `JumpZoom`, `BlurCut`, `WhipCut`, `LookTransition`, `TRANSITION_TAIL`.

Chép cả thư mục vào `src/vox/` của project, `import { … } from "./vox"`; font: `import { FONT_SANS, FONT_SERIF, SERIF_STYLE } from "./vox/fonts"`.
Thời gian bằng GIÂY, **mượt 60 fps** (không còn nhịp bậc). Vật / chữ vào bằng lò xo `VOX_SPRING` (vượt ~13 %); camera
và chuyển cảnh ease-out không nảy (`EASE.cam`, `EASE.transition`). Màu: `VOX.U` (nhóm A/B/C/K chỉ là bí danh cũ).
`VoxScene` còn nhận `variant` nhưng bỏ qua. Đặc tả đầy đủ: `../components.md`.

Đã viết (lõi, gộp thành một hệ 2026-11-26; kiểm bằng `../example/`):
- `vox.ts`: `VOX.U` token màu, `VOX_SPRING`, `popAt`, `usePop`, `EASE`, `seg`, `useVoxT` (giây mượt), `VoxScene` (bí danh, bỏ qua biến thể).
- `fonts.ts`: `FONT_SANS` (Montserrat 700/800/900), `FONT_SERIF` (Libre Bodoni Italic 500) + `SERIF_STYLE`; bí danh `FONT_A`, `FONT_C`, `FONT_GROTESK`, `FONT_SERIF_ITALIC`.
- `Bg.tsx`: `PaperBg` (giấy kem nhàu mặc định, `tone="charcoal"` cho chương tối, `bottomStrip` giấy đen xé lượn sóng), `ColorCard` (thẻ màu trên giấy), `FlatBg` (bí danh cũ).
- `CameraRig.tsx`: `CameraRig` (một lớp hoặc `layered` + `CamLayer depth` cho parallax / bay xuyên), `useCam`, `voxCamAt`, `kenBurns`.
- `Cutout.tsx`: ảnh tư liệu viền sticker trắng 1,2 %W + bóng + nghiêng seed, `tone` bw / sepia (`TONE_FILTER`), vào pop / rise / slide bằng lò xo.
- `HaloDisc.tsx`: đĩa màu phẳng sau ảnh + hào quang (lò xo; `pulse` thêm sự kiện cho cảnh dài).
- `Words.tsx`: `WordByWord` (pop / rise / single; từ khoá = cọ vàng + gạch đỏ qua `KeyMark`, cụm liền nhau một vệt), `TypeOn`, `wordTimes`, `typeOnTimes`.
- `Highlighter.tsx`: vệt dạ quang vàng chạy dưới câu trong tài liệu.
- `HandDrawnMark.tsx`: khoanh / mũi tên / X / gạch chân / gạch đứt vẽ dần, nét rung có seed (đỏ).
- `CalloutBox.tsx`: đường dẫn gấp khúc rồi hộp nhãn vàng `#EBD648` chữ `#7B0700` mở.
- `ColorWipe.tsx`: wipe khối màu bo góc khi sang chương (ease-out, `edgeTo` 0,445 giữ thẻ màu / 0 lộ trọn), `wipeSubjectDx`, `wipeTextAt`.
- `cues.ts`: `wordCues`, `typeOnCues`, `markCue`, `calloutCues`, `wipeCue`, `jumpCue`, `popCue`.
- `index.ts`: xuất tất cả (trừ fonts).

Chưa viết (đặc tả trong `../components.md`, viết bước sau): `RedString`, `Stamp`, `TypedLabel`, `TearReveal`,
`FlyThrough`, `PhotoCard`, `TapeLabel`, `BrushBlob`, `TornEdge`, `SubtitleChunk`, `PushTransition`, `BlobZoom`,
`ArchiveTreatment`, `CounterRoll`, `SunburstRays`.

Thêm 2026-11-26 (hệ thống nhất, chưa dựng thử, đã type-check):
- `Dossier.tsx`: `RedString` (dây đỏ nối các điểm, chạy từng đoạn, ghim hiện khi dây tới), `Stamp` (con dấu đỏ dập 0,12 s, mực loang),
  `TapeLabel` (nhãn đánh máy gõ dần, hai đầu băng dính, vào bằng lò xo).
- `Transitions.tsx`: `BlobZoom` (đốm vàng nở 0,2 s, trang mới phóng song song có nảy rồi tràn khung), `PushTransition` (đẩy trang
  ~0,25 s, 4 hướng), `TearReveal` (mép xé răng cưa chạy ngang ~0,35 s, viền giấy trắng), `FlyThrough` (bay xuyên các lớp theo độ sâu).
