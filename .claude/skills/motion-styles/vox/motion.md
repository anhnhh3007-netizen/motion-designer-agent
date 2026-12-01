# Chuyển động · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Mọi số khung ở **60 fps** (ref gốc 30 fps: ×2). "a1/a2/a3" = agent phân tích của ref đó.

## 1. Lượng tử khung (nhịp bậc)
| Biến thể | Nhịp hình | Công thức (60 fps) | Áp cho | Không áp cho | Dẫn chứng |
|---|---|---|---|---|---|
| **A** | **12 fps** (vẽ "on twos", gốc đổi theo chu kỳ 2-3-2-3 khung ở 30 fps) | `const f = Math.floor(frame / 5) * 5` | **mọi** chuyển động: vật, chữ, đĩa, camera, wipe | cú cắt cứng (rơi vào khung bất kỳ) | vox-08 a1 + a2 |
| **B** | **10 fps** (giữ 3 khung gốc) | `const f = Math.floor(frame / 6) * 6` | đồ hoạ: chữ bật cỡ, vật trượt/trồi, camera đồ hoạ, cuộn số | footage tư liệu (chạy mượt), gõ ký tự (theo nhịp gõ riêng), hạt/bụi (đổi mỗi 4 khung) | vox-09 a2 |
| **C** | mượt 60 fps | `const f = frame` | | | vox-10 a1 + a2 (không ghi nhận bậc) |
| Kinh điển | mượt | `frame` | | | vox-01…07 |

```ts
export const stepFrame = (frame: number, step: number) => (step <= 1 ? frame : Math.floor(frame / step) * step);
// trong Sequence: const f = stepFrame(useCurrentFrame(), STEP[variant]); STEP = { A: 5, B: 6, C: 1, K: 1 }
// spring cũng nhận f: spring({ frame: f - start, fps: 60, ... }) → spring bị bậc theo, đúng chất gốc.
```
Lưu ý: chỉ số "% khung đứng yên" của A (69 %) và B (61 %) cao một phần do bậc (khung xen giữa đổi 0 %); mắt vẫn thấy
chuyển động liên tục. Đo tuân thủ luật "không đứng yên > 1 s" bằng **khoảng giữa hai sự kiện**, không bằng % đứng yên.

