# Chế độ video mẫu: "làm cái gì đó giống thế này"

Dùng khi người dùng đưa một video mẫu (file, link, hoặc thư mục ảnh khung hình) và muốn một video mới
theo phong cách đó. Mọi thứ của video nằm trong thư mục riêng `out/<video>/`: video mẫu và kết quả
phân tích ở `out/<video>/ref/`, hai tài liệu ở `out/<video>/docs/`, video thành phẩm ở `out/<video>/`.
Nếu mẫu là một link, hỏi người dùng trước khi tải (nguồn, dung lượng, nơi lưu). Sản phẩm trước mọi dòng code là hai tài liệu được người dùng duyệt.

## Quy tắc duy nhất
Lấy **ngữ pháp** của video mẫu, không bao giờ lấy **nội dung**. Ngữ pháp = nhịp, độ dài shot, cách
mọi thứ chuyển động, vào, ra và cắt, logic màu, cách xử lý chữ, texture. Nội dung = chữ, logo, sản
phẩm, nhân vật, linh vật, hình minh hoạ, cảnh quay, nhạc, giọng nói của nó. Không bao giờ đồ lại một
khung, dùng lại âm thanh, chép logo hay dựng lại một nhân vật nhận ra được, kể cả "làm tạm". Nếu bảng
màu hoặc font *chính là* nhận diện thương hiệu của video mẫu (màu đặc trưng + font wordmark), hãy chỉnh
lệch đi để kết quả là "lấy cảm hứng từ" chứ không phải "do họ làm", và ghi rõ trong style guide.

## Bước 1. Đo và xem
```
node $S/ref_analyze.mjs out/<video>/ref/<mẫu>.mp4 --video <video>   # hoặc một thư mục khung hình
```
Script ghi ra `out/<video>/ref/`: mỗi 0,5 s một khung hình (`frames/f000.png` = 0,0 s, `f001` = 0,5 s, …),
contact sheet 36 khung mỗi tấm, bốn ảnh cắt chính giữa ở tỉ lệ 100%, và `analysis.json` (kích thước,
fps, thời lượng, thời điểm cắt, độ dài shot, bảng màu k-means kèm tỉ lệ %, độ sáng, mức chuyển động
mỗi giây, nhịp và số cú cắt rơi đúng phách nếu video mẫu có tiếng).

Sau đó **xem**. Mở mọi contact sheet và mọi ảnh cắt bằng Read. Với mỗi bước 0,5 s, ghi lại điều gì
thay đổi. Mở từng khung quanh mỗi thời điểm cắt (`frames/fNNN.png`, N = t / 0,5) để thấy cú cắt
được làm thế nào. Con số cho biết *bao nhiêu*; khung hình cho biết *cái gì*. Khi hai bên mâu thuẫn
(ví dụ "6 shot" nhưng bạn thấy mỗi giây một ý mới vì chuyển cảnh là biến hình liền mạch), tin vào
mắt và giải thích lý do.

Cần rút ra gì, và lấy từ đâu:
| Thuộc tính phong cách | Số đo | Nhìn vào |
|---|---|---|
| Bảng màu | `palette` hex + tỉ lệ | màu nào là nền, màu nào là nhấn; bao nhiêu màu nhấn; màu có đổi theo shot không |
| Chữ | ảnh cắt | nhóm font (grotesk / geometric / serif / mono / condensed), độ đậm, hoa/thường, giãn chữ (chặt/thường/rộng), cỡ so với chiều cao khung, căn lề, cách ngắt dòng |
| Độ dài shot | `shots`, `cuts` | kiểu nhịp (đều? nhanh dần? có đoạn cắt nhanh?) |
| Chuyển cảnh | các khung hai bên mỗi điểm cắt; đỉnh của `motionPerSecond` | cắt cứng, match cut, wipe, lộ qua mặt nạ, đẩy, zoom xuyên qua, biến hình, lia, hoà tan |
| Chuyển động camera | các khung liên tiếp trong một shot | đứng yên, đẩy chậm, parallax, xoay quanh, lia nhanh, rung tay, zoom giật |
| Texture | ảnh cắt | lượng hạt, nhiễu, halftone, scanline, mờ, glow, giấy, vector phẳng |
| Chữ vào/ra | các khung liên tiếp | theo từng chữ cái / từng từ / cả dòng; trồi qua mặt nạ, trượt, phóng, tự gõ, mờ dần vào; cảm giác easing (lò xo gọn hay ease chậm); ra = đảo ngược, cắt, wipe |
| Ngữ pháp âm thanh | `audio` tempo, `cutsOnBeatOrHalfBeat` | tempo, cắt có trên phách không, có tiếng nhấn khi lộ chữ/hình không |

