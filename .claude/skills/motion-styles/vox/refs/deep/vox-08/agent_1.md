# vox-08 — Shot 1, 2, 3 (agent 1)

Nguồn đo: `analysis.json`, `summary.md`, ảnh `shots/`, `frames/`, `cuts/cut_01..03.jpg`, cộng thêm 465 khung trích dày (mỗi khung 1/30 s, 736x414) để đo vị trí, % vùng đổi và màu. Toạ độ % tính trên khung 736x414 (x theo chiều rộng W, y theo chiều cao H). Khi đổi sang 1920x1080: 1 px gốc = 2,609 px.

## Phát hiện chung cho cả 3 shot: hoạt hình chạy ở 12 fps
Đo % điểm ảnh đổi giữa từng cặp khung liền nhau (0–7,5 s): khung có thay đổi lặp theo chu kỳ 2–3–2–3 khung (0,13 / 0,20 / 0,30 / 0,37 / 0,47 / 0,53 s …), các khung xen giữa đổi 0,0 %. Tức là mọi chuyển động (kể cả camera) chỉ có 12 tư thế mỗi giây (vẽ 24 fps "on twos", rồi pulldown sang 30 fps). Riêng cú cắt cứng thì rơi vào bất kỳ khung nào.
→ Trong Remotion 60 fps: `const f = Math.floor(frame / 5) * 5;` rồi dùng `f` cho mọi `interpolate`/`spring`.

---

## Shot 1 — 0,00–3,27 s (3,27 s) · "Thành phố 1928 → Accidental Discovery"

### 1. Trên màn hình (khung giữa ≈ 1,6 s, lớp từ sau ra trước)
| # | Phần tử | Loại | Vị trí (x, y, rộng, cao; % khung) |
|---|---|---|---|
| 1 | Nền | màu phẳng | toàn khung |
| 2 | Đĩa tròn teal | hình học phẳng | tâm (59,8 %, 40,1 %), đường kính 33 %H (18,8 %W) |
| 3 | Tam giác teal | hình học phẳng | x 19,7–28,5 %, y 75–88,6 % (đỉnh lên trên, đáy chạm mặt đất) |
| 4 | Cụm nhà chọc trời | ảnh cắt nền B&W/sepia | x 26,6–76,4 %, y 8,6–88,6 % (chân đặt đúng mép đất) |
| 5 | "1928" | chữ | x 68–81 %, y 32,6–41 % (đè lên mép phải đĩa teal, nằm trước đĩa) |
| 6 | Dải mặt đất | hình chữ nhật xám | y 88,6–100 %, rộng hết khung |
| 7 | Xe hơi cổ (mui đỏ) | ảnh cắt nền | dài ≈ 23 %W, y ≈ 76–94 %; nằm trước nhà và trước dải đất |

Khung đầu (0,0 s): nhà và đĩa teal còn nằm dưới mép đất, chỉ lộ ngọn tháp (x ≈ 33 %) và đỉnh đĩa (y 82,6 %); xe nằm sát mép trái, một phần ra ngoài khung.
Cuối shot (2,8–3,27 s, sau khi đẩy camera): ảnh chân dung tròn (người đàn ông bên bàn thí nghiệm, B&W) tâm (49,6 %, 44 %), đường kính 29,5 %W = 52 %H, viền tối mềm #171E14; nhãn chữ nhật vàng x 40,5–90,5 %, y 64,7–78,7 % (cao 15 %H), đè lên mép dưới ảnh tròn. Thứ tự lớp: nhà < ảnh tròn < nhãn.

### 2. Màu (đo trung vị)
- Nền **#D3CA8A** (đo #D6CD8C; palette shot 1: #D3CA8A 57 %, #D0CA8B 17 %). Phẳng tuyệt đối: độ lệch chuẩn 0 trên vùng nền.
- Đĩa và tam giác teal **#76A581**.
- Dải đất xám **#AFAD96**.
- Chữ "1928" **#313224** (than chì ánh olive).
- Nhãn vàng **#EBD648**; chữ trên nhãn đỏ sẫm **#790900**.
- Viền ảnh tròn **#171E14**. Mui xe đỏ ≈ #AB1608 (cùng tông với ống nghiệm ở shot 2).
- Ảnh: đen trắng ngả sepia, tương phản cao. Màu #828569 23 % trong palette là vùng ảnh nhà.

