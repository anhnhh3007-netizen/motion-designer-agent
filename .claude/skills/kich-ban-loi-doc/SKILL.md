---
name: kich-ban-loi-doc
description: Chuẩn bị kịch bản lời đọc (voice over) trước khi tạo hay thu giọng — nhận kịch bản người dùng đưa hoặc tự viết theo brief và khung thời lượng, chuẩn hoá cho giọng đọc, phân tích và gắn thẻ cảm xúc (ElevenLabs) hoặc gợi ý cách đọc (giọng tự thu), báo "đường cong cảm xúc của cả bài", ước tính thời lượng, xuất file kịch bản cho giọng đọc và cho phụ đề, rồi dừng để người dùng duyệt. Dùng cho cả video CapCut (agent capcut-video-editor, skill voice-over-phu-de) lẫn video motion (agent creative-director, skill motion-studio), và trước skill elevenlabs-emotion-voiceover. Dùng khi người dùng nói "viết kịch bản lời đọc", "kịch bản voice over", "gắn thẻ cảm xúc", "đường cong cảm xúc", "thuyết minh cho video", hoặc khi một video cần voice over mà chưa có kịch bản đã duyệt.
---

# Kịch bản lời đọc → thẻ cảm xúc → duyệt

Skill này làm trọn **một việc**: từ kịch bản (có sẵn hoặc tự viết) ra một bản lời đọc đã gắn cảm xúc và đã được
người dùng duyệt. Nó **không** tạo giọng: tạo giọng ElevenLabs là skill `elevenlabs-emotion-voiceover`; đặt giọng
vào video là `voice-over-phu-de` (CapCut) hoặc `motion-studio/references/voice-over.md` (video motion).
Trả lời người dùng bằng ngôn ngữ của họ.

Cần biết trước (lấy từ brief, hỏi nếu chưa có): **nguồn giọng** (ElevenLabs / công cụ bên thứ 3 / tự thu; lời nói
gốc trong clip thì không dùng skill này), **ngôn ngữ**, **thời lượng hay khung thời lượng** của video, **loại video
và giọng điệu**.

## Bước 1: Nhận hoặc viết kịch bản
- **Người dùng đưa kịch bản:** đọc hết, tóm tắt 1–2 câu (nội dung, giọng kể, mạch cảm xúc). Không đổi nội dung;
  chỉ sửa ở Bước 2 và chỉ ra chỗ nghi sai (tên riêng, số liệu) để người dùng quyết.
- **Claude tự viết** (người dùng chưa có kịch bản):
  - Bám khung thời lượng đã duyệt: mỗi phần của khung một đoạn lời, độ dài theo Bước 4.
  - **Không bịa** số liệu, giá, khoảng cách, độ cao, tên riêng. Chỉ dùng điều có trong brief, footage, tài liệu
    người dùng đưa, hoặc điều phổ biến mà bạn chắc chắn. Chỗ không chắc: viết cách nói an toàn ("hơn ba trăm cây
    số" thay cho một con số chính xác) hoặc giữ con số nhưng ghi **"cần kiểm tra"** trong bảng duyệt (không ghi vào
    lời đọc).
  - Câu ngắn, dễ nói, mỗi câu một ý; mở bằng một câu gây chú ý, kết bằng một câu gọi lại phần mở hoặc lời kêu gọi.
  - Giọng điệu theo loại video (với dự án edit_video: theo `TIEU_CHI_CHON_CANH.md` §9 nếu có loại tương ứng).

## Bước 2: Chuẩn hoá cho giọng đọc
- Sửa lỗi chính tả rõ ràng.
- Viết số, ký hiệu, viết tắt thành chữ: "4N3Đ" → "bốn ngày ba đêm", "8.000.000" → "tám triệu đồng", "9h" →
  "chín giờ", "D3" → "Ngày thứ ba", "300+" → "hơn ba trăm".
