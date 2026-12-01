# Kiểm chứng vòng 2 · biến thể A · vox-08 7,40–10,20 s "He noticed / Something / Strange"

Ngày: 2026-11-26. Dựng lại CHỈ theo bộ hướng dẫn (README, STYLE, colors, typography, layout, textures, motion, transitions,
components, rules + `components/`), không mở `refs/` hay project vòng 1 trong lúc dựng. Ảnh người là hình giữ chỗ vẽ bằng code
(khối sepia: ông cụ đeo kính, nơ bướm, ôm sổ; phòng có cửa sổ, đèn treo, kệ, bàn).

- Project: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-a2` (cảnh: `src/scenes/Shot.tsx`, engine chép từ `components/` vào `src/vox/`)
- Ảnh so: `.../ab-test/vox-check-a2/compare.jpg` (trái gốc, phải dựng lại; mốc t_local 0,10 → 2,70)
- Contact: `out/vox-check-a2/review/r1.png` (trước sửa), `r2.png` (sau sửa)

## Quyết định dựng và nguồn
| Quyết định | Giá trị | Nguồn |
|---|---|---|
| Khung, fps | 1920x1080, 60 fps, lượng tử 12 fps (`VoxScene variant="A"` → `useVoxT`) | README; motion.md §1; STYLE §5 |
| Nền cảnh cũ | r1: `A.bgOchre #D3CA8A` (đề bài "màu đất") → r2: `A.bgLime #D7D365` | colors.md §2 A ("nền chương khác, shot 3") |
| Khối wipe / mảng đỏ | `A.bgBrick #A61C00` | colors.md §2 A |
| Chữ | `A.cream #F2EFCC`; từ khoá "Something" `A.saffron #EED548` (một kênh nhấn = màu) | colors.md §2 A; typography.md §4; rules P6 |
| Ảnh | sepia: tối `#192017`–`#453D2A`, sáng `#C4AC7D`–`#CCB686`, hạt 0,06 | colors.md §2 A "Ảnh"; textures.md §1 |
| Font | Plus Jakarta Sans 800 (`components/fonts.ts` FONT_A), tracking −0,01em | typography.md §2, §4 |
| Cỡ khối bậc thang | 5 / 9 / 12,5 %H (54 / 97 / 135 px) | typography.md §4 |
| Vị trí | lề trái 9,6 / 4,3 / 16,2 %W; baseline 46,3 / 53,6 / 63,4 %H (suy từ hộp mực + cap ở layout.md A4) | layout.md §3 A4; typography.md §4 |
| Wipe | `ColorWipe` (dải nghiêng +20°, mũi tròn R 0,3H, in-out `bezier(.45,0,.55,1)`, phủ kín t0+15, ảnh lộ sau mép sau, ranh giới 44,5 %W ở t0+25) | transitions.md §2; components.md §18 |
| t0 wipe | r1: 0 (khung đầu shot) → r2: 2/60 s (7,43 − 7,40) | motion.md §8 dòng "trong file cảnh"; transitions.md §2 "t0 = 7,43 s" |
| Chủ thể | một lớp trên khối đỏ, +20 %W t0+13→30 `out(sin)` (`wipeSubjectDx`), tâm đầu 52 → 72 %W, y 28 %H, tay chạm 44,5 %W | transitions.md §2, §7; layout.md A4 |
| Mốc chữ | t0+70 / +12 / +16 / +34; fade 0,12 s ease-out | motion.md §4, §8; typography.md §4 |
| Cửa sổ, đèn | cửa sổ x 50–62 %W; đèn bên phải đầu | layout.md A4 (sơ đồ) |
| Cảnh cũ có gì | chỉ nền + người (theo đề bài) | THIẾU: bộ file không mô tả nội dung shot 3 ngay trước wipe ở transitions.md §2 (layout A3 có đĩa đỏ sẫm + tên, nhưng không nói A3 là cảnh trước wipe) |
| Grain mảng đỏ 0,04 | không làm | textures.md §1 có, nhưng `FlatBg`/`ColorWipe` không có prop: THIẾU trong engine |
| Tư thế tay | tay duỗi ngang ngang ngực chỉ sang trái | layout.md A4 "nhân vật chỉ tay về khối chữ; tay chạm ranh giới" (mơ hồ) |

