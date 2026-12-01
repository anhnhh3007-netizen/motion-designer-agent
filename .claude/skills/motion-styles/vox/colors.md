# Màu · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Hex đo trên khung gốc (đã nén video, nên có sai số ±3–6/255). Tỉ lệ = diện tích trung bình trong shot dẫn chứng.
Biến thể B đo **sau** lớp scanline/RGB, nên khi dựng lấy hex gốc (cột "dựng") rồi để lớp phủ tự làm bẩn màu.

## 1. Phần chung (cả 3 biến thể + kinh điển)
| Quy tắc | Giá trị | Dẫn chứng |
|---|---|---|
| Nền chiếm phần lớn khung, **ít bão hoà** | sat trung bình 0,15–0,43; nền chiếm 55–80 % khung | vox-08 0,43; vox-09 0,16; vox-10 0,15; vox-01…07 |
| Ảnh tư liệu **đen trắng/sepia/khử màu**, nhấn màu nằm ở đồ hoạ | ảnh sat < 0,1 | cả 10 ref |
| **Vàng** = tô, khoanh, nhấn từ khoá, nhãn | `#E8D445`–`#F2E64B` (lạnh) hoặc `#F0C800`–`#F6CD51` (nghệ) | vox-02, 07, 08, 10 |
| **Đỏ** = từ khoá quan trọng, cảnh báo, dấu X, nét khoanh | đỏ tươi `#E02030`–`#E42531` hoặc đỏ sẫm `#770900`–`#7E0401` | vox-04, 06, 08, 10 |
| **Mực** gần đen ấm, không dùng `#000` thuần cho chữ | `#100808`, `#15151A`, `#313224` | vox-08, 09, 10 |
| Mỗi cảnh **một (tối đa hai) màu nhấn bão hoà** trên nền trung tính | 1 nhấn chiếm 3–15 % khung | vox-09 a2 mẫu 6; vox-10 a1 mẫu 6 |
| Không gradient trang trí, không neon, không glow | | cả 10 ref |

## 2. Token theo biến thể

### A · flat cutout (vox-08)
| Token | Hex | Vai trò | Tỉ lệ | Dẫn chứng |
|---|---|---|---|---|
| `A.bgOchre` | `#D3CA8A` | nền phẳng chính (vàng đất) | 57–79 % khung | shot 1–2 |
| `A.bgLime` | `#D7D365` | nền phẳng chương khác (vàng chanh olive) | 68 % | shot 3 |
| `A.bgBrick` | `#A61C00` (đo `#A51C00`–`#A71E00`) | mảng đỏ gạch: nửa khung chứa chữ, khối wipe | 29–45 % | shot 4 |
| `A.bgPetri` | `#CBC191` (`#C8BC8D`–`#D3C995`) | ảnh nền kem khi camera ảo zoom | ~80 % | shot 5 |
| `A.ink` | `#313224` (`#31311F`, `#464531`) | chữ thường (than chì ánh olive) | chữ | shot 1–3 |
| `A.oxblood` | `#7B0700` (`#770900`–`#7E0401`) | **từ khoá**, đĩa hào quang đỏ sẫm, chữ trên nhãn vàng | 3–10 % | shot 1, 2, 3, 5 |
| `A.orange` | `#DE8A05` | từ khoá phụ (tên riêng thứ 3) | <3 % | shot 3 "Fleming" |
| `A.teal` | `#76A581` | đĩa/tam giác hình học "mặt trời" | 5–8 % | shot 1 |
| `A.sun` | `#EAD556` | đĩa vàng sau chữ + hào quang (vàng pha nền, opacity 0,35/0,2/0,1) | 10–25 % | shot 2 |
| `A.star` | `#C8AD42` | sao 5 cánh góc khung | <3 % | shot 2 |
| `A.ground` | `#AFAD96` | dải đất xám | 11 % | shot 1 |
| `A.label` | `#EBD648` (`#E8D445`) | hộp nhãn chú thích | 2–5 % | shot 1, 5 |
| `A.cream` | `#F2EFCC` (đo lại 2026-11-23 trên "Strange" `#F0EFCC`, check-a `#EDF0CF`; lõi dòng nhỏ `#FEF4CB`) | chữ trên mảng đỏ: kem **ánh lục nhạt**, không hồng (`#FFEBC4` cũ của a2 quá hồng) | chữ | shot 4 |
| `A.saffron` | `#EED548` (đo `#E4D83F`–`#F0D44A`) | từ khoá trên mảng đỏ: **vàng chanh**, không phải vàng nghệ (`#F6CD51` cũ lệch cam) | chữ | shot 4 "Something" |
| `A.leaderDark` / `A.leaderLight` | `#0D0600` / `#FBF3D9` | đường dẫn nhãn trên nền sáng / tối | nét 5 px | shot 5 |
| `A.portraitRim` | `#171E14` | viền tối mềm trong ảnh chân dung tròn | | shot 1 |
| `A.carRed` | `#AB1608` | điểm đỏ tươi duy nhất trong ảnh (mui xe, ống nghiệm) | <2 % | shot 1–2 |

