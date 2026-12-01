# vox-10 — Agent 2: shot 3 (10.03–14.87 s) và shot 4 (14.87–19.44 s)

Nguồn đã xem: shots/shot_03.jpg, shot_04.jpg, frames/shot_03_mid.png, shot_04_mid.png, cuts/cut_02.jpg, cut_03.jpg, khung trích mỗi 0,5 s (frames/extra_10.0 … extra_19.3.png) và dải khung dày 15 fps quanh mọi sự kiện (9.8–10.4, 10.3–10.9, 11.2–12.75, 13.3–13.9, 14.75–15.7, 15.7–17.6, 17.6–18.6). Video gốc dọc 720x1280, 30 fps → mọi % tính theo khung dọc. Mốc giây có sai số ±1 khung (0,033 s).

Ghi chú chung: hai "shot" theo máy dò cắt thực ra là **chuỗi nhiều cảnh nhỏ trên cùng một nền giấy cố định**. Nền, viền xé hai bên, dải đen đáy và vệt vàng góc **không bao giờ đổi**; chỉ lớp nội dung (thẻ ảnh, sticker, nhãn, phụ đề) thay. Máy dò chỉ bắt được "cắt" khi thẻ lớn thay hẳn.

---

## Lớp cố định (dùng chung cả hai shot)

| Lớp (dưới → trên) | Mô tả | Vị trí |
|---|---|---|
| L0 nền | giấy kraft nhàu, xám kem, có nếp gấp tối | toàn khung |
| L1 viền xé trái/phải | dải giấy báo (chữ in nhỏ) + mép giấy xé màu nâu nhạt, lởm chởm | x 0–4 % và x 96–100 %, chạy dọc |
| L2 dải đáy | giấy đen xé, mép trên răng cưa | y ≈ 93–100 % |
| L3 vệt vàng | vệt cọ vàng khô | góc trên phải (x 80–100 %, y 0–2 %) và góc dưới trái (x 0–8 %, y 88–94 %) |

Không có zoom/pan camera trên lớp cố định trong cả hai shot (đo: viền và dải đáy đứng yên ở mọi khung).

---

## SHOT 3 — 10.03 → 14.87 s ("I USED / SEEDANCE / FOR VIDEO / GPT IMAGE / FOR VISUALS / AND ELEVENLABS / FOR THE VOICE")

### 1. Trên màn hình có gì
Cảnh 3a (10.03–13.27):
- **Thẻ screenshot** (screen-recording UI tối, danh sách model): khung ảnh viền trắng xé (deckle), băng keo kem mờ ở góc trên trái và trên phải. Vị trí x 9–91 %, y 9–31 %. Nghiêng ≈ −1…+1°. Nội dung bên trong là video chạy (có tooltip hiện lên ở 12.5 s).
- **Mũi tên vẽ tay vàng** trên screenshot, x ≈ 22 %, y ≈ 22 %.
- **Sticker cuộn phim** (ảnh cắt đen trắng, viền trắng kiểu sticker): góc trên trái thẻ, x 3–25 %, y 8–21 %, đè lên thẻ.
- **Nhãn "SEEDANCE → VIDEO"**: dải băng dính đen xé, chữ trắng, nghiêng ≈ −1°, x 12–88 %, y 39–43 %.
- **Thẻ ảnh 2** (ảnh khoai tây/cốc/đĩa, tông xanh-xám): viền trắng xé, x 8–88 %, y 43–68 %.
- **Sticker TV cổ** (đen trắng) góc trên phải thẻ 2, x 70–95 %, y 43–56 %.
- **Con dấu gỗ** (ảnh cắt màu) — chỉ xuất hiện 11.6–12.0 s, đóng xuống tâm thẻ 2.
- **Nhãn "GPT IMAGE → VISUALS"**: dải giấy trắng xé, chữ đen, x 10–88 %, y 66–71 % (đè mép dưới thẻ 2).
- **Phụ đề** một dòng, tâm y ≈ 74 %.

