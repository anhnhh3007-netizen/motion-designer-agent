# vox · Video giải thích kiểu Vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


> Video giải thích dựng như một bàn cắt dán tư liệu: ảnh đen trắng/sepia cắt rời, tài liệu, bản đồ, bản vẽ đặt trên nền
> phẳng hoặc giấy; chữ to là một nhân vật, hiện đúng lúc được đọc; vài màu nhấn có chức năng (vàng tô/khoanh, đỏ cảnh
> báo/từ khoá); cứ 1–2 s có một sự kiện, nối cảnh bằng chuyển động chứ không bằng dissolve.
>
> Tham chiếu (chỉ học ngữ pháp, không chép nhân vật, logo, đồ hoạ, nhạc, không nêu tên trong video): kênh giải thích của
> Vox (vox-01…07: giấy kem, tô dạ quang, camera trôi trên bản đồ), ba video ngắn bạn gửi phân tích sâu (vox-08 biến thể A,
> vox-09 biến thể B, vox-10 biến thể C).
>
> File này giữ **những gì đúng với mọi video vox** và tóm luật của bộ file chi tiết (`colors.md`, `typography.md`,
> `layout.md`, `textures.md`, `motion.md`, `transitions.md`, `components.md`): con số cụ thể nằm ở đó. Luật đã duyệt
> (`rules.md`, P1–P19) xếp trên file này. Cách dựng: `recipe.md`. Engine: `components/`.

## 1. Bản chất, và nó KHÔNG phải là gì

Nhìn một khung là biết vox khi có:
1. **Tư liệu thật làm nhân vật**: ảnh B&W/sepia cắt rời (người, đồ vật, tài liệu, bản đồ), không minh hoạ vector tự vẽ.
2. **Chữ to xếp lớp với ảnh**, vào theo đơn vị lời (ký tự, từ, cụm 1–3 từ), từ khoá được nhấn bằng một kênh duy nhất.
3. **Màu nhấn theo chức năng** trên nền ít bão hoà: vàng = điều cần nhớ, đỏ = cảnh báo/từ khoá, teal = địa lý/công nghệ.
4. **Không đứng yên**: cứ 1–2 s một sự kiện (chữ bật, nét vẽ ra, nhãn mở, camera đẩy), không khung nào yên quá 1 s.
5. **Nối bằng chuyển động**: wipe khối màu, push, blob-zoom, camera, match cut; không dissolve.

**Bốn biến thể** (chọn một mỗi chương, không trộn nền / bậc fps / hệ chữ trong một chương; chi tiết `README.md`):
| Biến thể | Một dòng | Khi nào |
|---|---|---|
| **A · flat cutout** | nền phẳng màu đất, ảnh B&W cắt sát, đĩa màu sau chủ thể, sans bo tròn rất to, 12 fps bậc, wipe khối đỏ | lịch sử, tiểu sử, video ngang |
| **B · archive screen** | nền xám/đen xen kẽ mỗi cú cắt, serif nghiêng + grotesk HOA, từng từ bật cỡ, scanline + halftone + lệch RGB, 10 fps bậc | "sự thật ít ai biết", hook mạnh cho Reels |
| **C · paper collage** | giấy nhàu kem cố định, sticker viền trắng + bóng, đốm cọ vàng, phụ đề HOA cụm 1–3 từ, spring có vượt | hướng dẫn, liệt kê, mạng xã hội có phụ đề |
| **Kinh điển** | giấy kem / đen than luân phiên, tô dạ quang, khoanh tay, camera trôi trên bản đồ | video dài, phân tích tài liệu, số liệu |

**Không phải**:
- **Không phải `collage`**: collage là giấy có độ dày và bóng theo độ cao, cử động như rối giấy; vox là bàn tư liệu phẳng,
  thông tin dẫn dắt, chữ và nhãn chiếm vai chính.