Ảnh: B&W ngả **sepia** (`filter: sepia(.6) contrast(1.15)` hoặc grade sẵn), vùng tối `#192017`–`#453D2A`, sáng
`#C4AC7D`–`#CCB686`. Cặp tương phản: `A.ink` trên `A.bgOchre` (≈7:1), `A.oxblood` trên `A.label` (≈6:1), `A.cream` trên
`A.bgBrick` (≈5:1).

### B · archive screen (vox-09)
| Token | Dựng | Đo (sau lớp phủ) | Vai trò | Tỉ lệ | Dẫn chứng |
|---|---|---|---|---|---|
| `B.gray` | `#C1C1C1` | `#BDC1C2`–`#C2C2C2`, góc dưới ấm `#BFBAB5` | nền sáng "màn hình" cho chữ từng từ, collage | ~45 % thời lượng | a1 B/C, a2 cụm A, a3 A/E |
| `B.black` | `#090909` | `#040606`–`#0D0C0B` | nền tối xen kẽ (chữ gõ, vòng tròn, icon) | ~25 % thời lượng | a1 A/E, a3 B/G/H |
| `B.paper` | `#B9B1A1` | `#AEA096`–`#C1C2B4` | giấy be (nền bản vẽ sáng chế) | 1 cảnh | a1 D |
| `B.inkDark` | `#15151A` | `#1E1520`, `#1D1E2A`, `#1C1A18`; lõi chữ sau lớp phủ ≈ `#231421` (ánh tím-đỏ sẫm, check-b) | chữ trên nền sáng. Giữ `#15151A`; nếu đã lệch RGB đúng độ lớn (`textures.md` §10) mà lõi vẫn trung tính thì dựng `#1E1520` | chữ | a2, a3, check-b |
| `B.inkLight` | `#C9CBCD` | `#B9C8CA`, `#BFC9C3`, `#E0E6EA` | chữ trên nền đen/footage | chữ | a1 A/E/F, a3 F |
| `B.caBlue` | `#2F6BFF` (bản lệch) | viền `#5182C2`, `#194D82`, `#3050B0` | viền **nhìn thấy** xanh lơ ở **trái/trên** chữ (cả chữ tối nền sáng lẫn chữ sáng nền tối; cách đặt dấu kênh xem `textures.md` §10) | viền 1–2 px | a1, a2, check-b |
| `B.caRed` | `#FF5A2A` (bản lệch) | viền `#B03030`, `#371A16` | viền **nhìn thấy** cam/đỏ ở **phải/dưới** chữ | viền 1–2 px | a1, a2, check-b |
| `B.tealGlow` | `#0B2626` → `#031212` | `#021111`–`#081313` | vầng sáng sân khấu sau vật trên nền đen | 40–60 % cảnh | a1 E |
| `B.waveRed` | `#D9676C` / nhạt `#E8A0A3` | `#C37073` | sóng phát, nhấn duy nhất của cảnh | 5–10 % | a2 shot 17 |
| `B.carpet` | `#410807` | `#300906`–`#580A06` | đạo cụ màu (thảm đỏ) dưới người B&W | 15–25 % | a1 B |
| `B.brass` | `#863D05` / sáng `#CDB782` | | cột vàng đồng | 5 % | a1 B |
| `B.skyTop`→`B.skyBottom` | `#1F537A` → `#488BBD` | | gradient trời (cảnh duy nhất có nền màu) | 90 % | a2 shot 19 |
| `B.binGreen` | `#175732` | `#095C2C`–`#175732` | vật màu duy nhất trong ảnh B&W | 5 % | a2 cụm B |
| `B.select` | `#127CB9` + nền `rgba(40,140,220,.35)` | `#7D979C` | hộp chọn văn bản kiểu iOS | 3 % | a1 D |
| `B.tag` / `B.tagShadow` | `#117EBE` / `#006BAC` | | nhãn chữ nhật xanh + bóng cứng lệch | 5 % | a3 B |
| `B.ringGray` | `#3A3D3C` | `#2A2D2C`–`#5A5A5A` | vòng tròn đồng tâm trên nền đen | nét 2 px | a3 B |
| `B.frameGold` | `#C4A541` + lót `#542F22` + viền kem `#E8DDB8` | | khung tranh mạ vàng | 30 % | a3 E |
| `B.wordFading` | opacity 0,3 của mực | `#8A8A8A`–`#9A9A9A` | từ đang hiện dần | | a2, a3 |