Cảnh 3b (13.27–14.87):
- **Vết cọ vàng tròn** (blob) x 14–72 %, y 23–55 %, sau cùng.
- **Tia vẽ tay vàng** ~12 vạch ngắn tỏa quanh blob (kiểu "sunburst" doodle).
- **Thẻ ảnh 3** (ảnh tông xanh cyanotype biển hiệu cửa hàng) x 37–95 %, y 18–40 %, nghiêng ≈ +4°, băng keo hai góc trên.
- **Sticker micro cổ** (ảnh cắt đen trắng, viền trắng) x 15–48 %, y 22–56 %, đè lên blob và thẻ.
- **Nhãn "🎙 ELEVENLABS · VOICE"** băng đen chữ trắng, nghiêng ≈ −2°, x 9–91 %, y 57–62 %.
- **Phụ đề** y ≈ 74 %.

### 2. Màu (đo pixel)
| Vai trò | Hex |
|---|---|
| Giấy nền (vùng sáng) | #E0D8D0 / #E8E0D8 |
| Giấy nền (nếp tối) | #B8A898 / #B0A898 |
| Chữ phụ đề | #100808 (gần đen ấm) |
| Viền/glow chữ phụ đề | #E0D8C8 (kem) |
| Highlight vàng sau từ khóa | #F0CB17 |
| Gạch chân đỏ đứt nét | #E42531 |
| Blob vàng / tia | #F0D000 (#F0C800) |
| Băng nhãn đen | #202020 (#181818) |
| Chữ trên băng đen | #F8F8F8 |
| Băng nhãn sáng (GPT IMAGE) | ≈ #E8E4DC, chữ #202020 |
| Dải đáy | #101010 / #181818 |
| Viền thẻ ảnh | trắng ngà ≈ #F4F0E8, mép xé |

### 3. Chữ
- **Phụ đề**: sans hình học siêu đậm (giống Montserrat Black/ExtraBold), CHỮ HOA, căn giữa, màu #100808, viền kem dày ≈ 3–4 px (trên 720 px) + bóng mềm nhẹ. Cỡ: chữ thường cap-height ≈ 43 px/1280 = **3,4 % chiều cao**; từ khóa nhấn ("SEEDANCE", "GPT IMAGE") ≈ 64 px = **5 %**. Chỉ 1–2 từ một lần (nhịp từng cụm lời, karaoke theo cụm).
- **Cách vào phụ đề**: thay ngay (không fade) — khung đầu cụm mới hiện chữ ở ~45–60 % cỡ, khung sau vượt ≈ 110–115 %, khung thứ ba về 100 % (≈ 3–4 khung = 0,1–0,13 s; pop có vượt). Có cụm vào hơi nghiêng ≈ −2° rồi thẳng lại ("SEEDANCE" 10.57, "FOR VISUALS" 12.5).
- **Từ khóa**: thêm vệt cọ vàng #F0CB17 sau chữ (lệch ra trái ~6 % chiều rộng chữ, kiểu quẹt bút dạ) + gạch chân đỏ đứt nét 4–5 đoạn vẽ tay dưới chữ (y + 1 % dưới chân chữ). Highlight và gạch xuất hiện cùng khung pop (không thấy vẽ dần).
- **Cách ra**: cắt cứng sang cụm sau, không animation ra.
- **Nhãn băng**: cùng họ font, chữ hoa, ExtraBold, cap ≈ 20 px = 1,6 %, căn giữa trên băng, mũi tên "→" và dấu "·" làm phân cách.

### 4. Bố cục
- Cột dọc một trục giữa; lề trái/phải ≈ 8–9 % (thẻ) — bên trong dải viền xé 4 %.
- Vùng hình ảnh: y 8–70 %; vùng phụ đề cố định y ≈ 72–77 %; y 78–93 % để trống (giấy).
- Nhãn luôn đặt **đè lên mép dưới thẻ ảnh mà nó gọi tên** (băng dính dán qua mép), nghiêng nhẹ trái dấu với thẻ.
- Sticker luôn **đè lên góc thẻ** (trên trái hoặc trên phải), chòi ra ngoài thẻ ≈ 30–50 % kích thước sticker.
- Xếp chồng dọc: thẻ 1 → nhãn 1 → thẻ 2 → nhãn 2 (kiểu "bảng ghim" collage), khoảng cách ≈ 0 (chồng mép).

