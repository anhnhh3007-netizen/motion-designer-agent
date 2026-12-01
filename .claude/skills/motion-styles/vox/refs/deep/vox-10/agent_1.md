# vox-10 · Agent 1 · Shot 1 (0–6,03 s) và Shot 2 (6,03–10,03 s)

Nguồn đo: khung trích mỗi 0,5 s (`frames/extra_*.png`), strip 15 fps quanh các mốc 0,0–0,6 / 1,0–1,6 / 2,1–2,7 / 3,0–3,6 / 5,85–6,45 / 7,2–7,8 s, `cuts/cut_01.jpg`, `cuts/cut_02.jpg`, màu lấy bằng PIL trên khung 720x1280. Mọi % tính theo khung gốc dọc 720x1280 (x theo chiều rộng, y theo chiều cao).

**Lưu ý quan trọng về "shot":** bộ dò cắt chỉ bắt 6,03 s và 10,03 s, nhưng trong mỗi shot thực tế có **nhiều "trang" collage thay nhau bằng cú đẩy ngang rất nhanh (2–3 khung)** trên một nền giấy đứng yên. Nền không đổi nên bộ dò bỏ sót. Các "trang" con thấy được:

| Trang | Thời gian | Nội dung chính |
|---|---|---|
| 1a | 0,00–2,47 | Collage Capitol + skyline + Trái Đất + người quay phim + TV trên đốm vàng |
| 1b | 2,47–3,97 | Thẻ ảnh bản đồ "AMERICA" + kính lúp, người mẫu cắt nền phía dưới |
| 1c | ~3,97–5,93 | Thẻ McDonald's (timeline logo) + thẻ danh sách + video người |
| 2a | 5,93–7,47 | Micro trên đốm vàng + nhãn NARRATION; đồng hồ bấm giờ + nhãn PACING |
| 2b | 7,47–9,93 | Thẻ ảnh chụp màn hình tối + nhãn "⚙ REUSABLE SKILL" + máy chữ |
| (3) | 9,93→ | Thẻ ảnh chụp màn hình mới vào từ trái (đầu shot 3) |

---

## Lớp nền chung (cả 2 shot, đứng yên tuyệt đối)

- Giấy nhàu màu kem: #E1DDD1 / #E5E0D7 / #EDE8DF (vùng sáng), nếp nhăn tối hơn ~#C5C2BE. Lum TB shot 1 = 174, sat 0,17.
- Mép trái: dải giấy báo xé dọc (rộng ~3–5% x), màu nâu xám ~#B7AD9D, chữ báo nhỏ.
- Đáy: dải giấy đen xé răng cưa, cao ~5–7% y (từ ~93% y), màu ~#111111. Trên dải đen ở góc trái dưới có vệt cọ vàng (~#F0C800), rộng ~8% x.
- Đỉnh giữa (x ~60–70%): một vệt cọ vàng nhỏ cắt mép trên.
- Không thấy hạt nhiễu động hay rung nền; nền là một ảnh tĩnh.

---

## SHOT 1 (0,00–6,03 s)

### 1. Trên màn hình có gì
Thứ tự lớp (dưới → trên): nền giấy → đốm vàng/tia sáng → ảnh cắt (cut-out) và thẻ ảnh → mũi tên/vòng đỏ vẽ tay → tiêu đề → phụ đề.

Trang 1a (0–2,47 s):
- Đốm tròn vàng vẽ cọ (mép răng nhẹ), tâm ~x50% y20%, đường kính ~45% x.
- Tia sáng vàng ngắn quanh đốm (8–10 nét gạch, dày ~1% x) — "sunburst".
- Ảnh Capitol đen trắng cắt nền, viền trắng sticker mỏng; chiếm x ~25–75%, y ~5–34%.
- Skyline thành phố đen trắng trong mảnh giấy xé (trên trái, x 2–40%, y 10–17%).
- Trái Đất trong mảnh giấy đen xé (trên phải, x 66–98%, y 8–20%).
- Người quay phim đen trắng cắt nền (trái, x 0–35%, y 18–36%), TV cổ có hình Trái Đất (phải, x 60–97%, y 20–33%).
- Mũi tên đỏ cong vẽ tay: skyline (trỏ trái-xuống) và Trái Đất (trỏ lên phải).
- Tiêu đề 2 dòng "VOX STYLE / WITH AI?" tâm x50%, y ~57–68%; vệt cọ vàng sau dòng 1–2, gạch đỏ đứt đoạn dưới "WITH AI?".
- Phụ đề 1 dòng ở y ~75%.

