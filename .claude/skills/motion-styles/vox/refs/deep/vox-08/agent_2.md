# vox-08 · Shot 4 và 5 (agent 2)

Nguồn: video 736x414, 30 fps. Số đo lấy từ analysis.json, khung full-res `frames/shot_0N_mid.png` (1280x720) và một lượt trích khung dày (mỗi khung 1/30 s, công cụ `dense`) để đo vị trí, màu, thời điểm. Toạ độ ghi theo % khung (x từ trái, y từ trên). "fN" = chỉ số khung ở 30 fps (t = N/30).

**Phát hiện chung cho cả hai shot: hình hoạt hình chỉ đổi khung theo nhịp 3-2-3-2 ở 30 fps**, tức khoảng 12 hình/giây (giữa hai khung đổi, độ khác biệt gần 0). Nhịp này giải thích vì sao energy_10hz cứ khoảng 0,5 s lại có một mẫu bằng 0 (7.6, 10.2, 10.7, 11.2, 12.2, 12.7…). Mọi chuyển động (wipe, zoom, pan, hộp nhãn) đều bị "giật bậc" như vậy.

---

## Shot 4 · 7.53–10.20 s (2,67 s)

**Cú cắt vào không phải cắt thẳng.** Mốc 7.533 là lúc bắt đầu một wipe bằng hình khối đỏ. Cảnh shot 3 (nền vàng, tên "Scientist Alexander Fleming", ảnh ông cụ cắt nền trước vòng tròn đỏ sẫm) bị khối đỏ quét qua, và ảnh cắt nền của ông cụ đi thẳng sang shot 4 (match cut theo nhân vật).

