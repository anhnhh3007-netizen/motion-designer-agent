# Bố cục · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Toạ độ % theo khung (x từ trái theo W, y từ trên theo H). Px ghi cho 1920x1080 (16:9) và 1080x1920 (9:16).

## 1. Vùng an toàn
| Khung | Vùng | Giá trị |
|---|---|---|
| 16:9 1920x1080 | action-safe | lề 3,5 % → 67 px ngang, 38 px dọc |
| | title-safe (mọi chữ đọc được) | lề 5 % → 96 px ngang, 54 px dọc |
| | nguồn số liệu (chú thích nhỏ) | góc dưới trái/phải trong title-safe: y 92–95 %, cỡ 17–22 px |
| 9:16 1080x1920 | trên cùng (tên kênh, thanh trạng thái) | tránh chữ ở y 0–10 % (0–192 px) |
| | dưới cùng (nút, mô tả của nền tảng) | tránh chữ ở y 80–100 % (1536–1920 px) |
| | cột nút phải (TikTok/Reels) | tránh chữ ở x 88–100 %, y 45–85 % |
| | lề ngang chữ | ≥ 6 % (65 px) |

Ref B, C chỉ để **đồ hoạ trang trí** (viền xé, dải đen đáy, vệt cọ góc) trong vùng cấm; chữ luôn nằm trong y 20–77 %
(vox-09 a1–a3, vox-10 a1–a2).

## 2. Phần chung
- **Không có lưới cột cố định**; bố cục bám theo chủ thể: chủ thể ở trục giữa dọc (B, C) hoặc lệch phải 51–60 %W (A).
- **Một tiêu điểm mỗi khung**; khoảng trống lớn (A: nửa dưới hai bên chủ thể trống; B: > 95 % khung trống ở cảnh chữ).
- **Chữ to xếp lớp với ảnh**: ảnh/đĩa che một phần chữ (A), nhãn đè mép thẻ (C), chữ ngay trên đỉnh vật (B).
- **Nhãn nằm sát vật nó gọi tên** (cách 0–15 %W), nối bằng đường dẫn gấp khúc (A), mũi tên vẽ tay (B, C, kinh điển)
  hoặc đè lên mép vật (C).
- Vật nghiêng nhẹ khác nhau ±1–4° (C, kinh điển 5–10°); A, B không nghiêng (thẳng tuyệt đối).

## 3. Biến thể A · flat cutout (16:9)
Mặt phẳng: nền phẳng full khung; chủ thể chiếm 26–81 %W; lề chữ nhỏ nhất 4,3–7,6 %W; nửa dưới khung để trống hai bên.