- **Không phải `infographic`**: không icon nét mảnh, không slide liệt kê; số liệu đi cùng tư liệu thật và nét vẽ tay.
- **Không phải `kinetic_type`**: chữ không tự múa một mình; chữ luôn gắn với ảnh/tài liệu nó nói về.
- **Không phải phóng sự tin tức**: không người dẫn quay thật, không clip tin tức, không footage phim lưu trữ chạy
  (luật cứng riêng).

## 2. Chất liệu và cách code mô phỏng

- **Ảnh tư liệu**: PNG cắt nền, khử màu (sat < 0,1). A, B cắt sát không viền, không bóng; C và kinh điển viền sticker
  trắng + bóng mềm. Nguồn: ảnh public domain/CC0, ảnh người dùng có quyền, hoặc ảnh sinh theo một mô tả chung (điểm dừng
  credit). Bài báo, người thật, sự kiện, logo ứng dụng được nhắc tới: ảnh thật (yêu cầu trực tiếp 2026-12-01, thay P19). Tách nền: `collage/scripts/bake_collage.py cutout --margin 0`.
- **Nền** theo biến thể: A phẳng tuyệt đối (std = 0); B xám `#C1C1C1` / đen `#090909`; C giấy nhàu (nền sáng + lớp nếp
  multiply, `textures.md` §2); kinh điển giấy kem có hạt / đen than.
- **Lớp phủ B** (scanline, halftone, lệch RGB, hạt) đặt trên cùng, toàn khung, seed cố định; không vignette trên nền xám.
- **Đồ hoạ chức năng vẽ bằng code**: đĩa màu, vệt tô, vòng khoanh/mũi tên/X vẽ dần (stroke-dashoffset, nét hơi rung có
  seed), hộp nhãn + đường dẫn gấp khúc, khối wipe bo góc.
- **Camera ảo trên một "thế giới" lớn**: ảnh + nhãn gắn trong toạ độ thế giới, camera zoom/pan trên đó (nhãn đi theo ảnh).
- Mọi ngẫu nhiên qua `random(seed)`; nhiễu "sống" đổi seed theo bậc khung.
- Mức làm được: có ảnh tư liệu → **tốt**; chỉ code → chỉ còn chữ + đồ hoạ chức năng, dễ thành infographic: báo trước.

## 3. Logic màu

- **Nền trung tính chiếm 55–80 % khung**, độ bão hoà thấp; ảnh B&W 15–35 %; **một màu nhấn 3–15 %**, màu nhấn thứ hai
  ≤ 5 %. Không gradient trang trí, không neon, không glow (`colors.md` §1).
- **Màu nhấn theo chức năng** (`colors.md` §3): vàng `#E8D445`–`#F2E64B` tô/khoanh/nhãn; đỏ tươi `#E02030` cho dữ liệu
  xấu, dấu X; đỏ sẫm `#770900`–`#7E0401` cho từ khoá cảm xúc, tên riêng; teal cho địa lý, nước, công nghệ.
- **Ảnh B&W luôn đi với ít nhất một nhấn màu** (vật màu ≥ 3 % khung, chữ/nhãn màu, hoặc đĩa/vầng màu sau chủ thể); lớp
  lệch RGB không tính (P2). Cách mặc định: đĩa màu phẳng (A), đốm cọ vàng (C), vầng sáng (B).
- Chủ thể giữ B&W; màu nằm ở đồ hoạ, không tô lên chính ảnh. Mực chữ gần đen ấm, không `#000`.
- Ví dụ bảng màu (đo từ ref, dùng làm điểm xuất phát): A nền vàng đất `#D3CA8A`, đỏ gạch `#A61C00`, nhãn vàng `#EBD648`
  chữ đỏ sẫm `#7B0700`; kinh điển kem `#E0DDD2`, đen than `#181718`, dạ quang `#F2E64B` (vox-08, vox-01…07).

## 4. Chữ và phụ đề

- **Mỗi biến thể một hệ chữ** (`typography.md` §2): A Plus Jakarta Sans 800 (sans hình học bo tròn); B Helvetica Neue Bold
  HOA + Playfair Display Italic 600 co ngang 0,8; C Montserrat 900 HOA; kinh điển Helvetica Neue Bold + Playfair Italic.