Trang 1b (2,47–3,97 s):
- Thẻ ảnh có viền trắng (polaroid/ảnh in), góc có băng dính giấy, nghiêng ~-2°: bản đồ cổ, chữ "AMERICA" tô dạ quang vàng; tay cầm kính lúp đen trắng; một hình tròn đỏ cam nhỏ (avatar) trên bản đồ. x 3–85%, y 8–45%.
- Vòng đỏ vẽ tay quanh nước Mỹ (vẽ dần).
- Người mẫu (ảnh màu cắt nền, nửa thân) ở dưới giữa, x 30–70%, y 58–100%, nằm SAU phụ đề.
- Mảng vàng cọ nhỏ ló dưới mép thẻ.

Trang 1c (3,97–5,93 s):
- Thẻ 1 (trên): ảnh timeline logo McDonald's, viền trắng, băng dính góc trên trái/phải, nghiêng ~+1–2°, x 10–85%, y 7–37%. Sticker kéo + cuộn phim ở góc dưới phải thẻ.
- Thẻ 2 (dưới, vào sau ~0,5 s): nửa trái là danh sách gạch đầu dòng "ARCHIVAL IMAGES / TEXT / MAPS / TIMELINES / CHARTS" (chữ đen đậm nhỏ trên nền trắng xám), nửa phải là video người nói; x 8–85%, y 42–67%.
- Vòng đỏ vẽ quanh thẻ 1 và mũi tên đỏ cong từ vòng xuống danh sách.

### 2. Màu
- Nền giấy: #E1DDD1, #E5E0D7, #EDE8DF.
- Vàng nhấn (đốm, cọ, tia): #F0C800 (dải #E8C000–#F8C808), mẫu đo #F6C803, #F5CD22.
- Đỏ vẽ tay (gạch chân, vòng, mũi tên): #E02030 (đo #E82030 / #E02028).
- Chữ: đen #111111; viền ngoài kem/trắng mảnh quanh chữ.
- Ảnh cắt: đen trắng (Capitol, skyline, người quay phim, TV, tay kính lúp) — trừ người mẫu và video là ảnh màu.
- Viền sticker/thẻ: trắng ~#F0ECE2.

### 3. Chữ
- Phụ đề: sans hình học rất đậm (kiểu Montserrat ExtraBold/Black), IN HOA toàn bộ, căn giữa ở x50%, đường cơ sở ~y77%. Chiều cao chữ hoa đo được ~50–55 px / 1280 ≈ **4–4,3% chiều cao khung**. Màu #111, viền kem mỏng (~2 px) + bóng mờ sáng rất nhẹ.
- Mỗi lần chỉ 1 cụm 1–3 từ: "COULD AI" (0,07) → "PULL OFF" (~1,0) → "A VOX-STYLE" (~1,13) → "EXPLAINER?" (~2,0) → "I WANTED TO" (~2,47) → "FIND OUT" (~3,07) → "SO I" (~3,5) → "BROKE DOWN" (~4,0) → "THE ANIMATED" (~5,0) → "GRAPHICS" (~5,5) → "NARRATION" (5,9). Một cụm sống ~0,4–0,9 s.
- Từ khoá (EXPLAINER?, FIND OUT, GRAPHICS, NARRATION) có thêm: vệt cọ vàng #F0C800 phía sau (rộng hơn chữ ~10%, cao ~70% cỡ chữ) + gạch đỏ đứt đoạn #E02030 dưới chữ (4–6 đoạn, dày ~0,6% y, hơi cong). Cụm thường thì chỉ chữ đen.
- Cách vào (đo từ strip): khung 1 chữ ở ~0,45 scale → khung 2–3 phóng **vượt ~1,12–1,16** và nghiêng ~-3° → về 1,0 và ~0° sau ~6 khung 30 fps (**≈0,2 s**). Gạch đỏ và cọ vàng vào cùng lúc với chữ (scale theo chữ).
- Cách ra: cắt cứng — cụm cũ biến mất đúng khung cụm mới xuất hiện (không fade).
- Tiêu đề "VOX STYLE / WITH AI?": cùng font, chữ hoa cao ~5% y, 2 dòng căn giữa; vào ~0,47 s bằng cùng kiểu pop (nhỏ → to), ở lại tới 2,47 s rồi ra theo cú đẩy trang.