**A1 · Mọc từ đường chân trời** (vox-08 shot 1): đường đất ở y 88,6 %, mọi vật mọc lên từ đó.
```
┌──────────────────────────────────────────────┐
│            ▲tháp                              │
│         ███████         ( đĩa teal )  1928    │ ← số 11,5 %H, x 68–81 %, chạm mép phải đĩa
│        █ cụm nhà █     (  Ø 33 %H  )          │   đĩa tâm (60 %, 40 %)
│  ▲     █  x26–76% █                           │
│ ▲▲▲    █          █                           │ ← tam giác teal x 20–28 %
│====xe====================================== y 88,6 % (đường đất)
│░░░░░░░░░░░ dải đất #AFAD96 ░░░░░░░░░░░░░░░░░░│
└──────────────────────────────────────────────┘
```
**A2 · Trao tay** (shot 2): hai tay vào từ hai mép, chữ khổng lồ ở giữa **sau tay**, đĩa vàng sau chữ lệch phải.
```
┌──────────────────────────────────────────────┐
│ ☆                 .( hào quang ).             │
│               ( đĩa vàng Ø 63 %H )            │
│ ✋═══ống═══ Medicine                           │ ← tay trái x 0–35 %, ống chéo −35°
│            ░░░░░ Forever ✋✋✋✋               │ ← dòng 2 thụt phải 18 %W; tay phải x 73–100 %
│                                             ☆ │   sao chỉ lộ một phần ở hai góc chéo
└──────────────────────────────────────────────┘
```
**A3 · Tên quanh đầu** (shot 3): đĩa đỏ sẫm sau đầu (Ø 44 %H ≈ 1,7 × bề rộng đầu), chữ đi ngang qua đầu ở y 28–52 %.
```
┌──────────────────────────────────────────────┐
│        Scienti(  ● ĐẦU  )                     │ ← dòng 1 bị đĩa che đuôi
│    Alexande(  đĩa đỏ    )Fleming              │ ← "Fleming" bắt đầu đúng mép phải đĩa
│              ███ người ███                    │   người x 31–81 %, cắt ngang thắt lưng ở đáy
│             █████████████                     │
└──────────────────────────────────────────────┘
```
**A4 · Chia đôi 45/55** (shot 4): mảng đỏ gạch x 0–44,5 % chứa khối chữ bậc thang (tâm y 54 %), ảnh sepia x 44,5–100 %,
nhân vật chỉ tay về khối chữ. Kích thước (đo 2026-11-23, khung 7,9–10,1 s): người cao từ y ~6 % (đỉnh đầu) tới đáy khung,
cắt ngang hông; **tâm đầu x ~72 %W, y ~28 %H**; tay chỉ chạm ranh giới đỏ/ảnh; cửa sổ trong ảnh ở x 50–62 %W (sau lưng
người). Khối chữ: "He noticed" x 9,5–23 %, y 42,3–46,3 %; "Something" x 4,3–29,4 %, y 47–55,3 % (gồm chân g);
"Strange" x 16,1–42,4 %, y 54,6–66,4 % (cỡ chữ: `typography.md` §4).
```
┌──────────────────┬───────────────────────────┐
│                  │  cửa sổ      ● đầu  💡     │
│   He noticed     │             █████         │
│ Something        │  ☜══════   ███████         │ ← tay chỉ sát ranh giới
│      Strange     │             █████         │
└──────────────────┴───────────────────────────┘
   x 0–44,5 %          x 44,5–100 %
```
**A5 · Camera ảo + nhãn chú thích** (shot 5): ảnh lớn ≥ 1,6× khung; nhãn hộp vàng cố định 11,7 %W × 7,2 %H ở scale 1,
cách vật 10–15 %W, đường dẫn 2 đoạn (ngang ngắn 2,5 %W sát hộp + chéo đến vật), gắn ở giữa cạnh hộp phía vật.
```
┌──────────────────────────────────────────────┐
│                               ┌──────┐        │
│                         ╱─────│ Mold │        │ ← đường kem trên nền tối
│  ┌──────────┐          ✺ nấm   └──────┘        │
│  │ Bacteria │──╲                               │ ← đường đen trên nền sáng
│  └──────────┘   ╲● khuẩn lạc                   │
└──────────────────────────────────────────────┘
```
Nhãn tiêu đề (shot 1): hộp vàng x 40,5–90,5 %, y 64,7–78,7 % (cao 15 %H), đè lên mép dưới ảnh tròn ~10 %H, mép trái
lệch 0,4 %W so với mép trái ảnh tròn.

## 4. Biến thể B · archive screen (9:16 gốc)
Trục đối xứng dọc ở giữa; chữ đơn dòng ở tâm (y 49–50 %) hoặc ở 1/3 trên (y 22–38 %) ngay trên vật.

