# Kiểm chứng vòng 2 · biến thể B "archive screen" (2026-11-26)

Shot: vox-09 8,27–9,87 s "wasn't / Just / Making / Films", dọc 1080x1920 60 fps, 1,6 s. Dựng **chỉ** theo bộ hướng dẫn đã
sửa sau vòng 1 (không mở `refs/`, không mở vox-check-a/b/c khi dựng).

- Project: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-b2`
- Ảnh so: `…/vox-check-b2/compare.jpg` (gốc | dựng, 10 mốc), `…/vox-check-b2/compare_zoom.jpg` (cắt 100 % vùng chữ x 270–810, y 860–1060)
- Khung gốc: `…/vox-check-b2/cmp/orig/`; khung dựng: `…/vox-check-b2/out/vox-check-b2/review/frames/`

## Quyết định khi dựng và nguồn
| Thông số | Giá trị đã dựng | Nguồn |
|---|---|---|
| Nền | `B.gray #C1C1C1` phẳng | colors.md §2 B; STYLE §2 |
| Màu chữ | `B.inkDark #15151A` | colors.md §2 B (giữ `#15151A` vì đã lệch RGB) |
| Font | Playfair Display Italic 600, `scaleX(.8)`, `@remotion/google-fonts` (components/fonts.ts) | typography.md §2 |
| Cỡ | 92 px (4,8 %H), tracking −0,03em | typography.md §5 "Một từ ở tâm" |
| Vị trí | x 50 %, y 50 %, căn giữa | layout.md §4 B1 |
| Giờ từ | xám trống 6 khung → wasn't 0,10 · Just 0,40 · Making 0,60 · Films 1,00 s (liền khung, từ cuối giữ tới hết) | typography.md §5, motion.md §4 + §8, transitions.md §1 |
| Cách vào | `WordByWord mode="single"`: từ giữa câu 0,85 → 1 trong 0,25 s; từ cuối 0,68 → 1 trong 0,5 s; `bezier(.2,.8,.3,1)`, không vượt, cắt cứng | typography.md §5, motion.md §2, components/Words.tsx |
| Lượng tử | 10 fps (`VoxScene variant="B"`) | motion.md §1 |
| Scanline | overlay `#606060/#A0A0A0`, chu kỳ 0,424 %H (8,1 px) | textures.md §7 |
| Lệch RGB | SVG filter, d = 0,0012·W = 1,3 px mỗi kênh, `dark=false` (đảo dấu) | textures.md §10, components.md §4 |
| Soften | blur 0,6 px trước lệch RGB | textures.md §10 (tuỳ chọn, đã bật) |
| Hạt / bụi | hạt overlay 0,05; 7 chấm bụi trắng, seed đổi mỗi 4 khung | textures.md §9 |
| Vignette | 0 | textures.md §11 |
| `ArchiveOverlay` | **THIẾU** trong `components/` → tự viết ở `src/scenes/ArchiveOverlay.tsx` theo đặc tả | components.md §4 |
| Co ngang serif ở `single` | **THIẾU** trong code: `WordByWord` chỉ co `scaleX` cho từ khoá → bọc ngoài cả khối `scaleX(.8)` | components.md §16 nói "font B serif bọc scaleX(.8)" |
| "Making" là từ khoá? | **THIẾU**: hướng dẫn cho Making sống 24 khung nhưng không nói scale đầu; dựng như từ giữa câu (0,85) | |
| Màu bụi trên nền xám | **THIẾU** (chỉ ghi cho nền đen: trắng) → dùng trắng | textures.md §9 |