Ánh xạ mỗi phát hiện sang một kỹ thuật studio này dựng được (từ vựng trong `motion-scenes/references/craft.md`: tham số lò xo,
so le, trồi qua mặt nạ, track(), đẩy vào, chuyển cảnh nuốt màn hình, match cut, độ đậm hạt). Nếu thứ
gì đó không dựng thuyết phục được trên canvas (cảnh quay thật, render 3D có ánh sáng thật), nói rõ
bạn sẽ thay bằng gì.

## Bước 2. Viết `out/<video>/docs/style_guide.md`
Dùng cấu trúc này. Chỉ giá trị cụ thể: mã hex, px ở 1080p, giây, tham số lò xo k/d. Dẫn chứng
(số khung, thời điểm) để người dùng tự kiểm tra.

```markdown
# Style guide: <video>, theo phong cách <tên mẫu>
Video mẫu: out/<video>/ref/<mẫu>.mp4 (<thời lượng>s, <rộng>x<cao>, <fps> fps). Khung đã xem: out/<video>/ref/frames (mỗi 0,5 s).

## Bảng màu
| Vai trò | Hex | Tỉ lệ trong mẫu | Ghi chú |
(nền, chữ, màu nhấn; quy tắc khi nào đổi màu)

## Chữ
| Dùng cho | Font (của mình) | Độ đậm | Hoa/thường | Giãn chữ | Cỡ @1080p | Dẫn chứng |
(nhóm font của mẫu và font đã cài mà mình sẽ dùng thay; đã kiểm tra hiển thị headless)

## Nhịp
Độ dài shot (trung vị / ngắn nhất / dài nhất), kiểu nhịp, tổng số shot, tempo, có cắt trên phách không

## Chuyển cảnh
Mỗi kiểu: tần suất, cách dựng, khung nào cho thấy.

## Chuyển động camera
## Texture và độ hạt
## Chữ: cách vào và ra
## Âm thanh
## Lấy gì / bỏ gì
Lấy: (danh sách ngữ pháp). Bỏ: (danh sách nội dung: chữ, logo, sản phẩm, nhân vật, nhạc của mẫu).
```

## Bước 3. Viết `out/<video>/docs/shotlist.md`
Cho chủ đề và thời lượng của người dùng, theo ngữ pháp của style guide, trên lưới nhịp (tempo của
video mẫu nếu có, không thì 120 BPM). Mỗi shot một dòng:

```markdown
# Shot list: <video>, <thời lượng>s về <chủ đề>, theo phong cách <tên mẫu>
Tempo <bpm> BPM (phách <s>, ô nhịp <s>). Khổ <rộng>x<cao>.

| # | Thời gian | Shot | Trên màn hình (nội dung của mình) | Chuyển động / camera | Chuyển cảnh ra | Quy tắc phong cách dùng | Âm thanh |
```

Độ dài shot và tỉ lệ các kiểu chuyển cảnh nên khớp phần nhịp của style guide, nhưng nội dung hoàn
toàn là chủ đề của người dùng. Vẫn lên kế hoạch hook trong 2 s đầu và một cảnh kết, như mọi video ở đây.

## Bước 4. Dừng và gửi
Gửi cả hai file (đường dẫn + bảng shot list trong câu trả lời) và **chờ người dùng OK trước khi viết
bất kỳ dòng code nào**. Sửa kế hoạch thì rẻ; sửa một video đã render thì không. Nếu bạn đang chạy như
agent ngầm, kết thúc lượt ở đây với hai file làm báo cáo.

## Bước 5. Sau khi được OK
Làm như bình thường: `motion-create` bước 2 (dựng khung) → `motion-scenes` → `motion-audio` → `sound-effects` → `motion-critique` → `motion-render`, với hai thay đổi:
- Token lấy từ style guide (bảng màu, font, độ đậm hạt, tham số lò xo), không lấy từ mẫu template.
- Tự chấm: chấm **đúng thương hiệu thành đúng phong cách**. Đặt contact sheet của video mẫu cạnh
  sheet của mình (cùng bước 0,5 s: `contact.mjs <trang> --step 0.5 --offset 0`) và so bảng màu, chữ,
  nhịp, cảm giác chuyển cảnh. Đồng thời kiểm tra không có gì trong danh sách "bỏ" lọt vào.