### 5. Texture
- Giấy nhàu ảnh thật làm nền; giấy báo xé ở mép; giấy đen xé ở đáy.
- Thẻ ảnh: viền trắng mép xé (deckle), bóng đổ mềm nhẹ xuống dưới-phải (≈ 4–6 px, mờ 20–30 %), băng keo kem bán trong suốt.
- Sticker: ảnh cắt có viền trắng dày ≈ 3–4 px quanh hình (cutout sticker), bóng đổ nhẹ.
- Ảnh cắt đen trắng (micro, TV, cuộn phim) có tương phản cao, như bản in khắc/halftone mịn; không thấy hạt phim phủ toàn khung.
- Băng nhãn: mép trái/phải xé răng cưa.

### 6. Chuyển động theo thời gian
| Mốc (s) | Vật | Chuyển động | Quãng đường | Thời lượng | Easing ước lượng |
|---|---|---|---|---|---|
| 9.93–10.07 | Thẻ screenshot (vào) & thẻ "REUSABLE SKILL" của shot 2 (ra) | trượt ngang **trái → phải** cùng lúc: thẻ mới từ ngoài mép trái vào, thẻ cũ đẩy ra mép phải | ≈ 100 % chiều rộng | ≈ 0,13–0,17 s (4–5 khung) | ease-out mạnh, cubic-bezier(0.2, 0.9, 0.3, 1) |
| 9.93–10.03 | Phụ đề "I USED" | pop 50 %→110 %→100 % | — | 0,1 s | spring (damping ~12) |
| 10.07–10.2 | Mũi tên vàng | hiện (vẽ hoặc pop) trên screenshot | — | ≈ 0,1 s | — |
| 10.17–10.3 | Sticker cuộn phim | trượt từ mép trái + xoay nhẹ, đáp vào góc trên trái thẻ | ≈ 15 % ngang | ≈ 0,13 s | ease-out lò xo |
| 10.37–10.53 | Nhãn SEEDANCE → VIDEO | mọc từ tâm (scale ≈ 0.3 → 1.08 → 1.0), cả x và y | — | ≈ 0,17 s | spring có vượt ~8 % |
| 10.43–10.63 | Phụ đề "SEEDANCE" + highlight + gạch đỏ | pop 45 %→115 %→100 %, nghiêng −2° → 0° | — | ≈ 0,2 s | spring |
| 10.9 | Phụ đề "FOR VIDEO" | pop | — | 0,1 s | spring |
| 11.53–11.73 | Thẻ ảnh 2 | trượt từ ngoài mép phải vào, xoay ≈ +3° → −1° | ≈ 80 % ngang | ≈ 0,2 s | ease-out, bezier(0.15, 0.85, 0.3, 1) |
| 11.6–12.0 | Con dấu gỗ | hạ xuống thẻ 2 (to → nhỏ, như đè xuống), giữ ~2 khung, nhấc lên/biến mất; để lại "đĩa có hình" | ≈ 10 % dọc | ≈ 0,35 s | xuống ease-in, lên ease-out |
| 11.75–11.9 | Sticker TV | pop vào góc trên phải thẻ 2 | — | ≈ 0,13 s | spring |
| 11.75 | Phụ đề "GPT IMAGE" (+highlight, gạch) | pop | — | ≈ 0,13 s | spring |
| 12.0–12.15 | Nhãn GPT IMAGE → VISUALS | mọc từ tâm, vượt rồi về | — | ≈ 0,15 s | spring |
| 12.45–12.55 | Phụ đề "FOR VISUALS" | pop, nghiêng nhẹ | — | 0,1 s | spring |
| 12.5–13.0 | Nội dung trong screenshot | video UI chạy (tooltip hiện) — nội dung động bên trong thẻ | — | — | — |
| ~13.0 | Phụ đề "AND ELEVENLABS" | pop | — | 0,1 s | spring |
| 13.27–13.43 | Cụm cảnh 3a (thẻ 1, 2, nhãn, sticker) | **trượt ra trái** hết khung | ≈ 100 % ngang | ≈ 0,15 s | ease-in |
| 13.27–13.37 | Blob vàng | hiện bằng scale 0 → 1 (vệt cọ tròn) | — | ≈ 0,1 s | ease-out |
| 13.27–13.43 | Thẻ ảnh 3 | trượt từ ngoài mép phải vào vị trí | ≈ 60 % ngang | ≈ 0,15 s | ease-out |
| 13.33–13.43 | Sticker micro | **trồi từ dưới lên** (y 60→22 %) | ≈ 35 % dọc | ≈ 0,1–0,13 s | ease-out lò xo |
| 13.43–13.5 | Tia vàng sunburst | hiện (pop/scale từ tâm blob) | — | ≈ 0,07 s | — |
| 13.57–13.77 | Nhãn ELEVENLABS · VOICE | mọc từ tâm, vượt ≈ 10 % ở 13.7, về 13.77 | — | ≈ 0,2 s | spring |
| ~13.9 | Phụ đề "FOR THE VOICE" | pop | — | 0,1 s | spring |
| 13.9–14.8 | Toàn bộ | đứng yên (chỉ thở rất nhẹ, không đo được) | — | ≈ 0,9 s | — |