### 4. Bố cục
- Một cột giữa: vùng hình y 5–67%, phụ đề cố định y ~75%, đáy 93–100% là giấy đen.
- Lề trái ~3–5% (dải báo), phải không lề — ảnh cut-out thường tràn sát/hở mép phải.
- Các vật trong collage chồng lên nhau ~10–20%, mỗi vật nghiêng nhẹ khác nhau (±1–3°).
- Nhãn chỉ dùng chữ phụ đề, hoặc mũi tên/vòng đỏ chỉ vào vật — không có nhãn chữ trong trang 1a–1c ngoài tiêu đề.

### 5. Texture
- Giấy nhàu, giấy báo xé, giấy đen xé (mép răng cưa trắng sợi).
- Ảnh cut-out có viền sticker trắng mảnh + bóng đổ mềm ngắn (lệch ~3–5 px xuống, mờ ~8 px, đen ~30%).
- Thẻ ảnh viền trắng dày (~2–3% x), băng dính giấy bán trong ở góc, bóng đổ mềm.
- Ảnh đen trắng độ tương phản cao (kiểu halftone/ảnh báo cũ nhưng không thấy chấm halftone rõ).
- Nét đỏ mang dáng bút dạ: dày không đều, đầu nét tròn.

### 6. Chuyển động theo thời gian
| Mốc (s) | Vật | Chuyển động |
|---|---|---|
| 0,00 | Nền | Đã có sẵn (khung đầu chỉ có nền). |
| 0,067 | Đốm vàng | Bật ra đủ cỡ trong 1 khung (scale 0→1, không thấy khung trung gian). |
| 0,067 | Phụ đề "COULD AI" | Pop 0,45→~1,15→1,0, ~0,2 s. |
| 0,13→0,20 | Capitol | Rơi từ trên xuống: ở khung 0,13 đang ở y −10% (chỉ thấy nửa dưới), khung 0,20 đã vào chỗ. Quãng ~20% y trong ~2–3 khung; dừng gắt (ease-out mạnh, bezier ~(0.2,0.9,0.3,1)). |
| 0,20–0,27 | Tia sáng vàng | Xuất hiện quanh đốm, rồi nhấp nháy/đổi độ dài nhẹ suốt trang. |
| 0,33–0,40 | Skyline | Trượt vào từ mép trái, ~30% x trong ~2 khung. |
| 0,47 | Trái Đất | Trượt vào từ mép phải. Tiêu đề pop vào cùng lúc. |
| ~0,9–1,0 | Người quay phim, TV | Vào (trái, phải), có mặt đủ ở 1,0 s. |
| 1,00–1,47 | Mũi tên đỏ | Vẽ dần (stroke-dashoffset) ~0,5 s; mũi tên skyline và Trái Đất gần song song. |
| 1,0–2,4 | Collage | Gần như đứng; có xê dịch nhỏ vài px của người quay phim (≤2% x) — không thấy zoom camera. |
| ~2,47 | Đốm vàng mới + tay kính lúp | Đốm vàng tròn bật ra ở x ~35%, y ~22% che collage. |
| 2,47–2,53 | Toàn bộ trang 1a | **Đẩy sang phải**: khung 2,53 nội dung cũ đã dời ~+45–50% x; thẻ bản đồ trang 1b vào từ trái đồng thời. ~3–4 khung. |
| 2,53 | Người mẫu | Trượt lên từ dưới mép khung. |
| 3,07–3,40 | Vòng đỏ quanh bản đồ | Vẽ dần, ~0,33 s, chiều kim đồng hồ, khép kín. |
| 3,07 | "FIND OUT" | Pop kèm cọ vàng + gạch đỏ. |
| ~3,5 | Người mẫu | Thu nhỏ/dời (khung 3,5 người ở góc phải, nhỏ hơn) — chuyển trang. |
| ~3,97 | Trang 1c | Thẻ McDonald's vào (cú đẩy ngang, mảnh thẻ trước còn thấy ở mép phải khung 3,5). |
| ~4,4–4,5 | Thẻ 2 (danh sách + video) | Trượt vào dưới thẻ 1. |
| 4,5–5,9 | Danh sách | Gõ dần từng mục (khung 4,5: 3 mục + "TI…" đang gõ; 5,9: đủ 5 mục). ~0,3 s/mục. |
| ~5,0 | Vòng đỏ quanh thẻ 1 | Vẽ dần ~0,3–0,5 s. |
| ~5,5 | Mũi tên đỏ từ vòng xuống danh sách | Vẽ dần. |
| 5,90 | Đốm vàng | Bật ra ở góc trên trái thẻ (bắt đầu chuyển trang). |

