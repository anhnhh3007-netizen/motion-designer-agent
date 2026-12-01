# vox-09 · Agent 1 · Shot 1–13 (0–8,27 s)

Nguồn: video dọc 720x1280, 30 fps. Số đo vị trí theo % khung (x từ trái, y từ trên). Màu đo bằng lấy mẫu pixel trên `frames/shot_NN_mid.png` (1280x2276); mọi khung đã có lớp scanline và quang sai màu nên hex là giá trị sau xử lý. Số khung quy đổi: 1 khung@30 fps = 2 khung@60 fps.

## Gộp/sửa ranh giới shot (theo dải cut)

| Cảnh thật | Thời gian | Shot script | Lý do gộp |
|---|---|---|---|
| A. "EVERYONE" trên nền đen | 0–0,63 | 1 + 2 | Shot 1 chỉ là 2 khung đen (#060606) trước khi chữ "E" hiện ở 0,07 s |
| B. Cô gái thảm đỏ, "her beauty" | 0,67–~1,55 | 3 + 4 + nửa đầu 5 | 1,07 s là cú **nhảy phóng** (cùng ảnh, ~2x, có nhoè) chứ không phải cảnh mới; mốc 1,33 s là lúc nét lại, không có cắt |
| C. Đám đông, "almost no one realize" | ~1,57–3,03 | nửa sau 5 + 6 | Cắt thật nằm giữa 1,53 và 1,60 s (không ở 1,33 hay 1,87). 1,87 s chỉ là camera đang lia |
| D. Giấy bản vẽ sáng chế, gõ chữ | 3,07–4,63 | 7 + 8 | Cùng nền; ở ~3,83 s có một cú nhảy phóng (jump zoom) cứng |
| E. Router, "BEHIND YOUR WI-FI." | 4,67–5,63 | 9 + 10 | 4,97 s là router đang trồi lên/đĩa teal mở ra, cùng cảnh |
| F. Phim tư liệu màu WW2, "During WW2" | 5,67–6,93 | 11 + 12 | 6,17 s là chuyển động trong footage, chữ vẫn đang gõ tiếp |
| G. Phim đen trắng người phụ nữ | 6,97–8,23 | 13 | Cảnh riêng, không chữ |

Như vậy 13 shot của script = **7 cảnh thật**, trung bình ~1,2 s/cảnh. Bên trong mỗi cảnh luôn có một sự kiện phụ (nhảy phóng, chữ hiện từng từ, đĩa sáng mở) nên script đếm thành nhiều shot.

---

## Cảnh A · Shot 1–2 · 0,00–0,63 s · "EVERYONE"

1. **Phần tử**
   - Nền: đen gần tuyệt đối, phủ toàn khung (lớp 0). Có lưới ô vuông mờ (kiểu giấy kẻ ô, ô ~8–9% chiều rộng), vết xước và bụi bay chéo, một vệt sáng xanh tím chéo mảnh ở khoảng x 30–40%, y 30–40% (lớp 1, texture).
   - Chữ "EVERYONE": tâm x ≈ 50%, y ≈ 50%; khi đủ chữ rộng ≈ 35% khung (x 29–71%), cao chữ hoa ≈ 3,1% chiều cao (lớp 2).
2. **Màu**: nền #090909 (khoảng #050505–#121212); chữ #C9CBCD; viền quang sai xanh #5182C2 bên trái / cam nâu bên phải.
3. **Chữ**: grotesk không chân, **Bold**, VIẾT HOA, chữ khít (tracking hơi âm), căn giữa. **Cách vào**: hiện từng ký tự, mỗi ký tự ~1,5–2 khung@30 (8 ký tự trong 0,07→0,47 s ≈ 0,05 s/ký tự). Ký tự mới xuất hiện **lệch xuống ~0,6 chiều cao chữ hoa** (giống chỉ số dưới: "EVER<sub>Y</sub>", "EVERYO<sub>N</sub>", "EVERYON<sub>E</sub>") rồi 1 khung sau nhảy lên đường chân chữ. Mép trái của từ lùi từ x ≈ 33% (chỉ có "E") về 28–29% (đủ từ). Cỡ chữ đo được lớn dần nhẹ (chữ hoa ~2,3% → ~3,1%) trong lúc gõ. **Cách ra**: 0,53–0,60 s cả từ nhoè (gaussian ~4–6 px trên 720 rộng) rồi cắt cứng.
4. **Bố cục**: một dòng duy nhất ở tâm khung, không nhãn phụ.
5. **Texture**: hạt phim + bụi xước chuyển động (energy 0,3–1,0 khi chỉ có chữ), lưới ô mờ, scanline ngang toàn khung (xem "Mẫu lặp lại"), quang sai màu ở cạnh chữ.
6. **Chuyển động**: chỉ có chữ; camera đứng yên. energy_10hz 0,0–0,5 s = 0,3–1,0 (rất thấp) → cảnh gần như tĩnh, nhịp do chữ gõ tạo ra.
7. **Vào/ra**: vào từ 2 khung đen; ra bằng "nhoè rồi cắt" (2 khung blur trước cắt), đỉnh energy 33,1 ở 0,6 s.
8. **Remotion**: `<AbsoluteFill style={{background:'#090909'}}>` + lớp ảnh texture lưới/bụi (`grid_dust.png`, opacity 0,25, dịch ngẫu nhiên 1–2 px mỗi 2 khung). Chữ: tách ký tự, ký tự i hiện ở `f >= start + i*3` (60 fps ≈ 0,05 s); khung đầu tiên của ký tự: `translateY(0.6em)`, `scale(0.85)`, `opacity 0.7`; từ khung thứ 2: `translateY(0)`. Font: Helvetica Neue Bold / Inter Bold 700, `letterSpacing:'-0.02em'`, cỡ chữ hoa ≈ 3,1% chiều cao khung (≈ 33 px khi cao 1080, font-size ≈ 46 px). Ra: `filter: blur(interpolate(f,[end-4,end],[0,6]))px`. Quang sai: 2 bản sao chữ `mix-blend-mode: screen` màu #2F6BFF lệch −2 px và #FF5A2A lệch +2 px, opacity 0,5.

## Cảnh B · Shot 3–4 (+ đầu shot 5) · 0,67–1,55 s · cô gái thảm đỏ, "her beauty"

1. **Phần tử**
   - Nền xám nhạt phẳng, phủ khung (lớp 0).
   - Thảm đỏ hình thang phối cảnh từ đáy khung (x 5–100% ở đáy, hẹp dần lên y ≈ 68%) (lớp 1).
   - Cột chắn vàng + dây nhung đỏ hai bên, hàng cột lùi xa vào tâm (y 47–90%) (lớp 2).
   - Ảnh cắt nền (cut-out) người phụ nữ váy caro đen trắng, đứng giữa thảm: x ≈ 33–93%, y ≈ 21–90% khung (lớp 3). Ảnh đen trắng trên đạo cụ màu (thảm đỏ, cột vàng) = collage.
   - Nhãn "her beauty" x 33–53%, y ≈ 23–26%, kèm mũi tên vẽ tay cong từ cằm cô gái (x ≈ 58%, y ≈ 30%) lên đến dưới chữ (x ≈ 48%, y ≈ 27%), đầu mũi tên ở phía chữ (lớp 4).
2. **Màu**: nền #BFBFC0 (#B4B2B0–#C5D0D0); thảm #410807 (#300906–#580A06); cột vàng #863D05 / sáng #CDB782; chữ nhãn và mũi tên gần đen #2D291C; váy caro xám #B0AEB3/#1A1A1A.
3. **Chữ**: serif tương phản cao (kiểu Didone), *nghiêng*, chữ thường, chữ khít, cao ~2,6% khung, màu gần đen. Đã có sẵn khi cắt vào (không thấy animation vào); ra cùng cảnh (nhoè).
4. **Bố cục**: chủ thể lệch phải một chút; nhãn đặt ở khoảng trống bên trái đầu chủ thể, nối bằng mũi tên tay — kiểu chú thích tạp chí.
5. **Texture**: halftone chấm chéo rõ trên ảnh người (chu kỳ ~1% chiều rộng), scanline ngang, quang sai màu ở viền ảnh cắt (cam/xanh), viền ảnh cắt hơi mềm, không bóng đổ.
6. **Chuyển động**: 0,67–1,00 s tĩnh. 1,00 s ảnh bắt đầu nhoè; 1,07 s **nhảy phóng ~2x** (đầu cô gái từ rộng ~8% khung → ~18%), tâm phóng gần mặt/ngực (x ≈ 60%, y ≈ 30%); ảnh vẫn nhoè mạnh rồi **lấy nét lại** trong 1,07→1,27 s (~6 khung@30), ease-out. 1,27–1,40 s tĩnh; 1,47 s nhoè lại để cắt. Nhãn + mũi tên phóng cùng ảnh (cùng một lớp). energy: 0,7 s = 19,4; 0,8–0,9 = 12,3 / 9,2; 1,0 = 17,8 (cú phóng); 1,1–1,4 = 7–9.
7. **Vào/ra**: vào bằng cắt cứng từ cảnh A (đã nhoè). Ra bằng "nhoè ~2 khung → cắt → cảnh C hiện ra cũng đang nhoè rồi nét lại" (blur cut), đỉnh energy 18,3 ở 1,5 s.
8. **Remotion**: một `<div>` chứa toàn bộ collage (nền, thảm, cột, người, nhãn) để phóng chung. `scale = f < t1 ? 1 : 2.0` (nhảy, không nội suy), `transformOrigin:'60% 30%'`; `blur = f<t1 ? interpolate(f,[t1-4,t1],[0,8]) : interpolate(f,[t1,t1+12],[10,0],{easing:Easing.bezier(0.16,1,0.3,1)})`. Tài sản: PNG người đã tách nền (ảnh đen trắng), PNG thảm đỏ, PNG cột chắn + dây, SVG mũi tên vẽ tay. Font nhãn: Playfair Display Italic / Instrument Serif Italic, `letterSpacing:'-0.03em'`.

## Cảnh C · nửa sau shot 5 + shot 6 · ~1,57–3,03 s · đám đông, "almost no one realize"

1. **Phần tử**
   - Nền xám nhạt phẳng (lớp 0).
   - Ảnh cắt nền đám đông đàn ông đen trắng quay lưng, dải ngang y ≈ 44–78%, rộng hơn khung (lớp 1), có bóng đổ mềm dưới chân (dải tối mờ ở y ≈ 77–79%).
   - Một nhân vật nhỏ **có màu** (áo kẻ sọc đỏ trắng, tóc đen búi) đứng cao trên đám đông, x ≈ 55–62%, y ≈ 39–46% (lớp 2) — điểm nhấn màu duy nhất.
   - Ba từ rời trên cùng một hàng y ≈ 36%: "almost" (x 28–41%), "no one" (x 52–65%), "realize" (x 76–88%) tại 2,97 s; khoảng cách giữa các từ ≈ 23% khung (lớp 3).
2. **Màu**: nền #C0C1C0; chữ xám đậm ~#4F3E4B (viền quang sai xanh #779DB6); đám đông xám đen; áo nhân vật nhấn #9B6E54 / #93676B (đỏ hồng phai).
3. **Chữ**: serif *nghiêng* tương phản cao, chữ thường, khít, cao ~2,2% khung, xám đậm. **Vào**: từng từ hiện bằng **nhoè → nét** (blur-in ~3–5 khung@30, không dịch chuyển): "almost" và "no one" hiện mờ nhoè ở 1,60 s, nét ở ~1,77 s; "realize" đã có ở 2,47 s. Ra: cắt cứng cùng cảnh.
4. **Bố cục**: hàng chữ kiểu "caption ngang" chạy song song với dải đám đông, nhân vật nhấn nằm ngay dưới từ giữa ("no one") ở cuối cảnh.
5. **Texture**: halftone trên đám đông, scanline, quang sai màu, nhoè độ sâu nhẹ ở hai rìa trái/phải đám đông.
6. **Chuyển động**: **camera lia sang phải** (cả chữ và đám đông cùng trôi sang trái — chung một lớp): "almost" x 67% (1,97 s) → 34% (2,47 s) → 26% (2,97 s) ⇒ quãng ≈ 41% khung trong ~1,0 s, 80% quãng đường trong nửa giây đầu ⇒ ease-out (bezier ≈ 0.2,0.8,0.3,1). Kèm phóng nhẹ (người to dần ~10–15%). energy 1,6–2,9 s = 2,1–9,4, giảm dần cuối cảnh. Đoạn 1,60→1,67 s có nhoè-vào (đám đông + chữ nhoè rồi nét).
7. **Vào/ra**: vào bằng blur cut từ B. Ra: cắt cứng ở 3,03–3,07 s sang giấy (đỉnh energy 33,0 ở 3,0 s), không nhoè ở phía C.
8. **Remotion**: một "canvas rộng" ~180% chiều rộng khung chứa đám đông + nhân vật + 3 từ; `translateX = interpolate(f,[a,a+60],[0,-41],{easing:Easing.bezier(0.2,0.8,0.3,1)})%`, `scale` 1→1,12 tuyến tính. Mỗi từ: `blur interpolate(f,[s,s+8],[8,0])`, `opacity [0.4,1]`, so le ~0,4–0,8 s giữa các từ (khớp lời). Tài sản: PNG đám đông tách nền (đen trắng), PNG nhân vật nhỏ có màu, bóng đổ bằng `radial-gradient` ellipse rgba(0,0,0,.35).

## Cảnh D · Shot 7–8 · 3,07–4,63 s · giấy bản vẽ, gõ "SHE HELPED CREATE THE TECHNOLOGY"

1. **Phần tử**
   - Nền: bản vẽ sáng chế cũ (nét chì mảnh, số chú thích 37/39/47/57/100–104, vùng gạch chéo, chữ ký viết tay) trên giấy be, phủ toàn khung, rất nhạt (lớp 0).
   - Dòng chữ gõ tay + con trỏ "|" ở y ≈ 50% (lớp 1).
   - Sau cú phóng (~3,83 s): hộp **chọn văn bản kiểu iOS** — khối nền xanh mờ x ≈ 28–63%, y ≈ 47–52%, hai tay nắm xanh: thanh dọc + chấm tròn ở **trên-trái** (đầu vùng chọn) và **dưới-phải** (cuối vùng chọn), chấm Ø ≈ 3,5% chiều rộng (lớp 2).
2. **Màu**: giấy #B9B1A1 (#AEA096–#C1C2B4); nét bản vẽ xám nâu nhạt (độ tương phản rất thấp so với giấy); chữ gần đen (~#1C1A18, viền quang sai đỏ #371A16); hộp chọn #7D979C (xanh ≈ 35% đè lên giấy); tay nắm #127CB9.
3. **Chữ**: grotesk không chân **Bold**, VIẾT HOA, khít. Trước phóng: cao chữ hoa ~1,9% khung; sau phóng ~3,1%. **Vào**: gõ từng ký tự với con trỏ dọc, ~2 khung@30 mỗi ký tự, có ngắt giữa các từ ("SHE" 3,20 → "SHE HE" 3,27 → "SHE HELP" 3,40 → "SHE HELPED " 3,47–3,53 → "SHE HELPED CRE" 3,60 → "SHE HELPED CREAT" 3,73 → "...CREATE T" 3,80). Mép chữ đo được: "SHE|" x 49–56% (3,20), "SHE HELP|" 33–51% (3,40), "SHE HELPED CRE|" 25–56% (3,60), "...CREATE T|" 21–59% (3,80) → dòng mở rộng về hai phía, mép trái lùi nhiều hơn. Sau phóng, "TE" → "TECHNOLOGY" được gõ **bên trong hộp chọn** (hộp có sẵn bề rộng trước, chữ lấp dần), hoàn tất ~4,47 s. **Ra**: 4,57–4,60 s chữ và nền nhoè ngang (motion blur), dòng dịch trái ~3–4% khung trong 1 khung, rồi cắt.
4. **Bố cục**: dòng chữ đơn ở giữa chiều cao; sau phóng phần đầu câu tràn ra mép trái (cắt mất "CRE" của "CREATE"), con trỏ ở x ≈ 40%.
5. **Texture**: giấy cũ, scanline ngang rõ (biên độ ±5% độ sáng), quang sai màu ở chữ.
6. **Chuyển động**: 3,07–3,80 s camera đứng yên (energy 0,1–0,2 — thấp nhất video). Giữa 3,80 và 3,87 s **nhảy phóng cứng** không có khung trung gian: nền giấy to ~2,5x (số "39" cao ~1,8% → ~4,7%), chữ to ~1,6x (1,9% → 3,1%) ⇒ chữ và giấy phóng khác tỷ lệ (hai lớp riêng). energy 3,8 s = 6,0; 3,9–4,5 s = 1,0–3,7 (trôi chậm). Lối ra: whip ngang trái 1 khung (energy 49,7 ở 4,6 s gồm cả cú cắt sang đen).
7. **Vào/ra**: vào cắt cứng từ C (3,07 s, ngay khung đầu chỉ có con trỏ). Ra: motion blur ngang 1–2 khung → cắt sang khung đen của cảnh E.
8. **Remotion**: nền `<Img src="patent.png">` opacity 0,35 trên `#B9B1A1`; lớp chữ riêng. Gõ: `text.slice(0, Math.floor((f-s)/4))` (4 khung@60 ≈ 2@30), con trỏ `width: 0.12em; background:#111` (không thấy nhấp nháy trong đoạn ngắn này). Jump zoom tại `tz`: `bgScale = f<tz?1:2.5`, `textScale = f<tz?1:1.6`, đặt `transformOrigin` sao cho con trỏ ở x ≈ 40%. Hộp chọn: `<div>` rộng cố định (≈ 35% khung), `background:'rgba(40,140,220,0.35)'`, hai tay nắm SVG (thanh 4 px + tròn Ø 3,5% W, #127CB9). Ra: `filter: blur(0) → url(#hblur)` (feGaussianBlur stdDeviation="12 0") + `translateX(-4%)` trong 2 khung@60. Tài sản: ảnh quét bản vẽ sáng chế (giấy be).

## Cảnh E · Shot 9–10 · 4,67–5,63 s · router, "BEHIND YOUR WI-FI."

1. **Phần tử**
   - Nền đen (lớp 0) + **đĩa/vầng sáng teal** hình elip lớn mở ra từ dưới lên (lớp 1): mép trên của vầng ở y ≈ 58% (4,90 s) → 33% (4,97) → 17% (5,10) → 9% (5,17) → ~7% (5,32); vẫn còn tối hơn ở mép trên và dưới khung (vignette).
   - Ảnh router trắng 4 ăng-ten (cut-out), tâm x 50%; ở 5,32 s ăng-ten từ y 42% đến thân 70%, rộng x 15–86% (lớp 2).
   - Dòng chữ "BEHIND YOUR WI-FI." x 16–84%, chữ hoa cao ≈ 2,9%, tâm y ≈ 38% (lớp 3), ngay trên đỉnh ăng-ten.
2. **Màu**: đen #040606; teal #031212 (#021111–#081313); đáy #060C0D; chữ #B9C8CA (viền quang sai xanh #194D82); router #C0BDBE.
3. **Chữ**: grotesk **Bold** VIẾT HOA, khít, căn giữa. **Vào**: từng từ blur-in + sáng dần (xám → trắng) ~3 khung@30: "BEHIND" 4,77 (nhoè) → nét ~4,87; "YOUR" 4,87 (mờ) → 4,97 nét; "WI-FI." 5,10 (mờ) → 5,17 nét. Từ hiện tại vị trí cuối cùng của nó trong dòng (dòng đã dàn sẵn, không căn lại). Ra: cắt cứng.
4. **Bố cục**: trục giữa dọc; chữ ở 1/3 trên, vật thể ở giữa-dưới, vầng sáng làm "sân khấu" sau vật.
5. **Texture**: hạt phim, scanline, quang sai mạnh ở cạnh trắng của router (viền cam/xanh), vignette tối.
6. **Chuyển động**:
   - Router **trồi lên từ dưới khung**: 4,67 s chỉ thấy đầu ăng-ten ở đáy; thân router y ≈ 90% (4,80) → 77% (4,87) → 75% (4,97) → 73% (5,03) → 70% (5,23) → 66% (5,32). Quãng ≈ 40% chiều cao trong ~0,2 s đầu rồi thêm ~10% trong 0,45 s ⇒ ease-out mạnh (bezier ≈ 0.12,0.9,0.25,1). energy 4,8 s = 14,7; 4,9 = 9,9; 5,0–5,5 = 5,7 → 1,9.
   - Cả nhóm (chữ + router) **thu nhỏ** từ ~1,4x về 1,0x: "BEHIND" rộng 37% (4,77) → 26% (5,23); router rộng ~100% → 72% → 67% (5,47). Chữ cũng trượt xuống nhẹ y 33% → 38%.
   - Vầng teal nở lên song song (đến ~5,2 s).
7. **Vào/ra**: vào từ cắt cứng sang khung đen có đầu ăng-ten (4,67 s). Ra: cắt cứng ở 5,63–5,67 s sang footage (energy 44,6 ở 5,6 s).
8. **Remotion**: `<AbsoluteFill style={{background:'#040606'}}>`; vầng sáng `radial-gradient(ellipse 120% 70% at 50% 100%, #0B2626 0%, #031212 55%, transparent 75%)` với `translateY = interpolate(f,[s+12,s+36],[60,0],{easing:Easing.out(Easing.cubic)})%`. Nhóm `<div>`: `translateY = interpolate(f,[s,s+12,s+48],[55,12,0])%`, `scale = interpolate(f,[s,s+48],[1.4,1],{easing:Easing.bezier(0.12,0.9,0.25,1)})`. Từng từ: `blur [8→0]`, `opacity [0.35→1]` trong 6 khung@60, so le ~0,1–0,23 s. Tài sản: PNG router tách nền. Font: Helvetica Neue Bold / Inter 700.

## Cảnh F · Shot 11–12 · 5,67–6,93 s · footage WW2 màu, "During WW2"

1. **Phần tử**
   - Footage tư liệu màu (đã tô màu): xe tải quân sự bên trái, đoàn lính đội mũ quay lưng chiếm nửa dưới, trời trống ~y 0–30% (lớp 0, video toàn khung).
   - Chữ "During WW2" tâm x ≈ 49%, y ≈ 49% (lớp 1), đè lên vùng xe tải/đồng cỏ.
2. **Màu**: trời #B1B3B7; footage ô-liu/nâu xám (độ bão hoà thấp); chữ trắng ngà ~#E0E6EA ở lõi (đo được sáng #B9CCD3 do lẫn nền), viền quang sai xanh/đỏ.
3. **Chữ**: serif tương phản cao *nghiêng*, chữ thường + số, cao ≈ 4% khung (lớn nhất trong nhóm serif), căn giữa. **Vào**: giống cảnh A — từng ký tự, ký tự mới hiện **thấp hơn ~0,5 chữ hoa, mờ hơn và hơi nhỏ** rồi lên chân chữ ("Du<sub>r</sub>" 5,97–6,03, "Durin<sub>g</sub>" 6,17–6,23, "During W <sub>W</sub>" 6,37–6,43), ~2–3 khung@30 mỗi ký tự; ký tự đầu "D" vào bằng nhoè → nét (5,80 → 5,87). "During" xong 6,30 s, "During WW2" xong ~6,5 s, giữ đến cắt. Ra: cắt cứng.
4. **Bố cục**: chữ ở tâm khung, không nền đỡ, dựa vào độ sáng tương phản với footage tối.
5. **Texture**: halftone rất rõ trên footage (chấm chéo), scanline, quang sai màu; footage hơi mềm.
6. **Chuyển động**: footage mở đầu **nhoè và phóng to** (5,67–5,73) rồi nét lại + lùi xa (5,80): ease-out ~4 khung@30; sau đó zoom-out chậm (~10–15% trong 0,8 s) cộng chuyển động thật của lính đang đi. Chữ đứng yên. energy 5,7–6,9 s = 11–25 (cao do footage sống + halftone lấp lánh).
7. **Vào/ra**: vào cắt cứng + nhoè-vào; ra cắt cứng sang cảnh G (6,93→6,97 s).
8. **Remotion**: `<OffthreadVideo>` footage, `style={{transform:`scale(${interpolate(f,[s,s+8,s+80],[1.25,1.08,1.0])})`, filter:`blur(${interpolate(f,[s,s+8],[6,0])}px)`}}` + lớp halftone (SVG pattern chấm, `mix-blend-mode:multiply`, opacity .35). Chữ: dùng lại component "rise-typing" của cảnh A với font serif nghiêng, bước 5 khung@60. Tài sản: clip tư liệu WW2 (màu), font serif nghiêng.

## Cảnh G · Shot 13 · 6,97–8,23 s · phim đen trắng người phụ nữ

1. **Phần tử**: footage điện ảnh đen trắng nửa người, phụ nữ váy quây trắng đính đá, vòng cổ, tay chống hông, rèm phía sau; phủ toàn khung (lớp 0). Không chữ, không đồ hoạ.
2. **Màu**: tối #1A1A1A; váy #B0AEB3; điểm sáng đá trang sức gần trắng. Hoàn toàn đơn sắc (sat ≈ 0,06).
3. **Chữ**: không có.
4. **Bố cục**: chủ thể giữa khung, mặt ở 1/3 trên (y ≈ 25–35%).
5. **Texture**: halftone chấm dày rõ nhất trong đoạn, scanline, quang sai ở chi tiết sáng.
6. **Chuyển động**: chỉ chuyển động có sẵn trong footage (nhân vật quay đầu từ nhìn phải sang nhìn trái rồi quay nghiêng). Không thấy pan/zoom đồ hoạ rõ rệt. energy 7,0–8,1 s = 9–31.
7. **Vào/ra**: vào cắt cứng; ra cắt cứng ở 8,23→8,27 s sang nền xám trống (#C1C1C1) của shot 14 (chữ "wasn't" hiện ở 8,40 s), energy 49,8 ở 8,2 s.
8. **Remotion**: `<OffthreadVideo>` + `filter: grayscale(1) contrast(1.1)` + cùng lớp halftone/scanline. Tài sản: clip phim cũ.

---

## Mẫu lặp lại

1. **Lớp "màn hình cũ" phủ toàn video** (thấy ở mọi cảnh 1–13):
   - Scanline ngang: chu kỳ đo được ≈ 9,5 px trên 2276 px cao (≈ 0,42% chiều cao → ~4,5 px khi cao 1080), biên độ ≈ ±5% độ sáng. Remotion: `repeating-linear-gradient(0deg, rgba(0,0,0,.06) 0 2px, rgba(255,255,255,.03) 2px 4.5px)` phủ trên cùng.
   - Quang sai màu (RGB split) ~0,3% chiều rộng ở mọi cạnh tương phản: xanh lam phía trái/trên, cam đỏ phía phải/dưới.
   - Halftone chấm chéo trên mọi ảnh chụp/footage (chu kỳ ~1% chiều rộng); đồ hoạ phẳng (nền, chữ) không bị halftone.
   - Hạt phim/bụi nhẹ, rõ nhất trên nền tối.
2. **Bảng màu hai cực + một nhấn**: nền tối gần đen (#090909, #040606) xen kẽ nền sáng xám lạnh (#BFBFC0–#C1C1C1) hoặc giấy be (#B9B1A1); ảnh gần như đơn sắc, chỉ một điểm màu bão hoà mỗi cảnh (thảm đỏ #410807, áo sọc đỏ, xanh chọn văn bản #127CB9, vầng teal #031212).
3. **Hai họ chữ cố định**: (a) grotesk Bold VIẾT HOA cho câu khẳng định/nhấn ("EVERYONE", "SHE HELPED…", "BEHIND YOUR WI-FI."); (b) serif Didone *nghiêng* chữ thường cho cụm từ dẫn/nhãn ("her beauty", "almost no one realize", "During WW2"). Chữ luôn một dòng, căn giữa hoặc theo vị trí vật, cỡ nhỏ (2–4% chiều cao).
4. **Ba kiểu chữ vào** (lặp lại): (i) gõ từng ký tự với ký tự mới lệch xuống rồi bật lên (A, F); (ii) gõ có con trỏ + hộp chọn kiểu iOS (D); (iii) từng từ nhoè → nét tại chỗ (C, E). Chữ không bao giờ trượt dài vào khung.
5. **Collage ảnh tách nền đen trắng trên nền phẳng**, có đạo cụ màu và chú thích viết tay + mũi tên vẽ tay (B), hoặc dải người có bóng đổ mềm (C).
6. **Camera**: hoặc đứng yên, hoặc một chuyển động ease-out duy nhất (lia ngang ~40% khung trong ~1 s; trồi lên + thu nhỏ 1,4→1,0), hoặc **jump zoom** cứng ~2–2,5x giữa cảnh (B, D).
7. **Chuyển cảnh**: ~100% là cắt cứng; thường kèm "blur cut" (nhoè 2 khung trước cắt và/hoặc nhoè-vào 2–4 khung sau cắt), một lần whip ngang có motion blur (D→E). Không có dissolve, wipe hay slide.

## Nhịp

- **Cắt thật** mỗi ~1,2 s (7 cảnh trong 8,27 s), nhưng **mỗi cảnh có thêm 1–3 "nhịp con"** cách nhau 0,2–0,5 s: ký tự/từ mới, jump zoom, đĩa sáng mở, vật trồi lên. Vì vậy script phát hiện 13 "shot" (≈ 0,64 s/shot) và mắt cảm nhận thay đổi gần như mỗi nửa giây.
- **Gõ chữ là đồng hồ nhịp**: 0,05–0,07 s/ký tự (cảnh A, D, F), 0,1–0,25 s/từ (C, E). Khi hình tĩnh (energy < 1 ở A, D) thì chính chữ gõ giữ nhịp.
- **Xen kẽ sáng/tối liên tục**: đen (A) → sáng (B, C) → be (D) → đen (E) → footage (F, G) → sáng (shot 14). Mỗi cú cắt đổi độ sáng trung bình mạnh (lum 10 → 136 → 155 → 172 → 20 → 92 → 87 → ~190), tạo cảm giác "chớp" mà không cần flash trắng.
- **Đỉnh energy_10hz** đánh dấu cắt: 0,6 (33,1) · 1,0 (17,8, jump zoom) · 1,5 (18,3) · 3,0 (33,0) · 3,8 (6,0, jump zoom) · 4,6 (49,7) · 5,6 (44,6) · 8,2 (49,8); giữa các đỉnh là đoạn rất tĩnh (0,1–2) hoặc footage sống (10–30).
- **Ngắt bằng nhoè**: thay vì fade, cảnh kết thúc bằng 2 khung nhoè rồi cắt → cú cắt êm nhưng vẫn nhanh.

Quy đổi 60 fps: bước ký tự 3–4 khung; blur-in từ 6–8 khung; blur-out trước cắt 4 khung; cảnh 60–90 khung; jump zoom = 0 khung chuyển tiếp.
