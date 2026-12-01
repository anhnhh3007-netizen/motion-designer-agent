# vox-09 — Agent 2: shot 14 → 26 (8,27 s → 19,17 s)

Nguồn đo: `analysis.json`, `summary.md`, ảnh shots/frames/cuts, và khung dày tự trích (mỗi 1/30 s, 405x720) để đo bbox, vị trí, màu. Tọa độ % tính theo khung dọc 720x1280 của video gốc. Chỗ nào là ước lượng thì ghi rõ "ước lượng".

## Phát hiện chung cho cả đoạn (đo được)

- **Hình hoạt hình chạy theo bậc 10 fps.** Trong mọi cảnh đồ họa (chữ, tháp, số năm, bảng đen), vị trí và cỡ đứng yên 3 khung liền rồi mới đổi (ví dụ bbox của "Making" là 73 px ở 8.90–8.97, 86 px ở 9.00–9.07, 90 px ở 9.10–9.27). Đồ họa được dựng ở 10 fps rồi xuất ra 30 fps. Footage quay thật (lính, phòng họp) thì không bị bậc.
- **Lớp phủ toàn khung luôn có:** sọc quét ngang mảnh (scanline, chu kỳ khoảng 3–4 px ở 1280 px cao), lệch màu RGB (viền đỏ/xanh lam ở mép chữ và nét tháp), vignette nhẹ, hạt/halftone trên ảnh chụp.
- **Nền "giấy xám"** của các cảnh chữ: #C0C1BE đến #C2C2C2 (median 190–195/255), hầu như không bão hòa (sat 0,01).
- **Chữ:** serif nghiêng hẹp, độ tương phản nét cao (kiểu Didone/transitional italic; ước lượng gần Playfair Display Italic hoặc Cormorant Italic). Màu gần đen (pixel tối nhất 1–10/255, ước lượng #15151A), có viền lệch màu. Không có viền hay bóng đổ.

---

## Cụm A: shot 14 + 15 + 16 (8,27–9,83 s). Chữ từng từ trên nền xám: "wasn't / Just / Making / Films"

**Gộp:** cú cắt ở 8,67 và 9,30 do script nhận nhầm. Cảnh vẫn là nền xám đó, chỉ đổi từ (energy_10hz ở 8,3–9,7 chỉ 0,03–0,38; khi đổi cảnh thật thì energy lên 29–50).

1. **Trên màn hình:** một từ duy nhất ở giữa, tâm x 50 %, y 49,9 %. Có 2 lớp: nền xám có scanline và chữ.
2. **Màu:** nền #C1C1C1; chữ ước lượng #15151A, có viền lệch màu đỏ #B03030 và xanh lam #3050B0 lệch khoảng 1 px (ước lượng).
3. **Chữ:**
   - Kiểu và cỡ: serif nghiêng, đậm Regular, viết hoa đầu từ ("Just", "Making", "Films"), riêng "wasn't" viết thường. Cao từ đỉnh chữ cao tới chân chữ thòng khoảng 26–33 px trên 720, tức **3,6–4,6 % chiều cao khung**. Bề rộng 9–22 % chiều ngang, căn giữa.
   - **Cách vào:** cắt cứng sang từ mới. Từ mới hiện ở cỡ 0,67–0,8 rồi phóng to theo bậc 0,1 s: Films 42→54→59→61→63 px (0,67→1,0 trong khoảng 0,4 s); Making 73→86→90; wasn't 65→71→72; Just 38→46.
   - **Cách ra:** cắt cứng sang từ kế tiếp, không fade.
   - Có một khoảng xám trống 8,27–8,37 s (3 khung) trước "wasn't".
4. **Bố cục:** đúng tâm khung, không lưới, không nhãn.
5. **Texture:** scanline ngang, lệch màu RGB, nền phẳng hơi loang sáng/tối (vignette nhẹ).
6. **Chuyển động:** chỉ có scale của chữ, ease-out (bậc lớn nhất ở đầu). Bezier ước lượng (0.2, 0.8, 0.3, 1), dài 0,3–0,4 s, lượng tử hóa 10 fps. Camera đứng yên. Energy gần 0, khớp với đo.
   - Thời gian từng từ: wasn't 8,40–8,67 (0,27 s); Just 8,70–8,87 (0,2 s); Making 8,90–9,27 (0,4 s); Films 9,30–9,87 (0,57 s).
7. **Chuyển cảnh:** vào bằng cắt cứng từ cảnh ảnh B&W (8,27). Ra ở 9,90 bằng cắt cứng sang cảnh tháp.
8. **Remotion:**
   - `<AbsoluteFill style={{background:'#C1C1C1'}}>`, mỗi từ là một `<Sequence>` theo mốc lời.
   - Scale: `s = interpolate(stepT, [0, 0.35*fps], [0.7, 1], {easing: Easing.bezier(.2,.8,.3,1), extrapolateRight:'clamp'})`. Trong đó `stepT = Math.floor(frame/6)*6` ở 60 fps (giữ 6 khung = 10 fps).
   - Font serif italic, `fontSize ≈ 4 % chiều cao` (khoảng 44–50 px ở 1080 p; nếu muốn đọc rõ trên khung ngang thì 64–80 px).
   - Lệch màu: 2 bản chữ đỏ/xanh lam, `mixBlendMode:'multiply'`, lệch ±1,5 px.
   - Tài sản: font serif italic, PNG scanline lặp hoặc `repeating-linear-gradient(0deg, rgba(0,0,0,.06) 0 1px, transparent 1px 3px)`.

---

## Shot 17 (9,83–11,97 s). Tháp phát sóng trượt vào, sóng đỏ nở ra, chữ "designed a / Communication System"

1. **Trên màn hình**, có 4 lớp:
   - (a) nền xám có ảnh mờ;
   - (b) tháp anten lưới thép nét đen vẽ tay, 4 chảo tròn đen ở đỉnh. Tháp cao y 34–75 % (41 % chiều cao khung), cuối shot đứng ở giữa;
   - (c) 2 quạt sóng đỏ hình nêm, mỗi quạt 5 vòng cung đậm dần ra ngoài, chĩa trái và phải từ đỉnh tháp. Cuối shot trải x 19–82 %, y khoảng 23–49 %;
   - (d) chữ 2 dòng ở trên: "designed a" (nhỏ, y khoảng 22,6–25,5 %) và "Communication System" (to hơn, y 24,8–29,2 %), cả khối rộng x 17–84 %.
2. **Màu:**
   - Nền #C1C1C1. Ảnh mờ ở nền là các mảng xám #9A9A9A–#B0B0B0 (ước lượng).
   - Tháp #111 có viền lệch màu.
   - Sóng đỏ: cung đậm ước lượng #D9676C, nhạt #E8A0A3 (đo được #C37073 và #C19094 khi lẫn sọc scanline).
   - Chữ #15151A. Từ đang hiện dần có màu xám #8A8A8A.
3. **Chữ:**
   - Cùng kiểu serif italic. "designed a" cao khoảng 2 % khung. "Communication System" có chữ hoa cao khoảng 3 %; chữ C, S hoa kiểu swash. Hai dòng chồng sát nhau (leading âm), căn giữa.
   - **Cách vào từng từ** (opacity từ khoảng 0,3 lên 1, mỗi từ 0,3–0,5 s): "designed" ở 10,20; "a" ở 10,40; "Communication" ở 10,60; "System" ở 10,90 (vẫn xám ở 10,9, đen hẳn khoảng 11,3).
   - Khối chữ dịch dần sang trái cùng tháp: mép trái x 157 → 67 px trên 405.
   - **Cách ra:** cắt cứng ở 11,97.
4. **Bố cục:** trục đối xứng dọc ở giữa. Chữ ngay trên đỉnh tháp và sóng; tháp ở nửa dưới-giữa.
5. **Texture:**
   - Nền: lúc đầu là ảnh mờ dạng mảng (khoảng 9,9–10,5). Từ khoảng 10,6 chuyển sang bản vẽ sáng chế nét mảnh, độ nét tăng dần (độ nét đo được 0,20 → 0,53 trong 10,6–11,4 s), tức kiểu rack focus/crossfade.
   - Lớp phủ: scanline, lệch màu.
6. **Chuyển động:**
   - **Tháp trượt từ phải vào giữa.** Tâm x (px/405): 350 (9,90) → 303 (10,00) → 278 (10,10) → 262 → 250 → 240 → 232 → 225 → 220 → 215 → 211 (10,90) → 206 (11,1) → 203 (11,4) → 201 (11,9). Tức từ x 86 % về 50 %, quãng 36 % bề ngang, dài khoảng 2 s. Ease-out rất gắt: khoảng cách còn lại nhân 0,7–0,8 sau mỗi 0,1 s, nửa quãng xong trong 0,25 s. Bezier ước lượng (0.12, 0.8, 0.2, 1), hoặc easeOutExpo. Không đổi scale (y 244–542 cố định). Bậc 10 fps.
   - **Sóng đỏ nở từ đỉnh tháp.** Bề ngang 86 → 158 → 250 px trong 9,9–11,0 s, ease-out. Sau 11,0 đứng yên.
   - Energy 3–6 trong 9,9–11,2, giảm còn 1–2 ở cuối. Khớp với "lên rồi xuống".
   - Camera đứng yên.
7. **Chuyển cảnh:** vào bằng cắt cứng từ "Films". Ra bằng cắt cứng sang footage lính (11,97; energy 32).
8. **Remotion:**
   - Tháp: `x = interpolate(q(frame), [0, 2*fps], [0.36*W, 0], {easing: Easing.bezier(.12,.8,.2,1)})`, với `q = f => Math.floor(f/6)*6`.
   - Sóng: SVG 2 nêm × 5 cung; `scale = interpolate(q(f), [0, 1.1*fps], [0.3, 1], easeOut)`, `transformOrigin` đặt ở đỉnh tháp.
   - Chữ: mỗi từ một `opacity` riêng, so le 0,2–0,3 s, mỗi từ dài 0,4 s.
   - Nền: 2 lớp ảnh; lớp bản vẽ có `filter: blur(8px→0)` và `opacity 0→0.35` trong 10,6–11,4 s.
   - Tài sản: SVG/PNG tháp lưới (nét vẽ tay), ảnh bản vẽ sáng chế (scan), font serif italic.

---

## Shot 18 (11,97–13,57 s). Footage tư liệu tô màu: lính đội mũ sắt, mặc áo phao

1. **Trên màn hình:** video tư liệu full khung (đã tô màu), 2 người lính. Người chính ở trái-giữa, mũ chiếm y 0–30 %.
2. **Màu:** nền tối #0A0A0E; da và áo phao hồng-be #B1AAAC, #A99D9D; mũ #3E3235 và tím than. Bão hòa thấp (0,24).
3. **Chữ:** không có.
4. **Bố cục:** cắt cận nửa người, khung dọc full-bleed.
5. **Texture:** halftone chấm rất rõ (thấy ở frame giữa), scanline, lệch màu, hơi mờ do phóng lớn.
6. **Chuyển động:** chuyển động có sẵn trong footage (người cử động nhẹ). Energy 4–14, có đỉnh 32 ở cú cắt. Không thấy camera số di chuyển rõ (khung 12,07 / 12,77 / 13,47 gần như cùng bố cục). Footage chạy mượt, không bị bậc 10 fps.
7. **Chuyển cảnh:** cắt cứng vào và ra (13,57; energy 33).
8. **Remotion:** `<OffthreadVideo>` hoặc `<Video>` full khung, `objectFit: cover`. Overlay halftone (`radial-gradient` chấm khoảng 4 px, blend `multiply`, opacity khoảng 0,35), scanline và lệch màu. Tài sản: clip tư liệu tô màu.

---

## Shot 19 (13,57–14,97 s). Ngư lôi trên nền trời xanh, vòng sóng radar, dải giấy "jamming torpedoes"

1. **Trên màn hình**, có các lớp:
   - (a) gradient xanh trời, sáng dần xuống dưới;
   - (b) vệt sáng dọc tím-hồng mảnh (light leak) ở x khoảng 20 % và 60 %;
   - (c) ngư lôi kim loại đen, dựng đứng ở x 50 %;
   - (d) các vòng tròn đồng tâm trắng, tâm ở đỉnh-giữa khung (trên mép trên);
   - (e) mẩu giấy xé trắng mép răng cưa, trên đó có chữ "jamming torpedoes", y khoảng 37–40 %, rộng khoảng 40 % khung.
2. **Màu:**
   - Trời: #1F537A ở trên, #488BBD ở dưới, #3D73A2 ở giữa.
   - Vòng sóng trắng ước lượng #E6EEF3, nét khoảng 0,4 % khung.
   - Giấy ước lượng #E8E8E4; chữ #15151A.
   - Ngư lôi lúc đầu đen-xám, từ khoảng 14,47 chuyển sang đỏ (ước lượng #8C1A1A–#C02020).
3. **Chữ:**
   - Serif italic, viết thường, cao khoảng 3 % khung, căn giữa trên dải giấy.
   - **Cách vào:** mẩu giấy bung ra từ một mảnh nhỏ ở bên trái (13,97) và kéo dài sang phải (14,07–14,27). Chữ hiện theo từng ký tự, so le ngẫu nhiên: ở 14,27 các chữ có độ mờ khác nhau, "amming torpedoe" còn thiếu ký tự. Đủ chữ vào khoảng 14,47, tức khoảng 0,5 s.
   - **Cách ra:** cắt cứng.
4. **Bố cục:** trục dọc ở giữa. Nhãn đặt chồng ngang lên thân ngư lôi, ngay dưới mũi, giống một mảnh giấy dán đè.
5. **Texture:** mép giấy xé có bóng mờ nhẹ, scanline, lệch màu, hạt halftone trên nền xanh.
6. **Chuyển động:**
   - **Ngư lôi bay lên từ đáy khung.** 13,67 mũi ở y khoảng 50 %; 13,77 khoảng 39 %; 13,87 khoảng 33 %; 13,97 khoảng 31 %, rồi gần như đứng. Quãng khoảng 30–50 % chiều cao trong 0,3 s, ease-out gắt.
   - Vòng sóng nở ra từ khoảng 14,17 và lan dần xuống dưới (14,27 có 4 vòng; 14,87 có khoảng 8 vòng, vòng trong cùng hiện ở đỉnh). Kiểu ripple liên tục.
   - **Ngư lôi đỏ lên rồi xoay và rơi:** khoảng 14,67 nghiêng 15°, 14,77 khoảng 35°, 14,87 khoảng 50° và tụt xuống, 14,97 khoảng 65° ở góc dưới-phải. Đây là ease-in (tăng tốc ra), khớp shape "dồn về cuối" và energy tăng 6 → 12 → 33.
   - Bậc 10 fps.
7. **Chuyển cảnh:** cắt cứng vào từ footage lính; cắt cứng ra sang tháp phóng cận (14,97).
8. **Remotion:**
   - Nền: `linear-gradient(#1F537A, #488BBD)`.
   - Ngư lôi: PNG cắt nền; `y = interpolate(q(f), [0, .3*fps], [H*.6, 0], easeOutCubic)`. Lúc ra: `rotate = interpolate(q(f), [t0, t0+.4*fps], [0, 65], Easing.in(Easing.cubic))` kèm `y` rơi xuống. Đổi màu bằng filter hoặc chồng một lớp đỏ `mix-blend: color`.
   - Vòng sóng: SVG gồm N `circle`, `r = r0 + k*(frame - delay_i)`, stroke trắng.
   - Dải giấy: PNG giấy xé, `scaleX 0→1` có `transformOrigin` bên trái trong 0,3 s; từng ký tự một `opacity` với delay ngẫu nhiên theo seed (0–0,4 s).
   - Tài sản: PNG ngư lôi, PNG giấy xé, PNG light leak dọc.

---

## Cụm B: shot 20 + 21 (14,97–16,77 s). Tháp trên tờ giấy, camera kéo lùi, giấy vo lại rơi vào thùng rác xanh

**Gộp:** cú cắt ở 15,27 do script nhận nhầm. Dải cut_20 (15,07 → 15,53) cho thấy cùng một cú kéo lùi liên tục.

1. **Trên màn hình:**
   - 14,97–15,03: cận cảnh tháp và sóng đỏ (lặp lại hình ở shot 17, phóng khoảng 2x) trên giấy trắng.
   - Từ 15,07 lộ ra đó là tờ giấy nhàu đặt trên miệng một thùng rác xanh lá, giữa lối đi của một phòng họp B&W (người ngồi bàn hai bên, bục ở cuối).
   - 15,47: giấy co lại thành nắm nhỏ trên miệng thùng. 16,02: mẩu giấy nằm trước thân thùng. 16,6–16,77: chỉ còn một mẩu nhỏ ở miệng thùng.
   - Thùng ở x khoảng 52 %, y 33–72 % (16,77).
2. **Màu:** phòng #17191A–#272627, cửa sổ trắng cháy; thùng xanh #095C2C–#175732 (màu bão hòa duy nhất, phần còn lại khử màu); giấy trắng #E0E0E0; sóng đỏ như shot 17.
3. **Chữ:** không có.
4. **Bố cục:** điểm tụ ở giữa (lối đi hội tụ về bục). Vật chính (thùng) đặt đúng trục giữa.
5. **Texture:** giấy nhàu có nếp gấp và viền sáng, halftone trên thùng, hạt phim, scanline, lệch màu. Thùng có bóng đổ mềm xuống sàn.
6. **Chuyển động:**
   - **Kéo lùi nhanh:** 14,97 → 15,27, tháp từ đầy khung còn khoảng 50 %. Energy 27–33 (đỉnh 33 ở 14,9, 28 ở 15,2).
   - **Giấy vo lại:** 15,40 → 15,47, mất khoảng 0,1 s, gần như cắt bước. Lượng giấy trắng đo được 5662 → 5097 → 46 px (mất hẳn ở 15,57).
   - **Thu nhỏ chậm liên tục:** bề ngang thùng 216 px (15,57) → 192 (15,87) → 172 (16,17) → 161 (16,47) → 156 (16,77). Scale 1 → 0,73 trong 1,2 s, ease-out.
   - Energy giảm dần 16 → 0,7, khớp "bùng đầu rồi lắng".
7. **Chuyển cảnh:** vào bằng **match-cut theo hình** (cùng hình tháp với shot 17, nay ở trên giấy). Ra bằng cắt cứng sang nền xám "1940" (16,77; energy 29).
8. **Remotion:**
   - Một container `scale` gồm ảnh nền phòng họp (B&W), PNG thùng xanh, PNG giấy có tháp.
   - `scale = interpolate(f, [0, .3*fps, 1.8*fps], [2.2, 1, .73], {easing: easeOut})`.
   - Giấy: thay bằng PNG nắm giấy vo ở khung 15,47 (thay sprite, không nội suy).
   - Ảnh nền: `filter: grayscale(1) contrast(1.1)`; thùng giữ màu.
   - Tài sản: ảnh phòng họp, PNG thùng, PNG giấy phẳng có tháp, PNG giấy vo.

---

## Cụm C: shot 22 + 23 + 24 (16,77–17,87 s). Bộ đếm năm cuộn dọc 1940 → 1990

**Gộp:** cú cắt ở 17,17 và 17,50 do script nhận nhầm. Chỉ có một cảnh số năm cuộn liên tục; energy trong đoạn 0,1–0,3.

1. **Trên màn hình:** số năm ở tâm (x 50 %, y khoảng 48–50 %) trên nền xám. Khi đang cuộn thì thấy 2 số chồng dọc, cách nhau khoảng 42 px trên 720, tức **5,8 % chiều cao**.
2. **Màu:** nền #C1C1C1; số #15151A, mờ dần về xám ở mép trên/dưới.
3. **Chữ:** serif italic, chữ số kiểu old-style (có phần thò xuống). Cao khoảng 25 px trên 720, tức 3,5 %. Căn giữa.
4. **Bố cục:** một cột hẹp ở tâm, rộng khoảng 13 % khung. Có mask mờ trên/dưới (số ở rìa mờ và bị cắt).
5. **Texture:** nhòe chuyển động dọc khi cuộn, scanline, lệch màu.
6. **Chuyển động (bậc 0,1 s):**

   | Mốc | Trên màn hình |
   |---|---|
   | 16,80–16,97 | 1940 đứng yên |
   | 17,00 | 1940 / 1945 |
   | 17,10–17,17 | 1945 |
   | 17,20 | 1950 / 1955 |
   | 17,30 | 1965 / 1970 |
   | 17,40 | 1975 / 1980 |
   | 17,50 | 1980 / 1985 |
   | 17,60 | 1985 |
   | 17,70 | 1985 / 1990 |
   | 17,80–17,87 | 1990 (dừng) |

   - Cuộn lên trên. Nhanh nhất ở giữa (nhảy khoảng 15 năm, tức 3 ô, trong 0,1 s), chậm ở 2 đầu: ease-in-out, bezier ước lượng (0.6, 0, 0.4, 1), tổng khoảng 0,9 s.
   - Mỗi ô 5 năm; 1940 → 1990 là 10 ô, tức khoảng 58 % chiều cao khung.
7. **Chuyển cảnh:** vào bằng cắt cứng từ thùng rác. Ra bằng cắt cứng sang bảng đen (17,90).
8. **Remotion:**
   - Một cột `years = [1940, 1945, …, 1990]`, khoảng cách dòng `0.058*H`.
   - `offset = interpolate(q(f), [0.2*fps, 1.0*fps], [0, 10], {easing: Easing.bezier(.6,0,.4,1)})`, `translateY = -offset * pitch`.
   - Mask: `maskImage: linear-gradient(transparent, #000 35%, #000 65%, transparent)`.
   - Nhòe theo tốc độ: `filter: blur(|v| * k px)` theo trục Y (hoặc dùng `<CameraMotionBlur>`).

---

## Shot 25 (17,87–18,87 s). Bảng đen khung gỗ có bản vẽ sáng chế bằng phấn, zoom vào

1. **Trên màn hình:** tường be (khoảng 100 % khung). Bảng đen khung gỗ hình chữ nhật ngang ở giữa (x 6–95 %, y 30–65 % lúc cuối), trên bảng là bản vẽ sáng chế (Fig. 4/5/6, chữ ký tay) bằng nét phấn trắng.
2. **Màu:** tường #C0BAB2–#C2BAB5; bảng #3E4245; gỗ nâu ước lượng #6B4A2E; phấn #E8E8E8.
3. **Chữ:** chỉ có chữ viết tay trong ảnh (thuộc bản vẽ), không có chữ đồ họa.
4. **Bố cục:** vật đặt chính giữa, tường trống trên/dưới khoảng 30 %.
5. **Texture:** vết bẩn trên tường, phấn nhòe, gỗ cũ, halftone, scanline, lệch màu. Bảng có bóng đổ nhẹ lên tường (mép tối).
6. **Chuyển động:** bảng **phóng to**, bề ngang 269 → 298 → 317 → 330 → 340 → 348 → 354 → 358 → 362 → 364 px (17,93 → 18,87). Scale 1 → 1,35 trong khoảng 0,95 s, ease-out (bezier ước lượng (0.2, 0.7, 0.3, 1)). Tâm giữ ở x 50 %, y khoảng 48 %. Bậc 10 fps. Energy 13 → 1, khớp đo.
7. **Chuyển cảnh:** cắt cứng vào và ra (18,87 → "Became"; energy 18,6).
8. **Remotion:** `<Img>` bảng đen trên nền tường; `scale = interpolate(q(f), [0, .95*fps], [1, 1.35], {easing: Easing.bezier(.2,.7,.3,1)})`. Tài sản: ảnh bảng đen + bản vẽ (có thể ghép bản scan sáng chế đảo màu lên texture bảng), texture tường.

---

## Shot 26 (18,87–19,17 s). Chữ từng từ: "Became" (rồi "the", "Foundation" ở shot sau)

Giống cụm A:
- Nền #C1C1C1, chữ serif italic ở tâm (y 49,9 %).
- "Became": bbox 75 px (18,90–18,97) → 89 px (19,00–19,07), scale 0,84 → 1, bậc 0,1 s, dài 0,2 s.
- 19,10 đổi sang "the" (22 px → 31 px). Cú cắt script đặt ở 19,17 lệch 1–2 khung so với lúc đổi từ (19,10).
- Shot sau (ngoài phần của tôi) là "Foundation", phóng tương tự.
- Dựng Remotion: dùng lại component của cụm A.

---

## Mẫu lặp lại

1. **"Một từ ở tâm trên nền xám"** (shot 14–16, 26; cụm C là biến thể số): nền #C1C1C1, serif italic đen cao khoảng 4 % khung, đặt ở tâm. Mỗi từ là một cắt cứng; từ mới vào ở scale 0,67–0,84 rồi ease-out về 1 trong 0,2–0,4 s. Đây là "khung đệm" xen giữa các cảnh hình, đọc theo lời thoại.
2. **Hoạt hình bậc 10 fps** (giữ 3 khung ở 30 fps) cho mọi lớp đồ họa, tạo cảm giác stop-motion/cắt dán. Ở 60 fps thì giữ 6 khung.
3. **Ease-out gắt khi vật vào** (tháp trượt, ngư lôi bay lên, bảng zoom, thùng thu nhỏ): hơn nửa quãng xong trong 15–25 % thời lượng, rồi trôi chậm tới hết shot. Các shot hầu như không có pha "giữ yên".
4. **Ease-in khi vật ra** (ngư lôi xoay và rơi; cuộn năm dùng in-out).
5. **Lớp phủ cố định cả video:** scanline ngang + lệch màu RGB + halftone/hạt trên ảnh + vignette nhẹ. Đây là chữ ký thị giác, cần đặt thành một `<Overlay>` trên cùng.
6. **Bảng màu:** xám trung tính chiếm phần lớn, cộng **một màu nhấn bão hòa mỗi cảnh** (đỏ sóng #D9676C, xanh trời #3D73A2, thùng xanh lá #175732, ngư lôi đỏ). Phần còn lại khử màu hoặc B&W.
7. **Cắt dán/ghép tư liệu:** tháp vẽ tay, bản vẽ sáng chế, giấy xé có nhãn, giấy nhàu, ảnh phòng họp B&W. Nhãn chữ đặt trên mẩu giấy xé, chồng lên vật.
8. **Match-cut theo hình:** tháp ở shot 17 xuất hiện lại trên tờ giấy ở shot 20.
9. **Chuyển cảnh:** 100 % là cắt cứng, không có crossfade giữa các shot. Crossfade/rack focus chỉ dùng trong một shot cho lớp nền.

## Nhịp

- Cắt thật trong đoạn này: 8,27 · 9,90 · 11,97 · 13,57 · 14,97 · 16,77 · 17,90 · 18,87. Tức 8 cú cắt hình trong 10,9 s, mỗi shot thật dài 1,0–2,1 s. Bên trong các khung chữ, từ đổi mỗi 0,2–0,57 s (các cắt "giả" ở 8,67 · 9,30 · 17,17 · 17,50 · 19,10).
- Shot đồ họa dài (tháp 2,1 s; ngư lôi 1,4 s; thùng 1,8 s) xen với khung chữ ngắn (0,2–0,6 s/từ). Nhịp kiểu dài, ngắn ngắn ngắn, dài.
- Energy: đỉnh 29–50 đúng ở mỗi cú cắt cảnh. Trong shot đồ họa energy 3–8 rồi tắt dần; khung chữ gần 0.
- Lưới thời gian đồ họa là 0,1 s, nên mọi mốc đổi từ và đổi bước đều rơi vào bội số 0,1 s (8,40 · 8,70 · 8,90 · 9,30 · 10,20 · 10,40 · 10,60 · 10,90 …).
