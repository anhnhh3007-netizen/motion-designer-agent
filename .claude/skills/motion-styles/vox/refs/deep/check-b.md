# Kiểm chứng biến thể B · archive screen (dựng lại vox-09 8,27–9,87 s)

Ngày 2026-11-23. Dựng bằng Remotion **chỉ theo** README, colors, typography, layout, textures, motion, transitions,
components, rules (không mở `refs/` khi dựng). Project:
`/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-b`
(cảnh: `src/scenes/ArchiveWords.tsx`). 1080x1920, 60 fps, 1,6 s. Font Playfair Display Italic nạp được qua
`@remotion/google-fonts` khi render (không phải dùng font dự phòng máy).

## 0. Quyết định khi dựng và nguồn
| Quyết định | Giá trị dùng | Nguồn |
|---|---|---|
| Nền | `#C1C1C1` phẳng | colors.md §2 B `B.gray` |
| Màu chữ | `#15151A` | colors.md §2 B `B.inkDark`; typography.md §5 "Màu" |
| Font | Playfair Display Italic 400 (Google, subset vietnamese) | typography.md §2 dòng "B · từ dẫn" |
| Cỡ | 4,8 %H = 92 px, tracking -0,03em, line-height 1 | typography.md §5 "Một từ ở tâm khung (chữ đệm)" |
| Vị trí | x 50 %, y 50 %, căn giữa | layout.md §4 B1 |
| Lượng tử | đồ hoạ 10 fps: `Math.floor(f/6)*6` | motion.md §1 dòng B |
| Cách vào | scale 0,75 → 1 trong 12 khung, `bezier(.2,.8,.3,1)`, không vượt, cắt cứng sang từ sau | typography.md §5 "Từ đơn bật cỡ"; motion.md §2 Pop B; components.md §16 `single` |
| Cách ra | cắt cứng, không animate | typography.md §3; rules.md Nên P7 |
| Khung xám trống đầu shot | 6 khung (0–0,1 s) | THIẾU số cụ thể; transitions.md §1 "khung đầu thường trống một phần" → chọn 1 bậc 10 fps |
| Giờ từng từ | wasn't 6 · Just 30 · Making 54 · Films 82 (khung 60 fps) | **THIẾU** (không có lời/transcript; chỉ có "từ sống 6–34 khung" motion.md §3) → chọn đều 24 khung |
| Khung trống trước từ khoá | 4 khung (78–82) trước "Films" | typography.md §5 + transitions.md §1 "được chèn 2–4 khung xám trống trước từ khoá" |
| Scanline | `repeating-linear-gradient` rgba(0,0,0,.06)/rgba(255,255,255,.03), chu kỳ 0,39 %H = 7,5 px | textures.md §7 |
| Lệch RGB | filter `rgbSplit` toàn khung, 0,25 %W = 2,7 px, dy 0,6 | textures.md §10; components.md §4 `rgb = 0.0025` |
| Hạt / bụi | hạt overlay 0,05, seed đổi mỗi 4 khung; 7 chấm bụi trắng | textures.md §9 dòng "B nền xám" |
| Vignette | `radial-gradient(... rgba(0,0,0,.22))` | textures.md §11; components.md §4 `vignette = .22` |
| Halftone | không (không có ảnh) | textures.md §8 "chỉ áp lên ảnh/footage" |

Vòng sửa (1 vòng): vòng 0 ra viền **đỏ bên trái, xanh bên phải** (ngược với mô tả "xanh lam lệch trái, đỏ-cam lệch phải"
của textures.md §10) vì code mẫu viết cho chữ sáng trên nền tối. Đã đảo dấu `feOffset` để đúng ý mô tả. Không sửa gì khác
(giờ từ, vignette, font là quyết định theo tài liệu, không phải lỗi code).