Camera: không có. Mọi chuyển động là của vật. So le điển hình trong một "cụm minh họa": thẻ → (+0,1–0,2 s) sticker → (+0,1 s) nhãn → phụ đề từ khóa đồng thời với nhãn.

### 7. Chuyển cảnh
- **Vào shot 3** (9.93–10.07): "push" ngang trái→phải, thẻ mới đẩy thẻ cũ, ≈ 0,15 s; nền đứng yên. Phụ đề cụm mới pop trước cắt ~1 khung.
- **Trong shot (13.27)**: cụm cũ trượt ra trái + cụm mới (blob, thẻ, micro) vào từ phải/dưới, chồng lấn, ≈ 0,15 s.
- **Ra shot 3** (14.83–14.95): xem shot 4 (thẻ mới trồi từ dưới lên đè lên).

---

## SHOT 4 — 14.87 → 19.44 s ("THEN I MADE / MY OWN / EDITING / PASS / WANT TO SEE / HOW CLOSE / I GOT? / WATCH THE / FULL VIDEO!")

### 1. Trên màn hình có gì
Cảnh 4a (14.87–17.1):
- **Thẻ screen-recording trình dựng video** (UI tối, timeline xanh ngọc): viền trắng xé, băng keo hai góc trên, x 5–94 %, y 17–60 %, nghiêng ≈ −1°. Nội dung là video chạy (đổi từ ảnh hai người sang chân dung nghiêng ở ≈ 15.2 s).
- **Sticker kéo + dải phim** góc trên phải thẻ (x 75–95 %, y 14–24 %), sau đó chạy dọc mép trên để lại **đường gạch đứt đen** (đường cắt) dọc mép trên thẻ (y ≈ 15 %).
- **Sticker người đàn ông đọc báo** (ảnh cắt đen trắng, mũ phớt) đè góc dưới trái thẻ, x 4–35 %, y 48–67 %.
- **Nét vẽ tay vàng nhỏ** (hình lưỡi liềm) trên đầu sticker người đọc báo.
- **Ellipse đỏ vẽ tay** khoanh mặt người trong thẻ, x 26–86 %, y 19–40 %, màu ≈ #E42531, nét ≈ 4 px.
- **Phụ đề** y ≈ 74 %.