Năng lượng chuyển động (10 Hz, analysis.json) có đỉnh tại 2,4–2,7 s (28–43%), 3,5–3,6 s (37%), 5,9–6,0 s (38%) — trùng các cú đẩy trang; giữa các đỉnh 2–15% (vẽ nét, gõ chữ, pop phụ đề).

### 7. Chuyển cảnh vào/ra
- Vào: không có (video bắt đầu trên nền trống, khung 0).
- Trong shot: cú **đẩy ngang (push)** cực nhanh 2–4 khung (~0,07–0,13 s); trang cũ ra phải, trang mới vào từ trái; nền đứng yên. Một đốm vàng tròn bật ra ngay trước cú đẩy, làm "điểm nhấn" che chỗ nối.
- Ra (6,03 s): xem shot 2.

---

## SHOT 2 (6,03–10,03 s)

### 1. Trên màn hình có gì
Trang 2a (5,93–7,47 s):
- Đốm vàng tròn cọ #F0C800, tâm ~x30% y25%, đường kính ~40% x; tia vàng xung quanh.
- Micro cổ đen bạc cắt nền, viền sticker trắng, x 18–40%, y 12–37%.
- Nhãn "NARRATION": mảnh giấy đen xé (#111) chữ trắng in hoa đậm, nghiêng ~-3°, x 10–40%, y 37–40% (dưới micro).
- Từ ~6,9 s: đốm vàng thứ hai (x ~70%) với tia **đỏ** #E02030, đồng hồ bấm giờ cắt nền; nhãn "PACING": mảnh giấy xám nhạt (~#D7D2C9) chữ đen, nghiêng ~+2°, y ~42–46%. Hai cụm đặt so le (cụm phải thấp hơn ~4% y).

Trang 2b (7,47–9,93 s):
- Thẻ ảnh chụp màn hình giao diện tối (#0F0C0D–#282927) chữ xám nhỏ, viền trắng xé, băng dính trên phải, x 5–95%, y 18–58%, nghiêng ~-1°.
- Mảnh giấy nâu/xám xé (bên trái trên thẻ) làm nền nhãn; nhãn đen xé "⚙ REUSABLE SKILL" (chữ trắng, có icon bánh răng), x 8–48%, y 13–17%, nghiêng ~-2°.
- Mũi tên đỏ cong từ nhãn chỉ xuống nội dung thẻ.
- Mũi tên vàng nhỏ vẽ tay trong thẻ (khung 7,5–8,0).
- Máy chữ cổ đen trắng cắt nền ở góc dưới phải thẻ (từ ~9,0 s), x 75–100%, y 50–70%.

### 2. Màu
- Nền như shot 1. Vàng #F0C800; đỏ #E02030 (tia quanh đồng hồ, mũi tên); nhãn đen #111 chữ trắng #FFFFFF; nhãn sáng #D7D2C9 chữ #111.
- Thẻ tối #0F0C0D / #282927 (palette shot 2: #131213 chiếm 29%).

### 3. Chữ
- Phụ đề: như shot 1 (font, cỡ ~4–4,3% y, y ~75%, pop 0,45→1,15→1,0 trong ~0,2 s, nghiêng -3°→0°). Cụm: "NARRATION" (5,9, từ khoá: cọ vàng + gạch đỏ), "AND PACING" (~6,9), "THEN BUILT" (7,47), "A REUSABLE" (~8,4), "WORKFLOW" (~8,9, từ khoá: cọ vàng + gạch đỏ), "IN FLOVA" (~9,4), "I USED" (9,9).
- Nhãn trên giấy xé: cùng họ font đậm, in hoa, cao ~2% y. Vào: scale ~0,5 (khung 6,10) → ~1,05 (6,17) → 1,0 (6,23): pop ~0,13 s, trễ ~0,1 s sau vật chính. "PACING" vào cùng đồng hồ.
- "THEN BUILT" (7,47): khung đầu nhỏ, khung sau to — cùng pop.

### 4. Bố cục
- Trang 2a: hai "biểu tượng + nhãn" xếp ngang, mỗi cụm ~35–40% x, so le dọc ~4%; cụm thứ hai tràn mép phải một phần khi vào.
- Trang 2b: một thẻ lớn chiếm gần hết chiều rộng; nhãn tiêu đề đè lên mép trên trái thẻ; sticker đạo cụ (máy chữ) đè góc dưới phải.
- Phụ đề vẫn ở y ~75%, vùng y 60–72% để trống.

### 5. Texture
- Như shot 1: sticker trắng, bóng đổ mềm, giấy xé đen/xám làm nhãn, băng dính, mảnh giấy nâu xé phía sau nhãn.
- Thẻ ảnh chụp màn hình có mép giấy xé răng cưa trắng thay cho viền thẳng.

### 6. Chuyển động theo thời gian
| Mốc (s) | Vật | Chuyển động |
|---|---|---|
| 5,90 | Phụ đề "NARRATION" | Pop vào (nhỏ). |
| 5,97 | Đốm vàng mới | Đủ cỡ ở x ~30% y ~20%. Trang 1c đã dời sang phải ~+60% x (còn thấy ở mép phải). |
| 5,97→6,03 | Micro | Đi lên từ dưới: khung 5,97 ở y ~48–72%, khung 6,03 đã vào y ~18–37% trên đốm (~25–30% y trong 2 khung), lắc nghiêng nhẹ khi dừng. |
| 6,03 | Trang 1c | Đã ra hẳn. |
| 6,10→6,23 | Nhãn NARRATION | Pop 0,5→1,05→1,0. |
| 6,17→ | Tia vàng | Xuất hiện, nhấp nháy nhẹ. |
| ~6,8–6,9 | Đồng hồ + đốm vàng 2 + tia đỏ + nhãn PACING | Vào từ phải (đồng hồ thấy ló mép phải ở 6,5–6,9), pop nhãn sau. |
| 7,2–7,4 | Cả trang 2a | Đứng yên (tia đỏ nhấp nháy). |
| 7,47 | Trang 2a | **Đẩy ra trái** (khung 7,53 micro chỉ còn nửa ở mép trái). |
| 7,47–7,53 | Thẻ tối (trang 2b) | **Rơi từ trên xuống**: khung 7,53 mới thấy đáy thẻ ở y 0–5%; khung 7,6 đã vào chỗ y ~18–55%. ~2–3 khung, ~40% y. |
| 7,6–7,67 | Mảnh giấy nâu + nhãn | Vào sau thẻ ~0,1 s. |
| 7,6–8,0 | Mũi tên vàng nhỏ trong thẻ | Vẽ dần. |
| 8,0–9,0 | Nội dung thẻ | **Cuộn lên** (ảnh chụp màn hình cuộn bên trong khung thẻ, ~10–15% y trong ~0,5 s). |
| ~8,5 | Nhãn REUSABLE SKILL + mũi tên đỏ | Nhãn có mặt; mũi tên đỏ vẽ dần từ nhãn xuống. |
| ~9,0 | Máy chữ | Vào góc dưới phải (pop/trượt từ dưới phải). |
| 9,90 | Thẻ mới (shot 3) | Ló mép trái. |
| 9,97 | Hai thẻ | Thẻ mới ở x ~0–66%, thẻ cũ dời phải (~+60% x). |
| 10,03 | Thẻ mới | Đã vào chỗ x ~13–92%; thẻ cũ ra hẳn. Không thấy vượt đà. |

Năng lượng: đỉnh 6,0 s (38%), 7,5–7,6 s (34%), 10,0 s (22%) = các cú đẩy/rơi; giữa 2–15%.

### 7. Chuyển cảnh vào/ra
- Vào (6,03, theo bộ dò; thực tế bắt đầu 5,90): đốm vàng bật → trang cũ đẩy sang phải → micro đi lên từ dưới. Tổng ~0,13 s.
- Trong shot (7,47): trang cũ đẩy ra trái, thẻ mới rơi từ trên xuống. ~0,1 s.
- Ra (10,03, bắt đầu 9,90): thẻ mới vào từ trái, thẻ cũ đẩy ra phải, ~3 khung (0,1 s). Phụ đề đổi cùng khung (9,90).

---

## 8. Dựng bằng Remotion (1920x1080, 60 fps)

Bố cục nguồn là dọc. Với khung ngang 1920x1080 giữ **tỉ lệ % theo chiều cao**: phụ đề cao chữ hoa ~4,2% × 1080 ≈ **45 px** (font-size ≈ 62 px với Montserrat Black), đặt y ≈ 75% (810 px), căn giữa; cụm collage nằm trong vùng giữa rộng ~1080 px (tương đương khung dọc) hoặc trải ra hai bên nếu muốn dùng hết bề ngang. Có thể render thẳng 1080x1920 nếu đích là dọc.

**Tài sản cần:**
- Ảnh nền giấy nhàu kem (tĩnh) + dải giấy báo xé trái + dải giấy đen xé đáy + 2 vệt cọ vàng (PNG trong suốt).
- PNG cắt nền đen trắng có viền sticker trắng: Capitol, skyline (trong mảnh giấy xé), Trái Đất (trên giấy đen xé), người quay phim, TV, tay cầm kính lúp, micro, đồng hồ bấm giờ, máy chữ, kéo + cuộn phim.
- PNG/SVG đốm vàng cọ tròn (mép răng), vệt cọ vàng ngang (sau từ khoá), mảnh giấy đen xé / xám xé (nền nhãn), băng dính bán trong.
- Thẻ ảnh: ảnh bất kỳ + viền trắng hoặc mặt nạ mép xé (SVG clipPath có răng cưa).
- Font: Montserrat 900 (hoặc ExtraBold 800).
- Nét vẽ tay đỏ: SVG path (mũi tên cong, vòng ellipse lệch, gạch đứt) để vẽ bằng `strokeDashoffset`.

**Tham số (frames @60 fps):**
```ts
const C = {
  paper: '#E5E0D7', yellow: '#F0C800', red: '#E02030', ink: '#111111', white: '#FFFFFF', labelLight: '#D7D2C9',
};
// Pop phụ đề / nhãn (đo: 0,45 → 1,15 → 1,0 trong ~0,2 s; nghiêng -3° → 0°)
const pop = (f: number, start: number) => {
  const s = spring({ frame: f - start, fps: 60, config: { damping: 11, stiffness: 320, mass: 0.6 }, from: 0.45, to: 1 });
  const rot = interpolate(f - start, [0, 12], [-3, 0], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
  return { transform: `scale(${s}) rotate(${rot}deg)` };
}; // kiểm tra: đỉnh ~1.12–1.16 ở khung 4–6, lắng ở khung ~12
// Phụ đề ra: cắt cứng (Sequence nối tiếp, không fade).

// Vật rơi/trồi vào chỗ (Capitol, micro, thẻ tối): 4–6 frame, dừng gắt
const drop = (f, start, fromY /*px*/) => interpolate(f - start, [0, 5], [fromY, 0],
  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.2, 0.9, 0.3, 1) });
// Capitol: fromY = -0.20*H; micro: fromY = +0.27*H; thẻ tối: fromY = -0.40*H

// Ảnh phụ trượt vào từ mép (skyline, Trái Đất): 4 frame, fromX = ∓0.30*W (theo khung dọc), cùng bezier.
// So le collage trang 1a (tính từ 0): đốm 4, phụ đề 4, Capitol 8→12, tia 12, skyline 20→24, Trái Đất + tiêu đề 28, quay phim + TV ~56, mũi tên đỏ vẽ 60→88.

// Đẩy trang (push) — nền đứng yên, chỉ lớp nội dung đi
const push = (f, start, dir /* +1 phải, -1 trái */) => interpolate(f - start, [0, 6], [0, dir * 1.0 * W],
  { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.5, 0, 0.9, 0.6) });
// Trang mới vào đồng thời: x từ -dir*W → 0 trong 6 frame, Easing.bezier(0.1, 0.6, 0.3, 1).
// Ngay trước push (~4 frame) bật một đốm vàng tròn đủ cỡ (scale 0→1 trong 1–2 frame).

// Đốm vàng: scale 0→1 trong 2 frame (Easing.out(Easing.back(1.4))).
// Tia sáng: 8–10 <line> quanh đốm, strokeWidth ~1% khung, mỗi tia nhấp nháy length 0.8–1.0 theo noise, chu kỳ ~0,3 s.

// Nét đỏ vẽ tay: strokeDasharray = L; strokeDashoffset = interpolate(f, [s, s+dur], [L, 0], Easing.inOut(Easing.quad))
//   mũi tên: dur ≈ 30 frame (0,5 s); vòng tròn: ≈ 20 frame (0,33 s); gạch chân đứt: đi cùng pop chữ (scale theo chữ, có sẵn khi chữ xuất hiện).
// Danh sách gõ dần: ~18 frame/mục (0,3 s), lộ ký tự từ trái (clip theo số ký tự).
// Ảnh chụp màn hình cuộn bên trong thẻ: translateY 0 → -0.12*H trong 60 frame, Easing.inOut(Easing.cubic), overflow hidden.
// Từ khoá: <span> có nền là PNG vệt cọ vàng (rộng 110% chữ, cao 70%, lệch xuống 15%) + SVG gạch đỏ 4–6 đoạn dưới chữ.
// Bóng đổ sticker: filter: drop-shadow(0 4px 8px rgba(0,0,0,.3)); viền sticker trắng ~4 px trên 1080 (bake vào PNG).
// Nghiêng tĩnh mỗi vật: rotate ngẫu nhiên ±1–3° (seeded).
```

---

## Mẫu lặp lại

1. **Nền giấy đứng yên tuyệt đối**, mọi thay đổi xảy ra trên lớp collage phía trên; khung trang thay bằng cú **đẩy ngang 2–4 khung** (hoặc rơi dọc), không fade, không zoom camera.
2. **Đốm vàng cọ tròn bật ra ngay trước/tại chỗ nối** làm điểm nhấn, rồi vật chính (ảnh cut-out) rơi/trồi vào đốm trong 2–3 khung, sau đó **tia sáng** (vàng, hoặc đỏ) mọc quanh.
3. **Phụ đề 1 cụm 1–3 từ**, in hoa Montserrat Black đen, ~4% chiều cao, y ~75%, đổi mỗi 0,4–0,9 s bằng **pop 0,45→1,15→1,0 kèm nghiêng -3°→0° (~0,2 s)**, ra bằng cắt cứng. Cứ 2–4 cụm có một **từ khoá** được thêm vệt cọ vàng + gạch đỏ đứt đoạn.
4. **Nét đỏ vẽ tay #E02030** (mũi tên cong, vòng khoanh, gạch chân) vẽ dần 0,3–0,5 s sau khi vật đã vào, luôn để chỉ/kết nối hai vật.
5. **So le lớp ~0,07–0,13 s**: vật chính → nhãn giấy xé (pop) → đạo cụ phụ (sticker kéo, máy chữ, cuộn phim) vào góc thẻ muộn hơn ~0,5–1 s.
6. Bảng màu cố định 4 màu: kem giấy #E5E0D7, vàng #F0C800, đỏ #E02030, đen #111; ảnh đen trắng, chỉ người/ảnh chụp màn hình mới có màu.
7. Thẻ ảnh luôn có viền trắng hoặc mép xé + băng dính + bóng đổ mềm + nghiêng ±1–3°.
