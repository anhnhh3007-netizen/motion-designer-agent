# vox-09 · Agent 3 · Shot 27–38 (19.17–32.00 s)

Nguồn: 720x1280, 30 fps. Ảnh frames/*.png là bản phóng 1280x2276. Mọi % theo khung dọc gốc (W = rộng, H = cao). Hex đo bằng trung bình vùng 7x7 px trên frames/shot_NN_mid.png; "ước" = ước bằng mắt. Thời lượng quy sang khung 60 fps (×2 so với gốc).

## Sửa ranh giới cắt (script nhận lệch hoặc nhầm)

| Script | Thực tế nhìn trong dải cut | Ghi chú |
|---|---|---|
| cut 19.167 (26→27) | đổi chữ "Became"→"the" ở **19.10** | script chậm 1 khung |
| cut 19.50 (27→28) | **không phải cắt**: "Foundation" giữ nguyên từ 19.30 đến 19.70 | 27+28 là cùng một từ |
| cut 19.833 (28→29) | "For" vào 19.77, khung trống 19.90, "Technologies" vào 19.97 | thực tế có 3 lần đổi |
| cut 26.50, 26.833 (33→34→35) | **không phải cắt**: cùng khung tranh + caption, chỉ thu nhỏ rất chậm | gộp 33+34+35 |
| cut 27.333 (35→36) | khung tranh còn đến 27.40, cảnh tai nghe vào **27.47** | script sớm 1–2 khung |

Sau khi gộp: **cụm A** (chữ từng từ, 19.10–20.57), **B** (vòng tròn + nhãn, 20.57–23.27), **C** (phim cũ 1, 23.27–24.27), **D** (phim cũ 2 → mờ dần, 24.27–25.27), **E** (khung tranh + caption, 25.27–27.43), **F** (footage + chữ "Editors", 27.43–28.17), **G** (icon Ae + con trỏ, 28.17–30.17), **H** (trang web mờ + ô tìm kiếm, 30.17–32.00).

---

## A. Shot 27–29 (gộp, 19.10–20.57): chữ từng từ trên nền xám scanline

Chuỗi từ (mỗi lần chỉ hiện một từ): "the" 19.10–19.27 · "Foundation" 19.30–19.73 · "For" 19.77–19.87 · khung trống 19.90–19.93 · "Technologies" 19.97–20.53.

1. **Trên màn hình**: một từ duy nhất ở tâm khung (x 50%, y 50%), lớp chữ nằm trên nền phẳng. Không có hình nào khác.
2. **Màu**: nền #BDC1C2 (giữa trên), góc dưới ấm hơn #BFBAB5 (palette shot #BDBEBD). Chữ tối #1E1520 (tím than gần đen). Viền màu: tách kênh đỏ/xanh dương ở mép chữ (chromatic aberration), lệch khoảng 1–2 px trên 720 (≈0,2% W).
3. **Chữ**: serif tương phản cao, nét nghiêng (italic), hơi hẹp, chữ sát nhau (tracking âm). Viết hoa chữ đầu ("Foundation", "For", "Technologies"), "the" viết thường. Đậm ở mức regular/medium. "Foundation" có bbox y 48,3–51,7% → **cao 3,4% H** gồm cả phần lên và phần xuống (chữ hoa ≈2,5% H); rộng x 33,9–65,9% (32% W). "Technologies" 33–67% W. Căn giữa.
   **Cách vào**: từ hiện ra ở cỡ nhỏ rồi bật lên cỡ đầy. "Foundation" ở 19.30 rộng ≈73% cỡ cuối, 19.37 đã đủ cỡ (≈2 khung gốc = 4 khung 60fps). "the" 19.10 nhỏ → 19.17 đủ cỡ. "Technologies" giữ ≈84% trong 2 khung (19.97, 20.03), 20.10 mới bật đủ cỡ. "For" giữ cỡ nhỏ suốt 0,1 s (không kịp bật).
   **Cách ra**: cắt cứng sang từ sau hoặc khung trống; không có fade.
4. **Bố cục**: một tiêu điểm ở chính giữa, không lưới, không nhãn phụ. Khoảng trống chiếm >95% khung.
5. **Texture**: scanline ngang dày đặc phủ cả khung (chu kỳ ≈3 px trên ảnh 480 px → ≈0,35% H; ở 1080p khoảng 4 px), vệt sáng/tối loang nhẹ dạng mờ (vignette rất nhẹ, ước), chữ hơi nhòe kiểu màn hình CRT, không giấy, không bóng đổ.
6. **Chuyển động**: chỉ có chữ phóng to. energy_10hz ≈0,1–0,5 (gần như tĩnh), xác nhận chỉ có thay đổi diện tích nhỏ. Bật cỡ: scale 0,73→1 trong 4 khung 60fps, ease-out mạnh (ước cubic-bezier(0.2, 0.9, 0.3, 1)), không thấy nảy quá đà. Camera đứng yên.
7. **Chuyển cảnh**: vào/ra đều cắt cứng (0 khung). Ra khỏi cụm ở 20.57: cắt cứng sang nền đen (cụm B).
8. **Remotion**: `<AbsoluteFill style={{background:'#BDC1C2'}}>` + một `<Sequence>` cho mỗi từ, độ dài lấy theo lời đọc (ở mẫu: 10, 26, 6, 2 khung trống, 34 khung 60fps). Chữ: `fontFamily` serif italic hẹp, tương phản cao (font cần chọn; dạng display serif italic), `fontSize` ≈4,8% H cho chữ hoa ≈2,5% H nếu giữ tỉ lệ dọc (ở 1080p ≈52 px; khung ngang có thể tăng lên 6–7% H vì thừa bề ngang), `letterSpacing:'-0.03em'`, màu #1E1520. Scale: `interpolate(f,[0,4],[0.73,1],{easing:Easing.bezier(.2,.9,.3,1),extrapolateRight:'clamp'})`; với từ dài có thể giữ 0,84 trong 4 khung rồi bật. Chromatic aberration: 3 bản chữ chồng nhau, đỏ dịch x −1,5 px, xanh dương x +1,5 px, `mixBlendMode:'multiply'` (nền sáng). Lớp phủ scanline: `repeating-linear-gradient(0deg, rgba(0,0,0,.06) 0 2px, transparent 2px 4px)` toàn khung. Tài sản: font serif italic.

## B. Shot 30 (20.57–23.27, 2,7 s): vòng tròn đồng tâm + nhãn xanh trên nền đen

1. **Trên màn hình**: nền đen có hạt bụi trắng li ti. Sáu vòng tròn đồng tâm nét mảnh (vòng ngoài đường kính ≈80% W, vòng trong ≈8% W), tâm ở (50%, 50%) lúc đầu. Ba nhãn chữ nhật xanh "Wi-Fi", "Bluetooth", "GPS" xếp dọc, so le kiểu bậc thang (nhãn sau lệch phải hơn nhãn trên ≈5–15% W). Lớp: nền → vòng tròn → nhãn.
2. **Màu**: nền #060606–#070707. Vòng tròn xám tối (đo đỉnh sáng #2A2D2C, vòng gần tâm sáng hơn, ước #5A5A5A). Nhãn: nền xanh #117EBE, mép/bóng xanh đậm #006BAC; chữ trắng ngà #CDCDD8; viền mảnh sáng màu kem/vàng nhạt ở cạnh trên trái (ước).
3. **Chữ**: sans grotesk đậm (bold), viết hoa chữ đầu, chữ trong nhãn cao ≈2,6% H ("Wi-Fi", mid frame), căn giữa trong nhãn, trắng. Chữ có nét ngoài tối và tách kênh màu nhẹ. Nhãn rộng ≈40% W, cao ≈6% H.
   **Cách vào**: "Wi-Fi" trượt vào từ mép phải ở 20.70 (khung 20.70 nhãn còn cắt ở mép phải, 20.77 đã gần chỗ đứng: ≈4 khung gốc = 8 khung 60fps, quãng ≈30% W). "Bluetooth" đã có mặt ở 21.92, "GPS" ở 23.07; khung giữa các mốc không có trong dải ảnh nên không đo được từng lần vào, chỉ biết so le ≈1 s/nhãn.
   **Cách ra**: cả nhóm bị kéo ngang sang trái và nhòe chuyển động ở 23.17–23.20, rồi cắt cứng.
4. **Bố cục**: vòng tròn là tâm điểm; nhãn đặt chồng lên vòng, cột lệch, khoảng cách giữa nhãn ≈2% H. Nhãn mới thêm vào bên dưới, nhãn cũ ở yên.
5. **Texture**: nhãn có texture ô vải/halftone mịn bên trong, có bóng cứng lệch xuống phải (một bản xanh đậm lệch ≈1% W/H, không nhòe). Nền có hạt bụi trắng thưa. Tách kênh màu ở mép nhãn và chữ.
6. **Chuyển động**: energy_10hz sau cú cắt chỉ 1,0–2,3 (trôi chậm liên tục). Cả cảnh (vòng + nhãn) trôi sang trái: tâm vòng ≈50% W ở 20.67 và 21.92 → ≈25% W ở 23.17 (quãng ≈25% W trong ≈1,2 s cuối), ease-in (tăng tốc dần, khớp energy tăng từ 1,0 lên 2,3) và kết thúc bằng nhòe chuyển động ngang. Nhãn vào: trượt ngang từ phải, ease-out (ước cubic-bezier(0.16, 1, 0.3, 1)), 8 khung 60fps. So le ≈60 khung/nhãn.
7. **Chuyển cảnh**: vào bằng cắt cứng từ nền xám sang đen (đổi độ sáng 190 → 13). Ra: kéo ngang có motion blur ≈3 khung gốc (6 khung 60fps), rồi cắt cứng sang footage C.
8. **Remotion**: nền #060606 + lớp hạt (ảnh PNG bụi hoặc `<canvas>` noise với `random(seed)`). Vòng tròn: SVG 6 `<circle>` r = 4%…40% W, `stroke:'#3A3D3C'`, `strokeWidth` 2. Nhãn: `<div>` nền #117EBE, `boxShadow:'8px 8px 0 #006BAC'`, `border:'2px solid #E8E2C8'` (ước), chữ bold sans #CDCDD8. Vào: `translateX = interpolate(spring({frame:f-start, fps:60, config:{damping:200}}),[0,1],[W*0.3,0])` hoặc bezier ở trên trong 8 khung; `start` = 8, 68, 128... (so le 60). Trôi toàn nhóm: `translateX = interpolate(f,[80,160],[0,-0.25*W],{easing:Easing.in(Easing.quad)})`, 6 khung cuối thêm `filter: blur()` ngang (dùng SVG `feGaussianBlur stdDeviation="12 0"`). Tài sản: không cần ảnh, chỉ font sans bold + PNG bụi.

## C. Shot 31 (23.27–24.27, 1,0 s): phim màu cổ, toàn thân nhân vật

1. **Trên màn hình**: footage phim màu kiểu Technicolor, một nhân vật nữ mặc trang phục đính đá hình lông công, phía sau là đám đông mặc áo nhiều màu; full khung, không chữ, không đồ họa.
2. **Màu**: teal/xanh lục của trang phục (#1F4D70-ish theo palette), đỏ nâu da/nền #551F16, palette shot #09121E #1A1213 #5A4235 #2E2E2C. Độ bão hòa 0,58 (cao nhất trong đoạn).
3. **Chữ**: không có.
4. **Bố cục**: nhân vật chính giữa, mặt ở ≈25–30% H, khung từ đầu đến hông.
5. **Texture**: lưới chấm halftone rõ phủ toàn khung (chấm ≈3–4 px trên ảnh 1280), lấp lánh dạng sao 4 cánh trên đá (có sẵn trong phim hoặc thêm vào, không phân biệt được), màu hơi ngả ấm.
6. **Chuyển động**: energy 30 ở cú cắt rồi 5,8–8,7 giảm dần về 2,0: chuyển động của diễn viên + đẩy máy chậm. So 23.37 với 24.17 khung cận hơn một chút (scale tăng ước 3–5%). Easing tuyến tính/ease-out nhẹ.
7. **Chuyển cảnh**: vào cắt cứng sau kéo ngang (B); ra cắt cứng sang D (24.27).
8. **Remotion**: `<OffthreadVideo>` full khung, `transform: scale(interpolate(f,[0,60],[1.0,1.05]))`. Lớp halftone: `radial-gradient(circle, rgba(0,0,0,.25) 35%, transparent 36%)` với `backgroundSize:'4px 4px'`, `mixBlendMode:'multiply'`. Tài sản: clip phim lưu trữ (cần nguồn có quyền dùng).

## D. Shot 32 (24.27–25.27, 1,0 s): phim màu cổ, cận mặt, rồi mờ dần

1. **Trên màn hình**: clip phim thứ hai: nhân vật nữ ngả người, nhìn lên, đội vương miện ngọc trai; nền có bình đồng và gối hồng. Full khung.
2. **Màu**: palette #4C332B #1B1410 #5B4036 #301D0D (nâu ấm), son môi đỏ, trang phục bạc.
3. **Chữ**: không có.
4. **Bố cục**: mặt ở ≈35–45% H, lệch trái nhẹ (x ≈45%).
5. **Texture**: halftone như C, lấp lánh sao trên trang sức.
6. **Chuyển động**: energy 2,1–4,5 trong 0,6 s đầu (đẩy máy chậm, nhân vật quay đầu nhẹ), tăng lên 8,3–10,5 ở 0,3 s cuối do **làm mờ dần**: 24.77 còn nét, 25.07 đã mờ (ước blur ≈6–8 px trên 720), 25.20 mờ thêm. Ease-in.
7. **Chuyển cảnh ra**: mờ dần 0,4 s (24 khung 60fps) rồi cắt sang E, nơi cùng hình ảnh này **xuất hiện bên trong khung tranh** ở trạng thái đang mờ và phóng to. Đây là chuyển cảnh "lùi máy ra để thấy footage là một bức tranh", nối bằng độ mờ.
8. **Remotion**: `<OffthreadVideo>` + `filter: blur(${interpolate(f,[36,60],[0,10],{easing:Easing.in(Easing.quad),extrapolateLeft:'clamp'})}px)`. Cùng clip dùng lại trong E.

## E. Shot 33–35 (gộp, 25.27–27.43, 2,16 s): khung tranh mạ vàng + caption từng từ

1. **Trên màn hình**: nền xám scanline (như A). Một khung tranh ornate mạ vàng chứa clip D (khung ngoài vàng, viền hoa văn, lớp lót gỗ nâu, viền kem trong). Khung ở tâm ngang, khi đã dừng chiếm x 21–79% W, y ≈26–64% H. Caption 2 dòng dưới khung: "history remembers / her for her brain." (y ≈67–73% H). Lớp: nền → khung tranh (ảnh) → footage bên trong → chữ.
2. **Màu**: nền #BBBBBC (trên), #BFB8BB (dưới). Khung vàng #C4A541, lót gỗ #542F22, viền kem (ước #E8DDB8). Chữ #1D1E2A (gần đen ngả xanh). Từ đang vào có màu xám nhạt (ước #9A9A9A, tương đương opacity ≈30%).
3. **Chữ**: cùng serif italic hẹp như A, **viết thường toàn bộ** (kể cả chữ đầu câu), có dấu chấm cuối. Mỗi dòng cao ≈2,6% H; bbox caption ≈46% W; căn giữa; leading chặt (≈1,0). Tách kênh màu đỏ/xanh dương ở mép.
   **Cách vào**: từng từ: từ mới xuất hiện ở opacity thấp (xám nhạt) rồi đậm dần lên màu đầy đủ trong ≈0,2 s (12 khung 60fps). Mốc: dòng 1 "history remembers" đã đủ đậm ở 25.88; "her" đang mờ ở 25.88; "brain." mờ ở 26.30, đậm dần ở 26.37–26.43, đủ ở 26.50. Không thấy từ dịch chuyển vị trí, chỉ đổi opacity.
   **Cách ra**: cắt cứng ở 27.43 (không fade).
4. **Bố cục**: trục giữa dọc; khung tranh chiếm phần trên-giữa, caption ngay dưới khung, cách ≈2% H. Lề hai bên ≈20% W.
5. **Texture**: scanline toàn khung, halftone trên footage bên trong tranh, khung tranh là ảnh chụp thật (có chi tiết chạm khắc), mép khung hơi răng cưa như cắt ảnh, có bóng mảnh dưới đáy khung (ước). Tách kênh màu trên toàn ảnh.
6. **Chuyển động**: khung tranh (kèm caption) **thu nhỏ** từ ≈110% W (25.27, mờ) → 90% (25.40) → 80% (25.47–25.53) → 64% (25.88) → 60% (26.30) → 58% (26.77 trở đi). Tức scale ≈1,9 → 1,0 trong ≈1,5 s, nhanh đầu rồi đuôi dài. energy_10hz: 30 (cắt) → 18 → 16 → 11,8 → 7,3 → 8,7 → 6,1 → … → 1,8; shot 34–35 còn 0,1–1,2 (đuôi gần như đứng). Ease-out kiểu expo, ước cubic-bezier(0.16, 1, 0.3, 1) trong 90 khung 60fps. Độ mờ giảm từ ≈10 px (25.27) về nét ở ≈25.80 (≈0,5 s = 30 khung). Camera không xoay.
7. **Chuyển cảnh**: vào = nối mờ từ D (cùng hình, xem D). Ra = cắt cứng sang F ở 27.43.
8. **Remotion**: nền #BBBBBC + scanline (như A). `<div>` khung: ảnh PNG khung tranh có lỗ trong suốt, đặt `<OffthreadVideo>` (clip D, đã crop 3:4) phía sau lỗ. `scale = interpolate(f,[0,90],[1.9,1],{easing:Easing.bezier(.16,1,.3,1),extrapolateRight:'clamp'})`, `filter: blur(${interpolate(f,[0,30],[10,0],{extrapolateRight:'clamp'})}px)`. Caption: tách từng từ, mỗi từ `opacity: interpolate(f-wStart,[0,12],[0.3,1])` và chưa hiện trước `wStart` (mốc theo lời đọc; ở mẫu cách nhau ≈0,1–0,4 s). Tài sản: PNG khung tranh mạ vàng (nền trong suốt), clip phim, font serif italic.

## F. Shot 36 (27.43–28.17, 0,74 s): footage người đeo tai nghe + chữ "Editors" từng ký tự

1. **Trên màn hình**: footage người ngồi quay lưng, đeo tai nghe, trước dãy màn hình xanh, đèn ấm phía sau; tối, nhiều vùng đen. Chữ "Editors" ở x 50%, y ≈49,5% H (ngay gáy nhân vật). Lớp: footage → chữ.
2. **Màu**: đen ấm #0B090A (dưới), nâu #1F1711 (trên), màn hình xanh lơ (ước #7FA6B5), nền sau cam ấm. Chữ trắng ngà #BFC9C3, có tách kênh đỏ/xanh.
3. **Chữ**: cùng serif italic hẹp, viết hoa chữ đầu, ≈2,5–3% H chiều cao chữ hoa (ước), rộng ≈15% W khi đủ, căn giữa.
   **Cách vào**: từng ký tự: mỗi ký tự hiện mờ ở vị trí thấp hơn baseline (≈+2–3% H) rồi vừa đậm lên vừa trượt lên vào hàng. 27.47 "E" mờ; 27.60 "E" đậm + "d" mờ phía dưới; 27.75 "Edito" + "r" đang trượt lên; 28.07 "Editors" đủ. 7 ký tự trong ≈0,55 s → so le ≈0,08 s/ký tự (≈5 khung 60fps), mỗi ký tự chạy ≈0,13–0,2 s (8–12 khung).
   **Cách ra**: cắt cứng ở 28.17.
4. **Bố cục**: chữ nhỏ, đặt vào vùng tối của chủ thể để đọc được; không nhãn khác.
5. **Texture**: halftone mịn trên footage, hạt bụi trắng, vignette tối, tách kênh màu.
6. **Chuyển động**: energy 32 (cắt) → 10,1 → 5,7 → 5,3 → 2,7 → 1,2: footage có dịch/đẩy máy (27.47→27.60 chủ thể dịch lên-phải ≈3% khung) rồi lắng: ease-out. Chữ: translateY +2,5% H → 0, opacity 0 → 1, ease-out (ước cubic-bezier(0.2, 0.8, 0.2, 1)).
7. **Chuyển cảnh**: vào cắt cứng từ nền xám sáng sang footage tối (đổi độ sáng mạnh). Ra cắt cứng sang G.
8. **Remotion**: `<OffthreadVideo>` + `scale` 1,06→1,0 trong 20 khung ease-out (giả lập máy lắng). Chữ: `text.split('').map((c,i)=>{const t=f-6-i*5; const p=interpolate(t,[0,10],[0,1],{easing:Easing.bezier(.2,.8,.2,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'}); return <span style={{display:'inline-block',opacity:p,transform:`translateY(${(1-p)*0.025*H}px)`}}>{c}</span>})`. Tài sản: footage stock (người dựng video), font serif italic.

## G. Shot 37 (28.17–30.17, 2,0 s): icon file Ae trên hình nền dải lụa 3D tối + con trỏ

1. **Trên màn hình**: hình nền đen với các dải lụa 3D uốn lượn (viền sáng mảnh). Icon file "Ae / AEP" (hình tờ giấy gập góc, nền xanh navy, chữ tím nhạt). Con trỏ bàn tay trắng. Lớp: nền → icon → con trỏ.
2. **Màu**: nền #060606, viền lụa sáng #ADADA2, mặt lụa xám tối (#1C1C1C–#2A2A2A). Icon nền #060846, chữ/viền icon #8E8DCD; con trỏ trắng viền đen.
3. **Chữ**: chỉ chữ trong icon ("Ae" sans đậm, "AEP" sans đậm nhỏ), không có chữ đồ họa riêng.
4. **Bố cục**: icon ở gần tâm (lúc đầu x ≈73%, y 50%; giữa shot x ≈50%; cuối x ≈38%, y ≈47%). Con trỏ đi từ dưới-trái (x ≈30%, y ≈78%) lên đến góc dưới-phải của icon.
5. **Texture**: hạt bụi, halftone nhẹ, tách kênh màu ở viền icon và viền lụa, vignette.
6. **Chuyển động**: **máy lùi ra (zoom out)**: chiều rộng icon 26% W (28.17–28.23) → 20% (28.30) → 18% (28.37–28.43) → 13% (29.17) → 10,6% (30.07). Tức scale ≈2,45 → 1,0: rút 30% đầu trong 0,2 s rồi trôi chậm suốt 1,8 s. energy 15,5 → 11,8 → 8,2 → 8,9 → 7,0 → 4,4 … → 0,2–0,8 ở 0,8 s cuối. Ease-out đuôi dài (ước cubic-bezier(0.1, 0.8, 0.2, 1), 120 khung 60fps). Đồng thời khung trôi sang phải (icon dịch trái ≈35% W). Con trỏ di chuyển đến icon trong ≈0,9 s (28.17→~29.1), cũng ease-out, sau đó nằm yên trên icon (ước là thao tác bấm, không thấy hiệu ứng bấm).
7. **Chuyển cảnh**: vào cắt cứng từ F. Ra cắt cứng ở 30.17 sang H.
8. **Remotion**: ảnh nền lụa 3D (PNG/clip lớn ≥2,5× khung để zoom out) + icon SVG + con trỏ SVG trong một nhóm "camera": `scale = interpolate(f,[0,120],[2.45,1],{easing:Easing.bezier(.1,.8,.2,1)})`, `translateX` 0 → −0,35 W cùng easing. Con trỏ: vị trí riêng trong nhóm, `interpolate(f,[0,54],[start,iconCorner],{easing:Easing.out(Easing.cubic)})`. Tài sản: ảnh nền lụa 3D tối, icon file AEP (vẽ lại bằng SVG, không dùng logo thương hiệu nếu không có quyền), con trỏ bàn tay.

## H. Shot 38 (30.17–32.00, 1,83 s): trang web mờ trượt vào + ô tìm kiếm gõ chữ

1. **Trên màn hình**: ảnh chụp một trang web nền tối bị làm mờ mạnh (tiêu đề lớn trắng, đoạn mô tả, nút xanh lá và cam, khung xám chứa ảnh, nút tròn xanh lá). Bên trên là ô tìm kiếm hình viên thuốc, **nét** (không mờ), chứa chữ "earnedits.com" + kính lúp ở phải. Lớp: nền đen → trang web mờ → ô tìm kiếm.
2. **Màu**: nền đen #0D0C0B; khung xám trên trang #8A8C8D; xanh lá #587959 (đo vùng chữ phụ), nút cam (ước #C56A1E). Ô tìm kiếm: viền trắng 2 px, nền tối trong suốt (ước rgba(40,40,40,.6)); chữ #C4D0CC.
3. **Chữ**: sans mảnh/regular (kiểu giao diện hệ thống), viết thường, cao chữ ≈2% H, căn trái trong ô, có con trỏ nhập "|".
   **Cách vào**: gõ từng ký tự: "ea|" 30.30, "ear|" 30.37, đủ "earnedits.com|" ở 31.09 → 13 ký tự trong ≈0,8 s (≈16 ký tự/s, ≈4 khung 60fps/ký tự). Ô và chữ đứng yên đến hết.
   **Cách ra**: video kết thúc ở 32.00 (không thấy chuyển cảnh ra).
4. **Bố cục**: ô tìm kiếm cuối cùng ở x ≈20–85% W, y ≈46–52% H; trang web chiếm toàn khung phía sau, mép trái trang ≈1,5% W khi dừng.
5. **Texture**: halftone rõ trên trang mờ, hạt bụi, vignette tối ở mép, độ sâu trường ảnh giả (nền mờ, ô nét), tách kênh màu ở viền ô.
6. **Chuyển động**: trang web **trượt từ phải sang trái**: mép trái trang 45% W (30.17) → 46% (30.23) → 26% (30.30) → 18% (30.37–30.43) → 3% (31.09) → 1,5% (31.90). Ô tìm kiếm trượt cùng hướng nhưng nhanh hơn (parallax): mép trái ô 64% (30.30) → 50% (30.37–30.43) → 24% (31.09) → 20% (31.90). energy 15,9 → 14,0 → 6,2 … → 0,4: ease-out đuôi dài như G (ước cubic-bezier(0.1, 0.8, 0.2, 1), ≈100 khung 60fps). Có thêm phần tử trong trang (logo nhiều màu) xuất hiện ở 31.09–31.90 nhưng quá mờ để đo.
7. **Chuyển cảnh**: vào cắt cứng từ G, khung đầu có dải đen bên trái (trang chưa trượt vào hết). Ra: hết video.
8. **Remotion**: `<Img>` ảnh chụp trang + `filter: blur(14px)` (≈1,4% W), `translateX = interpolate(f,[0,100],[0.45*W,0.015*W],{easing:Easing.bezier(.1,.8,.2,1)})`. Ô tìm kiếm: `translateX` từ 0,64 W → 0,20 W cùng easing, bắt đầu trễ 8 khung. Gõ chữ: `text.slice(0, Math.floor(Math.max(0,f-16)/4))` + caret nhấp nháy `opacity: Math.floor(f/16)%2`. Tài sản: ảnh chụp trang web, SVG kính lúp, font sans hệ thống.

---

## Mẫu lặp lại

- **Nền đổi luân phiên sáng/tối**: xám scanline (#BDC1C2 / #BBBBBC) ↔ đen hạt bụi (#060606) ↔ footage màu tối. Mỗi lần đổi là cắt cứng, độ sáng nhảy mạnh (190 → 13 → 45 → 156 → 60 → 18 → 56).
- **Một kiểu chữ chủ đạo**: serif italic hẹp, tương phản cao, tracking âm, căn giữa; tối (#1D1E2A / #1E1520) trên nền xám, trắng ngà (#BFC9C3) trên footage tối. Sans chỉ dùng cho "đồ vật trong cảnh" (nhãn Wi-Fi, ô tìm kiếm, icon).
- **Chữ vào theo đơn vị nhỏ dần**: từng từ cắt cứng (A) → từng từ hiện mờ rồi đậm (E) → từng ký tự trượt lên + đậm dần (F) → từng ký tự gõ (H). Không chữ nào rời đi bằng hoạt ảnh: tất cả thoát bằng cắt cứng.
- **Chuyển động camera kiểu ease-out đuôi dài**: phần lớn quãng đường trong 0,15–0,3 s đầu, rồi trôi rất chậm đến hết shot (E thu khung tranh, G lùi máy, H trượt trang). Energy luôn có dạng "đỉnh lúc cắt rồi giảm dần".
- **Lớp hậu kỳ phủ toàn bộ**: scanline (nền xám), halftone (footage, nhãn), hạt bụi (nền đen), tách kênh màu đỏ/xanh 1–2 px trên mọi chữ và viền, vignette nhẹ. Nên dựng thành một component `<FilmLook>` bọc ngoài mọi cảnh.
- **Nối cảnh bằng độ mờ / thu phóng**: D mờ dần → E hiện ở trạng thái mờ và to rồi thu nhỏ vào khung tranh (lùi máy để lộ "footage là một bức tranh").
- **Đối tượng đồ họa phẳng có bóng cứng lệch** (nhãn xanh B), không có bóng mềm.

## Nhịp

- Đoạn 19.10–20.57: đổi từ cứ 0,1–0,45 s (6–27 khung 60fps), có một khung trống 2 khung gốc làm "nhịp nghỉ" trước từ khóa "Technologies". Từ quan trọng được giữ lâu nhất (Foundation 0,43 s, Technologies 0,56 s).
- Sau đó nhịp chậm lại: B 2,7 s (cảnh giữ lâu nhất trong phần này), C 1,0 s, D 1,0 s, E 2,16 s, F 0,74 s, G 2,0 s, H 1,83 s. Trung bình phần 27–38 sau khi gộp ≈1,6 s/cảnh, dài hơn nhiều so với trung bình toàn video 0,84 s do script tách nhầm.
- Trong mỗi cảnh dài luôn có sự kiện phụ mỗi ≈0,1–1 s (nhãn mới mỗi ≈1 s ở B; từ mới mỗi 0,1–0,4 s ở E; ký tự mới mỗi 0,08 s ở F; ký tự gõ mỗi 0,06 s ở H) nên khung không bao giờ đứng yên hẳn dù energy thấp.
- Đỉnh energy (≈30) trùng các cú cắt 20.57, 23.27, 24.27, 25.27, 27.43; đuôi năng lượng của cảnh có camera kéo dài 0,8–1,2 s.