- **Font phải tự vẽ đủ dấu**: `fontcheck.mjs` ra OK, không "THIẾU DẤU". **Không dùng** Avenir Next, Didot, Bodoni 72,
  Futura, Gill Sans, Rockwell (P18). Font Google nạp với subset `vietnamese`, kiểm lại trên khung render bằng câu có
  "ơ ư ặ ộ ữ ỹ".
- **Chữ vào theo đơn vị lời** (P8): ký tự 0,05–0,07 s, từ 0,1–0,5 s, cụm 1–3 từ đổi mỗi 0,35–0,9 s. Có lời thì giờ của từ
  = giờ đọc (`wordAt()`); không có lời thì theo lưới nhịp.
- **Chữ không có hoạt cảnh ra** (P7): rời khung bằng cắt, bị camera/wipe/thẻ mới mang đi, hoặc nhoè 4 khung rồi cắt (B).
- **Một kênh nhấn từ khoá** (P6): đổi màu (A), đổi sang serif nghiêng (B, kinh điển), cọ vàng + gạch đỏ đứt (C). Không in
  nghiêng giả, không gạch chân thẳng.
- Tracking âm (−0,01 đến −0,03 em), line-height 0,8–1,1 (≥ 0,95 khi chữ hoa có dấu chồng Ặ Ộ); không viền, không bóng chữ
  (trừ viền kem phụ đề C). Tiếng Việt dài hơn tiếng Anh 15–30 %: tính lại bề rộng.
- **Phụ đề cứng chỉ khi được yêu cầu** (P15): cụm 1–3 từ, sans Black HOA, y ≈ 75 %, pop có vượt, từ khoá cọ vàng + gạch đỏ.
  Giữ mỗi cụm ≥ max(0,35 s, thời gian đọc); chữ đọc được ≥ max(1,8 s, đọc + 0,6 s) với câu dài.
- Số liệu và nhãn là **thông tin thật**, ghi nguồn nhỏ góc dưới (17–22 px, y 92–95 %) (luật cứng riêng).

## 5. Chất lượng chuyển động

- **Nhịp bậc theo biến thể** (P9): A 12 fps (`floor(frame/5)*5` ở 60 fps) cho mọi chuyển động kể cả camera; B 10 fps cho
  đồ hoạ (`/6`), footage và hạt đi theo nhịp riêng; C và kinh điển mượt 60 fps. (Khác `collage`: ở đây camera A cũng bậc.)
- **Easing** (P10, `motion.md` §2): A, B không vượt (B ease-out đuôi dài `bezier(.1,.8,.2,1)`); C có vượt
  (`spring({damping: 11–13})`, đỉnh 1,08–1,16). Camera đẩy chuyển cảnh A ease-in dừng gắt, không nảy.
- **Nhịp sự kiện** (luật người dùng, P1): cứ 1–2 s một thay đổi nhìn thấy được; không khung nào yên quá 1 s. Cảnh dài ≥ 4 s
  được, nhưng chia nhịp: zoom 1 s → nhãn 0,75 s → pan 0,8 s → nhãn 0,5 s → zoom out 1,1 s (P17). Thiếu sự kiện thì thêm
  theo thứ tự: nét vẽ tay/vệt tô → nhãn/chữ → camera trôi 1,00 → 1,04 → hào quang nở. Hạt/scanline không tính.
- **So le**: đốm/đĩa màu trước hoặc cùng vật, chữ sau vật; nét khoanh bắt đầu 0,1–0,15 s trước từ khoá (`motion.md` §4, §8).
- Chữ không vào cùng lúc với chuyển cảnh: để ảnh mới "đọng" xong trước (A: từ đầu tiên ~1,1 s sau t0 của wipe).

## 6. Ngữ pháp camera