- Bỏ ngoặc đơn, gạch ngang thừa; tách câu dài để có nhịp nghỉ.
- Bỏ tiêu đề phần ("NGÀY THỨ NHẤT"…) khỏi lời đọc; cần chuyển đoạn thì viết thành câu dẫn ("Ngày thứ ba, hành
  trình…") và đặt `[pause]` / `[short pause]` trước.
- Không thêm sự kiện, con số, tên riêng; chỉ thêm cảm xúc và lời dẫn tự nhiên.

## Bước 3: Phân tích và gắn thẻ cảm xúc
Đọc mạch của cả bài trước (đâu là hook, đâu là cao trào, đâu là đoạn lắng, câu kết bật lên hay lắng xuống), rồi
mới gắn thẻ cho từng đoạn.

**Giọng ElevenLabs (v3 / v4):** chỉ dùng thẻ tiếng Anh trong bảng dưới, trong ngoặc vuông, đặt ngay trước phần lời
nó tác động. Thẻ giữ hiệu lực đến thẻ tiếp theo, nên chỉ đổi thẻ khi cảm xúc đổi, không gắn mọi câu.

| Nhóm | Thẻ | Ý nghĩa |
|---|---|---|
| Cảm xúc | `[excited]` | hào hứng, năng lượng cao |
| | `[happy]` | vui vẻ |
| | `[warmly]` | ấm áp, chân thành |
| | `[sad]` | buồn, tiếc nuối |
| | `[surprised]` | ngạc nhiên, choáng ngợp |
| | `[curious]` | tò mò, gợi chuyện |
| | `[nervous]` | lo lắng, run run |
| | `[tired]` | mệt mỏi |
| | `[sarcastic]` | mỉa mai |
| Cách đọc | `[whispers]` | thì thầm, kể bí mật |
| | `[softly]` | nhẹ nhàng, sâu lắng |
| | `[slowly]` | đọc chậm |
| | `[dramatically]` | kịch tính |
| | `[mischievously]` | tinh nghịch |
| | `[shouting]` | hét lên |
| Âm thanh không lời | `[laughs]` | cười |
| | `[chuckles]` | cười khẽ |
| | `[giggles]` | cười khúc khích |
| | `[sighs]` | thở dài |
| | `[exhales]` | thở ra, thư giãn |
| | `[gasps]` | hít mạnh vì bất ngờ |
| Ngắt nghỉ | `[short pause]` | ngừng ngắn |
| | `[pause]` | ngừng ~1 giây |
| | `[long pause]` | ngừng ~2 giây |

- Chồng thẻ được: `[sad] [softly] …`. Không dùng chỉ dẫn hành động (`[grinning]`, `[standing]`): model không thể
  hiện được. Dấu `...` tạo ngập ngừng, `!` tạo năng lượng; kết hợp với thẻ.
- Mẫu hay dùng: mở `[excited]`, ngắm cảnh/kể nhẹ `[softly]`, cao trào `[dramatically]`, tiếc nuối `[sad]`, đoạn
  xuống nhịp trước câu kết `[warmly]`, câu kết `[excited]`.
- Gửi bảng thẻ này (ngắn gọn) cho người dùng lần đầu dùng skill trong dự án, để họ biết các thẻ có thể đổi.
- Model **Flash v2.5** không hiểu thẻ: vẫn giữ thẻ trong file; skill `elevenlabs-emotion-voiceover` tự bỏ thẻ trước
  khi tạo giọng.

**Giọng tự thu hoặc công cụ bên thứ 3:** không ghi thẻ vào lời; thay bằng **gợi ý cách đọc** ở cột tương ứng của
bảng đường cong (Bước 5), ví dụ "nhanh, hào hứng", "chậm, nhỏ lại", "ngừng 1 giây trước câu này".

## Bước 4: Ước tính thời lượng
- Đếm âm tiết sau khi bỏ thẻ (chạy Python). Tiếng Việt ~180–200 âm tiết/phút. Giọng ElevenLabs thường đọc nhanh
  hơn ước tính (Hà Giang Loop, 11/2026: 155 âm tiết = 45,8 s, ~203/phút).
- So với khung thời lượng: lời đọc dài hơn thì rút gọn và giữ các ý chính; ngắn hơn nhiều thì báo người dùng (video
  sẽ có đoạn chỉ có nhạc) chứ không độn chữ.
- Video motion có chữ lớn trên hình: video thường dài hơn lời đọc 40–60 % vì cần khoảng nghỉ cho người xem đọc chữ;
  ghi rõ "lời đọc ~X s, video ~Y s".

## Bước 5: Báo "đường cong cảm xúc của cả bài"
Gửi kèm kịch bản, **trước khi chọn model/giọng, tạo giọng hay người dùng thu âm**:
- Một bảng theo thứ tự lời đọc:

  | Đoạn | Thẻ / cách đọc | Cảm xúc / vai trò | Lý do |
  |---|---|---|---|
  | Mở đầu | `[excited]` | Gây chú ý | Hook: con số, tên hành trình |
  | … | … | … | … |
  | Kết | `[warmly]` → `[excited]` | … | … |

  Đoạn không có thẻ mới thì ghi "(giữ `[thẻ trước]`)". Giọng không phải ElevenLabs thì cột này ghi cách đọc gợi ý.
  Cột lý do dựa vào chính chữ trong lời đọc (vd "thong thả", "yên bình" → `[warmly]`) và vị trí của đoạn trong
  mạch (trước/sau cao trào).
- Một câu tóm hình dạng đường cong: cao trào ở đâu, đoạn lắng ở đâu, câu kết bật lên hay lắng xuống.
- Một dòng nói rõ đây là lựa chọn của Claude, chưa ai nghe thử, và người dùng đổi được cảm xúc của bất kỳ đoạn nào.
- Nếu có chỗ "cần kiểm tra" (Bước 1), liệt kê ngay dưới bảng.

## Bước 6: Lưu file, gửi và dừng chờ duyệt
Lưu hai file trong thư mục tài liệu của dự án (CapCut: thư mục dự án / `<assets>/_build/`; video motion:
`out/<video>/docs/`):
- `kich_ban_loi_doc.txt`: lời đọc **có thẻ**, mỗi phần một đoạn cách nhau một dòng trống. Đây là văn bản gửi model.
  Kịch bản dài thì chia phần, dòng phân cách ghi rõ "không copy dòng này".
- `kich_ban_phu_de.txt`: **không thẻ**, mỗi câu phụ đề một dòng, đúng thứ tự nói (đầu vào của `align_words.py` /
  `align_script.py` trong skill `voice-over-phu-de`; song ngữ thì dạng `Việt || English`, người dùng đưa bản dịch).

**Một nguồn duy nhất cho lời đọc (bắt buộc).** `kich_ban_loi_doc.txt` là **bản gốc duy nhất** của lời. Mọi chỗ khác
có lời (`kich_ban_phu_de.txt`, cột "Lời đọc" của `kich_ban.md` trong video motion, các cụm "từ kích hoạt" trong
`shotlist.md`) là **bản sao**, không bao giờ viết hay sửa tay:
- Sửa lời / thẻ: **chỉ sửa `kich_ban_loi_doc.txt`**, rồi chạy
  `python3 ~/.claude/skills/kich-ban-loi-doc/scripts/sync_loi.py <thư mục docs>`: script tạo lại `kich_ban_phu_de.txt`,
  ghi lại cột "Lời đọc" của `kich_ban.md` (đoạn thứ i → dòng bảng thứ i, số đoạn phải bằng số dòng) và báo mọi từ
  kích hoạt trong `shotlist.md` không còn trong lời.
- Trước khi gửi duyệt, sau mỗi lần sửa, và ngay trước khi tạo giọng: chạy thêm `--check` (không ghi gì, thoát 1 nếu
  lệch). Chỉ gửi / tạo giọng khi mọi dòng là `OK`. Dòng `THIẾU` ở `shotlist.md` thì sửa cụm từ kích hoạt cho khớp lời.
- Không ghi file lời theo nhiều lần ghi rời rạc (người dùng có thể mở file giữa chừng và thấy hai bản khác nhau):
  ghi `kich_ban_loi_doc.txt` xong là chạy `sync_loi.py` ngay trong cùng lệnh.
- Dự án CapCut (không có `kich_ban.md`): script chỉ tạo lại `kich_ban_phu_de.txt`.

Gửi file cho người dùng (SendUserFile) kèm bảng đường cong và ước tính thời lượng, rồi **dừng đến khi người dùng
duyệt**. Chạy trong một agent (không hỏi trực tiếp được): trả kịch bản và **chép nguyên bảng đường cong** vào báo cáo
để phiên chính đưa cho người dùng.

## Bước 7: Sửa theo góp ý
- Góp ý về cảm xúc: chỉ đổi thẻ/cách đọc, không đổi lời, rồi gửi lại bảng đường cong đã cập nhật.
- Góp ý về nội dung: sửa lời **trong `kich_ban_loi_doc.txt`**, chạy lại Bước 2–5, rồi `sync_loi.py` (không sửa tay
  `kich_ban_phu_de.txt` hay `kich_ban.md`), và `--check` phải sạch trước khi gửi lại.
- Giọng đã tạo rồi mà chỉ đổi cảm xúc một đoạn: nói rõ có thể tạo lại riêng đoạn đó (ước tính credit theo số ký tự
  đoạn đó) thay vì cả bài.

## Bàn giao
Đã duyệt → chuyển sang:
- Giọng ElevenLabs: `elevenlabs-emotion-voiceover` (Bước 3 trở đi: chọn model/giọng, demo, bản đầy đủ) với
  `kich_ban_loi_doc.txt`.
- Giọng tự thu / bên thứ 3: đưa người dùng `kich_ban_loi_doc.txt` kèm bảng cách đọc, chờ họ gửi file giọng.
- Sau khi có giọng: `voice-over-phu-de` (CapCut) hoặc `motion-studio/references/voice-over.md` (video motion).
