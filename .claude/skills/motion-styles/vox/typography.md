# Chữ · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Cỡ ghi theo **% chiều cao khung (%H)**. Biến thể A đo trên khung ngang nên px = %H × 1080. Biến thể B, C đo trên khung
dọc 720x1280: cột "9:16" = %H × 1920 (khi dựng 1080x1920); cột "16:9" = %H × 1080 × **k**, với **k = 1,4 (B)** và
**k = 1,2 (C)**, để chữ không quá nhỏ trên khung ngang (agent vox-09 a2/a3 và vox-10 a1/a2 đều khuyên tăng 1,2–1,6×).
"cap" = chiều cao chữ hoa; font-size ≈ cap ÷ 0,70–0,72 với các font dưới đây.

## 1. Kiểm tra font có dấu tiếng Việt (đã chạy 2026-11-23)

### Lệnh yêu cầu (fontcheck.mjs)
```
node ~/.claude/skills/motion-studio/scripts/fontcheck.mjs "Avenir Next" "Helvetica Neue" "Bodoni 72" "Didot" \
  "Montserrat" "Be Vietnam Pro" "Playfair Display" "Futura" "Inter" "Times New Roman" \
  --text "Vì sao bầu trời màu xanh? Ánh sáng tán xạ"
```
Kết quả: OK Avenir Next · OK Helvetica Neue · OK Bodoni 72 · OK Didot · OK Montserrat · **THIẾU** Be Vietnam Pro ·
**THIẾU** Playfair Display · OK Futura · **THIẾU** Inter · OK Times New Roman (7/10 hiển thị được). Lần hai:
Montserrat, Baskerville, Georgia, Helvetica Neue: 4/4 OK. "THIẾU" ở đây = chưa cài trên máy (Chromium headless không thấy);
ba font này vẫn dùng được qua `@remotion/google-fonts` (gói 4.0.544 có sẵn ở `~/.motion-studio/remotion_lib`).

### Cảnh báo: "OK" của fontcheck.mjs chưa đủ
`fontcheck.mjs` chỉ so bề rộng cả chuỗi với monospace, nên font **thiếu một phần dấu** vẫn ra "OK" (trình duyệt tự lấy
glyph thiếu từ font khác, chữ bị lệch nét). Đã kiểm thêm **từng ký tự** (ă â đ ê ô ơ ư + 5 thanh trên mọi nguyên âm, chữ
thường và hoa, đậm 400/700/900, thẳng và nghiêng) bằng cách đo mỗi ký tự với hai font dự phòng khác nhau (monospace và
Times New Roman): bề rộng khác nhau = ký tự đó do font dự phòng vẽ.

| Font (macOS) | Kết quả từng ký tự | Dùng được? |
|---|---|---|
| Helvetica Neue (thẳng + nghiêng) | đủ dấu | **Có** |
| SF Pro Display | đủ dấu | **Có** |
| Arial · Seravek · Athelas · Big Caslon | đủ dấu | Có |
| Montserrat (máy đã cài) | đủ dấu | **Có** |
| Baskerville (thẳng + nghiêng) · Georgia (thẳng + nghiêng) · Times New Roman | đủ dấu | **Có** |
| **Avenir Next**, Avenir Next Condensed, Avenir | **thiếu** ơ, ả ạ ằ…ặ ầ…ậ ẻ ẽ ẹ ề…ệ ỉ ị ỏ ọ ồ…ộ ờ…ợ ủ ụ ỳ ỷ ỹ ỵ, Ơ Ư… | **Không** |
| **Bodoni 72** | **thiếu** ơ ư ả ẳ ẩ ẻ ể ỉ ỏ ổ ờ…ợ ủ ừ…ự ỷ, Ơ Ư Ự | **Không** |
| **Didot** | **thiếu** ơ ư ả ạ ẳ ặ ẩ ậ ẻ ẹ ể ệ ỉ ị ỏ ọ ổ ộ ờ…ợ ủ ụ ừ…ự ỷ ỵ | **Không** |
| Futura · Gill Sans · Hoefler Text · Charter · Iowan Old Style · Arial Black | thiếu nhiều dấu | Không |