## 2. Bảng easing theo hành động
| Hành động | A · flat cutout | B · archive screen | C · paper collage | Kinh điển |
|---|---|---|---|---|
| **Pop / xuất hiện** | **không vượt**. Đĩa/mặt trời scale 0 → 1: 14–24 khung `Easing.out(Easing.cubic)` / `out(quad)` (shot 2, 3); ảnh tròn 0 → 1: 20 khung ease-out | **không vượt**. Từ bật cỡ: **2–5 bậc 10 fps (12–30 khung)**, scale đầu 0,82–0,88 (từ giữa câu), **0,68** (từ cuối/từ khoá, 30 khung, 0,68 → 0,86 → 0,93 → 0,975 → 0,99 → 1), `bezier(.2,.8,.3,1)` hoặc `(.2,.9,.3,1)` (a2, a3, check-b) | **có vượt**. Phụ đề/nhãn/sticker: `spring({damping:11, stiffness:220–320, mass:.6})` từ 0,45–0,6 → đỉnh 1,09–1,16 ở khung 8–10 (a1 k=320, a2 k=220). Đốm vàng: 2–4 khung `Easing.out(Easing.back(1.4))`. Nhãn băng: `spring({damping:12, stiffness:220, mass:.6})` từ 0,3, vượt ~8 % | phím bật so le có lò xo (vox-03) |
| **Trồi từ dưới** | người 72 %H trong 22 khung `bezier(.16,1,.3,1)` (shot 3); cụm nhà mọc 54 %H trong 48 khung `bezier(.45,0,.4,1)` (shot 1, in-out) | router 40 %H trong 12 khung rồi +10 % trong 36 khung: tổng 48 khung `bezier(.12,.9,.25,1)` kèm scale 1,4 → 1 (a1 E); ngư lôi 30–50 %H trong 18 khung `Easing.out(Easing.cubic)` (a2) | micro/sticker 25–40 %H trong 4–12 khung `bezier(.15,.85,.3,1)` (a1, a2); **người/vật nửa thân** 40 %H trong **16–18 khung** cùng easing, nằm sau phụ đề (check-c); thẻ trồi che 50 %H trong 12 khung `spring({damping:13, stiffness:200})`, rotate −4° → −1°, scale 0,95 → 1,05 → 1 (a2 shot 4) | |
| **Trượt ngang vào** | tay 27–35 %W trong 20–32 khung `Easing.out(Easing.cubic)`, tay 2 trễ 14 khung (shot 2); xe chạy: `Easing.in(Easing.quad)` rồi đều ~98 %W/s | tháp 36 %W trong 120 khung `bezier(.12,.8,.2,1)` (nửa quãng xong trong 15 khung) (a2); nhãn 30 %W trong 8 khung `bezier(.16,1,.3,1)` (a3 B); trang web 43 %W trong 100 khung `bezier(.1,.8,.2,1)`, lớp trước nhanh hơn (parallax) trễ 8 khung (a3 H) | ảnh phụ 30 %W trong 4 khung `bezier(.2,.9,.3,1)` (a1); thẻ 80 %W trong 12 khung `bezier(.15,.85,.3,1)`, rotate +3° → −1° (a2) | tài liệu trượt vào nghiêng (vox-07) |
| **Rơi từ trên** | | | 20–40 %H trong 4–6 khung `bezier(.2,.9,.3,1)`, dừng gắt (a1 Capitol, thẻ tối) | |
| **Ra (rời khung)** | không animate (cắt / bị camera mang đi / bị wipe che) | ease-in: ngư lôi xoay 0 → 65° + rơi trong 24 khung `Easing.in(Easing.cubic)`; cả nhóm trôi 25 %W trong 80 khung `Easing.in(Easing.quad)` + nhoè 6 khung cuối (a3 B) | cụm cũ trượt ra 100 %W trong 6–9 khung `bezier(.5,0,.9,.6)` (ease-in); người nửa thân **chìm xuống đáy** 12 khung `Easing.in(Easing.quad)` cùng cú push (vox-10 3,50–3,70 s) | cắt |
| **Camera đẩy (zoom in)** | **đẩy-chuyển cảnh**: ×2,8–3 trong 68 khung `bezier(.6,0,.85,1)` (ease-in, dừng gắt, không nảy) (shot 1). **Camera ảo**: 1 → 1,57 trong 60 khung `bezier(.55,0,.3,1)` (24 khung đầu gần như đứng) (shot 5) | bảng 1 → 1,35 trong 57 khung `bezier(.2,.7,.3,1)` (a2 shot 25); **jump zoom** ×2–2,5 trong **0 khung** (a1 B, D) | không có camera | camera trôi chậm trên bản đồ/tranh (pan/zoom 5–10 s, ước `Easing.inOut(Easing.sin)`) (vox-01, 04) |
| **Camera lùi (zoom out)** | 1,57 → 1,07 trong 68 khung `bezier(.5,0,.25,1)` (shot 5); lia lên + lùi ×0,6 trong 42 khung `Easing.in(Easing.cubic)` (shot 1 → 2) | **ease-out đuôi dài**: 2,45 → 1 trong 120 khung `bezier(.1,.8,.2,1)` (30 % quãng trong 12 khung đầu) (a3 G); khung tranh 1,9 → 1 trong 90 khung `bezier(.16,1,.3,1)` (a3 E); 2,2 → 1 trong 18 khung rồi → 0,73 đến khung 108 (a2 cụm B) | | |
| **Camera lia (pan)** | 16 %W trong 46 khung `bezier(.45,0,.45,1)`, giữ nguyên zoom (shot 5) | 41 %W trong 60 khung `bezier(.2,.8,.3,1)` + scale 1 → 1,12 tuyến tính (a1 C) | | |
| **Ken Burns footage** | | 1,25 → 1,08 trong 8 khung kèm blur 6 → 0, rồi → 1,0 đến khung 80 (a1 F); 1,0 → 1,05 trong 60 khung tuyến tính (a3 C) | | Ken Burns chậm (vox-02, 06) |
| **Đếm / cuộn số** | | cột năm 10 ô (1940 → 1990) trong 48–54 khung `bezier(.6,0,.4,1)`, bậc 6, blur theo vận tốc, mặt nạ mờ trên/dưới (a2 cụm C) | | số vàng chạy theo sơ đồ (vox-05) |
| **Gõ chữ** | | 3–4 khung/ký tự; ký tự mới lệch xuống 0,5–0,6em 1 bước rồi về baseline (a1 A, F); con trỏ 4 khung/ký tự (a1 D, a3 H) | danh sách 18 khung/mục (a1) | gõ từng chữ cái câu mở (vox-01) |
| **Vẽ nét (dashoffset)** | đường dẫn nhãn 16 khung `Easing.out` (shot 5) | mũi tên tay có sẵn khi cắt vào | mũi tên 15 khung (a2) – 30 khung (a1) `Easing.inOut(Easing.quad/cubic)`; vòng/elip 12–15 khung (a2) – 20 khung (a1), **bắt đầu 6–9 khung trước cụm phụ đề từ khoá** (mục 8); mũi tên cong 15 khung `Easing.out` | 18–30 khung (0,3–0,5 s, `rules.md`) |
| **Hộp mở (clip-path)** | nhãn tiêu đề rộng 1,5 → 49 %W trong 38 khung `Easing.out(Easing.cubic)`; nhãn chú thích 30–45 khung `bezier(.35,0,.25,1)`, khung đầu p = 0,03 (thanh vàng mảnh) | giấy xé `scaleX` 0 → 1 trong 18 khung từ trái (a2 shot 19) | | vệt dạ quang `scaleX` 0 → 1 trong 18–36 khung `Easing.inOut(Easing.cubic)` (ước) |
| **Fade chữ** | 6–10 khung | 6–12 khung (opacity 0,3 → 1) | không fade | |
| **Hào quang / sóng nở** | 1 → 1,25 trong 28 khung gần tuyến tính, opacity 0,35/0,2/0,1 | sóng đỏ scale 0,3 → 1 trong 66 khung ease-out; vòng radar r tăng tuyến tính, mỗi vòng trễ 6–8 khung (a2) | tia sunburst nhấp nháy dài 0,8–1,0 mỗi ~18 khung | |