Cảnh 4b (17.1–19.44):
- **Thẻ ảnh 3D cửa hàng (hai vòm vàng)**: viền trắng xé, băng keo, x 4–90 % → về sau x 6–92 %, y 14–47 %, nghiêng ≈ +2°. Nội dung bên trong là video: vòm vàng → khung lưới (wireframe trắng) → lại vàng phát sáng.
- **Tia vàng doodle** quanh thẻ + vệt cọ vàng sau thẻ (lộ ra ở mép trên/dưới).
- **Sticker nhà hàng + burger** (ảnh cắt đen trắng) góc trên trái thẻ, x 2–25 %, y 9–24 %.
- **Nhân vật người thật cắt nền** (áo khoác đen, áo thun trắng), góc dưới phải, x 55–100 %, y 54–100 %, cắt mép phải và đáy khung, **đè lên phụ đề** (phụ đề nằm sau người ở một số từ, vd "SEE", "THE" bị che một phần → người ở lớp trên phụ đề). Hai tư thế: cầm bút + sổ (17.1–18.13), chỉ tay vào người xem (18.17–19.44).
- **Nhãn "▶ FULL VIDEO ON YOUTUBE"**: băng đen chữ trắng, nghiêng −2°, x 2–74 %, y 52–56 %.
- **Mũi tên cong đỏ vẽ tay** dưới nhãn, x 7–20 %, y 56–62 %, chỉ lên nhãn.

### 2. Màu
Như shot 3. Thêm: vòm vàng trong ảnh ≈ #F2C230; nền ảnh 3D xám tím ≈ #8C8A90; người: áo #101018, áo thun #E0E0E8; biển đỏ trong ảnh ≈ #C8202A. Mũi tên/ellipse đỏ cùng tông #E42531.

### 3. Chữ
Giống shot 3: Montserrat-kiểu Black, hoa, đen #100808 viền kem, căn giữa tại y ≈ 74 %. Cỡ thường ≈ 3,4–4 %, từ khóa ("EDITING", "PASS", "FULL VIDEO!") ≈ 5 % kèm vệt vàng + gạch đỏ đứt. Cụm "I GOT?" vào từ rất nhỏ (≈ 30 %) ở vị trí lệch trái rồi phóng to về giữa. Ra: cắt cứng. Nhãn YouTube: chữ trắng hoa ExtraBold ≈ 1,7 %, biểu tượng ▶ trắng đứng trước.

### 4. Bố cục
- Cùng lưới: thẻ ở y 14–60 %, phụ đề y 74 %, đáy trống/hoặc nhân vật.
- Cảnh 4b chuyển sang bố cục "thẻ trên – người dưới phải": người chiếm góc phần tư dưới phải, phụ đề xen giữa hai lớp. Nhãn CTA đặt dưới thẻ, lệch trái để nhường chỗ cho người; mũi tên đỏ nối nhãn với khoảng trống.

### 5. Texture
Như shot 3. Đường cắt gạch đứt đen mảnh (≈ 2 px, nét 8 px / hở 6 px). Ellipse đỏ nét bút dạ không đều, hai vòng chồng nhẹ. Người thật cắt nền sạch, không viền trắng (khác sticker).

