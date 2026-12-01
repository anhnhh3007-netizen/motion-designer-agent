# Component: engine collage (Remotion)
Chép cả thư mục vào `src/collage/` của project, rồi `import { … } from "./collage"`. Mọi chuyển động là hàm thuần của
thời gian (giây). Mảnh giấy giật từng 2 khung, camera mượt. Màu lấy từ style guide qua `ThemeCtx`.

- `collage.ts`: `CollageTheme` / `ThemeCtx` (màu), `STEP` / `onTwos` (12 hình/giây), nhiễu có seed, `tornPolygon` (mép xé).
- `pose.ts`: `pose(keys, t, id)` keyframe có vượt đích, lắc khi chạm, rung tay khi đang chạy; preset `slide`, `slap`, `drop`, `flip`, `hinge`, `swing`.
- `Piece.tsx`: `Piece` một mảnh giấy (mép cắt, bóng theo z ở toạ độ màn hình, mặt sau khi lật); `CutOut` = Piece + PNG; `still()`.
- `TornPaper.tsx`: tờ giấy màu xé (rect / ellipse / đa giác), viền sợi trắng, texture nhân.
- `Rostrum.tsx`: `Rostrum` (camera trên bàn, mặt bàn lát texture), `camAt` (keyframe camera mượt, có `whip`), `Plane` (tầng kính, parallax), `worldToScreen`.
- `Slip.tsx`: `Slip` (mẩu giấy chữ, đánh máy từng ký tự; mẩu đánh máy tự đập xuống 0,2 s trước khi gõ, không hiện trống từ đầu), `Ransom` (chữ cắt báo), `typeTimes`, `ransomTimes`.
- `ThroughHole.tsx`: chuyển cảnh xuyên lỗ khoét.
- `cues.ts`: `pieceCues`, `typeCues`, `ransomCues`, `panOf`: cue SFX lấy từ chính keyframe.
- `index.ts`: xuất tất cả.

Tài sản nướng sẵn: `../scripts/bake_collage.py` (`paper`, `cutout`, `halftone`).

Kiểm lần đầu 2026-11-25: một cảnh dùng đủ mọi component render đúng (`../example/`, ảnh `../example/engine-check.jpg`),
`tsc --noEmit` sạch, `rmx.mjs cues` xuất đủ cue.
