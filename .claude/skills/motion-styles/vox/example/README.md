# Bài kiểm engine vox một hệ (2026-11-26)
Hai chương, 10 s, 1920×1080 60 fps. **Chương 1** trên giấy kem nhàu: đĩa vàng bật lò xo, ảnh tư liệu sepia viền sticker
trắng bật lò xo, câu chính từng từ (Montserrat 900) với cụm từ khoá "bàn đạp" = cọ vàng + gạch đỏ, tên tư liệu serif
nghiêng (Libre Bodoni Italic) ở lớp gần, vòng khoanh đỏ, nhãn hộp vàng + đường dẫn, camera đẩy ease-out trên 3 lớp
parallax (thẻ kraft depth 0,6, ảnh depth 1, tên tư liệu depth 1,25). **Wipe khối đỏ** (`edgeTo = 0`) sang **chương 2**
nền than tối (chương tối duy nhất, màu nhấn vàng/đỏ): tiêu đề hồ sơ gõ có con trỏ, tài liệu nghiêng −6° có vệt dạ quang,
ảnh B&W trồi lò xo trước đĩa vàng có hào quang lặp, dấu X, mũi tên vàng, trích dẫn serif vàng. `cues.ts` sinh 42 cue.

**Không phải mẫu thiết kế**: không dùng lại bố cục, câu chữ hay màu này cho video thật (luật studio).

Chạy lại: tạo thư mục rồi `node ~/.claude/skills/motion-remotion/scripts/rmx.mjs init <tên> --w 1920 --h 1080 --fps 60 --dur 10`,
chép `../components/*` vào `src/vox/`, `Video.tsx` + `cues.ts` vào `src/`; ảnh tách nền: `python3
~/.claude/skills/motion-styles/collage/scripts/bake_collage.py cutout <ảnh> out/<tên>/assets/vox/b1817.png --margin 0 --rough 0`
(nguồn: `~/Downloads/xe-dap-collage/src_img/b1817.png`, `b1867.png`, ảnh sinh của video thử collage); rồi
`rmx.mjs contact <tên> --times 0.4,1.2,2.1,2.7,3.3,4.2,4.86,4.92,5.6,6.6,7.8,9.4 --cols 3`.
Ảnh kết quả: `engine-check.jpg`. Đã kiểm (2026-11-26, project `ab-test/vox-unified-check`): `tsc --noEmit` sạch,
`rmx.mjs cues` xuất 42 cue, giấy vùng trống TB `#E5DFD5` std 6,6 (đích `#E2DDD2`–`#E6E1D7`, std 6–8), mọi dấu tiếng Việt do
font tự vẽ.