### 6. Chuyển động theo thời gian
| Mốc (s) | Vật | Chuyển động | Quãng đường | Thời lượng | Easing |
|---|---|---|---|---|---|
| 14.82–15.02 | Thẻ trình dựng | **trồi từ dưới lên** (y từ ≈ 65–100 % → 17–60 %), xoay ≈ −4° → −1°, scale ≈ 0.95 → 1.05 → 1.0; đè lên cụm micro cũ, cụm cũ biến mất sau thẻ | ≈ 50 % dọc | ≈ 0,2 s | ease-out lò xo, bezier(0.2, 1.2, 0.4, 1) |
| 14.88–15.02 | Phụ đề "THEN I MADE" | pop 60 %→120 %→100 % (khung 14.95 rất to, đè cả thẻ) | — | ≈ 0,13 s | spring vượt mạnh |
| 15.2 | Nội dung thẻ | đổi clip bên trong (cắt cứng trong khung ảnh) | — | — | — |
| 15.3–15.4 | Sticker người đọc báo | pop vào góc dưới trái thẻ (scale 0 → 1.1 → 1) | — | ≈ 0,1 s | spring |
| 15.5 | Nét lưỡi liềm vàng | hiện | — | ≈ 0,07 s | — |
| ~15.7 | Phụ đề "MY OWN" | pop | — | 0,1 s | spring |
| 15.77–15.9 | Sticker kéo + phim | vào góc trên phải (từ ngoài), xoay | ≈ 10 % | ≈ 0,13 s | ease-out |
| 15.9–16.4 | Kéo | chạy dọc mép trên thẻ **từ phải sang trái**, để lại đường gạch đứt phía sau; ra khỏi khung trái ở ≈ 16.4 | ≈ 90 % ngang | ≈ 0,5 s | gần tuyến tính, hơi ease-in ở cuối |
| 16.0–16.2 | Ellipse đỏ | **vẽ dần** (stroke reveal) bắt đầu từ phải, chạy ngược chiều kim đồng hồ quanh mặt | — | ≈ 0,2 s | ease-in-out |
| ~16.1 | Phụ đề "EDITING" + vàng + gạch đỏ | pop, nghiêng −2°→0 | — | ≈ 0,13 s | spring |
| ~16.7 | Phụ đề "PASS" + vàng + gạch | pop | — | ≈ 0,13 s | spring |
| ~17.07 | Phụ đề "WANT TO SEE" | pop | — | 0,1 s | spring |
| 17.03–17.3 | **Chuyển cảnh blob-zoom**: vệt cọ vàng tròn chứa thẻ ảnh mới thu nhỏ xuất hiện góc trên phải (x 45–85 %, y 18–45 %) đè lên thẻ cũ → thẻ ảnh mới phóng to ra vị trí (scale ≈ 0.3 → 1.15 → 1.0), thẻ cũ biến mất | ≈ từ 30 % → 90 % chiều rộng | ≈ 0,25 s | ease-out lò xo |
| 17.07–17.3 | Nhân vật người (tư thế sổ) | **trồi từ đáy lên** góc dưới phải | ≈ 40 % dọc | ≈ 0,2 s | ease-out |
| 17.3–17.4 | Tia vàng | hiện quanh thẻ | — | ≈ 0,1 s | — |
| 17.37–17.5 | Nội dung thẻ | vòm vàng hòa tan sang wireframe trắng | — | ≈ 0,15 s | tuyến tính (crossfade video) |
| 17.6–17.7 | Sticker nhà hàng/burger | pop vào góc trên trái thẻ | — | ≈ 0,1 s | spring |
| ~17.6 | Phụ đề "HOW CLOSE" | pop | — | 0,1 s | spring |
| ~17.97–18.1 | Phụ đề "I GOT?" | vào từ rất nhỏ rồi to dần, vượt | — | ≈ 0,13 s | spring |
| 18.03–18.2 | Nhãn FULL VIDEO ON YOUTUBE | mọc từ tâm (bắt đầu rất nhỏ ở x ≈ 30 %), vượt ~10 % rồi về | — | ≈ 0,17 s | spring |
| 18.1–18.25 | Nội dung thẻ | wireframe → vòm vàng phát sáng (crossfade) | — | ≈ 0,15 s | tuyến tính |
| 18.17 | Nhân vật | đổi tư thế cắt cứng (chỉ tay), kèm nhích nhẹ | — | 1 khung | — |
| ~18.3 | Phụ đề "WATCH THE" | pop (bị người che một phần) | — | 0,1 s | spring |
| 18.3–18.55 | Mũi tên cong đỏ | **vẽ dần** từ dưới lên, đầu mũi tên cuối | — | ≈ 0,25 s | ease-out |
| ~18.9 | Phụ đề "FULL VIDEO!" + vàng + gạch | pop | — | 0,13 s | spring |
| 18.9–19.44 | Toàn bộ | gần đứng yên tới hết | — | ≈ 0,5 s | — |

Camera: không có. Nhịp phụ đề: đổi cụm mỗi ≈ 0,35–0,6 s.

### 7. Chuyển cảnh
- **Vào shot 4** (14.82–15.02): thẻ mới trồi từ dưới lên che cụm cũ ("slide-up cover"), có xoay và vượt, ≈ 0,2 s.
- **Trong shot (17.03–17.3)**: "blob zoom" — vết cọ vàng tròn chứa thẻ mới bé như huy hiệu, rồi thẻ phóng lớn ra vị trí; ≈ 0,25 s. Người trồi từ đáy cùng lúc.
- **Ra** (19.44): hết video (không có chuyển cảnh ra).