## Một vòng sửa code (r1 → r2)
1. Chữ trễ ~1 bậc ở mọi mốc (1,20 chưa có "He", 1,40 chưa có "noticed", 2,23 chưa có "Strange"): mốc đo trong hướng dẫn là lúc
   từ **đã hiện đủ**, còn tôi cho fade **bắt đầu** ở mốc rồi bị lượng tử đẩy thêm. Sửa: fade bắt đầu 6 khung trước mốc,
   t0 = 2/60 s. Sau sửa 4/4 mốc chữ khớp.
2. Wipe sớm ~1 bậc (0,10 s đã quét tới ~75 %W, gốc mới ló mũi): đặt t0 theo mốc tuyệt đối 7,43 s. Sau sửa khớp hơn ở 0,10.
3. Nền cảnh cũ ochre → lime (token shot 3 có sẵn trong colors.md, tôi chọn sai vì đề bài nói "màu đất").

## Bảng so (sau sửa, r2)
| Tiêu chí | Gốc | Dựng lại | Đánh giá |
|---|---|---|---|
| Màu mảng đỏ | `#A41C00` | `#A61C00` | **Khớp** |
| Màu chữ kem | `#F2EDCB` | `#F2EFCC` | **Khớp** |
| Màu từ khoá | vàng chanh | `#EED548` | **Khớp** |
| Nền cảnh cũ | vàng chanh olive | `#D7D365` (r2) | **Khớp** (r1 lệch rõ) |
| Ảnh sepia | ảnh thật, tương phản cao | khối phẳng giữ chỗ | Lệch nhẹ (do hình giữ chỗ, không tính lỗi hướng dẫn) |
| Font | sans hình học bo tròn | Plus Jakarta Sans 800 | **Khớp** (dáng gần như trùng) |
| Cỡ "He noticed" | rộng 9,6–23,2 %W, cao 42,5–46,1 % | 9,8–24,4 %W, 43,1–46,9 % | Lệch nhẹ (rộng hơn ~7 %, thấp hơn 0,7 %H) |
| Cỡ "Something" | x 4,3–29,4 % (hướng dẫn) | gần trùng trên ảnh so | **Khớp** |
| Cỡ "Strange" | x 16,2–42,3 %, y 56,0–66,3 % | x 16,4–42,9 %, y 56,0–66,9 % | **Khớp** |
| Vị trí khối chữ | tâm y ~54 %, lề trái bậc thang | như gốc ±1 %H | **Khớp** |
| Wipe · thời điểm | 0,10 ló mũi; 0,17 = 0,25 (giữ) mép ~20 %W giữa; 0,33 phủ kín, ranh giới đỏ/ảnh 57,8 %W | 0,10 mũi to hơn; 0,17 mép ~45 %W; 0,25 gần kín; 0,33 ranh giới 47,5 %W | Lệch nhẹ (±1 bậc; ranh giới về 44,5 % sớm hơn gốc ~0,1 s) |
| Wipe · thời lượng | phủ kín ~0,3 s, ranh giới đứng yên trước 0,67 | phủ kín 0,25 s, đứng yên 0,45 s | Lệch nhẹ |
| Wipe · easing | chậm–nhanh–chậm | in-out | **Khớp** |
| Wipe · hình mép | dải "/" nghiêng, mũi tròn dưới | như gốc | **Khớp** |
| Chủ thể nối cảnh | một người, dịch phải tới ~74 %W | một người, 52 → 72 %W | **Khớp** |
| Tư thế chủ thể | tay buông thấp, bàn tay chạm ranh giới ở y ~90 % | tay duỗi ngang ngực | Lệch nhẹ (lời hướng dẫn mơ hồ) |
| Cảnh cũ | đĩa đỏ sẫm sau đầu + "Scientist / Alexander / Fleming" | chỉ nền + người (theo đề bài) | Lệch rõ về nội dung (ngoài phạm vi đề bài; hướng dẫn không nói) |
| Cách chữ vào | fade tại chỗ, không dịch | fade 0,12 s, không dịch | **Khớp** |
| Mốc chữ | He 1,20 · noticed 1,40 (đang mờ) · Something 1,67 · Strange 2,23 (đang mờ) | trùng cả 4 mốc, cùng trạng thái mờ | **Khớp** (r1 lệch rõ: trễ 1 bậc) |
| Lượng tử khung | 12 fps bậc (0,17 = 0,25 giữ nguyên) | 12 fps đều (`floor(f/5)*5`) | Lệch nhẹ (gốc theo chu kỳ 2-3 ở 30 fps nên có bậc giữ dài hơn) |
| Tổng thể | | | **≈ 85 %** (vòng 1: 68 %) |