Google Fonts (`@remotion/google-fonts`, có subset `vietnamese` trong gói): **Montserrat, Be Vietnam Pro, Inter, Archivo,
Plus Jakarta Sans, Manrope, Playfair Display (có Italic), Libre Bodoni (có Italic), Cormorant (có Italic)**.
Không có subset vietnamese: Bodoni Moda, Instrument Serif, DM Serif Display (không dùng).

Đoạn kiểm từng ký tự (chạy từ một thư mục có `playwright` trong `node_modules`, đổi `ST=italic` để kiểm nghiêng):
```js
// vn_glyphs.mjs · node vn_glyphs.mjs "Font A" "Font B"
import { chromium } from 'playwright';
const fonts = process.argv.slice(2), ST = process.env.ST || '';
const chars = 'ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵĂÂĐÊÔƠƯẦẶỆỘỰỲ';
const b = await chromium.launch(); const p = await b.newPage(); await p.setContent('<canvas id=c></canvas>');
const r = await p.evaluate(({ fonts, chars, ST }) => { const g = document.getElementById('c').getContext('2d');
  return fonts.map(f => { const miss = new Set(); for (const wt of [400, 700, 900]) for (const ch of chars) {
    g.font = `${ST} ${wt} 80px "${f}", monospace`; const a = g.measureText(ch).width;
    g.font = `${ST} ${wt} 80px "${f}", "Times New Roman"`; if (Math.abs(a - g.measureText(ch).width) > .01) miss.add(ch); }
    return { f, miss: [...miss].join('') }; }); }, { fonts, chars, ST });
await b.close(); for (const x of r) console.log(x.miss ? `THIẾU ${x.miss}` : 'ĐỦ dấu', '·', x.f);
```
Với Google Fonts: nạp bằng `loadFont(..., { subsets: ['latin','vietnamese'] })` rồi kiểm lại trong khung render
(`rmx.mjs contact`) bằng một câu có "ơ ư ặ ộ ữ ỹ".

Kiểm từng ký tự cho font **web** (2026-11-23, đoạn kiểm trên nhưng nạp font qua `<link>` Google Fonts và
`await document.fonts.load(font, chars)` trước khi đo): **ĐỦ dấu** · Plus Jakarta Sans 700/800 · Be Vietnam Pro 800 ·
Playfair Display Italic 600/700 · Libre Bodoni Italic 600 · Cormorant Italic 700.

## 2. Font gốc → font thay thế
| Vai trò | Font gốc (nhận diện) | Thay thế 1 (khuyên dùng) | Thay thế 2 / dự phòng máy | Dẫn chứng |
|---|---|---|---|---|
| A · chữ lớn, nhãn, khối chữ | sans **hình học bo tròn** Bold (kiểu Gilroy: o, S tròn đầy, a 2 tầng, g 1 tầng, e mở); check-a xác nhận trên khung 10,1 s | **Plus Jakarta Sans 800** (Google): rộng/cao "Strange" 3,91 (gốc 3,96), độ phủ mực 0,37 (gốc 0,39) | Be Vietnam Pro 700 (rộng hơn gốc ~3–8 %, nét mảnh hơn: thêm `letterSpacing -0.02em`) · máy: **Helvetica Neue Bold** (3,97, nhưng cứng, hẹp ở chữ tròn) | vox-08 shot 4, đo 2026-11-23 |
| B · câu khẳng định HOA | grotesk không chân Bold (Helvetica Neue / Inter) | **Helvetica Neue Bold** (máy) | Inter 700 (Google) · Archivo 700 | vox-09 a1 A, D, E |
| B · từ dẫn, nhãn, caption | serif Didone **nghiêng**, tương phản cao, **hẹp**, nét **đậm** (~600), x-height lớn (~0,5 cao asc–desc), J/w không đuôi hoa | **Playfair Display Italic 600 + `scaleX(.8)`** (xem chú thích dưới bảng) | Libre Bodoni Italic 600 + `scaleX(.85)` (x-height thấp hơn) · Cormorant Italic 700 (bề rộng khớp không cần co, nhưng nét mảnh, x-height 0,41) · máy: Baskerville Italic + `scaleX(.75)` | vox-09 a1 B/C/F, a2, a3, check-b |
| B · chữ giao diện (ô tìm kiếm) | sans hệ thống Regular | SF Pro Display Regular | Helvetica Neue Regular | vox-09 a3 H |
| B · nhãn xanh | grotesk Bold Title Case | Helvetica Neue Bold | Inter 700 | vox-09 a3 B |
| C · phụ đề, tiêu đề, nhãn băng | sans hình học **Black** HOA (Montserrat Black/ExtraBold) | **Montserrat 900** (máy đã có; hoặc Google) | Be Vietnam Pro 900 (Google) | vox-10 a1, a2 |
| Kinh điển · câu, tiêu đề biểu đồ | sans grotesk đậm HOA | Helvetica Neue Bold | Be Vietnam Pro 700 | vox-01, 04, 06 |
| Kinh điển · từ khoá | serif nghiêng (màu) | Playfair Display Italic | Baskerville Italic | vox-01 "cloud" |
| Kinh điển · số lớn trên lịch | serif đen đậm | Playfair Display 900 | Georgia Bold | vox-05 |