Bezier tra nhanh: `Easing.bezier(x1,y1,x2,y2)` của Remotion.

## 3. Thời lượng chuẩn (bảng nhanh, khung 60 fps)
| Sự kiện | A | B | C |
|---|---|---|---|
| Chữ/từ vào | 6–28 (fade khối bậc thang 6–8) | 12–30 từ đơn bật cỡ (2–5 bậc); ký tự 3–4 | 8–10 đến đỉnh, 12–24 lắng |
| Vật vào | 20–48 | 8–48 (đuôi tới 120) | 4–12 |
| Chuyển cảnh | wipe: phủ kín t0+15…16, ảnh mới dừng t0+26, chủ thể dừng t0+30; đẩy-camera 68 + lia 42 | 0 (cắt), nhoè 4 + 6–8 | push 6–10, blob-zoom ~12–15 (+ trang cũ đẩy ra trong lúc đó) |
| Vẽ nét | 16 | — | 12–30 |
| Giữ yên tối đa | 38 (0,64 s) | ~30 | ~54 (0,9 s) |
| Sống của một từ/cụm chữ | cả cảnh | 12–36 (từ đơn); **từ cuối giữ tới cú cắt** | 21–54 (cụm phụ đề) |

## 4. So le
| Biến thể | Mẫu so le | Giá trị | Dẫn chứng |
|---|---|---|---|
| A | chữ 1 → người → đĩa → chữ 2 → chữ 3 | +12, +40, +18, +14 khung | vox-08 a1 shot 3 |
| A | tay trái → tay phải; chữ "Medicine" → "Forever" | +14–15 khung; +20 khung | a1 shot 2 |
| A | chữ số "1928" | 0 / 10 / 14 / 24 khung | a1 shot 1 |
| A | đường dẫn → hộp nhãn; nhãn 2 bắt đầu trong lúc camera còn chạy | hộp ngay khi nét xong; chồng 16 khung lên đuôi camera | a2 shot 5 |
| A | wipe t0 → từ đầu tiên của khối chữ trên mảng đỏ; trong khối: từ → từ cùng dòng; dòng → dòng | +70 khung (≈ +45 sau khi ảnh mới dừng); +12; +16 (đọc liền) đến +34 (ngắt) | vox-08 shot 4 (đo 2026-11-23, check-a) |
| B | từ trong câu | 6–14 khung (đọc nhanh), 24–48 khung (đọc chậm) | a1 C, E |
| B | từ đơn ở tâm (chữ đệm): đầu shot → từ 1 → 2 → 3 → 4 | 6 (xám trống) · +18 · +12 · +24 · từ cuối ≥ 36 tới cắt | check-b vox-09 8,27–9,87 s |
| B | nhãn xếp tầng | 60 khung/nhãn | a3 B |
| B | ký tự | 3–5 khung | a1, a3 |
| C | cụm minh hoạ: thẻ → sticker → nhãn băng (+ phụ đề từ khoá cùng nhãn) | +6–12, +6 khung | vox-10 a2 |
| C | vật chính → nhãn giấy xé | +6 khung | a1 2a |
| C | đạo cụ phụ (kéo, máy chữ, con dấu) | +30–60 khung sau thẻ | a1, a2 |
| C | nét khoanh đỏ → cụm phụ đề từ khoá | khoanh bắt đầu **−6…−9 khung** so với pop cụm từ khoá, vẽ 15 khung, xong ~6 khung sau pop | check-c vox-10 2,95–3,20 s |
| C | blob-zoom: đốm → phụ đề cụm mới → trang cũ bắt đầu đẩy ra → người trồi | 0 · 0 · +4 · +4 (trồi 16–18 khung) | vox-10 2,47–2,80 s |
| Chung | đốm/đĩa màu **trước hoặc cùng** vật, chữ sau vật | | A, C |

