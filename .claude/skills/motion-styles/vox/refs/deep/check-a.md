# Kiểm chứng biến thể A · shot 4 "He noticed / Something / Strange" (vox-08 7,40–10,20 s)

Ngày 2026-11-23. Dựng lại bằng Remotion chỉ theo `README, colors, typography, layout, textures, motion, transitions,
components, rules`. Không mở `refs/` trong lúc dựng. Ảnh là hình giữ chỗ vẽ bằng SVG (không có ảnh thật).

- Project: `ab-test/vox-check-a/` (cảnh: `src/scenes/ShotA4.tsx`)
- Ảnh so sánh: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-a/compare.jpg`
  (mỗi hàng: gốc | dựng lại, 10 mốc t_local 0,10 → 2,70 s)
- Đo trên khung gốc scale 1920x1080. Ảnh khung dày quanh wipe (7,62–7,90 s): `ab-test/vox-check-a/cmp/wipe_detail.png`.
- Vòng sửa: không dùng. Các chỗ lệch đều do hướng dẫn sai hoặc thiếu, hoặc do lựa chọn ở chỗ hướng dẫn ghi THIẾU, không do lỗi code.

## 0. Quyết định khi dựng (nguồn)
| Quyết định | Giá trị | Nguồn |
|---|---|---|
| Nền cảnh trước wipe | `A.bgOchre #D3CA8A` | colors.md §2 A |
| Đĩa sau đầu, cảnh trước | `A.oxblood #7B0700`, Ø 44 %H, tâm tại đầu | layout.md A3 + rules.md P12 |
| Mảng đỏ | `A.bgBrick #A61C00` + hạt 0,04 overlay | colors.md §2 A; textures.md §1, §9 |
| Ảnh sepia | `filter: sepia(.6) contrast(1.15)`, tông `#192017–#453D2A` / `#C4AC7D–#CCB686` | colors.md §2 A; textures.md §1 |
| Chia khung | đỏ x 0–44,5 %, ảnh x 44,5–100 % | layout.md A4 |
| Chủ thể | trước wipe tâm x 52 %W, dịch +20 %W → 72 %W, ease-out, t0+10 → t0+36 | layout.md §2 (lệch phải 51–60 %W); transitions.md §2 |
| Lượng tử | `Math.floor(frame/5)*5` cho mọi chuyển động | motion.md §1 |
| Wipe | 15 khung, x 1,05W → −0,3W, `bezier(.6,0,.35,1)`, bo trái-dưới 0,25H, nghiêng 20° | transitions.md §2 (mã mẫu); components.md #18 |
| Hướng nghiêng wipe | **+20°** (mép "/" ló ở góc dưới phải) thay cho `rotate(-20deg)` của mã mẫu | transitions.md §2 bảng (mã mẫu mâu thuẫn bảng) |
| Ảnh lộ | ranh giới 57,7 → 44,5 %W, t0+14 → t0+26, `bezier(.2,.8,.3,1)`, `clip-path inset` | transitions.md §2 |
| Người đôi | ảnh mới **không** vẽ người; người cắt nền sống cả shot | THIẾU/mâu thuẫn: §2 cho người dịch tới t0+36 nhưng §7 bảo ảnh "đã chứa người" lộ hết ở t0+26 rồi mới tắt người cắt nền, nên sẽ thấy 2 người trong 10 khung |
| t0 của wipe | khung 5 (0,08 s) | THIẾU (chỉ ghi "−4 so với mốc cắt") |
| Font | Helvetica Neue Bold (dự phòng máy) vì Be Vietnam Pro cần tải từ Google | typography.md §2 |
| Cỡ, lề, màu chữ | 52/81/92 px; lề 9,6/4,3/16,2 %W; tâm khối y 54 %; `A.cream`, từ khoá `A.saffron`; tracking −0,01em; leading 1,0 | typography.md §4; layout.md A4 |
| Chữ vào | fade opacity 8 khung, tuyến tính | typography.md §4 |
| Mốc từ | He 35, noticed 50, Something 80, Strange 115 (khung) | THIẾU (không có lời đọc; motion.md §6 chỉ nói "lời quyết định" và lưới 30 khung) |