**Bề rộng font B (đo 2026-11-23)**: cùng chiều cao mực "Making" (92 px = 4,8 %H ở 1080x1920), gốc rộng "Making" 245 px
(22,7 %W), "wasn't" 201 px, "Films" 173 px. Playfair Display Italic 400 rộng hơn **+25 %** (check-b đo theo font-size:
+18–20 %), 600 rộng hơn +31 %; `letterSpacing` âm không đủ bù (−0,04em chỉ bớt ~7 %). Cách bù: bọc từ trong
`<span style={{display:'inline-block', transform:'scaleX(.8)', transformOrigin:'center'}}>` (co ngang giữ nguyên x-height
và cao chữ; nét đứng mảnh đi 20 % nên dùng 600 thay 400). Kiểm sau khi dựng: "Making" ở 4,8 %H rộng **22–23 %W**.
Tránh glyph đuôi hoa (J, w có swash) nếu font có `ss`/`swsh`: không bật `font-feature-settings` swash.

**Không dùng**: Avenir Next, Didot, Bodoni 72, Futura, Gill Sans (thiếu dấu, xem bảng 1).

Nạp Google Fonts trong Remotion:
```ts
import { loadFont as loadPJS } from '@remotion/google-fonts/PlusJakartaSans';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadMont } from '@remotion/google-fonts/Montserrat';
export const FONT_A = loadPJS('normal', { weights: ['800'], subsets: ['latin', 'vietnamese'] }).fontFamily;
export const FONT_B_SERIF = loadPlayfair('italic', { weights: ['600'], subsets: ['latin', 'vietnamese'] }).fontFamily;
export const B_SERIF_SCALE_X = 0.8; // bù bề rộng Playfair so với gốc (xem trên)
export const FONT_C = loadMont('normal', { weights: ['800', '900'], subsets: ['latin', 'vietnamese'] }).fontFamily;
export const FONT_GROTESK = '"Helvetica Neue", "SF Pro Display", Arial, sans-serif';
```

## 3. Phần chung về chữ (mọi biến thể)
- **Chữ không có hoạt cảnh ra**: rời khung bằng cắt cứng, bị camera mang đi, bị wipe/thẻ mới che, hoặc nhoè 4 khung rồi
  cắt (B). (vox-08 a1 + a2, vox-09 a1–a3, vox-10 a1 + a2: 7/7 agent cùng ý.)