## 5. Số đo nhịp
| Ref | Cắt/cảnh đo bằng script | Cảnh thật (sau gộp) | Nhịp con (sự kiện trong cảnh) | % đứng yên | Giữ yên dài nhất |
|---|---|---|---|---|---|
| vox-08 (A) | 5 shot / 15,5 s · TB 3,1 s · trung vị 2,67 s · 2,58 cắt/10 s | 5 cảnh, 1,67–5,29 s | 0,1–0,7 s | 69 % (do bậc) | 0,64 s (a1 shot 3) |
| vox-09 (B) | 38 shot / 32 s · TB 0,84 s · trung vị 0,61 s · 11,56 cắt/10 s | ~1,2 s (0–8 s), 1,0–2,1 s (8–19 s), ~1,6 s (19–32 s) | 0,1–0,5 s (từ, ký tự, jump zoom); nhãn mới mỗi ~1 s | 61 % (do bậc) | ~0,5 s |
| vox-10 (C) | 4 shot / 19,4 s · TB 4,86 s | "trang" 1,5–3,2 s (nền không đổi nên script bỏ sót) | phụ đề 0,35–0,9 s; vật 0,1–0,2 s | **9 %** | 0,9 s (a2 13,9–14,8 s) |
| Kinh điển | 20–40 s: 0–4 cắt | 5–10 s/cảnh | — | 48–73 % | > 2 s (vi phạm luật người dùng) |

Hình năng lượng: đỉnh ở mỗi chuyển cảnh, giữa các đỉnh thấp (A, C) hoặc tắt dần theo đuôi ease-out (B). B xen kẽ độ sáng
mạnh mỗi cú cắt (lum 10 → 136 → 155 → 172 → 20 → 92).

## 6. Áp luật người dùng (bắt buộc, đè lên ref)
- **Mỗi 1–2 s (60–120 khung) có một thay đổi nhìn thấy được**: chữ/cụm mới, nét vẽ ra, nhãn bật, vật vào, camera bắt đầu
  hoặc đổi hướng. Ba biến thể sâu tự nhiên đã nhanh hơn (0,1–0,9 s); kinh điển thì **phải chèn thêm** sự kiện.
- **Không khung nào đứng yên quá 1 s (60 khung)**. Kiểm khi dựng: liệt kê mốc sự kiện của cảnh, khoảng cách lớn nhất
  ≤ 60 khung. Thiếu thì thêm theo thứ tự ưu tiên: (1) nét vẽ tay/vệt tô, (2) nhãn/chữ, (3) camera trôi 1,00 → 1,04 trong
  cả đoạn (`Easing.inOut(Easing.sin)`), (4) hào quang nở / tia nhấp nháy. Hạt/scanline **không** tính là thay đổi.