---

## 8. Cách dựng trong Remotion (1920x1080, 60 fps)

Chuyển từ dọc sang ngang: giữ **trục nội dung là một cột dọc rộng ≈ 720 px ở giữa** hoặc chia đôi: bên trái (x 8–55 %) cụm thẻ + nhãn, bên phải (x 58–92 %) phụ đề/nhân vật. Tỷ lệ cỡ chữ theo chiều cao: phụ đề thường ≈ 3,4 % × 1080 ≈ **37 px cap → font-size ≈ 52 px**; từ khóa ≈ 5 % → **font-size ≈ 76 px**; nhãn băng ≈ **26 px** (vì gốc dọc dùng chiều rộng 720 → khung ngang có thể tăng 1,3× cho dễ đọc: 68 / 96 / 32 px).

Tài sản cần:
- `paper_crumpled.jpg` (giấy kraft nhàu, kem), `torn_newspaper_edge_L/R.png` (alpha), `torn_black_paper_bottom.png`, `brush_yellow_corner.png` ×2, `brush_yellow_blob.png` (vệt tròn), `brush_yellow_highlight.png` (quẹt ngang sau chữ).
- `deckle_frame.png` 9-slice hoặc mask SVG mép xé cho thẻ; `tape_cream.png` (alpha ≈ 60 %).
- `tape_black_torn.png` (9-slice ngang) và `tape_white_torn.png` cho nhãn.
- Sticker ảnh cắt đen trắng có viền trắng: cuộn phim, TV, micro, kéo+phim, người đọc báo, nhà hàng+burger, con dấu gỗ (màu).
- Nhân vật người thật cắt nền (2 tư thế, PNG).
- Video/ảnh nội dung thẻ (screen-recording, ảnh minh họa).
- SVG path vẽ tay: mũi tên vàng, ellipse đỏ, mũi tên cong đỏ, gạch đứt đỏ (4–5 đoạn), tia sunburst (12 vạch), lưỡi liềm vàng.
- Font: Montserrat 900 (hoặc 800).

