# Tay nghề motion: những mẫu hiệu quả trong một video canvas

Đọc file này khi lên storyboard và khi viết cảnh. Mọi mẫu ở đây là hàm thuần của thời gian cục bộ
`u` của cảnh; không mẫu nào cần giữ trạng thái giữa các khung.

## Mục lục
1. Canh thời gian trên lưới nhịp
2. Từ vựng chuyển động
3. Chuyển cảnh (match cut thắng fade)
4. Ý tưởng cảnh cho thấy "một motion designer đã làm cái này"
5. Chữ
6. Bảng ghép hình–âm
7. Những lỗi đã gặp (và cách sửa)

## 1. Canh thời gian trên lưới nhịp
- Ở 120 BPM: một phách 0,5 s, một ô nhịp 2 s. Video 15 s là 7,5 ô nhịp. Một khung đã được kiểm
  chứng: 6 cảnh mỗi cảnh một ô nhịp, một đoạn cắt nhanh 1,5 s gồm 6 cảnh × 0,25 s, và cảnh kết 1,5 s.
- Cắt cảnh trên phách. Đặt sự kiện lớn của cảnh vào phách 1 của ô nhịp, sự kiện phụ vào phách 3.
- Dự báo: bắt đầu động tác rời cảnh khoảng 0,25 s trước điểm cắt (easeIn3), để động tác vào cảnh
  sau rơi đúng phách (spring). Khi đó cú cắt có cảm giác là một chuyển động liền.
- Một đoạn lắng (bỏ trống, khoảng 1 ô nhịp trước cao trào) cho tai nghỉ và làm cú drop mạnh hơn. Dùng
  cảnh êm nhất, "kể chuyện" nhất ở đó; dẫn vào drop bằng riser + chuỗi clap dồn.

## 2. Từ vựng chuyển động
- `spring(u - start, k, d)`: k 120–300, d 12–26. d thấp = nảy (pop giao diện, vui); d gần 2√k =
  dừng gọn (chữ, camera). Vượt quá đích (overshoot) là điều mong muốn; kẹp mọi thứ không được âm.
- `track(u, [[t0,v0],[t1,v1]...])`: một giá trị nảy tới từng đích mới (khoảng cách 24→76, mức zoom,
  bộ đếm). Bộ đếm hiện giá trị trực tiếp (`Math.round(v)`) làm lò xo trông thuyết phục.
- So le (stagger): trễ = thứ tự × 0,03–0,07 s, hoặc khoảng cách tới gốc × 0,04 cho gợn sóng qua lưới.
- Chuyển động theo sau: phần tử thứ hai (viền, bóng, vệ tinh) dùng lò xo mềm hơn phần tử chính.
- Camera: bọc cảnh trong translate/scale. Đẩy vào = scale easeIn3 từ 1 → 2,5 quanh chủ thể trong
  0,5 s cuối cảnh. Zoom ra lúc mở đầu = spring từ 2,4 về 1.
- Motion blur từ khung phụ có sẵn nhờ `render.mjs --sub 2`; cú lia nhanh trông có chủ đích hơn.

## 3. Chuyển cảnh (mỗi cú là một ý tưởng nhỏ)
- Đẩy vào trong một chữ cái / một khung đến khi màu của nó thành nền cảnh sau.
- Một nét vẽ có độ dày nổ tung đến khi phủ kín màn hình (lineWidth 6 → 3000, đầu tròn).
- Một khối chứa nở ra nuốt màn hình, màu của nó = nền cảnh sau.
- Vật thể biến thành vật thể của cảnh sau ngay tại chỗ (một ô co lại thành biểu tượng ở đúng vị trí đó;
  một khung màu co đúng vào khung của cảnh sau; chấm tròn thành lưới tiếp theo). Mạnh nhất: match cut.
- Nổ tung ra ngoài / co về tâm, rồi cảnh sau bắt đầu từ chính điểm đó.
- Lia nhanh (whip): translate -1300px × easeIn3 trong 0,2 s cuối. Giữ quãng đi đủ ngắn để những khung
  cuối không bị trống.
Kiểm tra mọi điểm cắt bằng một strip tại cut-0.05, cut-0.02, cut, cut+0.02 để không khung nào trống.