## 1. Bảng so (đo trên khung 30 fps của gốc, scale 1080 ngang; bản dựng vòng 1)
| Mục | Gốc (đo) | Dựng lại | Kết luận |
|---|---|---|---|
| Màu nền | `#C1C2C1` (193,194,193), dao động 187–194 giữa các bậc | 195,195,195 (sau scanline) | **Khớp** |
| Màu chữ | lõi tối nhất ≈ (35,20,33) `#231421`, ánh tím do 2 kênh lệch chồng + nén | (24,24,29) trung tính | **Lệch nhẹ**: gốc ngả tím-đỏ sẫm |
| Font | serif Didone nghiêng, nét **đậm hơn** (~500–600), **hẹp**, J và w không đuôi hoa | Playfair Italic 400: rộng hơn ~18 % (wasn't 21,9 vs 18,6 %W; Making 27,3 vs 22,7 %W; Films 19,4 vs 16,0 %W), J/w có đuôi hoa | **Lệch nhẹ** (nhìn ra ngay ở chữ "Just", "wasn't") |
| Cỡ (%H) | cao chữ "Making" (asc–desc) 4,8 %H (y 47,6–52,4 %) | 4,8 %H (y 48,1–52,9 %) | **Khớp** |
| Vị trí | x tâm 50,0 %, y tâm 50,0 % | x 50,0 %, y 50,3–50,5 % | **Khớp** |
| Khung trống đầu | 0–0,10 s (3 khung gốc = 6 khung 60 fps) | 0–0,10 s | **Khớp** |
| Thời điểm đổi từ | wasn't 0,10 · Just **0,40** · Making **0,60** · Films **1,00** → hết (sống 18 / 12 / 24 / ≥36 khung 60 fps); **không** có khung trống trước "Films" | 0,10 · 0,50 · 0,90 · 1,37 (trống 1,30–1,37) | **Lệch rõ** (do THIẾU giờ trong tài liệu + áp sai luật "khung trống trước từ khoá") |
| Lượng tử | đổi đúng mỗi 3 khung gốc (10 fps bậc) cả khi phóng | bậc 6 khung 60 fps | **Khớp** |
| Cách vào (scale bậc) | wasn't 0,88 → 0,97 → 1 (3 bậc) · Just 0,85 → 1 (2 bậc) · Making 0,82 → 0,96 → 0,995 → 1 (3–4 bậc) · Films **0,68** → 0,86 → 0,93 → 0,975 → 0,99 → 1 (**5 bậc = 30 khung**), ease-out đuôi dài, không vượt | 0,75 → … → 1 trong 2 bậc (12 khung) cho mọi từ | **Lệch nhẹ**: gốc đổi biên độ theo từ (từ cuối nhỏ nhất, dài nhất) |
| Scanline chu kỳ | 8,0 px @1920 = **0,417 %H** | 7,6 px = 0,395 %H | **Khớp** (trong dải 0,35–0,42) |
| Scanline biên độ | ±11,5–12,4/255 = **±6 %** độ sáng | ±6,4/255 = ±3,4 % | **Lệch nhẹ**: code mẫu chỉ cho nửa biên độ mà tài liệu ghi (±5 %) |
| Lệch RGB hướng | viền **xanh lơ bên trái**, **cam/đỏ bên phải**; kênh R nằm trái và cao hơn kênh B | vòng 0: ngược (đỏ trái, xanh phải); vòng 1: đúng hướng | vòng 0 **Lệch rõ** → vòng 1 **Khớp** |
| Lệch RGB độ lớn | khoảng cách tâm R–B: dx −1,1…−6,6 px (trung vị ≈ −2 px), dy ≈ −1 px | dx −3,9 px, dy −1,2 px | **Lệch nhẹ**: dựng mạnh hơn ~1,5–2× |
| Độ nét | chữ mềm (nhoè ~0,5–1 px do nén/phóng 720 → 1080) | sắc | **Lệch nhẹ** |
| Vignette | **không có** (góc − tâm = −0,3…−0,7/255) | góc tối hơn tâm 29,5/255, thấy rõ hình elip | **Lệch rõ** |
| Hạt/bụi | rất nhẹ, khó thấy | rất nhẹ | **Khớp** |
| Tổng thể | | | **≈ 65 % khớp**: nhận ra cùng style ngay (nền, cỡ, vị trí, scanline, bậc 10 fps), nhưng vignette, giờ đổi từ và độ rộng font làm khác rõ |

## 2. Sửa hướng dẫn
1. **textures.md §10 (lệch RGB)**: code mẫu (`r` dx +2,5, `b` dx −2,5) chỉ đúng cho chữ **sáng trên nền tối**; trên nền sáng
   chữ tối nó cho viền đỏ trái/xanh phải (ngược gốc). Thay câu "Xanh lam lệch trái/trên, đỏ-cam lệch phải/dưới." bằng:
   "Viền **nhìn thấy** phải là xanh lơ bên trái, cam/đỏ bên phải. Nền tối chữ sáng: `r` dx = +d, `b` dx = −d. Nền sáng chữ
   tối (cảnh chữ từng từ trên `B.gray`): **đảo dấu**, `r` dx = −d, dy = −0,5; `b` dx = +d, dy = +0,5." Và độ lớn: thay
   "Độ lệch 0,2–0,3 %W" bằng "khoảng cách R–B 0,2–0,3 %W **tổng** (mỗi kênh lệch 0,1–0,15 %W = 1–1,5 px ở rộng 1080);
   đo check-b: tâm R–B ≈ 2 px ở 1080". `components.md` §4: `rgb = 0.0012` (mỗi kênh) thay `0.0025`.
2. **textures.md §11 + components.md §4 (vignette)**: thay "Vignette: `... rgba(0,0,0,.22) 100%`" bằng "Vignette: **0 trên
   nền xám `B.gray`** (đo vox-09 8,3–9,9 s: góc và tâm chênh < 1/255). Chỉ dùng trên nền đen/footage nếu ref có, tối đa
   `.08`." Đổi mặc định `vignette = .22` → `vignette = 0` (bật riêng khi `dark`).
3. **textures.md §7 (scanline)**: code mẫu chỉ cho ±3,4 %, trong khi ghi "biên độ ±5 %" và gốc đo ±6 %. Thay code bằng
   `repeating-linear-gradient(0deg, rgba(0,0,0,.12) 0 3.6px, rgba(255,255,255,.05) 3.6px 8px)` cho cao 1920 (chu kỳ 8 px =
   0,42 %H; ở cao 1080 dùng 2 px / 4,5 px), và ghi "biên độ ±6 % (đo check-b)".
4. **typography.md §5 dòng "Từ đơn bật cỡ"** + motion.md §2/§3: thay "4–24 khung, từ sống 6–34 khung" bằng: "vào trong
   **2–5 bậc 10 fps (12–30 khung)**, scale đầu **0,82–0,88** cho từ giữa câu, **0,68** cho từ cuối/từ khoá (vào chậm nhất,
   30 khung, đuôi ease-out kiểu 0,68 → 0,86 → 0,93 → 0,975 → 0,99 → 1); từ sống **12–36 khung, từ cuối giữ tới cú cắt**
   (vox-09 8,27–9,87 s: 18 / 12 / 24 / ≥ 36 khung)". Thêm: "Giờ đổi từ = giờ đọc của từ (`wordAt()`); không có lời thì
   theo nhịp không đều ~0,2–0,4 s/từ, từ cuối dài gấp 1,5–2×."
5. **typography.md §5 + transitions.md §1 ("chèn 2–4 khung xám trống trước từ khoá")**: thêm giới hạn: "chỉ ở **đầu shot**
   (6 khung = 1 bậc trước từ đầu tiên) hoặc khi ref cho thấy; trong chuỗi wasn't → Just → Making → Films các từ thay nhau
   **liền khung**, không có khung trống giữa." Hiện câu này dễ bị áp cho mọi từ khoá giữa chuỗi.
6. **typography.md §2 dòng "B · từ dẫn"**: Playfair Display Italic 400 **rộng hơn gốc ~18 %**, nét mảnh hơn, có đuôi hoa ở
   J, w. Thay bằng: "Playfair Display Italic **500–600**, `letterSpacing -0.04em` (hoặc thử Libre Bodoni Italic 500, hẹp hơn,
   chưa kiểm); tránh glyph đuôi hoa. Kiểm bề rộng: 'Making' ở 4,8 %H rộng ≈ 22–23 %W." Cỡ 4,8 %H **giữ nguyên** (đã khớp).