Thành phần:
```tsx
// Lớp nền cố định — không bao giờ remount giữa các cảnh
<AbsoluteFill style={{background:'#E0D8D0'}}>
  <Img src={paper} style={{objectFit:'cover'}}/>
  <TornEdges/>  {/* trái/phải 4 %, đáy 7 % */}
  <CornerBrushes/>
</AbsoluteFill>

// Pop chữ / nhãn / sticker (60 fps)
const pop = (f, start) => spring({frame: f - start, fps: 60,
  config: {damping: 11, stiffness: 220, mass: 0.6}});           // vượt ~10–15 %, ổn ≈ 0,15–0,2 s
scale = interpolate(pop, [0,1], [0.5, 1]);                       // chữ phụ đề bắt đầu 0.45–0.6
rotate = interpolate(pop, [0,1], [-2, 0]);                        // từ khóa
// nhãn băng: scaleX & scaleY từ 0.3, transformOrigin center

// Thẻ trượt ngang (push) 0,15 s = 9 khung
x = interpolate(f, [s, s+9], [-1100, 0], {easing: Easing.bezier(0.2,0.9,0.3,1), extrapolateRight:'clamp'});
// thẻ cũ cùng lúc: [0, +1100]
// Thẻ trồi từ dưới (vào shot 4) 0,2 s = 12 khung
y = spring(... damping 13, stiffness 200) → translateY 55 %H → 0, rotate -4° → -1°, scale 0.95 → 1
// Sticker trồi từ dưới (micro / người): translateY 35–40 %H → 0 trong 8–12 khung, Easing.bezier(0.15,0.85,0.3,1)
// Blob-zoom: blob scale 0→1 (6 khung) rồi thẻ mới scale 0.3→1.15→1 (15 khung, spring damping 12)
// Nét vẽ tay: strokeDasharray = pathLength; strokeDashoffset interpolate 12–15 khung (ellipse), 15 khung (mũi tên), Easing.inOut(Easing.cubic)
// Kéo cắt: translateX từ x 90 %→-10 % trong 30 khung (tuyến tính); đường gạch đứt dùng clipPath rect theo vị trí kéo
// Con dấu: translateY -10 %→0 & scale 1.3→1 trong 8 khung (ease-in), giữ 4 khung, ra ngược 6 khung; ảnh “dấu” bên dưới bật opacity 0→1 tại khung chạm
// Nội dung video trong thẻ: <OffthreadVideo> trong khung mask mép xé; crossfade 9 khung giữa hai trạng thái
```
- Phụ đề: mảng cue `{t, text, key:boolean}` theo lời; mỗi cue thay cứng cue trước (không fade ra). Chữ: `fontWeight:900; textTransform:uppercase; color:#100808; WebkitTextStroke:0; textShadow` nhiều lớp kem (#E0D8C8) 0 0 3px ×4 + bóng 0 3px 6px rgba(0,0,0,.25)`; hoặc `paint-order: stroke; -webkit-text-stroke: 8px #E0D8C8`.
- Từ khóa: `<Img brush_yellow_highlight>` phía sau, lệch trái −6 %, rộng 112 % chữ; dưới chữ 4–5 `<rect rx=3>` đỏ #E42531 cao 6 px, rộng 10–14 % chữ, xoay ngẫu nhiên ±3°.
- Thẻ: `filter: drop-shadow(4px 6px 6px rgba(40,30,20,.3))`, xoay tĩnh ±1–4°.
- Nhãn đặt chồng mép dưới thẻ: `top = card.bottom - 0.6*labelHeight`.
- Thứ tự lớp: nền → blob vàng/tia → thẻ → sticker → nhãn → phụ đề → nhân vật người (cảnh CTA).

---

## Mẫu lặp lại
1. **Nền giấy cố định, nội dung thay trên đó**: không cắt toàn khung; mọi "cảnh" là thay cụm vật thể trên nền giấy nhàu + viền xé không đổi.
2. **Cụm minh họa 4 bước, so le 0,1–0,2 s**: thẻ ảnh mép xé vào (trượt ngang/trồi lên) → sticker ảnh cắt đen trắng pop vào góc thẻ → nhãn băng dính "TÊN → VAI TRÒ" mọc từ tâm đè mép dưới thẻ → phụ đề từ khóa pop cùng lúc với nhãn.
3. **Phụ đề karaoke theo cụm 1–3 từ**, đổi mỗi 0,35–0,6 s, pop có vượt 10–20 % trong ~0,1–0,13 s, ra cắt cứng; từ khóa thêm quẹt vàng #F0CB17 + gạch đỏ đứt #E42531; vị trí cố định y ≈ 74 %.
4. **Xếp chồng dọc trên một cột**: thẻ 1/nhãn 1/thẻ 2/nhãn 2 rồi gạt hết đi (trượt ra trái hoặc bị thẻ mới trồi lên che) khi sang ý mới.
5. **Nhấn bằng nét vẽ tay**: mũi tên vàng, ellipse đỏ, mũi tên cong đỏ, tia sunburst vàng — vẽ dần 0,2–0,25 s hoặc hiện tức thì.
6. **Chuyển cảnh nhanh 0,13–0,25 s, luôn có vượt (spring)**: push ngang, slide-up cover, blob-zoom (vết cọ vàng tròn làm "cửa").
7. **Thẻ chứa video động** (screen-recording, ảnh 3D đổi trạng thái) — chuyển động nằm bên trong khung ảnh, khung ngoài đứng yên.
8. **Bảng màu hạn chế**: giấy kem #E0D8D0, đen ấm #100808/#202020, vàng #F0CB17–#F0D000, đỏ #E42531; ảnh cắt đen trắng làm sticker, ảnh màu chỉ ở nội dung thẻ.
9. **Cuối video = CTA**: người thật cắt nền trồi từ góc dưới phải, đổi tư thế sang chỉ tay, nhãn băng "▶ FULL VIDEO ON YOUTUBE" + mũi tên đỏ vẽ tay.