### 3. Chữ
- "1928": sans grotesk đậm (≈700), chữ số lining, tracking hơi chặt. Chiều cao chữ số 8,3 %H → font-size ≈ 11,5 %H (≈125 px ở 1080). Màu #313224, căn trái tại x 68 %.
  - Vào: từng chữ số so le **0,63 / 0,80 / 0,87 / 1,03 s**. Mỗi số mọc lên ≈ 2,4 %H từ dưới và mờ dần lên (≈40 % → 100 % opacity) trong ≈ 0,13–0,17 s, ease-out. Đủ 4 số lúc 1,13 s.
  - Ra: 1,80 s còn ≈ 50 % opacity, 1,87 s mất hẳn (fade ≈ 0,1 s, không dịch chuyển). Lúc này camera vừa bắt đầu đẩy.
- "Accidental Discovery": cùng họ sans đậm, Title Case, màu #790900 trên nhãn vàng. Chữ hoa cao 6,3 %H → font-size ≈ 8,7 %H (≈94 px ở 1080). Căn trái, lề trong ≈ 2 %W, một dòng.
  - Vào: mỗi từ trượt lên ≈ 4,8 %H trong mặt nạ là chính hộp vàng (2,73 s: "Accidental" bị cắt ở mép dưới hộp; 2,80 s vào đủ). "Discovery" trễ ≈ 0,1 s, 2,87 s vẫn thấp hơn ≈ 1 %H, khớp hàng lúc 3,00 s.
  - Ra: không fade, bị camera lia mang ra khỏi khung (mục 7).

### 4. Bố cục
- Đường chân trời (mép đất) ở 88,6 %H; mọi vật trong cảnh "mọc" từ đường này lên.
- Cụm nhà gần giữa (tâm ≈ 51 %W). Đĩa teal đặt lệch phải phía sau làm "mặt trời". Nhãn "1928" đặt bên phải, ngang tầm 1/3 trên, chạm mép đĩa.
- Lề: không có hệ lưới chữ cố định; các khối chiếm 26–81 %W.
- Nhãn so với vật: nhãn vàng nằm ngay dưới ảnh tròn và đè lên mép dưới của ảnh (≈ 10 %H), mép trái nhãn ≈ 0,4 %W lệch trái so với mép trái ảnh tròn.

### 5. Texture
- Nền phẳng, không hạt, không vignette (std = 0).
- Ảnh cắt sát mép, **không viền trắng, không bóng đổ** nhìn thấy được. Ảnh B&W/sepia hơi mềm (nén). Không thấy halftone ở độ phân giải này.
- Ảnh chân dung tròn có viền tối mềm (giống vignette trong ảnh), không có viền nét.
- Nhãn vàng phẳng, không bóng.

### 6. Chuyển động
| Vật | Hướng / quãng đường | Thời gian | Easing |
|---|---|---|---|
| Nhà + đĩa teal + tam giác | mọc thẳng lên từ sau mép đất, 225 px = **54 %H** | 0,17–0,97 s (0,8 s) | ease-in-out: tốc độ mỗi 0,1 s là 10, 17, 24, 30, 34, (67), 26, 15, 2 px. Không vượt quá điểm đích. ≈ cubic-bezier(0.45,0,0.4,1) |
| Xe hơi | trái → phải, từ x 0 đến ra khỏi mép phải (≈ 120 %W gồm thân xe) | 0,17–1,47 s | tăng tốc 0,2–0,6 s (25 → 43 px/0,1 s), sau đó gần đều ≈ 72 px/0,1 s ≈ **98 %W/s**. ease-in, không phanh |
| "1928" | xem mục 3 | 0,63–1,13 s vào, 1,80–1,87 s ra | ease-out |
| **Camera đẩy vào (zoom)** | bán kính đĩa teal 69 → 116 (2,4 s) → 188 px (2,6 s); tổng ≈ ×2,8–3 (tháp chính rộng 6,6 %W → ≈ 22 %W). Tâm zoom ≈ (52–54 %W, 33–38 %H) | 1,70–2,83 s (1,13 s) | ease-in mạnh rồi dừng gắt: % vùng đổi mỗi tư thế 4,3 → 7,6 → 9,9 → 11 → 13 → 16 → 19 → 24 → 28 → 34 → 40 → 43 → 37 → 17 → 1,7. ≈ cubic-bezier(0.6,0,0.85,1). Không nảy |
| Ảnh tròn | scale 0 → 1 (xuất hiện thành một chấm ở 2,37 s, đầy đủ ≈ 2,70 s), cùng lúc với zoom | 2,37–2,70 s | ease-out |
| Nhãn vàng | ban đầu là một vạch đứng mảnh, sau đó dài dần sang phải, neo mép trái: rộng 18,5 % (2,67) → 30 % (2,73) → 40 % (2,80) → 46,5 % (2,87) → 49,3 %W (3,00) | 2,37–3,00 s | ease-out |
| Chữ trên nhãn | trượt lên trong mask, so le 0,1 s | 2,73–3,00 s | ease-out |