- Chữ **vào theo đơn vị lời**: ký tự (0,05–0,08 s), từ (0,1–0,5 s), cụm 1–3 từ (0,35–0,9 s), khớp mốc lời đọc.
- **Tracking âm** (-0,01 đến -0,03 em), **line-height chặt** 0,8–1,1; không bao giờ chữ thưa.
- Không viền nét, không bóng đổ cho chữ (trừ C: viền kem quanh phụ đề).
- Nhấn từ khoá bằng **màu** (A: đỏ sẫm/cam/nghệ), **đổi họ chữ** (B, kinh điển: serif nghiêng), hoặc **vệt cọ vàng + gạch
  đỏ đứt** (C), không bằng in nghiêng giả hay gạch chân thẳng.
- Tiếng Việt dài hơn tiếng Anh ~15–30 %: tính lại bề rộng; cụm phụ đề C tối đa ~16 ký tự/dòng ở 9:16, ~22 ở 16:9.
  Dấu chồng (ặ, ộ, ữ) cần line-height ≥ 0,95 cho chữ hoa có dấu (Ặ, Ộ) để không chạm dòng trên.

## 4. Biến thể A · flat cutout (vox-08, khung ngang)
| Cấp | Cỡ font %H (px @1080) | Đậm · kiểu | Tracking · leading | Màu | Dẫn chứng |
|---|---|---|---|---|---|
| Từ khổng lồ, 1 từ/dòng, 2 dòng chồng | 19–20 % (205–216 px) | 700 · Title Case | -0,02em · **0,7–0,8** (dòng 2 thụt phải ~18 %W) | `A.ink` / từ khoá `A.oxblood` | shot 2 "Medicine Forever" |
| Tên người 3 dòng quanh đầu chủ thể | 13 % (140 px) | 700 · Title Case | -0,02em · 1,1 | `A.ink`, `A.oxblood`, `A.orange` | shot 3 |
| Năm/số lớn | 11,5 % (124 px) | 700 · số lining | -0,01em | `A.ink` | shot 1 "1928" |
| Chữ trên nhãn tiêu đề (hộp vàng) | 8,7 % (94 px) | 700 · Title Case | -0,01em · 1 dòng, lề trong 2 %W | `A.oxblood` trên `A.label` | shot 1 |
| Khối bậc thang trên mảng đỏ | **5 / 9 / 12,5 %** (54 / 97 / 135 px), cỡ tăng dần, **dòng cuối to nhất** (đo 2026-11-23: cap 40 / 71 / 95 px; rộng 263 / 481 / 506 px; check-a 52 / 97 / 140 px) | 700–800 · Sentence | -0,01em · **0,8–0,85** (khoảng baseline = 0,8 × cỡ dòng dưới; chân g dòng 2 chồng lên đỉnh S dòng 3); lề trái 9,6 / 4,3 / 16,2 %W; tâm khối y 54 % | `A.cream` ("He noticed", "Strange"), từ khoá `A.saffron` ("Something") | shot 4 |
| Nhãn chú thích (hộp vàng nhỏ) | 3,2–3,4 % (34–37 px) ở scale 1 của "world" | 700 · Title Case | 0 · căn giữa, hộp rộng cố định 225x78 px | `A.oxblood` trên `A.label` | shot 5 |