## 1. Bảng so sánh
| Tiêu chí | Kết quả | Mô tả |
|---|---|---|
| Màu đỏ | **Khớp** | gốc `#A41C00–#A61C00` = `A.bgBrick` |
| Màu nền trước wipe | Lệch nhẹ (do đề) | gốc dùng `A.bgLime #D7D365` (đo đúng), mình dùng ochre vì đề cho chọn |
| Màu chữ thường | Lệch nhẹ | gốc `#EDF0CF` (kem ánh lục, đo trên khung 2,70 s), hướng dẫn `A.cream #FFEBC4` (kem hồng). Nhìn ngả hồng hơn gốc |
| Màu từ khoá | Lệch nhẹ | gốc `#E4D83F–#EDD548` (vàng chanh), hướng dẫn `A.saffron #F6CD51` (vàng nghệ) |
| Ảnh sepia | Khớp | tông gốc `#9A8860–#9F8C65` ở vùng tường, nằm trong dải hướng dẫn |
| Font | Lệch nhẹ | gốc là sans hình học bo tròn (kiểu Gilroy), Helvetica hẹp và "cứng" hơn. Do hướng dẫn cho phép dự phòng |
| Cỡ dòng 1 "He noticed" | **Khớp** | gốc rộng 258 px, cao 38 px; dựng 256 px. 4,8 %H đúng |
| Cỡ dòng 2 "Something" | **Lệch rõ** | gốc cao S→g 91 px, rộng 478 px → font ≈ **9 %H (≈ 97 px)**. Hướng dẫn 7,5 %H (81 px) nhỏ hơn ~16 % |
| Cỡ dòng 3 "Strange" | **Lệch rõ** | gốc cao S→g 131 px, rộng 502 px → font ≈ **13 %H (≈ 140 px)**. Hướng dẫn 8,5 %H (92 px) nhỏ hơn ~35 %. "Strange" là dòng to nhất, rõ hơn hẳn "Something" |
| Leading khối | Lệch nhẹ | gốc: đỉnh "Strange" (y 585) **chồng** lên chân "Something" (y 597), tức leading ≈ 0,85. Hướng dẫn ghi 1,0 |
| Vị trí khối chữ | **Khớp** | lề trái gốc 9,7 / 4,4 / 16,2 %W, dựng 9,8 / 4,4 / 16,3 %W; tâm khối gốc y 54,4 %, dựng 54,6 % |
| Ranh giới đỏ/ảnh | **Khớp** | gốc x = 860 px (44,8 %W), hướng dẫn 44,5 % |
| Vị trí người | Khớp | trước wipe đầu ở ~52 %W, sau ~72 %W, đúng +20 %W |
| Thời điểm wipe | Khớp | gốc: mép đỏ ló góc dưới phải ở 0,10 s, phủ gần kín ~0,30 s; dựng ló 0,10 s, phủ kín 0,25 s |
| Hình dạng mép wipe | Lệch nhẹ | gốc là mép "/" (nghiêng ~25–30°) có **đầu dưới bo tròn rất lớn**, đúng hướng bảng mô tả; mã mẫu `rotate(-20deg)` sẽ ra mép "\" (sai) |
| Easing / tốc độ wipe | **Lệch rõ** | gốc **ease-out mạnh**: 0,10 → 0,17 s mép chạy từ ~97 %W tới ~30 %W, rồi bò chậm, ở 0,25 s còn tam giác vàng góc trên trái. Mã mẫu `bezier(.6,0,.35,1)` (in-out, khởi đầu chậm): ở 0,17 s mép mới ~80 %W, ở 0,25 s đã phủ kín. Bảng của chính transitions.md (t0+6 → 46 %W, t0+10 → 18 %W) cũng là ease-out, nên mã mẫu mâu thuẫn bảng |
| Cách ảnh mới lộ | **Lệch rõ** | gốc **không** lộ bằng `clip-path` mép thẳng từ 57,7 → 44,5 %W. 7,67–7,73 s: ảnh (khung cửa tối, cửa sổ) đã hiện quanh người, đỏ chỉ còn một dải giữa; 7,77 s ranh giới đã ở ~45 %W; người và nội dung ảnh còn trượt phải tới ~7,90 s (0,5 s). Không có lúc nào thấy hai người: người cắt nền và người trong ảnh là một |
| Thời điểm chữ vào | **Lệch rõ** (do THIẾU) | gốc: "He" 1,20 s, "noticed" ~1,40 s (đang fade), "Something" ~1,6 s, "Strange" ~2,2 s (đang fade). Chữ bắt đầu ~**0,8 s sau khi ảnh ổn định**. Dựng theo lựa chọn: sớm hơn 0,6 s |
| Cách chữ vào | Khớp | gốc fade opacity tại chỗ, không dịch; khung giữa chừng chữ kem thành cam hồng trên đỏ (như hướng dẫn tả). Mỗi từ một lần, "He" và "noticed" tách nhau |
| Lượng tử khung | Khớp (ước) | chuyển động gốc bậc ~12 fps (khung 7,67/7,70/7,73 s gần như giống nhau), dựng cũng bậc 5 khung |
| Tổng thể | **~68 %** | bố cục, màu đỏ, ảnh sepia, lề chữ đúng. Sai ở: cỡ 2 dòng dưới, tốc độ wipe, cách ảnh lộ, mốc chữ. Hình giữ chỗ phẳng cũng làm bản dựng trông "vẽ tay" hơn gốc (không tính vào lỗi) |