Camera ảo trên ảnh tĩnh / bản đồ / bản vẽ lớn; nhãn gắn trong thế giới nên đi cùng ảnh (`motion.md` §7).

| Động tác | Diễn tả | Dùng được cho |
|---|---|---|
| Zoom in ~1,5× vào chi tiết rồi bật nhãn | "nhìn kỹ chỗ này" | một con số, một chữ ký, một bộ phận |
| Pan ~16 %W giữ zoom | chuyển sang chi tiết kế bên | so sánh hai vật, đọc dọc tài liệu |
| Zoom out đuôi dài | đặt chi tiết vào bối cảnh | quy mô, hệ quả, "và đó mới là bắt đầu" |
| Camera trôi chậm trên bản đồ / bản vẽ (5–10 s, chia nhịp) | hành trình, không gian | tuyến đường, cáp ngầm, mặt bằng |
| Đẩy-chuyển cảnh ×2,8–3 ease-in, dừng gắt (A) | lao vào chương mới | đổi thời kỳ, đổi nhân vật |
| Jump zoom ×2–2,5 trong 0 khung (B) | nhấn mạnh gắt | từ khoá, khuôn mặt, con số sốc |
| Ken Burns 1,0 → 1,06 trên ảnh tĩnh | giữ sống một ảnh | thay footage phim lưu trữ (P4) |

Khung hình: một tiêu điểm mỗi khung; chủ thể giữa dọc (B, C) hoặc lệch phải 51–60 %W (A); nhãn sát vật nó gọi tên (0–15 %W)
nối bằng đường dẫn hoặc mũi tên. Vùng an toàn và vùng cấm 9:16: `layout.md` §1. Chuyển cảnh được dùng: cắt cứng, wipe khối
màu bo góc (A), push / trồi đè / rơi + đẩy / blob-zoom (C), blur cut / whip nhoè / mở khung tranh (B), match cut, camera đẩy
+ lia (A, kinh điển). **Cấm dissolve/crossfade giữa hai cảnh** (P11).

## 7. Bảng âm thanh

- **Không có giọng đọc mặc định trong style**: có lời hay không là quyết định chung của brief (`motion-voiceover`). Có lời
  thì lời quyết định mốc hình; giọng cao hơn nhạc ~10 dB, nhạc thưa và nhỏ dưới giọng.
- **Tiếng hiệu ứng XÚC GIÁC** (2026-11-27): tiếng vật thật trên bàn tư liệu (giấy đặt xuống, lật trang, xé giấy, bóc băng
  dính, máy chữ, màn trập, thẻ polaroid, nút cơ, bút chì, phấn, khoá kéo, vải, đồng xu, ngăn kéo, công tắc, cầu dao, băng
  VHS, nắp hộp, que diêm), không dùng tiếng giao diện điện tử. Bảng sự kiện → tiếng và theo chế độ: `sound.md`; cue tự sinh
  từ mốc component: `components/cues.ts`. Tiếng nằm trái/phải theo vật; từ thường im, chỉ từ khoá / từ cuối có tiếng.
- **Nhạc**: nền điện tử tối giản hoặc pluck/marimba, nhịp đều cho lưới 1–2 s; B có thể dùng bass trầm + tiếng ồn băng từ;
  không pad dày, không "piano và dây" chung chung. Một khoảng gần như im trước kết luận.
- Mix −14 LUFS; tiếng hiệu ứng không lấn giọng.

## 8. Native moves (khoảnh khắc chỉ vox làm được)

- **Tô dạ quang theo lời.** Vệt vàng chạy dưới đúng câu đang được đọc trong một tài liệu nghiêng 5–10°. *Hợp với:* điều
  khoản trong hợp đồng; một dòng trong báo cáo tài chính; câu then chốt của một bức thư.
- **Khoanh rồi gọi tên.** Vòng đỏ vẽ ra quanh vùng ảnh, ngay sau đó hộp nhãn vàng mở bằng đường dẫn gấp khúc. *Hợp với:*
  một bộ phận máy; một người trong ảnh đông; một điểm trên bản đồ.