Cách vào/ra (khung 60 fps, đã lượng tử 12 fps: `f = Math.floor(frame/5)*5`):
| Kiểu | Thời lượng | Easing | Chi tiết | Dẫn chứng |
|---|---|---|---|---|
| Fade tại chỗ | 6–10 khung (0,1–0,15 s) | tuyến tính / `Easing.out(Easing.quad)` | dùng **opacity** (chữ đỏ sẫm giữa chừng thành cam trên nền vàng: đúng như gốc) | shot 2, 3, 4 |
| Fade + trồi | 9–22 khung | `Easing.out(Easing.cubic)` | translateY 2,4 %H → 0 (từng chữ số so le 38/48/52/62 khung) | shot 1 "1928", shot 3 "Fleming" |
| Trồi trong mặt nạ hộp | 12–16 khung, từ 2 trễ 6 khung | `Easing.out(Easing.cubic)` | `overflow:hidden`, translateY 100 % → 0 | shot 1 nhãn |
| Phóng từ góc neo | 28 khung (0,47 s) | `bezier(.2,.6,.35,1)` | scale 0 → 1, `transformOrigin: right bottom` | shot 3 "Scientist" |
| Lộ theo hộp mở | 30–45 khung | `bezier(.35,0,.25,1)` | chữ nằm trong hộp, hộp `clip-path inset` mở từ đầu đường dẫn | shot 5 |
| So le giữa từ | 8–30 khung (0,13–0,5 s) theo lời | | | shot 1–4 |
| Mốc khối bậc thang sau wipe | từ đầu ~70 khung sau t0 của wipe (≈ 45 khung sau khi ảnh mới dừng ở t0+26) | | từ → từ cùng dòng +12; dòng → dòng +16 (nhịp đọc liền) đến +34 (ngắt nghỉ); mỗi từ fade 6–8 khung | vox-08 shot 4: He 8,60 · noticed 8,80 · Something 9,07 · Strange 9,63 s (wipe t0 7,43 s) |
| Ra | 0 khung (cắt) · hoặc fade 4–6 khung · hoặc theo camera | | | shot 1, 4 |

## 5. Biến thể B · archive screen (vox-09, khung dọc)
| Cấp | Cỡ | 9:16 px | 16:9 px | Đậm · kiểu | Tracking · leading | Dẫn chứng |
|---|---|---|---|---|---|---|
| Câu khẳng định HOA, 1 dòng | cap 3,1 %H → font 4,3 % | 83 | 66 | Bold 700 · UPPERCASE | -0,02em · 1 dòng | a1 A, D, E |
| Một từ ở tâm khung (chữ đệm) | cao asc–desc 3,4–4,6 % → font 4,8 % | 92 | 74 | Italic 400–500 · Title/thường | -0,03em | a2 cụm A, a3 A |
| Cụm dẫn lớn ("During WW2") | cap 4 % → font 5,8 % | 111 | 89 | Italic 400 · thường + số | -0,03em | a1 F |
| Nhãn chú thích / caption | cap 2,2–2,6 % → font 3,2–3,6 % | 61–69 | 49–55 | Italic 400 · **chữ thường toàn bộ** | -0,03em · 1,0 | a1 B/C, a3 E |
| Cột số năm cuộn | cao 3,5 % → font 4,8 %; bước dòng 5,8 % | 92 (bước 111) | 74 (bước 89) | Italic, số old-style | | a2 cụm C |
| Nhãn chữ nhật xanh | cap 2,6 % → font 3,6 % | 69 | 55 | Bold 700 · Title Case, trắng ngà | 0 | a3 B |
| Ô tìm kiếm | cao 2 % → font 2,8 % | 54 | 43 | Regular · thường | 0 | a3 H |

Hai dòng chồng (a2 shot 17): dòng nhỏ 2 %H trên, dòng to cap 3 %H dưới, **leading âm** (dòng sau chạm chân dòng trên).
Màu: `B.inkDark` trên nền sáng; `B.inkLight` trên đen/footage. Mọi chữ có lệch RGB (xem `textures.md` §10; hướng dấu
kênh **đảo** giữa nền sáng và nền tối). Font serif B: Playfair Display Italic 600 co `scaleX(.8)` (mục 2).

**Giờ đổi từ** = giờ đọc của từ (`wordAt()` của motion-voiceover). Không có lời: nhịp **không đều** 0,2–0,4 s/từ
(12–24 khung), từ cuối/từ khoá sống gấp 1,5–2× và vào chậm nhất (scale 0,68, 30 khung).