### 1. Trên màn hình
Khi ổn định (từ 8.07 s):
| Lớp (sau → trước) | Phần tử | Vị trí |
|---|---|---|
| 1 | Ảnh chụp sepia: phòng thí nghiệm có cửa sổ ô kính, đèn bàn kim loại; ông cụ đeo kính gọng đen, nơ bướm, ôm sổ, tay trái chỉ sang trái | x 44,5–100 %, y 0–100 %. Đầu ông cụ ở cx ≈ 73 %, đỉnh tóc y ≈ 8 %. Đèn ở cx ≈ 88 %, cy ≈ 20 %. Cửa sổ ở x ≈ 50–67 % |
| 2 | Tấm đỏ phẳng full chiều cao | x 0–44,5 %, cạnh phải thẳng đứng, sắc (có 1 px chuyển màu #7B2905) |
| 3 | Khối chữ 3 dòng xếp bậc thang | x 4,3–42,3 %, y 42,5–66,2 % |

- Dòng 1 "He noticed": x 9,6–23,1 %, y 42,5–45,9 %
- Dòng 2 "Something": x 4,3–29,2 %, y ≈ 46,5–55,3 % (tính cả chân chữ g)
- Dòng 3 "Strange": x 16,2–42,3 %, y 54,1–66,2 % (tính cả chân chữ g)

### 2. Màu
| Vai trò | Hex đo được | Đối chiếu palette shot 4 |
|---|---|---|
| Tấm nền đỏ | #A51C00 (dưới: #A61C00), độ lệch chuẩn chỉ khoảng 2 → gần phẳng | #A61C00 29 %, #A71E00 15 % |
| Ảnh: vùng tối / trung / sáng | — | #453D2A 25 %, #9C875F 18 %, #C4AC7D 12 % |
| Chữ "He noticed" | #FFEBC4 (kem trắng) | — |
| Chữ "Something" (nhấn) | #F6CD51 (vàng nghệ) | — |
| Chữ "Strange" | #FAECCA (kem trắng) | — |
| Viền | không có viền và không có đổ bóng cho chữ hay tấm đỏ | — |

### 3. Chữ
- **Kiểu chữ:** sans hình học, nét đều, chữ "g" một tầng, "e" mở (gần với Gilroy, Plus Jakarta Sans hay Manrope). Độ đậm Bold (khoảng 700). Viết hoa đầu câu, không viết hoa toàn bộ.
- **Cỡ chữ (chiều cao chữ hoa, % chiều cao khung):** "He noticed" ≈ 3,4 %; "Something" ≈ 5,4 %; "Strange" ≈ 5,8–6,2 %. Cỡ font tương ứng ≈ 4,8 %, 7,5 % và 8,5 % H.
  - Theo chiều rộng: "Strange" (7 ký tự) rộng 26 % W, "Something" (9 ký tự) rộng 25 % W, nên dòng cuối lớn nhất. Cỡ chữ tăng dần theo nhấn mạnh: nhỏ → vừa → lớn.
- **Căn lề:** không căn thẳng. Mỗi dòng có lề trái riêng, xếp bậc: 9,6 % → 4,3 % → 16,2 %. Dòng 3 đẩy sang phải, kết thúc cách mép tấm đỏ khoảng 2 % W.
- **Khoảng cách dòng:** rất chặt. Baseline lần lượt ≈ 45,9 %, ≈ 52,5 % và ≈ 61,8 %. Chân chữ g của "Something" (55,3 %) chồng theo chiều dọc lên đỉnh "Strange" (54,1 %); hai dòng không đè nhau chỉ nhờ lệch ngang.
- **Cách chữ vào (đọc theo khung):**
  - "He" hiện mờ dần trong khoảng 8.60–8.67, "noticed" ở 8.80, rõ hẳn ở 8.93. Mỗi từ hiện riêng, chỉ đổi opacity, không dịch chuyển đáng kể.
  - "Something": 9.07 ở nửa opacity (trông cam đậm vì trộn với nền đỏ), 9.13 rõ hẳn.
  - "Strange": 9.63 ở nửa opacity (trông hồng), 9.73 rõ hẳn.
  - Mỗi lần fade dài 2–3 khung, khoảng 0,07–0,1 s. Khoảng giữa các từ là 0,13 / 0,27 / 0,5 s, khớp theo lời đọc.
  - Bbox của "Something" và "Strange" không đổi vị trí khi hiện, nên không có trượt hay scale.
- **Cách chữ ra:** không có hoạt cảnh ra. Chữ ở nguyên đến cú cắt thẳng lúc 10.23.

### 4. Bố cục
- Chia đôi theo chiều dọc, khoảng 45/55: tấm màu phẳng bên trái chứa chữ, ảnh bên phải chứa nhân vật.
- Khối chữ nằm giữa theo chiều ngang trong tấm đỏ, tâm dọc ≈ 54 % (hơi thấp hơn giữa khung). Lề trái nhỏ nhất 4,3 % W.
- Tay ông cụ chỉ về phía khối chữ: ngón tay ở x ≈ 49 %, y ≈ 88 %, sát ranh giới đỏ/ảnh.

### 5. Texture
- Tấm đỏ có vân lốm đốm rất nhẹ (độ lệch chuẩn khoảng 2/255), như giấy in hoặc nhiễu nén, không thấy hạt rõ.
- Ảnh có tông sepia đơn sắc, tương phản mạnh, có hạt kiểu ảnh in. Tường có vân sần.
- Không có halftone, bóng đổ hay viền xé. Ranh giới đỏ/ảnh là mép thẳng sắc.

### 6. Chuyển động
| Thời gian | Vật | Chi tiết |
|---|---|---|
| 7.47–7.73 | Khối đỏ wipe | Một khối đỏ #A61C00 bo góc rất lớn (góc trái-dưới tròn, bán kính khoảng 20–25 % H) đi từ phải sang trái. Mép trước nghiêng kiểu "/" khoảng 20° (tại 7.63: mép trái ở y 10 % là 27,6 %, y 50 % là 18,5 %, y 90 % là 11,7 %). Vị trí mép trái ở giữa khung: ≈ 96 % (7.47, chỉ ló ở góc dưới phải) → 46 % (7.57) → 18,5 % (7.63) → phủ kín (7.73). Quãng đường khoảng 100 % W trong khoảng 0,25 s, rất nhanh, bậc lớn nhất ở giữa (ease-in-out gắt) |
| 7.57–7.73 | Thanh tối dọc (khung cửa sổ của ảnh, rộng khoảng 6 % W) | Chạy theo khối đỏ từ x ≈ 97 % → ≈ 50 % → ≈ 10 % rồi biến mất ở 7.80. Đây là quan sát; vai trò chính xác (mép ảnh lộ ra) chưa chắc chắn |
| 7.73–8.07 | Cảnh ảnh lộ dần, ông cụ dịch phải | Ảnh hiện bên phải với ranh giới đỏ/ảnh 57,7 % (7.73) → 46,7 % (7.80) → 44,5 % (7.90, đứng yên). Đầu ông cụ đi từ cx ≈ 53,5 % (7.63) → 60 % (7.73) → 64 % (7.80) → 70 % (7.90) → ≈ 73 % (8.07), tức khoảng +20 % W trong khoảng 0,43 s, ease-out, không nảy |
| 8.07–10.20 | Toàn cảnh | Gần như đứng yên (khác biệt khung < 0,2/255). Chỉ chữ fade in. Có thay đổi rất nhỏ ở ảnh quanh 10.03 |

- Energy_10hz khớp với bảng trên: đỉnh 7.5 (10,7), 7.7 (39,8), 7.8 (17,0), 7.9 (5,5), 8.0 (2,0), rồi khoảng 0. Các blip 0,1–0,9 trong khoảng 8.5–9.6 là do chữ fade.
- Camera: không pan/zoom sau khi ổn định.
- So le: wipe đỏ đi trước, ảnh/nhân vật trễ khoảng 0,1 s và settle chậm hơn. Ba nhóm chữ cách nhau 0,13–0,5 s.

### 7. Chuyển cảnh
- **Vào (cut_03):** wipe bằng khối đỏ bo góc, đi từ phải sang trái, kèm match cut của nhân vật cắt nền.
  - Bắt đầu f224 (7.47), khi khối đỏ ló ở góc phải dưới.
  - Phủ kín ở f232 (7.73).
  - Layout ổn định ở f237–f242 (7.90–8.07).
  - Tổng cộng khoảng 0,45–0,6 s.
  - Thứ tự lớp trong lúc wipe: nền vàng, chữ tên và vòng tròn đỏ sẫm nằm dưới khối đỏ; người cắt nền nằm trên khối đỏ (vai áo đè lên khối đỏ ở 7.57).
- **Ra (cut_04):** cắt thẳng ở f306→f307 (10.20→10.23). Khác biệt khung 97,8, không có khung trung gian.

### 8. Dựng bằng Remotion (1920x1080, 60 fps)
1. **Bước giật 12 fps:** `const f = Math.floor(frame / 5) * 5;` (60/12 = 5). Mọi `interpolate` đều dùng `f`, không dùng `frame`.
2. **Tài sản:**
   - `fleming_lab.jpg`: ảnh sepia toàn cảnh có nhân vật.
   - `fleming_cutout.png`: nhân vật tách nền, dùng chung với shot 3.
   - Ảnh tối giản chỉnh sepia: `filter: sepia(.6) contrast(1.15)` hoặc grade sẵn.
3. **Wipe** (Sequence bắt đầu 0,07 s trước mốc cắt):
   - Vẽ một `<div>` đỏ #A61C00 kích thước 1.6W × 1.6H, `borderRadius: '0 0 0 260px'` (hoặc SVG path có góc trái-dưới bo lớn), `transform: rotate(-20deg)`.
   - `translateX = interpolate(f, [0, 15], [1.05W, -0.3W], {easing: Easing.bezier(0.6, 0, 0.35, 1)})` (15 khung ở 60 fps = 0,25 s).
   - Đặt dưới lớp cutout, trên cảnh cũ.
4. **Lộ ảnh:** từ khung 14 (60 fps):
   - Ảnh lab đặt trong `div` có `clipPath: inset(0 0 0 ${edge}%)`, với `edge = interpolate(f, [14, 26], [57.7, 44.5], {easing: Easing.bezier(0.2, 0.8, 0.3, 1)})`.
   - Ảnh và cutout cùng `translateX` đi từ −20 % W về 0 trong khung 10→36 (0,43 s), cùng easing ease-out.
   - Khi ảnh lab đã phủ, cutout fade 0 (ảnh lab đã chứa nhân vật).
5. **Tấm đỏ nền:** `AbsoluteFill` màu #A51C00 cho phần x < 44,5 %. Overlay noise SVG (`feTurbulence baseFrequency 0.9`, opacity 0,04) để có vân lốm đốm.
6. **Chữ:**
   - Font Bold sans hình học (Gilroy/Manrope 800).
   - Cỡ font ở 1080p: "He noticed" ≈ 52 px, "Something" ≈ 80 px, "Strange" ≈ 92 px.
   - Mỗi dòng `position:absolute`, left lần lượt 184 / 83 / 311 px, top 459 / 500 / 584 px.
   - `lineHeight: 1`, `letterSpacing: -0.01em`.
   - Màu: #FFEBC4, #F6CD51, #FAECCA.
   - Vào: `opacity = interpolate(f - start, [0, 6], [0, 1])` (khoảng 0,1 s), không dịch chuyển.
   - Mốc bắt đầu tính từ đầu shot: "He" 1,07 s, "noticed" 1,27 s, "Something" 1,53 s, "Strange" 2,1 s. Nên chỉnh theo lời đọc.
7. **Ra:** không có hoạt cảnh ra. Sequence kết thúc thì cắt thẳng.

---

## Shot 5 · 10.20–15.49 s (5,29 s, đến hết đoạn phân tích)

Cú cắt vào là cắt thẳng thật (f306→f307). Không có cut_05 vì video kết thúc trong shot này.

### 1. Trên màn hình
| Lớp | Phần tử | Vị trí ở đầu shot (10.23, scale 1) |
|---|---|---|
| 1 | Ảnh đĩa petri nhìn thẳng từ trên (ảnh/minh hoạ tông kem) | Đĩa elip gần đầy khung, viền đĩa cách mép khoảng 2–4 %. Có vòng tròn đồng tâm mờ quanh tâm |
| 1 (trong ảnh) | Khuẩn lạc nấm mốc hình hoa: khoảng 20 cánh nhọn nâu đen, lõi tròn đen | Tâm lõi (50,6 %, 52,2 %). Lõi rộng 5,8 % W, cả bông rộng khoảng 23 % W |
| 1 (trong ảnh) | Các chấm khuẩn lạc vi khuẩn vàng nhạt, đốm tròn có bóng nhẹ | Rải theo vòng quanh, thưa dần về phía tâm (vùng ức chế) |
| 2 | Đường dẫn "Bacteria", màu đen, khoảng 2 px ở 736 (≈ 5 px ở 1080p), có gấp khúc | Từ mép phải hộp chạy ngang khoảng 2,5 % W, rồi chéo xuống phải khoảng 13 % H, chạm một khuẩn lạc |
| 3 | Hộp nhãn "Bacteria" vàng, góc vuông | Ở khung cuối 15.4: x 14,1–26,0 %, y ≈ 44–51 % |
| 2 | Đường dẫn "Mold", màu kem trắng, cùng độ dày, có gấp khúc | Từ lõi bông chạy chéo lên phải, rồi ngang sang mép trái hộp |
| 3 | Hộp nhãn "Mold" vàng | Ở khung cuối: x 59,2–70,9 %, y 34,1–41,3 % |

- Hai hộp nhãn có cùng kích thước: rộng 11,7 % W, cao khoảng 7,2 % H ở khung cuối; rộng 16,6 % W, cao 10,1 % H khi zoom 1,57x. Chữ căn giữa trong hộp.
- Nhãn và đường dẫn gắn vào "thế giới": chúng zoom và pan cùng ảnh, không cố định trên màn hình.

### 2. Màu
| Vai trò | Hex | Palette shot 5 |
|---|---|---|
| Nền thạch / đĩa | #CBC191 (vùng khác: #C8BC8D, #BBAD7D, #CDC395, #D3C995) | khớp |
| Bóng, vòng tối của đĩa | — | #675E3A 15 % |
| Cánh nấm | #27230D | — |
| Lõi nấm | #000601 | — |
| Khuẩn lạc vi khuẩn | #D3C597 (sáng), mép vàng ô liu | — |
| Hộp nhãn | #E8D445 (vàng chanh) | không vào palette vì diện tích nhỏ |
| Chữ nhãn | #770900 (đỏ sẫm, cùng họ với #A61C00 của shot 4) | — |
| Đường dẫn Bacteria | #0D0600 (đen) | — |
| Đường dẫn Mold | #FBF3D9 (kem trắng, nổi trên nền nấm tối) | — |

### 3. Chữ (nhãn)
- Kiểu: sans hình học giống shot 4, Bold, viết hoa đầu từ ("Bacteria", "Mold").
- Cỡ: chiều cao chữ (có chữ hoa) ≈ 2,4–2,7 % H ở khung cuối và ≈ 3,9 % H khi zoom. Như vậy chữ cao khoảng 1/3 chiều cao hộp, hộp có lề trong rộng.
- Căn giữa trong hộp. Hộp "Mold" để lề trái/phải khoảng 38 px mỗi bên (ở 736, khi zoom), tức chiều rộng hộp cố định, không ôm theo chữ.
- **Cách vào:** chữ nằm trong hộp và bị cắt theo hộp (mask). Hộp mở ra đến đâu thì chữ lộ đến đó: "ria" → "acteria" → "Bacteria". Không có fade.
- **Cách ra:** không có, nhãn ở lại đến hết.

### 4. Bố cục
- Chủ thể (bông nấm) ở giữa khung. Nhãn đặt ở hai bên, theo đường chéo:
  - "Bacteria" ở trái, ngang tâm hơi trên, đường dẫn đi xuống phải.
  - "Mold" ở phải-trên, đường dẫn đi lên phải.
- Hộp nhãn luôn nằm cách vật khoảng 10–15 % W và nối bằng đường gấp khúc hai đoạn: một đoạn ngang ngắn sát hộp, một đoạn chéo đến vật.
- Đường dẫn gắn vào cạnh hộp phía gần vật, ở giữa chiều cao hộp.

### 5. Texture
- Nền thạch có nhiễu rất nhẹ (độ lệch chuẩn 2–4/255). Có vòng đồng tâm mờ như vân thạch. Khuẩn lạc có bóng mềm phía dưới (ảnh có chiều sâu, không phẳng).
- Hộp nhãn phẳng, không có bóng, không có viền.
- Bông nấm có quầng sáng xám quanh (vùng ức chế), mép cánh mềm.

### 6. Chuyển động (camera ảo trên ảnh tĩnh; nhãn gắn vào ảnh)
Số đo dựa trên lõi đen (tâm và độ rộng):
| Thời gian | Hành động | Số đo |
|---|---|---|
| 10.23–10.63 | Gần như đứng, zoom rất chậm | Lõi 5,8 → 6,1 % |
| 10.63–11.23 (tổng zoom 10.23–11.23, khoảng 1,0 s) | Zoom in và dịch khung để tâm sang phải | Scale 1 → 1,57 (lõi 5,8 → 9,1 % W). Tâm lõi cx 50,6 → 62,1 %, cy 52,2 → 54,0 %, tức camera lấy khung về phía nửa trái của đĩa. Ease-in-out: khoảng 0,4 s đầu gần như không đi, phần lớn quãng đường nằm trong 10.7–11.1, hãm nhẹ cuối. Bezier ≈ (0.55, 0, 0.3, 1) |
| 10.90–11.17 | Đường dẫn Bacteria vẽ ra | Đã thấy đoạn line ở 11.00 khi zoom chưa xong |
| 11.17–11.93 (≈ 0,75 s) | Hộp Bacteria mở từ phải sang trái | Bắt đầu là một thanh vàng mảnh dọc ở đầu đường dẫn, rồi mở sang trái. Diện tích vàng theo thời gian: 0,2 s → 20 %, 0,33 s → 51 %, 0,4 s → 70 %, 0,5 s → 81 %, 0,57 s → 90 %, 0,73 s → 100 %. Ease-out, gần tuyến tính lúc đầu, bezier ≈ (0.35, 0, 0.25, 1), không nảy |
| 11.93–12.17 | Giữ | — |
| 12.17–12.93 (≈ 0,77 s) | Pan ngang (nội dung trôi sang trái) | Tâm lõi 62,1 → 46,0 % (−16 % W), scale giữ 1,57. Ease-in-out đối xứng: 61,3 / 60,0 / 58,1 / 55,8 / 53,3 / 48,6 / 46,9 / 46,1. Bezier ≈ (0.45, 0, 0.45, 1). Nhãn Bacteria bị đẩy ra mép trái, mất chữ "B" |
| 12.57–12.90 | Đường dẫn Mold vẽ dần từ lõi nấm ra ngoài | Vẽ trong lúc đang pan (so le chồng lên) |
| 12.90–13.40 (≈ 0,5 s) | Hộp Mold mở từ trái sang phải | Bắt đầu là thanh vàng mảnh ở đầu đường dẫn. Mép phải hộp 60 → 76 % W. Ease-out |
| 13.40–13.90 | Giữ | — |
| 13.90–15.03 (≈ 1,1 s) | Zoom out | Scale 1,57 → khoảng 1,07 (lõi 9,1 → 6,3 % W). Tâm về (49,9 %, 52,5 %), gần giữa khung. Ease-in-out, đuôi hãm dài |
| 15.03–15.49 | Giữ | — |

- Energy_10hz khớp với bảng: 10.1 (30,8, cú cắt); 10.3–11.1 (2–15, zoom); 11.3–12.0 (≈ 0,2, hộp mở; diện tích nhỏ nên năng lượng thấp); 12.1–12.8 (4–16, pan); 13.8–14.9 (1–11, zoom out); sau đó khoảng 0.
- Mọi chuyển động camera đều bị giật bậc 12 fps.

### 7. Chuyển cảnh
- **Vào:** cắt thẳng, f306 (10.20) → f307 (10.23). Không có khung trung gian, không flash.
- **Ra:** không có. Đoạn video kết thúc ở 15.49 trong lúc đang giữ.

### 8. Dựng bằng Remotion
1. **Tài sản:** `petri_topdown.png` (đĩa petri nhìn từ trên, bông nấm ở tâm, khuẩn lạc rải rác), cỡ lớn khoảng 3000 px để zoom 1,6x vẫn nét. Tông kem #CBC191.
2. **Camera ảo:**
   - Một `<div>` "world" (1920x1080) chứa ảnh và cả SVG nhãn, tức nhãn cùng hệ toạ độ với ảnh.
   - `transform: translate(tx, ty) scale(s)`, `transformOrigin: '0 0'`.
   - Keyframe tính trên `f = Math.floor(frame/5)*5`, thời gian đo từ đầu shot, ở 60 fps:
     - `s`: [0, 24, 60, 120, 135, 222, 290] → [1, 1.02, 1.57, 1.57, 1.57, 1.57, 1.07]
     - Pan: tâm màn hình nhắm vào điểm thế giới trước bên trái (zoom 0–60), rồi trượt sang phải (pan 118–164), rồi về giữa (zoom out 222–290).
     - Dùng 3 `interpolate` riêng với easing `bezier(0.55,0,0.3,1)` cho zoom in, `bezier(0.45,0,0.45,1)` cho pan, `bezier(0.5,0,0.25,1)` cho zoom out.
3. **Đường dẫn:**
   - SVG `<polyline>` hai đoạn, `strokeWidth` ≈ 5 px (ở scale 1 của world, 1080p), `strokeLinecap: 'butt'`.
   - Vẽ bằng `strokeDasharray = L; strokeDashoffset = L*(1-p)`, p đi 0→1 trong khoảng 16 khung (60 fps), ease-out.
   - Bacteria: màu #0D0600, vẽ từ hộp về vật. Mold: màu #FBF3D9, vẽ từ lõi nấm ra.
4. **Hộp nhãn:**
   - `div` vàng #E8D445, kích thước cố định khoảng 225x78 px ở scale 1, góc vuông.
   - Chữ "Bacteria"/"Mold" Bold khoảng 34 px, màu #770900, căn giữa.
   - Mở bằng `clipPath: inset(0 0 0 ${(1-p)*100}%)` (Bacteria, mở sang trái, neo mép phải) hoặc `inset(0 ${(1-p)*100}% 0 0)` (Mold, neo mép trái).
   - p dùng `bezier(0.35,0,0.25,1)`: Bacteria 45 khung (0,75 s), Mold 30 khung (0,5 s).
   - Khung đầu nên đặt p ≈ 0.03 để thấy "thanh vàng mảnh".
5. **So le:**
   - Line Bacteria bắt đầu khoảng 16 khung trước khi zoom in xong. Hộp bắt đầu ngay khi line xong.
   - Line Mold bắt đầu giữa lúc pan. Hộp Mold bắt đầu ngay khi pan dừng.
6. **Grain:** overlay noise SVG opacity khoảng 0,05 trên toàn khung.

---

## Mẫu lặp lại
1. **Hoạt hình 12 fps ("on twos/threes"):** mọi chuyển động đổi hình theo nhịp 3-2 ở 30 fps. Khi dựng ở 60 fps phải lượng tử hoá `frame` theo bước 5. Đây là "chất" giật tay của style này. Cắt thẳng thì vẫn đúng khung.
2. **Bảng màu cố định:** đỏ gạch #A61C00, vàng nghệ/chanh (#F6CD51 cho chữ nhấn, #E8D445 cho hộp nhãn), kem trắng #FFEBC4/#FAECCA cho chữ, đỏ sẫm #770900 cho chữ trên nền vàng. Ảnh luôn được grade sepia hoặc kem cho hoà với các mảng màu phẳng.
3. **Chữ:** sans hình học Bold, viết hoa đầu câu, khoảng cách dòng sát (khoảng 1.0). Cỡ tăng dần theo nhấn mạnh, dòng xếp bậc thang lệch trái/phải. Từ nhấn đổi màu sang vàng. Chữ vào bằng fade 0,1 s theo từng từ hoặc cụm khớp lời đọc, không trượt. Chữ không có hoạt cảnh ra; shot kết thúc bằng cắt.
4. **Mảng màu phẳng + ảnh:** chia khung 45/55, tấm màu phẳng chứa chữ, ảnh chứa nhân vật. Mép sắc, không bóng, không viền.
5. **Chuyển cảnh:** wipe bằng khối màu lớn bo góc và nghiêng khoảng 20°, quét phải → trái trong khoảng 0,25 s. Nhân vật cắt nền được giữ xuyên qua wipe (match cut), sau đó cảnh mới settle bằng ease-out khoảng 0,4 s. Giữa các cảnh khác chủ đề thì dùng cắt thẳng.
6. **Nhãn chú thích kiểu Vox:**
   - Gồm hộp vàng chữ nhật cố định, chữ đỏ sẫm Bold căn giữa, và đường dẫn gấp khúc hai đoạn (đen trên nền sáng, kem trắng trên nền tối).
   - Thứ tự hiện: line vẽ ra, rồi hộp mở từ đầu line ra ngoài (clip-wipe, chữ bị mask theo hộp).
   - Nhãn gắn vào thế giới nên zoom và pan cùng ảnh.
7. **Camera ảo trên ảnh tĩnh:** chu trình zoom in khoảng 1,57x (1 s) → giữ để hiện nhãn 1 → pan khoảng 16 % W (0,77 s) → hiện nhãn 2 → zoom out về khoảng 1,07x (1,1 s). Mọi bước đều ease-in-out, không nảy, không overshoot. Nhãn mới thường bắt đầu chồng lên đuôi của chuyển động camera trước đó.