## 2. Sửa hướng dẫn
1. **typography.md §4, dòng "Khối bậc thang trên mảng đỏ"**: cỡ sai ở 2 dòng dưới, leading sai. Thay bằng:
   "Khối bậc thang trên mảng đỏ | **4,8 / 9 / 13 %H (52 / 97 / 140 px)**, cỡ tăng dần, dòng cuối to nhất | 700 · Sentence |
   -0,01em · **0,85** (chân dòng 2 chạm đỉnh dòng 3) · lề trái 9,6 / 4,3 / 16,2 %W | `A.cream`, từ khoá `A.saffron` |
   shot 4 (đo lại 2026-11-23: rộng 258 / 478 / 502 px)".
2. **colors.md §2 A**: `A.cream` sửa thành "`#EEF0CF` (đo trên chữ shot 4 `#EDF0CF`; `#FFEBC4` quá hồng)"; `A.saffron`
   sửa thành "`#EAD644` (đo `#E4D83F–#EDD548`, vàng chanh, không phải nghệ)". Cập nhật hai giá trị này ở §4 mã TS.
3. **transitions.md §2, mã `WipeBlock`**: (a) `rotate(-20deg)` → `rotate(20deg)` và bo `0 0 0 R` (góc trái-dưới), để mép
   "/" ló ở góc dưới phải đúng như bảng. (b) Easing `Easing.bezier(0.6, 0, 0.35, 1)` → `Easing.bezier(0.15, 0.8, 0.3, 1)`
   (ease-out mạnh: 60–70 % quãng trong 6 khung đầu, đuôi bò chậm 8–10 khung). Thêm câu: "Mép trước nghiêng 25–30°,
   đầu dưới bo tròn lớn (R ≈ 0,35H), nhìn như mũi một viên thuốc".
4. **transitions.md §2, dòng "t0+14 → t0+26 ảnh cảnh mới lộ từ phải, ranh giới 57,7 → 44,5 %W"**: không đúng cách gốc
   làm. Thay bằng: "Ảnh cảnh mới hiện khi khối đỏ vừa phủ (t0+12…15), ranh giới đỏ/ảnh đứng ở 44,5 %W sau ≤ 4 khung;
   **chủ thể nằm trong chính ảnh mới**, ảnh + chủ thể cùng trượt phải ~10–20 %W trong ~30 khung ease-out (chủ thể dừng ở
   ~72 %W). Không dùng hai bản người (cắt nền và trong ảnh) cùng lúc."
5. **transitions.md §7 (match cut A)**: bỏ câu "sau khi ảnh cảnh mới (đã chứa người) lộ hết thì fade người cắt nền 0 trong
   1 bước" vì mâu thuẫn với §2 (người còn dịch tới t0+36, ảnh lộ hết ở t0+26 → hai người trong 10 khung). Thay: "Người
   cắt nền và người trong ảnh mới là cùng một lớp, toạ độ liên tục: render người riêng ở z cao nhất, ảnh mới không chứa
   người (hoặc tắt người cắt nền đúng khung ảnh mới hiện, cùng toạ độ)."
6. **transitions.md §2, t0**: thêm "Mốc: t0 = mốc cắt − 4 khung; trong file cảnh nghĩa là wipe bắt đầu ngay khung đầu
   của shot chữ (khối đỏ đã ló ở 0,1 s); phủ gần kín ở ~0,3 s".
7. **motion.md §4 (so le A)**: thêm dòng "wipe xong → từ đầu tiên của khối chữ: +45–55 khung (0,8–0,9 s); trong khối:
   từ → từ cùng dòng +12 khung, dòng → dòng +16–34 khung theo lời (vox-08 shot 4: He 1,20 · noticed 1,40 · Something
   1,6 · Strange 2,2 s tính từ 7,40 s)". Hiện hướng dẫn không có mốc chữ so với chuyển cảnh.
8. **layout.md A4**: sơ đồ ghi "nhân vật chỉ tay về khối chữ" nhưng không ghi kích thước. Thêm: "người cao từ y ~6 %
   (đỉnh đầu) tới đáy khung, cắt ngang hông; tâm đầu x ~72 %W, y ~28 %H; cửa sổ trong ảnh ở x 50–62 %W".
9. **README.md bảng biến thể A**: "sans đậm Title Case rất to (11–20 %H)" không áp cho khối bậc thang (dòng nhỏ nhất
   4,8 %H). Thêm "khối câu bậc thang 5–13 %H".

## 3. Đường dẫn
- compare.jpg: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-a/compare.jpg`
- Khung dày quanh wipe: `.../ab-test/vox-check-a/cmp/wipe_detail.png`