Cách vào (khung 60 fps; đồ hoạ lượng tử 10 fps `Math.floor(frame/6)*6`, riêng gõ ký tự dùng khung thật):
| Kiểu | Thời lượng | Easing | Chi tiết | Dẫn chứng |
|---|---|---|---|---|
| **Gõ ký tự "rơi-bật"** | 3–4 khung/ký tự (0,05–0,07 s) | bậc | khung đầu của ký tự: translateY +0,5–0,6em, scale 0,85, opacity 0,7; khung sau về baseline. Dòng căn giữa, giãn hai phía | a1 A "EVERYONE", F "During WW2" |
| **Gõ có con trỏ** | 4 khung/ký tự | bậc | con trỏ `width .12em` màu mực; nhấp nháy 16 khung/chu kỳ khi đứng; có thể gõ vào **hộp chọn** rộng cố định | a1 D, a3 H |
| **Từng từ nhoè → nét** | 6–8 khung/từ, so le 6–14 khung (E) hoặc 24–48 khung (C) | `Easing.out(Easing.cubic)` | blur 8 → 0 px, opacity 0,35 → 1, không dịch | a1 C, E |
| **Từ đơn bật cỡ** | vào trong **2–5 bậc 10 fps (12–30 khung)**; từ sống **12–36 khung**, **từ cuối giữ tới cú cắt** | `bezier(.2,.8,.3,1)` / `(.2,.9,.3,1)`, đuôi ease-out dài | scale đầu **0,82–0,88** cho từ giữa câu (vd 0,88 → 0,97 → 1; 0,85 → 1), **0,68** cho từ cuối/từ khoá (0,68 → 0,86 → 0,93 → 0,975 → 0,99 → 1, 30 khung). **Không vượt**, các từ thay nhau **liền khung**, cắt cứng sang từ sau. Khung xám trống: 6 khung (1 bậc) ở **đầu shot** trước từ đầu tiên; giữa chuỗi chỉ khi ref có (a3 "Technologies": 2 khung) | a2 cụm A, a3 A, check-b (vox-09 8,27–9,87 s: wasn't 0,10 · Just 0,40 · Making 0,60 · Films 1,00 s → sống 18 / 12 / 24 / ≥ 36 khung) |
| Từng từ đậm dần | 12 khung (caption), 18–30 khung (chữ trên sơ đồ) | tuyến tính | opacity 0,3 → 1, không dịch | a2 shot 17, a3 E |
| Từng ký tự trượt lên + đậm | 8–12 khung/ký tự, so le 5 khung | `bezier(.2,.8,.2,1)` | translateY 2,5 %H → 0, opacity 0 → 1 | a3 F "Editors" |
| Ký tự so le ngẫu nhiên trên giấy xé | delay 0–24 khung (seed), mỗi ký tự 6 khung | | giấy `scaleX 0→1` 18 khung trước | a2 shot 19 |
| Ra | cắt cứng · hoặc nhoè 0 → 6 px trong 4 khung rồi cắt · hoặc motion blur ngang 2 khung | | | a1 A, D |

## 6. Biến thể C · paper collage (vox-10, khung dọc)
| Cấp | Cỡ | 9:16 px | 16:9 px | Đậm · kiểu | Tracking · leading | Dẫn chứng |
|---|---|---|---|---|---|---|
| Phụ đề thường (cụm 1–3 từ) | cap 3,4 % (a2) – 4,3 % (a1) → font 4,9–6,1 % | 94–117 (chọn **104**) | 64–79 (chọn **68**) | Montserrat 900 · UPPERCASE | -0,01em · 1 dòng (tối đa 2) | a1, a2 |
| Phụ đề **từ khoá** / tiêu đề | cap 5 % → font 7,1 % | 137 | **92–96** | 900 · UPPERCASE | -0,01em · 0,95 | a2 "SEEDANCE", a1 "VOX STYLE / WITH AI?" |
| Nhãn băng (đen/sáng) | cap 1,6–2 % → font 2,3–2,9 % | 44–55 | 32–36 | 800 · UPPERCASE, "→" và "·" làm phân cách | 0,02em | a1, a2 |
| Chữ danh sách trong thẻ | ~1,5 %H | 29 | 26 | 800 · UPPERCASE | 0 | a1 1c |

Phụ đề: màu `C.ink`, **viền kem** `C.inkOutline` dày 3–4 px trên 720 ngang (≈ 6–8 px ở 1080 ngang) + bóng
`0 3px 6px rgba(0,0,0,.25)`; dùng `paint-order: stroke fill; -webkit-text-stroke: 12px #E0D8C8` (nửa trong bị phủ, nhìn
thấy ~6 px). Từ khoá: vệt cọ vàng sau chữ (rộng 110–112 % chữ, cao 70 % cỡ chữ, lệch trái ~6 %, lệch xuống 15 %) +
4–6 gạch đỏ đứt `C.red` dưới chữ (cao ~0,6 %H, rộng 10–14 % chữ mỗi gạch, xoay ±3°, cách chân chữ 1 %H).
**Cụm từ khoá (`key: true`) áp cho cả cụm**, không cho riêng một từ: mọi từ trong cụm cỡ 137 px; **một** vệt cọ chạy sau
cả cụm (rộng 108–112 % cụm, tràn hai đầu ~5 %, xoay −2…−4°); 4–6 gạch đỏ chia đều dưới cả cụm (vox-10 "FIND OUT",
check-c). Nét khoanh/vệt tô trong ảnh liên quan bắt đầu 6–9 khung **trước** khi cụm từ khoá pop (`motion.md` §8).

Cách vào/ra (khung 60 fps, **không** lượng tử):
| Kiểu | Thời lượng | Easing / spring | Chi tiết | Dẫn chứng |
|---|---|---|---|---|
| **Pop phụ đề** | đỉnh ở khung 8–10, lắng 12–24 khung | `spring({fps:60, config:{damping:11, stiffness:220–320, mass:.6}})` từ 0,45–0,6 → 1 | vượt **1,09–1,16**; rotate **tuỳ chọn** 0…−2° → 0 trong 12 khung (nhiều cụm vào thẳng, check-c không thấy xoay ở 2,4–3,9 s); vệt vàng + gạch đỏ xuất hiện **cùng khung** và scale theo chữ | a1 (k=320, từ .45, vượt 1,12–1,16), a2 (k=220, từ .5, vượt ~1,10), check-c |
| Đổi cụm | mỗi 21–54 khung (0,35–0,9 s) | | cụm mới thay cứng cụm cũ (không fade) | a1, a2 |
| Cụm "câu hỏi" vào lệch | 8 khung | spring trên | bắt đầu ở 30 % cỡ, lệch trái rồi về giữa | a2 "I GOT?" |
| Nhãn băng | 10 khung | spring damping 12 | scaleX & scaleY 0,3 → 1,08 → 1, gốc ở tâm; trễ 6 khung sau vật nó gọi tên | a1, a2 |
| Danh sách gõ | 18 khung/mục | bậc | lộ ký tự từ trái | a1 1c |
| Ra | 0 khung (cắt sang cụm sau) | | | a1, a2 |

## 7. Kinh điển (vox-01…07, phân tích nhanh)
- Câu sans đậm (HOA cho tiêu đề biểu đồ, nhãn ảnh "CHURCHILL TANK · 40 TONS"), từ khoá serif nghiêng màu (vox-01).
- Gõ từng chữ cái cho câu mở (vox-01); nhãn cạnh ảnh căn phải, số liệu tách dòng (vox-06).
- Cỡ ước (16:9): tiêu đề 6–8 %H (65–86 px), nhãn ảnh 3–4 %H (32–43 px), chú thích nguồn 1,6–2 %H (17–22 px, góc dưới).

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): font A → Plus Jakarta Sans 800 (gốc sans hình học bo tròn); font B → Playfair Display Italic 600 + `scaleX(.8)` (gốc hẹp hơn ~25 %); khối bậc thang A → 5/9/12,5 %H, leading 0,8–0,85 + mốc từ sau wipe; B từ đơn bật cỡ: 2–5 bậc, scale theo vị trí từ, từ cuối giữ, giờ đổi từ, khung trống chỉ đầu shot; C: từ khoá áp cả cụm, xoay pop tuỳ chọn; thêm kết quả kiểm dấu font web.
