---
name: motion-critique
description: Vòng tự chấm của Motion studio trước khi render bản đầy đủ - chụp contact sheet mỗi phách, strip các điểm cắt và sheet cỡ điện thoại, mở và xem từng ảnh, chấm 6 tiêu chí 1-10 (hook 2 giây đầu, đọc được trên điện thoại, chất lượng chuyển động, độ đa dạng, đúng thương hiệu, khớp âm thanh) kèm dẫn chứng, sửa 3 điểm thấp nhất và lặp đến khi mọi tiêu chí đạt 8+. Dùng sau khi đã có hình, nhạc và SFX, trước motion-render; hoặc khi sửa lại vài cảnh của video đã có.
---

# Vòng tự chấm: mỗi điểm số nghĩa là gì

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).

Chấm từng tiêu chí 1–10 dựa trên contact sheet, strip các điểm cắt và sheet cỡ điện thoại. Ghi điểm ra (mỗi
tiêu chí một dòng, kèm dẫn chứng: ô nào/thời điểm nào). Sửa 3 điểm thấp nhất. Chụp lại các sheet. Lặp đến khi
mọi điểm đạt 8+. Chỉ khi đó mới render bản đầy đủ. Hai hoặc ba vòng là bình thường; nếu một tiêu chí mãi không
lên, đổi ý tưởng chứ đừng đổi con số. **Không bao giờ báo một điểm số mà bạn chưa nhìn để chấm.**

## Các sheet cần chụp mỗi vòng
- `node $S/contact.mjs <tên>.html`: mỗi phách một khung, ở giữa phách. Cái nhìn tổng thể: độ đa dạng, nhịp
  độ, câu chuyện màu.
- `node $S/contact.mjs <tên>.html --times <cut-0.05,cut+0.02,...>`: mọi điểm cắt và khung đầu (t=0, 0.05).
  Bắt khung trống, phần sót lại, cú nhảy giật.
- `node $S/contact.mjs <tên>.html --phone`: cùng các khung ở bề rộng 360px. Nheo mắt mà không đọc được thì
  người xem điện thoại cũng không đọc được.
Mở từng PNG bằng Read và thật sự xem. Mô tả những gì bạn thấy trước khi chấm. Lưu sheet mỗi vòng bằng
`--out <tên>_r<N>` để còn so sánh.

## Thang chấm
| Tiêu chí | Đạt 8+ trông như thế nào | Cách sửa thường gặp khi thấp |
|---|---|---|
| Hook trong 2 giây đầu | Có chuyển động ngay khung 0, chủ thể rõ trước 0,5 s, có bất ngờ hoặc điểm nhấn trước 2 s | bắt đầu giữa chuyển động, bỏ đoạn mở đầu chậm, đẩy camera vào ở 1,5 s |
| Đọc được ở cỡ điện thoại | mọi chữ cần đọc đều đọc được ở 360px; không có gì quan trọng dưới 40px ở 1080p | chữ to hơn, ít chữ hơn, tương phản cao hơn, tách làn cho nhãn |
| Chất lượng chuyển động | lò xo/easing ở mọi nơi, không trượt tuyến tính, có so le và chuyển động theo sau, không giật, không khung trống hay hỏng ở điểm cắt | thêm overshoot, thêm phần tử phụ, sửa các động tác rời cảnh tràn qua điểm cắt |
| Độ đa dạng | mỗi 2–4 s có ý mới; không có hai cảnh liền nhau cùng màu nền hay cùng kỹ thuật | đổi thứ tự bảng màu, thay kỹ thuật lặp lại, thêm một match cut |
| Đúng thương hiệu | dùng màu/font/từ vựng của brief; một màu nhấn trừ khi được yêu cầu khác; không vẽ lại logo của bên thứ ba | rà token, thay màu lạc, kiểm tra font thật sự hiển thị |
| Khớp âm thanh | thay đổi trạng thái nằm trên beats, logo/CTA trên downbeats, SFX trên hits (theo `beats.json`); mỗi lần con trỏ nhấn có click, mỗi lần khối chứa biến hình có whoosh, logo có thump; tiếng hợp với hình (pan theo vị trí/hướng, cao độ theo cỡ vật, to nhỏ theo diện tích); `sound_report.md` (skill sound-effects) không còn cảnh báo vô cớ/bỏ sót/lệch bên/sai thứ bậc/quá dày; độ to -14 LUFS ±1 | đổi mốc giây cố định sang `beat()/down()/hit()`, thêm cue còn thiếu vào `window.CUES`, chạy lại `sfx.mjs`, chạy `check.mjs` |

Có video mẫu: tiêu chí "đúng thương hiệu" chấm thành **"đúng phong cách"**. Đặt contact sheet của video mẫu
cạnh sheet của mình (`contact.mjs <trang> --step 0.5 --offset 0`) và so bảng màu, chữ, nhịp, cảm giác chuyển
cảnh; kiểm tra không có gì trong danh sách "bỏ" của style guide lọt vào.

Không thể nghe khớp âm thanh từ một ảnh PNG: kiểm chứng bằng cách so `cues.json` với `beats.json` (mỗi cue nằm
trên một hit, mốc cảnh nằm trên beat/downbeat), và chạy `check.mjs`. Nói thẳng là âm thanh được kiểm tra bằng
số, không phải bằng tai.

## Lối mặc định bị cấm (tự động 5 điểm trở xuống cho thương hiệu/chuyển động)
tiêu đề giữa màn hình trên nền gradient · mọi thứ đều fade in · nhãn góc và viền khung để trang trí ·
glow trên giao diện · hiệu ứng hạt bung tung toé chung chung.

## Bước tiếp
Khi mọi tiêu chí đạt 8+: nạp `motion-render`. Ghi lại điểm vòng cuối và mỗi vòng đã sửa gì để đưa vào báo cáo.