Cách tính: 21 dòng, Khớp = 1, Lệch nhẹ = 0,6, Lệch rõ = 0; bỏ dòng "ảnh sepia" (hình giữ chỗ): 13 × 1 + 7 × 0,6 + 0 = 17,2 / 20 ≈ 86 % → làm tròn **85 %**.

## 3 lệch còn lại lớn nhất
1. **Nội dung cảnh trước wipe**: gốc có đĩa đỏ sẫm sau đầu và tên 3 dòng; hướng dẫn không liên kết shot 3 (A3) với wipe (transitions.md §2 chỉ nói "cảnh cũ (nền, chữ, đĩa) nằm dưới khối đỏ").
2. **Nhịp wipe / ranh giới ảnh**: ranh giới đỏ/ảnh ở t0+18 gốc còn 58 %W, mã mẫu cho ~50 %; gốc giữ bậc 2-3 khung 30 fps nên có khung giữ 5–6 khung 60 fps (0,17 = 0,25), mã `floor(f/5)*5` không tái tạo.
3. **Tư thế và cỡ chủ thể**: tay gốc buông thấp chạm ranh giới gần đáy, không duỗi ngang; "He noticed" rộng hơn ~7 % (Plus Jakarta Sans), khối chữ thấp hơn 0,6–1,3 %H.

## Sửa hướng dẫn (còn lại)
| File · mục | Câu thay thế |
|---|---|
| motion.md §8 dòng A, typography.md §4 dòng "Mốc khối bậc thang" | "Các mốc He 8,60 · noticed 8,80 · Something 9,07 · Strange 9,63 s là khung từ **đã hiện đủ** (hoặc đang mờ ~50 % với từ thứ hai); fade **bắt đầu 6 khung trước** mốc: từ đầu bắt đầu ở t0+64, hiện đủ ở t0+70." |
| motion.md §8 dòng "trong file cảnh" + transitions.md §2 | "Khi file cảnh bắt đầu đúng mốc cắt − 4 khung thì t0 = 0. Khi kiểm theo cửa sổ thời gian gốc, t0 = 7,43 s tuyệt đối (cửa sổ 7,40 → t0 = 2 khung)." |
| transitions.md §2 (đầu mục) + layout.md A4 | "Cảnh cũ ngay trước wipe là shot 3 (layout A3): nền `A.bgLime #D7D365`, đĩa `A.oxblood` Ø 44 %H sau đầu, tên 3 dòng `A.ink`/`A.oxblood`/`A.orange`; tất cả bị khối đỏ phủ, chỉ người đi tiếp." |
| transitions.md §2 mã `PhotoReveal` / `components/ColorWipe.tsx` | đổi khoá ranh giới thành `interpolate(f, [5, 18, 22, 26], [0.96, 0.58, 0.47, 0.445])` (gốc đo 57,8 %W ở t0+18); ghi thêm "nhịp gốc 2-3 khung ở 30 fps → có khung giữ 6 khung 60 fps; muốn sát hơn dùng `STEP_PATTERN=[4,6,4,6]` thay `floor(f/5)*5`". |
| layout.md §3 A4 | thay "nhân vật chỉ tay về khối chữ; tay chỉ chạm ranh giới" bằng "tay trái của người **buông thấp**, bàn tay chạm ranh giới đỏ/ảnh ở y ~88–95 %H (không duỗi ngang); đầu hơi nghiêng nhìn về khối chữ". |
| typography.md §4 khối bậc thang | thêm "Plus Jakarta Sans rộng hơn gốc ~5–7 % ở cỡ nhỏ: 'He noticed' dùng `letterSpacing −0.03em`; đặt theo **baseline** 46,3 / 53,6 / 63,4 %H (không theo tâm khối)". |
| components/vox.ts `VOX.A` | đồng bộ với colors.md: `ink '#313224'`, `teal '#76A581'`, thêm `saffron '#EED548'`, `bgBrick` (hiện tên `brick`), `cream '#F2EFCC'`. |
| components/Bg.tsx `FlatBg` hoặc `ColorWipe` | thêm prop `noise` 0,04 cho mảng đỏ (textures.md §1 có nhưng engine chưa có). |
| components/Cutout.tsx | tone sepia đổi thành `sepia(.6) contrast(1.15)` như textures.md §1 (hiện `grayscale(1) sepia(0.4) contrast(1.05)`). |
| README.md mục Kiểm chứng | điền vòng 2: A 85 %, 3 lệch trên, ảnh so `ab-test/vox-check-a2/compare.jpg`. |