## Bảng so (đo trên khung 1080x1920)
| Hạng mục | Gốc | Dựng lại | Kết luận |
|---|---|---|---|
| Màu nền | TB 188–193 (dao động nhẹ theo khung), trung tính | TB 194, đứng yên | **Khớp** (gốc có chập chờn độ sáng ±3, hướng dẫn không ghi) |
| Màu lõi chữ | ≈ `#422F3F` (66,47,63) | ≈ `#321D37` (50,29,55) | **Lệch nhẹ**: cùng ánh tím-đỏ, bản dựng tối hơn ~16/255 do nét dày hơn (600 + co ngang) |
| Font | Didone nghiêng hẹp, J/w không đuôi hoa | Playfair Italic 600: **J có đuôi hoa kéo xuống**, "w" dạng cong kiểu chữ viết, nét đậm hơn | **Lệch nhẹ** (đọc như cùng họ, khác chi tiết glyph) |
| Cỡ chữ (cao mực "Making") | 91 px = 4,7 %H | 90 px = 4,7 %H | **Khớp** |
| Bề rộng "Making" | 243 px = 22,5 %W | 242 px = 22,4 %W | **Khớp** (đích 22–23 %W đạt) |
| Bề rộng wasn't / Films (đã ổn định) | 193 / 170 px | 193 / 173 px | **Khớp** |
| Cao "Just"/"Films" | 75 / 69 px | 83 / 74 px | **Lệch nhẹ** (+7–10 %: đuôi J và nét lên của Playfair) |
| Vị trí | tâm x 50,0 %, y 49,9 % | x 49,3–49,9 %, y 50,1–50,6 % | **Khớp** (lệch ≤ 10 px) |
| Giờ đổi từ | trống 0,05 · wasn't 0,15/0,25 · Just 0,40/0,55 · Making 0,75/0,95 · Films 1,15–1,55 | giống hệt tại cả 10 mốc | **Khớp** |
| Cách vào (scale ở khung đầu) | Just 0,40: 0,86 của cỡ cuối; Films +0,15 s: 0,86 | Just 0,86; Films 0,88 | **Khớp** |
| Scanline chu kỳ | 8,0–8,2 px | 8,16 px | **Khớp** |
| Scanline biên độ (p5/p95 quanh TB) | −12…−13 / +11…+12 | −15…−16 / +16 | **Lệch nhẹ** (mạnh hơn ~30 %) |
| Lệch RGB hướng | R lệch trái-trên so với B (xanh trái/trên, cam phải/dưới thấy được) | cùng hướng | **Khớp** |
| Lệch RGB độ lớn (R–B tổng) | dx 3, dy 2 px | dx 2, dy 1 px | **Lệch nhẹ** (yếu ~2/3; d = 0,12 %W nằm ở đầu dưới khoảng 0,1–0,15 %W) |
| Vignette (góc − tâm) | −1,5…+0,8 /255 | 0 | **Khớp** |
| Tổng thể | | nhìn ở cỡ điện thoại gần như không phân biệt; khác ở glyph J/w và độ đậm | **Khớp** |

**Mức khớp: ~88 %** (vòng 1: 65 %). Màu nền, cỡ, bề rộng, vị trí, giờ từng từ, cách vào, chu kỳ scanline, hướng lệch
RGB, vignette đều khớp; còn lệch nhẹ ở glyph/độ đậm font, biên độ scanline và độ lớn lệch RGB.

Vòng sửa code: không dùng, vì không lệch nào do lỗi code (mọi số đã theo hướng dẫn; lệch còn lại là số trong hướng dẫn).

## Sửa hướng dẫn (còn lại)
1. **Font B (typography.md §2)**: Playfair Display Italic có J đuôi hoa và "w" cong không tắt được bằng feature → ghi rõ
   tránh từ có J/w hoa hoặc thử Libre Bodoni Italic / Cormorant Italic cho các từ đó; hạ độ đậm (500, hoặc 600 không co
   mà dùng font hẹp sẵn) vì 600 + `scaleX(.8)` cho lõi chữ tối hơn gốc ~16/255. Thêm cao mực đích theo từ (Just 75 px,
   Films 69 px ở 4,8 %H).
2. **Scanline (textures.md §7)**: overlay `#606060/#A0A0A0` cho ±16 trên `#C1C1C1`, gốc đo ±12 (khớp "check-b ±12"). Đổi
   đích thành ±12 và màu sọc `#686868/#989898` (hoặc `opacity .75` cho lớp).
3. **Lệch RGB (textures.md §10, components.md §4)**: gốc R–B tổng ≈ 3 px ngang, 2 px dọc ở rộng 1080 → mặc định
   `rgb = .0015` (1,6 px mỗi kênh) và dy = 0,6–0,7·d thay vì 0,5·d; ghi rõ "tổng ≈ 3 px" thay cho "≈ 2 px".
4. **Component**: viết `ArchiveOverlay.tsx` vào `components/` (bản ở project vox-check-b2 dùng được); `WordByWord` mode
   `single` cần prop `scaleX` áp cho mọi từ (hiện chỉ áp cho từ khoá).
5. **Thiếu**: scale đầu của "Making" (từ dài giữa câu sống 24 khung) và màu bụi trên nền xám; nhịp chập chờn độ sáng nền
   của gốc (TB 188–193 giữa các khung) chưa được ghi (tuỳ chọn: lớp flicker ±2/255 đổi mỗi 6 khung).