**B1 · Một từ ở tâm** (a2 cụm A, a3 A): một từ duy nhất, x 50 %, y 50 %, rộng 9–34 %W.
```
┌──────────┐
│≡≡≡≡≡≡≡≡≡≡│  scanline toàn khung, nền #C1C1C1
│          │
│ Foundation│ ← y 50 %
│          │
│≡≡≡≡≡≡≡≡≡≡│
└──────────┘
```
**B2 · Người cắt + nhãn tay** (a1 B): người B&W giữa-phải (x 33–93 %, y 21–90 %), đạo cụ màu phối cảnh dưới chân, nhãn
serif nghiêng ở khoảng trống trái đầu (x 33–53 %, y 23–26 %), mũi tên vẽ tay cong từ cằm lên chữ.
**B3 · Vật trồi trên sân khấu sáng** (a1 E, a2 shot 19): chữ HOA ở y ≈ 38 %, vật ở giữa-dưới (y 42–70 %), vầng
teal/elip sau vật mở từ dưới lên.
```
┌──────────┐
│          │
│BEHIND YOUR WI-FI.│ ← y 38 %, x 16–84 %
│  ╲│││╱    │ ← ăng-ten
│ ▓ROUTER▓ │ ← y 42–70 %
│(vầng teal)│
└──────────┘
```
**B4 · Khung tranh + caption** (a3 E): khung tranh x 21–79 %, y 26–64 %; caption 2 dòng chữ thường ngay dưới, cách 2 %H
(y 67–73 %); lề hai bên 20 %W.
**B5 · Vòng tròn + nhãn bậc thang** (a3 B): 6 vòng đồng tâm (Ø 8–80 %W) tâm (50 %, 50 %); nhãn xanh 40 %W × 6 %H xếp
dọc cách nhau 2 %H, mỗi nhãn sau lệch phải 5–15 %W.
**B6 · Hàng caption ngang** (a1 C): 3 cụm từ cùng hàng y 36 %, cách nhau ~23 %W, trên một "canvas rộng" 180 %W cho
camera lia.

**Sang 16:9**: giữ trục giữa; chữ dùng hệ số k = 1,4 (`typography.md`); vật trồi/khung tranh cao 55–65 %H; đặt chữ ở
y 22–30 % hoặc 50 %; collage người (B2) đặt người lệch phải 55–70 %W và nhãn ở 30–45 %W.