Ảnh/footage: B&W hoặc khử màu (sat 0,06–0,24), **trừ đúng một vật màu** mỗi cảnh. Độ sáng trung bình phải **nhảy mạnh ở
mỗi cú cắt** (lum 10 → 136 → 155 → 172 → 20 → 92: a1 "Nhịp"): xếp cảnh xen kẽ sáng/tối.

### C · paper collage (vox-10)
| Token | Hex | Vai trò | Tỉ lệ | Dẫn chứng |
|---|---|---|---|---|
| `C.paper` | **kết quả** `#E2DDD2`–`#E6E1D7` (TB vùng trống), độ lệch chuẩn độ sáng **6–8/255**, p5–p95 ≈ 208–231 (đo lại 2026-11-23 ở 1,0 / 3,8 / 12,0 s). Dựng: nền `#F0EADF` + lớp nếp multiply (`textures.md` §2), **không** tô phẳng `#E5E0D7` | giấy nhàu nền, đứng yên cả video | 55–70 % | a1, a2, check-c |
| `C.paperCrease` | `#C5C2BE` / `#B8A898` | nếp nhăn tối của giấy | trong nền | a1, a2 |
| `C.newsprint` | `#B7AD9D` | dải giấy báo xé mép trái/phải | 4–8 % | a1, a2 |
| `C.black` | `#111111` (`#101010`–`#202020`) | dải giấy đen xé đáy, băng nhãn đen | 6–7 % + nhãn | a1, a2 |
| `C.ink` | `#100808` | chữ phụ đề (đen ấm) | chữ | a2 |
| `C.inkOutline` | `#E0D8C8` | viền kem quanh chữ phụ đề | viền 6–8 px @1080 | a1, a2 |
| `C.yellow` | `#F0C800` (dải `#E8C000`–`#F8C808`; highlight `#F0CB17`; blob `#F0D000`) | đốm cọ, tia, vệt sau từ khoá, cọ góc | 8–20 % | a1 đo `#F0C800`, a2 đo `#F0CB17`/`#F0D000` |
| `C.red` | `#E02030` (a1) ~ `#E42531` (a2) | nét vẽ tay: gạch đứt, vòng, mũi tên; tia quanh vật "cảnh báo" | 1–3 % | a1, a2 |
| `C.labelLight` | `#D7D2C9` (a1) / `#E8E4DC` (a2) | băng nhãn giấy sáng, chữ `#202020` | 2 % | a1 PACING, a2 GPT IMAGE |
| `C.labelText` | `#F8F8F8` | chữ trên băng đen | chữ | a2 |
| `C.stickerWhite` | `#F0ECE2` / `#F4F0E8` | viền sticker, viền thẻ ảnh | viền | a1, a2 |
| `C.tape` | `rgba(240,232,210,.6)` | băng dính kem bán trong, **tuỳ chọn** (thẻ ảnh in/tài liệu; thẻ ảnh màn hình/bản đồ thường không có) | góc thẻ | a1, a2, check-c |
| `C.shadow` | `rgba(40,30,20,.3)` | bóng đổ mềm thẻ/sticker | | a2 |

Ảnh sticker đen trắng tương phản cao; **ảnh màu chỉ nằm trong thẻ** (ảnh chụp màn hình, minh hoạ).

### Kinh điển (vox-01…07, phân tích nhanh)
| Token | Hex | Vai trò | Dẫn chứng |
|---|---|---|---|
| `K.cream` | `#E0DDD2`–`#EAE6CC` (bản đồ `#DDD4C6`) | nền giấy kem có hạt | vox-01, 02, 07 |
| `K.charcoal` | `#181718` / `#212121` | nền đen than | vox-02, 05 |
| `K.navy` | `#2F3E5C` / `#48535D` | nền navy cho tài liệu cắt | vox-07 |
| `K.highlighter` | `#F2E64B` (trên ảnh/bản đồ tối hơn `#C8B890`: `#F0E848` blend normal opacity .75) | **tô dạ quang** dưới câu/từ | vox-02, 07, vox-10 bản đồ |
| `K.circleYellow` | `#E8D44D` | vòng khoanh vẽ tay | vox-06 |
| `K.mapTeal` | `#2E737A` / `#4393A7` | địa lý, nước, cáp | vox-01 |
| `K.ink` | `#283242` | chữ trên giấy | vox-01 |
| `K.mint` | `#3BE6A0` | thanh dữ liệu phụ | vox-05 |
| `K.dataRed` | đỏ (≈`#C8302A`, ước) | dữ liệu xấu, ca bệnh, X | vox-04, 06 |