7. **colors.md §2 B `B.inkDark`**: thêm cột đo "lõi chữ sau lớp phủ ≈ `#231421` (ánh tím-đỏ sẫm)", ghi chú: "giữ `#15151A`
   khi dựng; nếu lệch RGB đúng độ lớn mà lõi vẫn trung tính thì có thể dựng `#1E1520` (đã có trong cột đo)".
8. **textures.md §0/§10 (độ mềm)**: thêm dòng "Gốc 720p bị phóng: chữ mềm ~0,5–1 px. Bọc cảnh `filter: blur(0.6px)` trước
   lớp scanline để bớt sắc kiểu vector" (tuỳ chọn, cho bản 1080 bám gốc).
9. **README.md mục "Kiểm chứng"**: điền dòng "B · archive screen (vox-09 8,27–9,87) · màu khớp · cỡ/vị trí khớp · thời lượng
   lệch rõ (thiếu giờ từ) · còn lệch: vignette, hướng/độ lớn RGB, bề rộng font" và trỏ tới file này.

## 3. Ảnh so sánh
- Cặp gốc | dựng ở 10 mốc (vòng 1): `…/ab-test/vox-check-b/compare.jpg`
- Cắt cận 100 % vùng chữ (hàng 1 "wasn't" t = 0,25, hàng 2 "Films" t = 1,55, hàng 3 = vòng 0 trước khi đảo dấu RGB):
  `…/ab-test/vox-check-b/compare_zoom.jpg`
- Khung gốc trích: `…/vox-check-b/cmp/orig/`, khung gốc đủ 49 khung 30 fps: `cmp/seq/`; bản dựng vòng 0 / 1: `cmp/r0/`, `cmp/r1/`;
  script đo: `cmp/measure.py`, `cmp/rgb.py`, `cmp/tex.py`.
  (`…` = `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test`)