## 4. Ý tưởng cảnh cho thấy "một motion designer đã làm cái này"
- Tiêu đề động: chữ trồi lên qua mặt nạ, so le; phụ đề tự gõ có con trỏ nhấp nháy.
- Biến hình: một hình đi qua các keyframe tròn → vuông bo góc → viên thuốc → đường kẻ.
- Lưới so le + gợn sóng: 100–150 ô, trễ theo khoảng cách, rồi thu lại.
- Khoe easing: các từ có nhãn kèm đồ thị đường cong vẽ trực tiếp.
- Đám điểm 3D (cầu fibonacci ↔ xuyến) có phối cảnh, xoay, đập theo phách.
- Trim path: chữ hiện nét bằng lineDash, rồi tô màu quét qua; hoa văn spirograph tự vẽ.
- Giao diện sản phẩm thành chuyển động (cho video sản phẩm/thương hiệu): dựng lại các thao tác đặc
  trưng của sản phẩm bằng hình phẳng (kéo, chọn, gõ, bật/tắt, kéo thả), cho số liệu chạy trực tiếp
  (bộ đếm, thanh tiến độ), một thay đổi lan qua nhiều bản sao theo gợn sóng, hàng trăm phần tử nhỏ bay
  về xếp thành chữ (lấy mẫu điểm ảnh chữ trên một canvas ẩn một lần, rồi cho mỗi phần tử nảy tới một điểm).
- Cắt nhanh (0,25 s mỗi cảnh): 4–6 khoảnh khắc, mỗi cái một ý của chủ đề, kết bằng một từ "đập" vào.
  Mỗi cảnh phải đọc được trong một cái liếc: to, một ý, tương phản cao.
- Cảnh kết gọi lại cảnh mở đầu (cùng nhân vật/vật thể, cùng hình khối, cùng từ).

## 5. Chữ
- Một font tiêu đề (độ đậm 800–900) cho chữ cần đọc; một font giao diện/mono cho nhãn.
- Mọi thứ cần đọc: ≥ 40px ở 1080p (≈ 8px trên điện thoại). Nhãn giao diện nhỏ (24–32px) chỉ là
  texture; không bao giờ đặt thông tin ở đó.
- Kiểm tra font hiển thị trong Chromium headless: so bề rộng `measureText` với một họ font dự phòng;
  bằng nhau = thiếu font. Font hệ thống đã cài trên máy dùng được; tên `system-ui` không đáng tin.

## 6. Bảng ghép hình–âm
Tiếng hiệu ứng giao diện (click, pop, whoosh, thump và 8 tiếng khác, tiếng tự thiết kế, kiểm tra hình ↔ tiếng)
thuộc **skill `sound-effects`**. Bảng dưới là các nhạc cụ trong `synth.mjs` dùng cho **bài nhạc** (giữ tối giản,
không pad chung chung).
Bảng dưới là các nhạc cụ trong `synth.mjs`, dùng khi cần thêm màu cho bài nhạc (giữ tối giản, không pad chung chung).
| Sự kiện hình | Âm thanh |
|---|---|
| cắt cảnh / vào cảnh | `impact` + kick trên phách mạnh |
| quét, đẩy vào, lia, rời cảnh | `whoosh` kết thúc đúng điểm cắt |
| phần tử bật ra | `blip(f0, f1)`, cao dần theo từng phần tử |
| lò xo / nảy | `boing` |
| vẽ đường hay path | `zip` |
| nhấn/nhả chuột, đặt điểm neo, gõ phím | `click(tần số, độ tắt)` (gõ phím = 30–40 click cách nhau ~0,02 s) |
| nét/kích thước phình to | `wub` |
| gợn sóng qua nhiều vật thể | 8 tiếng `pluck` nhanh theo arpeggio, cách nhau 0,03 s, rải trái–phải |
| dồn vào drop | `riser` (1 ô nhịp) + chuỗi clap (8 clap, nốt móc kép, to dần) |
| cảnh kết | impact + kick + hợp âm pluck ngân (độ tắt 1,4) + pad |

## 7. Những lỗi đã gặp (và cách sửa)
- **Bản mix câm (-inf LUFS)**: một nhạc cụ đọc `s.lp` trước khi gán → NaN lan khắp nơi. Luôn viết
  `(s.lp || 0)`. `master()` giờ cảnh báo/báo lỗi, và `check.mjs` gắn cờ âm thanh câm.
- **Render sập giữa chừng** (`IndexSizeError: arc radius negative`): lò xo vượt làm bán kính âm.
  Bọc bán kính/kích thước trong `Math.max(0, …)`; `rr()` đã tự kẹp. Chạy thử tua mọi khung phụ là
  cách bắt lỗi này; contact sheet lấy mẫu quá thưa.
- **Khung đầu trống**: các động tác vào cảnh bắt đầu ở u=0 không hiện gì ở t=0. Dịch thời gian cục bộ
  của cảnh đầu (`u + 0.1`) hoặc cho một phần tử có sẵn trên màn hình.
- **Chữ sót lại** từ động tác rời cảnh một khung sau điểm cắt: cho động tác rời kết thúc trước điểm
  cắt, hoặc ngừng vẽ khi tiến độ rời > ~0,7.
- **Nhãn đè nhau** (một con số vẽ chồng lên một từ): cho mỗi nhãn một làn riêng.
- **Lấy mẫu chữ trước khi font nạp xong**: dựng dữ liệu cố định nặng một cách lười trong lần `seek`
  đầu tiên (trình render chờ `document.fonts.ready` và khởi động font trước khi tua).
