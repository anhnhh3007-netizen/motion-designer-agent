# Bài kiểm engine collage (2026-11-25)
Một cảnh dùng mọi component: mặt bàn + camera đẩy, 4 tờ giấy màu xé, mẩu báo halftone trượt vào, cốc khắc (mode ink)
đập xuống rồi lật, khinh khí cầu rơi trên tầng kính và đung đưa, chữ cắt báo, mẩu đánh máy, xuyên lỗ sang cảnh B.
`cues.ts` sinh tiếng từ chính keyframe. Ảnh nguồn là hình vẽ thử bằng PIL, chỉ để kiểm engine.

**Không phải mẫu thiết kế**: không dùng lại bố cục, màu hay cảnh này cho video thật (luật studio).
Chạy lại: `rmx.mjs init` một project, chép `../components/*` vào `src/collage/`, hai file này vào `src/`, nướng
`paper.png`, `cup.png` (ink), `balloon.png`, `clip.png` (halftone) vào `out/<tên>/assets/collage/`, rồi
`rmx.mjs contact <tên> --times 1,2.6,4.25,5.3,5.7,5.95,6.3`.