- **Camera ảo nhịp 1 giây.** Zoom → nhãn → pan → nhãn → zoom out trên một ảnh tĩnh lớn. *Hợp với:* giải phẫu một bức ảnh
  lịch sử; đọc một bản vẽ kỹ thuật; dạo quanh một sơ đồ.
- **Wipe khối màu mang chủ thể.** Dải màu bo góc quét qua, cảnh mới lộ sau mép, chủ thể đi xuyên qua (match cut). *Hợp
  với:* chuyển thời kỳ; trước/sau; từ nguyên nhân sang hệ quả.
- **Chữ to kẹp giữa các lớp.** Chữ bậc thang khổng lồ nằm giữa đĩa màu và ảnh cắt, ảnh che ≤ 15 % chữ. *Hợp với:* tên
  nhân vật; một năm mốc; tên chương.
- **Từng từ bật cỡ trên màn hình xám** (B). Câu hiện từng từ ở tâm, từ cuối bật mạnh hơn và giữ tới cú cắt. *Hợp với:* một
  sự thật gây sốc; câu hỏi mở đầu; lời trích.
- **Sơ đồ biến đổi trong cảnh.** Một hình biến thành hình khác ngay trong khung (quỹ đạo dịch, phím xếp lại, cột số cuộn).
  *Hợp với:* cơ chế hoạt động; so sánh hai hệ; thay đổi theo thời gian.

## 9. Lỗi của chất liệu và cách sửa

- Khung đứng yên lâu kiểu Vox gốc (5–10 s, 50–70 % yên) → chia nhịp 1–2 s, thêm sự kiện theo thứ tự ở §5.
- Cả khung đơn sắc B&W → thêm đĩa/đốm/nhãn màu; lệch RGB không đủ.
- Chữ dày đặc không có vệt tô dẫn mắt → bớt chữ, tô đúng câu đang đọc.
- Font "OK" theo bề rộng nhưng thiếu dấu (Avenir, Didot, Bodoni 72, Futura) → `fontcheck.mjs` phải ra OK từng ký tự.
- Trộn nền / bậc fps / hệ chữ của hai biến thể trong một chương → một biến thể mỗi chương.
- Chữ có hoạt cảnh ra, dissolve giữa cảnh → cắt / để chuyển cảnh mang chữ đi.
- Chữ vào cùng lúc với chuyển cảnh → đợi ảnh mới đọng (A ~1,1 s sau t0 wipe).
- Lớp phủ B quá mạnh (lệch RGB 1,5–2×, vignette trên nền xám) → theo số đo `textures.md` §7–§11.
- Giấy nhàu C tối và phẳng (std 1 thay vì 7) → nền sáng + lớp nếp multiply.
- Phụ đề C che người / nhân vật nằm trên phụ đề → người nằm sau phụ đề, phụ đề z trên cùng.
- Người dẫn thật, footage phim → luật cứng riêng: thay bằng tư liệu tĩnh. Logo / bài báo / người / sự kiện được nhắc tới dùng ảnh thật; logo lọt ngẫu nhiên trong ảnh thì cắt hoặc làm mờ.
- Số liệu không nguồn → ghi nguồn góc dưới, giữ `FACTS` trong docs của video.

## 10. Engine

Code ở `components/` (Remotion, thời gian tính bằng GIÂY). Chép cả thư mục vào `src/vox/` của project. **Mọi component đọc
bảng phong cách** (`looks.ts`: `useLook()`), nên cùng một code cảnh ra vox-08, 09, 10 hay tự do tuỳ look bọc ngoài.