## 5. Biến thể C · paper collage (9:16 gốc)
Lớp cố định cả video, **không bao giờ di chuyển** (a1, a2):
```
┌──────────────────────────┐
│▒│              ▀ cọ vàng │▒│ ← viền báo xé x 0–4 % và 96–100 % (gốc: mảnh xé không đều 3–7 %W, chỗ lồi tới 8 %); cọ vàng góc trên chỉ x 88–100 %, y 0–2,3 %
│▒│  VÙNG HÌNH  y 5–70 %   │▒│
│▒│  ┌──────────────────┐  │▒│ ← thẻ ảnh màn hình/bản đồ x 3–95 %, y 20–52 % (~16:10), nghiêng −1,5…−2°, viền 1–1,5 %W; băng dính TUỲ CHỌN
│▒│  │  thẻ 1           │  │▒│
│▒│  └──────────────────┘  │▒│
│▒│  ▬▬ NHÃN BĂNG ▬▬       │▒│ ← nhãn đè mép dưới thẻ: top = card.bottom − 0,6 × cao nhãn
│▒│  ┌──────────────────┐  │▒│
│▒│  │  thẻ 2           │🎞 │▒│ ← sticker đè góc thẻ, chòi ra 30–50 % cỡ sticker
│▒│  └──────────────────┘  │▒│
│▒│   ███ PHỤ ĐỀ ███       │▒│ ← y 72–77 % (tâm 74–75 %), căn giữa, cố định
│▒│        (trống)         │▒│ ← y 78–93 % để trống
│▀▀ cọ vàng ▓▓▓ giấy đen xé răng cưa ▓▓▓▓▓▓▓▓▓│ ← y 93–100 % (mép trên răng biên độ ~20 px); cọ vàng dưới-trái x 0–10 %, y 89–97 %
└──────────────────────────┘
```
Đo lại 2026-11-23 (vox-10 1,0 / 3,8 / 12,0 s; check-c). Thẻ **ảnh in/tài liệu/polaroid**: thẻ x 8–92 %, viền 2–3 %W, băng dính 2
góc trên (vd thẻ McDonald's 3,8 s: x 6–89 %, y 13–42 %, băng ~14 % rộng thẻ × 2,3 %H, xoay ~±20–30°).

**Thứ tự lớp C** (dưới → trên): giấy nền + viền xé + dải đáy (cố định) → đốm cọ vàng / tia → thẻ ảnh → sticker → nhãn băng
→ nhân vật/vật nửa thân → **phụ đề (luôn trên cùng)**. Đốm vàng của blob-zoom, sau khi thẻ phóng xong, nằm **sau thẻ** và
chỉ ló 1–3 %H ở mép trên/dưới thẻ (vox-10 2,6–3,9 s: ló x 35–55 %, y 19–21 %), không còn là đốm to dưới-trái.
**C2 · Biểu tượng + nhãn ×2** (a1 trang 2a): hai cụm "đốm cọ vàng Ø 40 %W + vật cắt + nhãn giấy xé" xếp ngang, mỗi cụm
35–40 %W, so le dọc 4 %H; cụm 2 có thể tràn mép phải khi vào.
**C3 · Đốm + vật + tia** (a1 1a, a2 3b): đốm vàng Ø 45 %W tâm (50 %, 20 %); vật cắt nền đặt **trong** đốm, tia 8–12 vạch
quanh đốm; ảnh phụ trong mảnh giấy xé ở hai góc trên.
**C4 · Thẻ trên + nhân vật dưới phải** (a2 4b, CTA; vox-10 2,4–3,9 s): thẻ y 14–52 %, nhân vật x 55–100 %, y 54–100 %
nằm **sau** phụ đề (phụ đề luôn lớp trên cùng; đo lại 2026-11-23: chữ "FIND OUT" đè lên áo người), vào bằng trồi từ đáy
16–18 khung `bezier(.15,.85,.3,1)`, rời bằng chìm xuống đáy cùng cú push trang (12 khung, ease-in); nhãn CTA dưới thẻ lệch
trái (x 2–74 %), mũi tên đỏ nối nhãn. Trong style của người dùng: nhân vật thay bằng **ảnh tư liệu
cắt** hoặc biểu tượng (không người thật, xem `proposals.md`).

**Sang 16:9** (a1, a2 đều đề xuất hai cách):
- (a) **Cột giữa** rộng 1080 px (x 21,9–78,1 %) giữ nguyên bố cục dọc thu theo chiều cao (phần ngoài cột là giấy + viền
  xé + cọ góc); phụ đề y 75 %, hai bên có thể đặt sticker phụ.
- (b) **Chia đôi**: cụm thẻ + nhãn bên trái x 8–55 %, phụ đề/nhân vật/vật bên phải x 58–92 %; phụ đề vẫn ở y 72–78 %.
```
(b) ┌▒───────────────────────────────────────────▒┐
    │▒ ┌───────────────┐        ( đốm vàng )      ▒│
    │▒ │  thẻ ảnh      │🎞         🎙 vật          ▒│
    │▒ └───────────────┘                          ▒│
    │▒ ▬▬ NHÃN BĂNG ▬▬     ███ PHỤ ĐỀ ███         ▒│ ← y 75 %
    │▓▓▓▓▓▓▓▓▓▓ giấy đen xé đáy y 93–100 % ▓▓▓▓▓▓▓▓│
    └──────────────────────────────────────────────┘
```

## 6. Kinh điển (vox-01…07)
- **Tài liệu nghiêng** 5–10° (vox-07 ~8°) trên nền navy/đen, câu tô dạ quang; đồ vật cắt rời quanh tài liệu.
- **Ảnh cắt giữa khung trên nền đen** + nhãn sans HOA trắng căn phải, số liệu tách dòng (vox-06); bản vẽ kỹ thuật mờ phía sau.
- **Chân dung trái – chữ phải** bất đối xứng (vox-04).
- **Sơ đồ tròn giữa khung, nhãn bên phải** (vox-05); **thanh thời gian ở đáy** y 88–94 % (vox-03).
- Nguồn số liệu: chữ nhỏ góc dưới biểu đồ (luật người dùng).

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): A4 thêm kích thước người và hộp chữ đo được; C: cọ góc trên x 88–100 %, cọ dưới x 0–10 %, thẻ ảnh màn hình x 3–95 % y 20–52 % viền 1–1,5 %W, băng dính tuỳ chọn, thứ tự lớp (phụ đề trên cùng, nhân vật sau phụ đề), đốm vàng chỉ ló sau thẻ; C4 sửa "đè lên phụ đề" thành "sau phụ đề".