- Cảnh dài kiểu Vox (≥ 4 s) được phép, nhưng chia thành các nhịp 1–2 s như trên (A shot 5: zoom 1 s → nhãn 0,75 s → pan
  0,77 s → nhãn 0,5 s → zoom out 1,1 s là mẫu chuẩn).
- Lời đọc quyết định mốc: chữ/nhãn đặt đúng khung từ được đọc (`wordAt()` của motion-voiceover); không có lời thì dùng lưới
  nhịp nhạc (phách 0,5 s ở 120 BPM = 30 khung).

## 7. Camera ảo (dùng cho A, B)
```ts
// world 1920x1080 chứa ảnh + nhãn (nhãn gắn vào thế giới, zoom/pan cùng ảnh)
// đưa điểm thế giới (px, py) về tâm màn hình ở độ phóng s:
const cam = (s: number, px: number, py: number) => ({
  transform: `translate(${960 - px * s}px, ${540 - py * s}px) scale(${s})`, transformOrigin: '0 0',
});
```
Nội suy riêng `s`, `px`, `py` bằng các `interpolate` nối tiếp (mỗi đoạn một easing như bảng 2), luôn trên `f` đã lượng tử.

## 8. Mốc chữ so với chuyển cảnh và lời đọc (đo ở kiểm chứng vòng 1)
Quy tắc chung: **có lời thì giờ của từ = giờ đọc** (`wordAt()`), các số dưới đây dùng khi không có lời hoặc để kiểm bản dựng.
Chữ **không** vào cùng lúc với chuyển cảnh: để chuyển cảnh và ảnh mới "đọng" xong trước.

| Biến thể · tình huống | Mốc | Dẫn chứng |
|---|---|---|
| A · wipe khối đỏ → khối chữ bậc thang | t0 wipe (khối đỏ ló góc dưới phải) → phủ kín t0+16 → ảnh mới dừng t0+26 → chủ thể dừng t0+30 → **từ đầu tiên t0+70** → từ cùng dòng +12 → dòng 2 +16 → dòng 3 +34; mỗi từ fade 6–8 khung; khối chữ đứng yên tới hết cảnh | vox-08: wipe 7,43 · He 8,60 · noticed 8,80 · Something 9,07 · Strange 9,63 s |
| A · trong file cảnh | t0 của wipe = **khung đầu của shot chữ** (= mốc cắt − 4 khung ở cảnh trước); khối đỏ ló ở 0,03–0,1 s, phủ kín ~0,27 s | check-a, đo lại 2026-11-23 |
| B · chuỗi từ đơn ở tâm | xám trống 6 khung đầu shot → từ 1; từ giữa câu sống 12–24 khung, từ cuối ≥ 36 tới cắt; các từ **liền khung**, không chèn xám giữa chuỗi | check-b |
| B · biên độ theo vị trí từ | từ giữa câu scale đầu 0,82–0,88, 2–3 bậc; **từ cuối/từ khoá 0,68, 5 bậc (30 khung)** | check-b |
| C · cụm phụ đề | đổi cụm mỗi 0,4–0,65 s theo lời; cụm mới pop đúng khung đổi trang (blob-zoom/push) nếu trùng | check-c (0,05 / 0,70 / 1,10 s) |
| C · nét khoanh / vệt tô trong ảnh | bắt đầu **0,1–0,15 s trước** cụm phụ đề chứa từ khoá, vẽ 15 khung, xong ngay sau khi cụm pop; khoanh **cả vùng** nói tới (vòng ~80 % rộng thẻ) | check-c |

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): thêm mục 8 (mốc chữ so với chuyển cảnh/lời: A từ đầu t0+70 sau wipe, B giờ từ và từ cuối giữ, C khoanh trước cụm từ khoá 6–9 khung); B bật cỡ 2–5 bậc theo vị trí từ; C người nửa thân trồi 16–18 khung, chìm khi push; bảng thời lượng và so le cập nhật theo số đo.