## 3. Quy tắc màu nhấn chức năng (dùng cho mọi biến thể)
| Chức năng | Màu | Cách dùng | Không làm |
|---|---|---|---|
| Từ/câu đang được đọc cần nhớ | vàng (`K.highlighter`, `C.yellow`, `A.label`) | vệt tô sau chữ, hộp nhãn, đốm cọ sau vật | tô cả đoạn > 1 dòng |
| Từ khoá cảm xúc/tên riêng/kết luận | đỏ sẫm `A.oxblood` hoặc đỏ tươi + gạch đứt `C.red` | đổi màu chữ (A), gạch đứt dưới chữ (C) | đỏ cho trang trí nền |
| Dữ liệu xấu, sai, cảnh báo | đỏ tươi `C.red` / `K.dataRed` | dấu X, vòng khoanh, đường biểu đồ xấu | đỏ cho dữ liệu trung tính |
| Địa lý, nước, công nghệ "mát" | teal/xanh (`K.mapTeal`, `A.teal`, `B.tealGlow`) | bản đồ, đĩa nền, vầng sáng | |
| Chủ thể chính của cảnh | đĩa tròn màu phẳng sau chủ thể B&W (A), đốm cọ vàng (C), vầng sáng (B) | chủ thể giữ B&W, đĩa mang màu | tô màu lên chính ảnh |
| Ảnh B&W | luôn đi với ≥ 1 nhấn màu trong khung | đáp ứng luật "đen trắng kèm màu nhấn" | khung đơn sắc hoàn toàn |

Hệ số ngân sách màu cho một khung: nền trung tính 55–80 % · ảnh B&W 15–35 % · nhấn 1 màu 3–15 % · nhấn 2 ≤ 5 % · chữ.

## 4. Mã TS gợi ý
```ts
export const VOX = {
  A: { bgOchre:'#D3CA8A', bgLime:'#D7D365', bgBrick:'#A61C00', ink:'#313224', oxblood:'#7B0700', orange:'#DE8A05',
       teal:'#76A581', sun:'#EAD556', star:'#C8AD42', ground:'#AFAD96', label:'#EBD648', cream:'#F2EFCC',
       saffron:'#EED548', leaderDark:'#0D0600', leaderLight:'#FBF3D9' },
  B: { gray:'#C1C1C1', black:'#090909', paper:'#B9B1A1', inkDark:'#15151A', inkLight:'#C9CBCD', caBlue:'#2F6BFF',
       caRed:'#FF5A2A', tealGlow:'#0B2626', waveRed:'#D9676C', tag:'#117EBE', tagShadow:'#006BAC', select:'#127CB9',
       frameGold:'#C4A541' },
  C: { paper:'#E5E0D7' /*màu kết quả; nền dựng paperBase*/, paperBase:'#F0EADF', crease:'#C5C2BE', newsprint:'#B7AD9D', black:'#111111', ink:'#100808', inkOutline:'#E0D8C8',
       yellow:'#F0C800', red:'#E02030', labelLight:'#D7D2C9', stickerWhite:'#F4F0E8', tape:'rgba(240,232,210,.6)',
       shadow:'rgba(40,30,20,.3)' },
  K: { cream:'#E6E2CF', charcoal:'#181718', navy:'#2F3E5C', highlighter:'#F2E64B', circleYellow:'#E8D44D',
       mapTeal:'#2E737A', ink:'#283242' },
} as const;
```

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): `A.cream` → `#F2EFCC`, `A.saffron` → `#EED548` (đo lại vox-08 10,1 s); `B.inkDark` thêm lõi đo `#231421`; `B.caBlue/caRed` ghi rõ viền nhìn thấy; `C.paper` đổi thành màu kết quả + nền dựng `#F0EADF` (std 6–8); băng dính tuỳ chọn; dạ quang trên ảnh tối dùng blend normal.