Năng lượng `energy_10hz`: đỉnh nhỏ 9,42 ở 0,6 s (nhà mọc + xe), 30,44 / 33,92 ở 2,4 / 2,6 s (zoom), 0,86–0,25 ở 2,8–3,0 s (giữ yên ≈ 0,13 s), 26,43 ở 3,1 s (bắt đầu lia ra).

### 7. Chuyển cảnh
- Vào: đây là khung đầu của đoạn, không có chuyển cảnh vào.
- Ra (3,10 → ≈3,8 s): **không phải cú cắt thật**. Mốc cắt 3,267 s rơi đúng giữa một cú camera ngước lên liên tục (tilt up kèm lùi ra): cả cảnh tịnh tiến xuống. Tâm đĩa teal ở y 76 (3,10 s) → 125 (3,20) → 192 (3,30) → 283 (3,37) → 403 px (3,47), tức các bước 49 → 67 → 91 → 120 px, tăng tốc (ease-in). Đồng thời cảnh co lại: tháp rộng ≈ 19 %W (3,37 s) → 14 % (3,47) → 11 % (3,53), tức scale ≈ ×0,6. Ngọn tháp trôi ra mép dưới lúc ≈ 3,77 s. Nhãn vàng và ảnh tròn đi theo cảnh, không fade. Khi cảnh cũ trôi xuống, nền phẳng phía trên trở thành nền của shot 2 (cùng màu #D3CA8A).

### 8. Dựng bằng Remotion
Tài sản: PNG nền trong suốt cho cụm nhà, xe cổ và ảnh chân dung (đã crop tròn hoặc crop trong code); font sans grotesk Bold (vd Inter Tight / Archivo / Instrument Sans 700 thay thế).
1. `const f = Math.floor(frame/5)*5` (12 fps). Bảng màu là các const: `BG='#D3CA8A'`, `TEAL='#76A581'`, `GROUND='#AFAD96'`, `INK='#313224'`, `OX='#790900'`, `LABEL='#EBD648'`.
2. `<AbsoluteFill style={{background:BG}}>` chứa một `<div id="world">` cỡ 1920x1080, đặt `transform: translate(tx,ty) scale(s)` và `transformOrigin` tại (53 %, 35 %) để làm camera.
3. Lớp "mọc": một div có `overflow:hidden`, mép dưới ở y = 88,6 %, chứa đĩa teal (`<div>` tròn, `borderRadius:'50%'`), tam giác (SVG polygon) và `<Img>` cụm nhà. Animate `translateY` = `interpolate(f,[10,58],[0.54*1080,0],{easing:Easing.bezier(.45,0,.4,1), extrapolate clamp})`.
4. Dải đất: `<div>` từ y 88,6 % → 100 %, màu GROUND, đặt trên lớp mọc.
5. Xe: `<Img>` với `left = interpolate(f,[10,88],[-0.1*W,1.2*W],{easing:Easing.in(Easing.quad)})`. Thứ tự: trên dải đất.
6. "1928": 4 `<span>` có `opacity` và `translateY` riêng. Bắt đầu của từng số (frame 60 fps): 38/48/52/62, mỗi số kéo dài 9 frame, translateY từ 0.024*1080 về 0, opacity 0.4→1. Exit: opacity 1→0 trong khoảng frame 106–112.
7. Camera zoom: `s = interpolate(f,[102,170],[1,2.9],{easing:Easing.bezier(.6,0,.85,1)})`.
8. Ảnh tròn: `<Img>` trong div `borderRadius:'50%'`, `boxShadow:'inset 0 0 40px 10px #171E14'` (để giả viền tối mềm). `scale` 0→1 trong frame 142–162, ease-out.
9. Nhãn: div vàng `overflow:hidden`, neo trái, `width` nội suy từ 1,5 % lên 49,3 %W trong frame 142–180 (Easing.out(cubic)). Mỗi từ là một span có `translateY` từ 100 % về 0, từ thứ hai bắt đầu trễ 6 frame.
10. Lia ra (frame 186–228): world `translateY` từ 0 lên ≈ +1,3H (ease-in, `Easing.in(Easing.cubic)`), `scale` nhân thêm 1 → 0,6.

---

## Shot 2 — 3,27–4,93 s (1,67 s) · "Medicine Forever"

> Đầu shot (3,27–≈3,6 s) vẫn là cảnh của shot 1 đang trôi xuống (xem shot 1, mục 7). Vì vậy mốc 3,267 s **không phải cú cắt**: nội dung mới bắt đầu ≈ 3,53 s và đi vào bằng chuyển động của chính nó.

### 1. Trên màn hình (khung giữa ≈ 4,1 s và cuối ≈ 4,83 s; lớp từ sau ra trước)
| # | Phần tử | Loại | Vị trí (%) |
|---|---|---|---|
| 1 | Nền | màu phẳng (giống shot 1) | toàn khung |
| 2 | Ngôi sao 5 cánh (2 cái) | hình học phẳng | ở góc trên-trái và góc dưới-phải, chỉ lộ một phần (≈ 10–15 %H) |
| 3 | Đĩa "mặt trời" vàng + vòng hào quang | hình học phẳng | tâm ≈ (57 %W, 52 %H), lõi đường kính ≈ 63 %H, hào quang ≈ 75 %H trở lên |
| 4 | "Medicine" | chữ | x 25–70,7 %, y 38–53,5 % |
| 5 | "Forever" | chữ | bắt đầu từ x ≈ 43 %, y ≈ 52–67 %; đuôi chữ ("…er") bị tay phải che |
| 6 | Tay trái cầm ống nghiệm máu | ảnh cắt nền (tay B&W, ống màu) | tay x 0–35 %, y 40–65 %; ống chéo ≈ −35°, x 8,6–49 %, y 25–74 % |
| 7 | Tay phải ngửa đón | ảnh cắt nền B&W | x 73–100 %, y 42–69 % |

Ống nghiệm và tay che chữ "M" của "Medicine". Tay phải che "er" của "Forever". Lớp: nền < sao < mặt trời < chữ < tay.

### 2. Màu
- Nền **#D3CA8A** (palette shot 2: #D3CA8A 79 %).
- "Medicine" **#464531** (đo; gần với #313224 của "1928", hơi sáng hơn do nén hoặc khử răng cưa).
- "Forever" đỏ sẫm **#7C0500**.
- Ống nghiệm đỏ tươi **#AB1608**, nắp đỏ, nhãn trắng sọc đỏ.
- Mặt trời: lõi **#EAD556**; các vòng hào quang là vàng nhạt dần ra ngoài (vàng pha nền, b ≈ 110–135).
- Sao: vàng đất **#C8AD42**.
- Tay: xám trung tính, hơi lạnh (khác với tông sepia của nhà ở shot 1 và người ở shot 3). #776852 12 % trong palette là vùng ảnh tay.

### 3. Chữ
- Cùng họ sans grotesk đậm, chữ thường có hoa đầu, tracking chặt, một từ mỗi dòng.
- "Medicine": chân chữ "d" đến đường cơ sở ≈ 14,2 %H → font-size ≈ 19–20 %H (≈ 210 px ở 1080). "Forever" cùng cỡ (chữ F ≈ 13 %H trên ảnh 270 px).
- Hai dòng gần như chồng nhau: "Forever" thụt phải ≈ 18 %W so với "Medicine", khoảng dòng ≈ 0,7–0,8 lần font-size (đỉnh "F" chạm sát đáy "Medicine").
- Vào:
  - "Medicine" chỉ **fade tại chỗ**: 4,00 s ≈ 40 % (xám nhạt), 4,07 s ≈ 75 %, 4,13 s đủ. Mất ≈ 0,15 s, bbox không dịch.
  - "Forever" fade tại chỗ: 4,33 s hiện màu cam (đỏ sẫm ở opacity thấp trên nền vàng), 4,40 s đậm hơn, 4,47 s đủ #7C0500. Mất ≈ 0,15 s. So le "Medicine" → "Forever" ≈ 0,33 s.
- Ra: cắt cứng cùng cả cảnh (4,93 s).

### 4. Bố cục
- Bố cục đối xứng ngang kiểu "trao tay": hai bàn tay từ hai mép trái, phải hướng vào giữa, khoảng trống giữa hai tay ≈ 13 %W (x 60–73 %). Chữ nằm trong khoảng đó, phía sau tay.
- Mặt trời đặt sau chữ, tâm lệch phải ≈ 7 %W so với tâm khung, và lệch phải so với "Medicine" (làm nền cho "Forever").
- Sao chỉ là điểm nhấn ở hai góc chéo, bị mép khung cắt.

### 5. Texture
- Nền phẳng (std ≈ 0,05).
- Ảnh tay cắt sát, không viền, không bóng. Ảnh B&W mềm, không thấy hạt.
- Hào quang mặt trời gồm 2–3 vòng đồng tâm, đậm nhạt dần, mép mềm (không có nét viền).

### 6. Chuyển động
| Vật | Hướng / quãng đường | Thời gian | Easing |
|---|---|---|---|
| Tay trái + ống | vào từ mép trái, ngang (y gần như không đổi). Mép trái ống: x −? → 107 px (3,73 s) → 184 → 230 → 252 → 261 px (4,07 s); tổng ≈ 35 %W | ≈ 3,53–4,07 s (0,5 s) | ease-out: các bước 77, 46, 22, 9 px. Không nảy |
| Tay phải | vào từ mép phải sang trái: mép trái tay 98 %W (3,80 s) → 92,5 % (3,87) → 85,5 % (4,00) → ≈ 73 % (≈4,10); ≈ 27 %W | 3,77–4,10 s (≈ 0,33 s) | ease-out. Trễ so với tay trái ≈ 0,25 s |
| "Medicine" | fade | 3,97–4,13 s | tuyến tính / ease-out |
| Mặt trời | scale từ một chấm tại (57 %, 52 %): đường kính ≈ 12 %H (4,27 s) → 30 % (4,33) → 48 % (4,40) → 58 % (4,47) → 63 %H (4,53) | 4,13–4,53 s (0,4 s) | ease-out, không vượt đích |
| Hào quang | các vòng đồng tâm nở dần ra ngoài sau lõi | 4,47 s → hết shot (vẫn đang nở) | chậm, gần tuyến tính |
| "Forever" | fade | 4,30–4,47 s | ease-out |
| Sao | mọc/xoay vào từ các góc | 4,47–4,93 s | ease-out, nhỏ |
| Camera | không có camera move trong phần nội dung mới (sau khi tilt kết thúc ≈ 3,6 s) | | |

`energy_10hz`: 15,76 / 17,79 ở 3,3–3,4 s (đuôi cú lia), 6,63 ở 3,9 s (hai tay vào), khoảng 3–4 ở 4,0–4,5 s (fade + mặt trời), 0,7–1,9 ở 4,6–4,8 s, 31,62 ở 4,9 s (cú cắt).

### 7. Chuyển cảnh
- Vào: tiếp nối cú camera ngước lên + lùi ra của shot 1 (≈ 3,10–3,8 s). Nền phẳng cùng màu nên nội dung mới chỉ cần tự đi vào (tay trượt ngang) trong khi cảnh cũ trôi xuống mép dưới. Thời gian chồng lấn ≈ 0,25 s (3,53–3,77 s cả ngọn tháp lẫn ống nghiệm cùng trong khung).
- Ra: **cắt cứng** ở 4,93 s (khung 4,90 s là cảnh tay, khung 4,93/4,97 s là nền xanh vàng của shot 3). Không có khung chuyển tiếp.

### 8. Dựng bằng Remotion
Tài sản: PNG tay trái cầm ống nghiệm và PNG tay phải (B&W, nền trong suốt). Mặt trời, sao và chữ dựng bằng code.
1. Dùng chung world/camera của shot 1 và đặt nội dung shot 2 ngay "phía trên" cảnh shot 1 (một Sequence riêng chồng lên, bắt đầu ở frame ≈ 212). Không cần dựng transition riêng.
2. Tay trái: `translateX = interpolate(f,[212,244],[-0.45*W,0],{easing:Easing.out(Easing.cubic)})`. Tay phải: `translateX = interpolate(f,[226,246],[0.3*W,0],{easing:Easing.out(Easing.cubic)})`.
3. "Medicine": `opacity = interpolate(f,[238,248],[0,1])`. "Forever": `opacity = interpolate(f,[258,268],[0,1])`. Để có màu "cam" ở giữa quá trình như bản gốc thì phải dùng opacity, không đổi màu.
4. Mặt trời: div tròn `#EAD556`, `scale = interpolate(f,[248,272],[0,1],{easing:Easing.out(Easing.quad)})`. Hào quang: 2–3 div tròn đồng tâm cùng màu với opacity 0.35/0.2/0.1, `scale` 1→1.25 trong frame 268–296.
5. Sao: SVG polygon 5 cánh `#C8AD42` đặt ở góc, ra một phần ngoài khung, `scale` 0→1 kèm `rotate` −15°→0 trong frame 268–290.
6. Thứ tự z: sao < mặt trời (+ hào quang) < chữ < tay.
7. Kết thúc Sequence ở frame 296 (cắt cứng).

---

## Shot 3 — 4,93–7,53 s (2,6 s) · "Scientist Alexander Fleming"

### 1. Trên màn hình (khung ≈ 7,0 s, lớp từ sau ra trước)
| # | Phần tử | Loại | Vị trí (%) |
|---|---|---|---|
| 1 | Nền | màu phẳng (khác shot 1–2) | toàn khung |
| 2 | "Scientist" | chữ | x 15,9–45,8 %, đường cơ sở y 37,4 % (cap 9,3 %H) |
| 3 | "Alexander" | chữ | x 7,6 % → ≈ 45 % (chữ "r" bị đĩa che), y 42,4–52 % |
| 4 | "Fleming" | chữ | x 63,6–89,8 %, y 39,4–52,2 % (cùng đường cơ sở với "Alexander") |
| 5 | Đĩa đỏ sẫm | hình học phẳng | tâm (51,4 %, 39,9 %), đường kính 44 %H (24,7 %W) |
| 6 | Người (ông già đeo kính, nơ bướm, ôm hồ sơ) | ảnh cắt nền sepia | x 31–81 %, y 25,7–100 % (bị cắt ở mép dưới); đầu nằm trong đĩa đỏ |

Lớp: nền < chữ < đĩa đỏ < người. Đĩa che "st" của "Scientist" và "r" của "Alexander". Mép trái "Fleming" (468 px) chạm đúng mép phải đĩa (469 px).

### 2. Màu
- Nền **#D7D365** (đo #D9D567; palette shot 3: #D7D365 68 %). Phẳng, std = 0, không vignette. Vàng chanh/olive, bão hoà hơn nền shot 1–2.
- "Scientist" **#31311F** (cùng màu mực với "1928").
- "Alexander" **#7B0700**, đĩa đỏ **#7E0401** (cùng một màu đỏ sẫm, trùng với "Forever" và chữ trên nhãn ở shot 1).
- "Fleming" cam **#DE8A05**.
- Ảnh người: suit #192017, áo sơ mi #CCB686 (sepia). #695032 21 % trong palette là vùng ảnh người.
- Mảng che chuyển cảnh ra: đỏ **#A51F00**.

### 3. Chữ
- Sans grotesk đậm, Title Case, tracking chặt. Ba dòng cùng cỡ: cap ≈ 9,3 %H → font-size ≈ 13 %H (≈ 140 px ở 1080).
- Khoảng dòng: đường cơ sở 37,4 %H → 52 %H, cách nhau 14,7 %H ≈ 1,1 × font-size.
- Căn lề: không căn trái chung ("Alexander" thò ra trái hơn "Scientist" ≈ 8 %W). Cụm chữ bám vào đĩa tròn: "Scientist" và "Alexander" chui sau đĩa ở phía trái, "Fleming" bắt đầu ngay mép phải đĩa. Tên người bị cái đầu "xẻ đôi".
- Vào:
  - "Scientist": **scale từ một chấm lên 1, neo ở góc dưới-phải** (mép phải ≈ 45,8 %W, đường cơ sở cố định 37,4 %H). Bề rộng 31 px (5,17 s) → 78 (5,23) → 133 (5,30) → 182 (5,43) → ≈ 215 (5,50) → 220 px (5,57 s); scale ≈ 0,14 → 0,35 → 0,60 → 0,83 → 0,98 → 1. Bắt đầu ≈ 5,07 s, mất ≈ 0,47 s, ease-out ≈ cubic-bezier(0.2,0.6,0.35,1), không vượt đích.
  - "Alexander": **fade tại chỗ**. Lúc 6,23 s màu đo được là #B16623 (đỏ ở ≈ 50 % opacity trên nền vàng), 6,30 s đủ #7B0700. Mất ≈ 0,1 s, không dịch chuyển.
  - "Fleming": fade cộng trượt lên 10 px = 2,4 %H. 6,47 s mờ ≈ 50 %, y 173 → 166 (6,63 s) → 164 → 163 px (6,83 s). Mất ≈ 0,35 s, ease-out.
- Ra: bị mảng đỏ của chuyển cảnh che (mục 7).

### 4. Bố cục
- Người đặt ở giữa-phải (tâm đầu ≈ 51 %W), bị cắt ngang thắt lưng ở mép dưới. Đĩa đỏ làm "hào quang" sau đầu: tâm đĩa ≈ tâm đầu, đường kính ≈ 1,7 lần bề rộng đầu.
- Khối chữ nằm ở dải 1/3 trên đến giữa khung (y 28–52 %), đi ngang qua đầu.
- Lề trái nhỏ nhất 7,6 %W ("Alexander"), lề phải 10,2 %W ("Fleming"). Nửa dưới khung để trống hai bên người.

### 5. Texture
- Nền phẳng tuyệt đối.
- Ảnh người sepia, tương phản cao, mềm (nén), cắt sát mép, không viền, không bóng đổ. Đĩa đỏ phẳng, mép nét.

### 6. Chuyển động
| Vật | Hướng / quãng đường | Thời gian | Easing |
|---|---|---|---|
| Người | đứng yên với đỉnh đầu ló ở mép dưới (y 98 %) trong 4,93–5,27 s, sau đó **bật lên thẳng** tới y 25,8 %: 299 px = **72 %H**. Các bước: ≈148, 106, 31, 12, 2 px | 5,27–5,63 s (≈ 0,36 s) | expo-out ≈ cubic-bezier(0.16,1,0.3,1), không nảy. Không scale |
| "Scientist" | scale từ góc dưới-phải | 5,07–5,57 s | ease-out |
| Đĩa đỏ | scale 0 → 81 % (5,97 s) → 99 % (6,10 s) → 100 % (6,17 s), tâm cố định | 5,93–6,17 s (≈ 0,2 s) | ease-out gắt, không vượt đích |
| "Alexander" | fade | 6,20–6,30 s | |
| "Fleming" | fade + lên 2,4 %H | 6,47–6,83 s | ease-out |
| Giữ yên | | 6,83–7,47 s (0,64 s) | |
| Camera | không có | | |

Thứ tự so le: chữ 1 (5,07) → người (5,27) → đĩa (5,93) → chữ 2 (6,23) → chữ 3 (6,47), cách nhau 0,2 / 0,66 / 0,3 / 0,24 s.
`energy_10hz`: 2,88 / 7,85 / 4,68 / 3,65 ở 5,2–5,5 s (người + "Scientist"), các ô 5,6–7,4 s ≤ 1,85 (đĩa và chữ chỉ đổi vùng nhỏ), 10,67 ở 7,5 s và 39,75 ở 7,7 s (mảng chuyển cảnh).

### 7. Chuyển cảnh
- Vào: **cắt cứng** ở 4,93 s từ shot 2. Khung đầu chỉ có nền phẳng và đỉnh đầu người ở mép dưới, chưa có chữ.
- Ra (7,47–≈7,70 s): **wipe bằng mảng đỏ #A51F00 từ phải sang trái**. Mảng có góc trái bo rất tròn (bán kính ≈ 25 %H) và mang theo nền ảnh mới (cửa sổ, phòng thí nghiệm) của shot 4. Mép trước: ≈ 97 %W (7,47 s) → ≈ 68 % (7,57) → ≈ 12 %W (7,63 s), sau đó dừng lại trong shot 4. Mất ≈ 0,17 s cho ≈ 85 %W, rất nhanh. **Người vẫn giữ nguyên vị trí và nằm trên lớp wipe**: chữ, đĩa đỏ và nền bị che, chỉ người còn lại (phần tử nối hai shot). Mốc cắt 7,533 s rơi giữa cú wipe này.

### 8. Dựng bằng Remotion
Tài sản: PNG người (sepia, nền trong suốt, crop ngang thắt lưng). Ảnh phòng thí nghiệm cho shot 4 (để mảng wipe mang vào).
1. `const f = Math.floor(frame/5)*5`. `<AbsoluteFill style={{background:'#D7D365'}}>`.
2. "Scientist": `<div style={{position:'absolute', right:'54.2%', bottom:'62.6%', transformOrigin:'right bottom', transform:`scale(${s})`}}>`, với `s = interpolate(f,[8,38],[0,1],{easing:Easing.bezier(.2,.6,.35,1)})` (frame tính từ đầu Sequence).
3. Người: `<Img>` neo `bottom:0`, `translateY = interpolate(f,[20,42],[0.72*1080,0],{easing:Easing.bezier(.16,1,.3,1)})`.
4. Đĩa đỏ `#7E0401`: div tròn đường kính 0,44*1080, tâm (51,4 %, 39,9 %), `scale = interpolate(f,[60,74],[0,1],{easing:Easing.out(Easing.cubic)})`. Đặt z giữa chữ và người.
5. "Alexander" `#7B0700`: `opacity = interpolate(f,[78,84],[0,1])`. "Fleming" `#DE8A05`: `opacity` 0→1 và `translateY` 0.024H→0 trong frame 92–114, `Easing.out(Easing.cubic)`.
6. Chuyển cảnh ra: một div đỏ `#A51F00` có `borderRadius` lớn ở hai góc trái, chứa `<Img>` nền shot 4. `translateX = interpolate(f,[152,162],[W,0.12*W],{easing:Easing.out(Easing.quad)})`. Người render ở z cao hơn div wipe và tiếp tục sống sang shot 4 (dùng chung một component/Sequence kéo dài qua mốc cắt).

---

## Mẫu lặp lại (≥ 2 shot)
1. **Hoạt hình 12 fps** ở cả 3 shot (khung đổi theo nhịp 2–3–2–3 trên 30 fps), kể cả camera move. Đây là chất "cắt dán thủ công".
2. **Nền màu phẳng tuyệt đối, không texture**: #D3CA8A (shot 1–2) và #D7D365 (shot 3). Không hạt, không vignette, không giấy.
3. **Ảnh B&W/sepia cắt sát mép, không viền, không bóng đổ** đặt trên nền màu (nhà, xe, tay, người).
4. **Đĩa tròn phẳng làm "hào quang" sau chủ thể/chữ**: teal sau cụm nhà (shot 1), mặt trời vàng sau chữ (shot 2), đỏ sẫm sau đầu người (shot 3). Các đĩa mọc lên hoặc scale từ 0, ease-out, không nảy.
5. **Hệ màu chữ cố định**: mực than chì olive (#313224 / #31311F / #464531) cho từ thường, **đỏ sẫm #7B0600 ±** cho từ khoá ("Accidental Discovery", "Forever", "Alexander"). Đỏ sẫm này trùng với đĩa đỏ. Nhấn phụ: vàng #EBD648 / #EAD556, cam #DE8A05, teal #76A581.
6. **Một họ chữ sans grotesk đậm**, Title Case, tracking chặt, chữ rất to (cap 6–14 %H), mỗi dòng một từ, dòng xếp sát (leading ≈ 0,8–1,1 lần font-size).
7. **Chữ kẹp giữa các lớp ảnh**: ảnh cắt hoặc đĩa đè lên một phần chữ ("M" của "Medicine" dưới ống nghiệm, "er" dưới tay, "st"/"r" dưới đĩa đỏ, "Scientist" dưới đầu người).
8. **Chữ vào bằng fade nhanh tại chỗ (0,1–0,15 s)**, thường kèm trượt lên nhỏ (2,4–4,8 %H) hoặc scale. Các từ/chữ số so le 0,07–0,33 s. Ở giữa quá trình fade, chữ đỏ sẫm hiện thành cam (đây là opacity chứ không phải đổi màu).
9. **Vật vào bằng tịnh tiến thẳng một trục với ease-out, không nảy**: nhà và người mọc từ dưới lên (54–72 %H), tay trượt ngang (27–35 %W). Ngoại lệ: xe chạy với ease-in rồi tốc độ đều.
10. **Chuyển cảnh nối bằng chuyển động thay vì cắt**: camera lia lên kèm lùi ra (1→2), wipe mảng màu có phần tử tiền cảnh giữ nguyên (3→4). Cắt cứng chỉ dùng ở 2→3. Mỗi shot giữ yên ngắn 0,13–0,64 s trước khi chuyển.