| File | Việc |
|---|---|
| `looks.ts` | kiểu `VoxLook`, preset `LOOKS["vox-08" / "vox-09" / "vox-10"]`, `lookFromJson` (look.json của video, chương i), `archiveFor` (09 xen xám/đen), `VoxLookProvider`, `useLook`, `textColor` |
| `vox.ts` | token màu, `useVoxT` (giây lượng tử theo `look.step`), `useRawT` (không lượng tử: gõ chữ, hạt), `usePop` (lò xo hoặc ease-out theo `look.overshoot`), easing có tên |
| `fonts.ts` | kho font có dấu tiếng Việt (8 sans + 3 serif nghiêng), nạp lười; `useLookFonts()`; hằng cũ `FONT_SANS`, `SERIF_STYLE` |
| `Archive.tsx` | `LookScene` (provider + nền + lớp phủ: bọc mỗi cảnh/chương), `ArchiveOverlay` (lệch RGB đúng dấu kênh, scanline, hạt, bụi), `Grain` |
| `Bg.tsx` | `LookBg` (paper / kraft / newsprint / charcoal / flat + mảng chia / archive), `PaperBg`, `ColorCard` |
| `CameraRig.tsx` | camera ảo, `CamLayer` parallax, `kenBurns` |
| `Cutout.tsx` | ảnh tư liệu theo `look.photo`: sticker / cut / archive (halftone) / card (thẻ + băng dính); `Halftone` |
| `HaloDisc.tsx` | `HaloDisc`, `BrushBlob`, `PhotoBacker` (chọn theo `look.disc`) |
| `Words.tsx` | `WordByWord` (font, màu, chữ hoa, kiểu vào, kênh nhấn brush / color / serif theo look), `TypeOn` |
| `Highlighter.tsx`, `HandDrawnMark.tsx`, `CalloutBox.tsx`, `Dossier.tsx` | vệt dạ quang, nét vẽ tay, nhãn hộp, dây đỏ / con dấu / nhãn đánh máy (màu theo look) |
| `ColorWipe.tsx`, `Transitions.tsx` | wipe khối màu; `BlobReveal` (blob sạch cho khung dọc), `BlobZoom`, `PushTransition`, `TearReveal`, `FlyThrough`, `JumpZoom`, `BlurCut`, `WhipCut`, `LookTransition` + `TRANSITION_TAIL` |
| `cues.ts` | cue SFX từ mốc của các component trên |

Script: `scripts/vox_look.py` (bốc bảng phong cách, seed). Bài kiểm: `example/` (vox-10) và `example/modes/` (4 chế độ).
Chưa viết: `TornEdge`, `SunburstRays`, `SubtitleChunk`, `CounterRoll`, `FrameReveal` (đặc tả trong `components.md`).

## 11. Không gian biến thể

Mỗi video tự quyết: **chế độ** (vox-08 / vox-09 / vox-10 / tự do, người dùng chọn), seed của bảng phong cách (tự do), câu hỏi
trung tâm, tư liệu nào, câu chuyện, đường đi camera, số liệu nào được vẽ, có lời hay không, bảng màu trong khuôn §3. Ở chế
độ tự do, mức trộn (ít / vừa / nhiều / tất cả) và quy luật đổi theo chương (xen kẽ / cung kịch / tiến dần / một nền + một
chương ngắt) cũng là biến số.

- **Ba cấu trúc:** một câu hỏi "vì sao…" được trả lời qua 3 bằng chứng tư liệu rồi một kết luận tô vàng; một đồ vật đi qua
  dòng thời gian, mỗi mốc một chương có biến thể riêng; một bức ảnh duy nhất được "giải phẫu" bằng camera ảo nhịp 1 giây.
- **Ba cách mở:** một con số sốc bật từng chữ số trên nền xám; một tài liệu trượt vào nghiêng và vệt vàng chạy dưới câu
  then chốt; camera lao vào một chi tiết nhỏ của ảnh lớn rồi bật nhãn câu hỏi.
- **Ba cách kết:** kéo lùi ra toàn bộ bản đồ/bản vẽ, mọi nhãn còn đó; câu kết luận bậc thang khổng lồ kẹp giữa đĩa màu và
  chủ thể; vòng khoanh cuối cùng quanh chính tài liệu đã mở đầu (vần với cảnh mở).
