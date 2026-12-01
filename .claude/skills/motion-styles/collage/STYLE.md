# collage · Collage giấy cắt / mixed media

> Mặt bàn giấy nhìn từ trên xuống, như dưới một máy quay rostrum. Mảnh in thật (ảnh cũ, tranh khắc, tem, minh hoạ in
> lụa, ảnh sinh theo một mô tả chung) được cắt ra, chừa viền giấy, đặt lên các tờ giấy màu xé tay. Mảnh nào cũng có độ
> dày và bóng đổ theo độ cao. Mảnh chuyển động như rối giấy: giật từng 2 khung, đặt xuống thì lắc rồi nằm yên. Camera
> thì trôi mượt từng khung.
>
> Tham chiếu (chỉ học ngữ pháp, không chép nhân vật, bố cục, font hay nhạc, không nêu tên trong video): hoạt hình cắt
> giấy kiểu Monty Python (khớp ghim, mảnh bật ra, nhịp giật); title sequence giấy của Saul Bass (một hình trở thành shot
> sau); collage biên tập đương đại (mảng màu xé, mẩu báo halftone, chữ cắt báo, mẩu giấy đánh máy). Gu riêng của người
> dùng: giấy cắt có vân + nhân vật rối giấy + nhiều lớp parallax (Mamos r1s3, Starbucks r2s3), minh hoạ in lụa giấy ấm
> có hoa văn dân gian (r4s4).
>
> File này giữ **những gì đúng với mọi video collage**. Luật đã duyệt và gu học từ ref nằm ở `rules.md` và xếp trên file
> này (thứ tự ưu tiên trong `../SKILL.md`). Cách dựng: `recipe.md`. Engine: `components/`.

## 1. Bản chất, và nó KHÔNG phải là gì

Nhìn một khung là biết collage khi đủ 4 dấu hiệu:
1. **Mảnh in thật, cắt tay.** Hình chủ thể là ảnh hoặc tranh in thật được cắt ra, chừa một viền giấy mỏng, mép hơi xơ.
   Không vẽ vector rồi giả làm đồ in.
2. **Nền là giấy màu phẳng xé tay.** Vài tờ màu phẳng dựng nên không gian (trời, đất, đĩa nắng, dải giấy), mép xé có
   sợi giấy trắng.
3. **Là giấy nằm trên bàn.** Mảnh có độ dày (mép cắt 1–2 px), bóng đổ từ **một** nguồn sáng góc trên bên trái, mảnh
   nhấc càng cao thì bóng càng xa và càng nhoè. Lật mảnh thì thấy mặt sau giấy.
4. **Chuyển động cắt giấy.** Trượt vào, vượt đích rồi lắc; rơi rồi nảy một lần; xoay quanh khớp ghim; lật; bị cắt và
   văng. Mảnh giật từng 2 khung, camera mượt.

**Không phải:**
- `hand_drawn`: không có nét vẽ tay giả bằng code (luật "Bài học từ video Claude làm", AB1).
- `stop_motion` đất sét: không có vật 3D nặn, không có ánh sáng nhấp nháy (Tránh r1s7).
- Scrapbook slideshow: ảnh không đứng yên chờ chuyển, mỗi mảnh là một con rối.
- Pop-up 3D: không có nếp gấp hay sân khấu chiều sâu thật, chỉ có các tầng giấy song song mặt bàn.
- `code_polished` khoác texture giấy: chỉ phủ hạt giấy lên đồ hoạ vector là sai style.

## 2. Chất liệu và cách code mô phỏng

- **Cut-out**: PNG nền trong → viền giấy dày 4–8 px, mép xơ theo nhiễu (không đều nhưng không dày). Ảnh xám đổi thành mực
  trên giấy kem để mọi mảnh cùng một "lần in". Tô màu tay (nếu có) chỉ nằm trong đường cắt, không gradient.
  `bake_collage.py cutout`.
- **Tờ giấy màu xé**: màu phẳng có loang nhẹ, mép dời theo nhiễu fractal, bên ngoài có một viền sợi trắng mảnh.
  `TornPaper` (vẽ lúc chạy, có seed).
- **Mặt bàn**: giấy cũ kem có sợi và đốm ố, sáng hơn scan thô, lát liền không lộ mối nối. `bake_collage.py paper`.
- **Mẩu báo halftone**: mọi ảnh chụp đi vào dưới dạng lưới chấm 45° trên giấy báo, mép xé, chú thích đánh máy.
  `bake_collage.py halftone`.
- **Vật lý giấy khi dựng**: dưới mỗi mảnh là lớp mép cắt màu giấy sẫm lệch xuống phải, rồi bóng đổ đặt theo **toạ độ
  màn hình** (không xoay theo mảnh) với khoảng lệch và độ nhoè tăng theo `z`. Mặt sau là màu giấy, lộ khoảng 10% mực
  in ngược. `Piece`.
- **Tầng kính (multiplane)**: các lớp giấy nằm ở độ cao khác nhau. Camera lia thì lớp cao trôi nhanh hơn và bóng của nó
  xa hơn. Đây là cách collage có parallax mà vẫn là giấy trên bàn. `Plane`.
- **Nướng trước, chạy sau**: mặt nạ, viền, halftone, texture làm một lần thành PNG. Cảnh chỉ di chuyển sprite. Hạt phim
  thêm lúc mux (nếu có), không vẽ trong trang.
- **Tài sản hình là điều kiện của style.** Code vẽ giấy, chữ, bóng, chuyển động. Chủ thể và nhân vật phải là ảnh: ảnh
  của người dùng, ảnh public domain / CC0, hoặc ảnh sinh (điểm dừng credit). Không có ảnh thì nói rõ mức làm được
  trước khi dựng (`recipe.md`).

## 3. Logic màu

- **Một nền giấy trung tính + 3–4 màu giấy phẳng + mực ấm.** Mảng lớn là giấy và màu phẳng; đen đậm chỉ ở nét in,
  mẩu giấy nhỏ, silhouette.
- **Một màu mang nghĩa trong mỗi video** (chủ thể, con số chính, mẩu giấy gọi tên nó). Các màu giấy khác chỉ là phông.
- Mảnh in giữ mực gốc nhưng quy về 1–2 tông gần bảng màu, để không lẫn thời kỳ hay chất in ngoài chủ đích.
- Không gradient phần mềm, không phát sáng, không màu neon. Sáng tối đến từ bóng giấy và mặt bàn.
- Ví dụ bảng màu hợp gu (chọn theo chủ đề, ghi vào style guide):
  - giấy ấm: kem `#F7F0E3`, be `#E9DCC0`, nhấn cam `#F26B4F`, xanh `#2D6CDF` (r1s1, r1s3, r2s3);
  - in lụa giấy ấm: giấy `#D9D8B7`, xanh lá `#467D57`, đỏ son `#A93146`, xanh rêu `#19372B` (r4s4);
  - mực ấm `#231C16`, mép cắt `#B59C76`, mặt sau `#E8DEC6`.

## 4. Chữ và phụ đề

- **Không có chữ nào trôi tự do trên khung.** Mọi chữ in trên một mẩu giấy và được đặt như mảnh khác: không viền chữ,
  không đổ bóng chữ, chỉ mẩu giấy có bóng.
- Vai trò: serif đậm có cá tính cho tiêu đề (gu: serif đậm tràn khung), máy đánh chữ cho mẩu giấy và dữ liệu, sans đậm
  HOA cho phụ đề. Tối đa một font tiêu đề + một font giao diện, cộng font đánh máy.
- **Font phải tự vẽ đủ dấu**: `fontcheck.mjs` ra OK, không "THIẾU DẤU". Máy: Baskerville, Georgia (serif), Helvetica Neue,
  Montserrat (sans), American Typewriter (máy chữ) đạt. **Không dùng** Bodoni 72, Didot, Futura, Rockwell, Avenir Next cho
  chữ tiếng Việt (thiếu ơ ư ạ ặ ộ…). Google Fonts có subset vietnamese: Playfair Display, Libre Bodoni, Be Vietnam Pro.
  Chữ cắt báo xoay vòng font: mọi font trong vòng đều phải đạt.
- **Chữ cắt báo** cho từ hoặc số chủ chốt: mỗi ký tự một mẩu, đổi font / giấy / mực, đập xuống từng chữ theo nốt móc
  đơn. Chữ số lấy từ font có số cao đều (lining), không dùng số kiểu cổ.
- **Mẩu đánh máy**: chữ hiện từng ký tự trên mẩu giấy trắng có sẵn khổ, kèm tiếng phím.
- Cỡ: chữ chính ≥ 56 px, nhãn ≥ 28 px ở 1080p; số liệu đủ to để đọc ở khung rộng nhất nó xuất hiện.
- **Phụ đề** (khi có lời): mẩu giấy ở đáy, cụm 1–3 từ, đổi mẩu theo cụm lời. Chừa vùng đó, không đặt chủ thể vào.
  Giữ chữ ≥ max(1,8 s, thời gian đọc + 0,6 s); cảnh nhanh thì bớt chữ, không cắt sớm.

## 5. Chất lượng chuyển động

- **Mảnh giấy 12 hình/giây (từng 2 khung). Camera, ánh sáng và bóng của camera thì mượt từng khung.** Camera giật trông
  như lag.
- Vào: trượt từ ngoài khung, vượt đích chút ít rồi lắc 2–3 bản vẽ; rơi thì tăng tốc và nảy một lần; đập (slap) thì 2
  bản vẽ (bản to hơn ở trên cao, rồi ụp xuống).
- Mảnh đang chạy có rung tay (khoảng 0,7 px và 0,25° mỗi bản vẽ). Mảnh nằm yên thì đứng im hoàn toàn.
- Khớp ghim xoay quanh đinh và vượt đích; tờ giấy có thể xoay 180° nằm phẳng; lật quanh trục dọc thì lộ mặt sau và mép
  dày hơn giữa chừng.
- Đổi trạng thái bằng **thay mảnh** (nắp đóng → nắp mở), không morph.
- **Cấm**: phóng to mượt kiểu phần mềm trên một mảnh, fade trong suốt giữa hai mảnh, easing không bao giờ vượt đích.
- Nhịp theo gu: **cứ 1–2 s có một sự kiện giấy** (mảnh vào, lật, chữ đập, camera đổi hướng). Một cảnh được giữ lâu hơn
  nếu bên trong liên tục có mảnh mới.

## 6. Ngữ pháp camera

Máy quay rostrum trên bàn giấy: chỉ 2D, nhưng đẩy, kéo, lia, nâng được trên mặt bàn lớn hơn khung nhiều lần.

| Động tác | Diễn tả | Dùng được cho |
|---|---|---|
| Khung rộng đứng yên trên bàn đang lắp | thế giới đang được dựng | giới thiệu bối cảnh; danh sách; trước/sau |
| Bám theo một mảnh đang bay | hành trình | một sản phẩm đi qua nhiều nơi; dòng thời gian |
| Đẩy vào một chi tiết in | điều quan trọng | con số; chữ ký; một khuôn mặt |
| Kéo lùi | quy mô, hệ quả | thấy cả tấm poster; thấy ai đang nhìn |
| Lia ngang có tầng kính | chiều sâu, nhiều thế giới | nhân vật đi qua các cảnh; parallax kể chuyện |
| Xuyên qua lỗ khoét | bước vào bên trong | khung ảnh, cửa sổ, ô trống trong album, miệng cốc |
| Whip pan dọc bàn | nhảy cảnh, năng lượng | liệt kê nhanh; montage |
| Nâng dọc một cột giấy | tăng trưởng | so sánh số liệu |

Khung hình: chủ thể chiếm ≥ 1/3 chiều cao ở khoảnh khắc chính; tối đa một chủ thể mỗi khung và khoảng 20 mảnh đang bay;
camera không ra ngoài mặt bàn. Chuyển cảnh trong chất liệu: lỗ khoét, tờ giấy trượt đè, lật tờ, đường nối giấy khi
whip, match cut trên cùng một mảnh. Không dùng dissolve mặc định hay cắt trống không lý do.

## 7. Bảng âm thanh

- **Foley giấy cho mọi mảnh**, theo thư viện `sound-effects`: trượt → `swipe`; mảnh chạm bàn → `land` (nhỏ, pitch theo
  cỡ mảnh); chữ / con dấu đập → `stamp`; phím máy chữ → `tick` hoặc `click` (gom khi quá dày); lật, xuyên lỗ, whip →
  `whoosh`; mảnh bật ra → `pop`; tờ to rơi → `thump`. Tiếng nằm bên trái hay phải theo vị trí mảnh.
- **Nhạc**: dàn nhỏ, gảy và gõ, mang hơi "thủ công": bass staccato kiểu tuba, pizzicato / pluck, xylophone hay marimba,
  woodblock, chuông nhỏ cho điểm nhấn; nhịp hành khúc hoặc oom-pah vui, quay sang giọng thứ ở chỗ câu chuyện rẽ. Không
  dùng pad dày hay "piano và dây" chung chung.
- Một khoảng gần như im lặng trước bước ngoặt; tiếng đầu tiên sau khoảng lặng là một tiếng giấy quan trọng.
- Có lời: nén giọng, giọng cao hơn nhạc khoảng 10 dB, giảm nhạc khi nói; −14 LUFS.

## 8. Native moves (khoảnh khắc chỉ collage làm được)

Chọn cái câu chuyện cần. Đổi tối đa một cái khi chỉnh style.

- **Lắp ráp.** Giấy màu và cut-out trượt vào từng tờ, dựng nên cảnh hay chủ thể. *Hợp với:* mở một thương hiệu; dựng
  một quy trình từng bước; một căn phòng được bày biện.
- **Rối giấy.** Nhân vật cắt rời đầu, thân, tay, chân, nối bằng ghim, cử động theo nhịp (gu r1s3, r2s3). *Hợp với:* nhân
  vật linh vật; một người đi qua nhiều thế giới; quảng cáo vui.
- **Cắt ra.** Kéo cắt một mảnh ngay trên màn hình, các phần văng ra hoặc thành cảnh mới. *Hợp với:* chia ngân sách; tách
  một sản phẩm thành phần; một mối quan hệ chia đôi.
- **Lật tờ.** Một tờ hay một mảnh lật mặt hoặc xoay 180° nằm phẳng, mặt sau là thông tin mới. *Hợp với:* trước / sau;
  sự thật bị che; mặt trái của một con số.
- **Xuyên lỗ.** Camera đi vào một hình khoét, cảnh sau đã nằm sẵn bên trong. *Hợp với:* bước vào ký ức; mở một sản phẩm;
  phóng từ bản đồ vào một thành phố.
- **Chữ cắt báo và mẩu đánh máy.** Từ khoá đến từng ký tự, đập xuống theo nhịp hoặc gõ ra. *Hợp với:* khẩu hiệu; con số
  sốc; lời trích.
- **Con dấu.** Một con dấu đóng lên tấm collage, khoá một kết luận. *Hợp với:* "đã duyệt"; ngày ra mắt; cảnh kết.
- **Tầng kính trôi.** Lia ngang qua 3–4 tầng giấy cao thấp khác nhau, bóng thay đổi theo tầng. *Hợp với:* hành trình;
  phong cảnh; thế giới của nhân vật.

## 9. Lỗi của chất liệu và cách sửa

- Cut-out **không viền, không bóng** → trông như sticker số. Viền **dày và đều** → cũng là sticker. Giữ viền mỏng, xơ.
- Bóng **lệch cố định** (ví dụ `drop-shadow(8px 10px …)` cho mọi mảnh) hoặc bóng xoay theo mảnh → mặt bàn phẳng dẹt.
  Bóng theo toạ độ màn hình, khoảng lệch và độ nhoè theo `z`.
- Hai hướng sáng trong một khung → mất cảm giác bàn thật.
- Phóng to mượt, fade, easing không vượt đích → ra phần mềm, không ra giấy.
- Camera cũng giật từng 2 khung → trông như máy lag.
- Quá nhiều mảnh nhỏ không đọc được → một chủ thể mỗi khung, ≤ 20 mảnh bay.
- Ảnh scan hay ảnh sinh bị phóng to → mờ, loang. Dùng bản lớn nhất, giữ cut-out ≤ cỡ gốc.
- Ảnh lẫn thời kỳ / chất in không chủ đích (ảnh hiện đại sắc nét cạnh tranh khắc cổ) → quy mực về cùng bảng màu, cùng
  "lần in".
- Giả vẽ tay bằng code, font Marker Felt / Chalkboard → luật AB1, không dùng.
- Ảnh có bản quyền hoặc "no known restrictions" → chỉ ảnh của người dùng, public domain, CC0 hoặc ảnh sinh; ghi nguồn.

## 10. Engine

Code ở `components/` (Remotion, React, hàm thuần của khung). Chép cả thư mục vào `src/collage/` của project.

| File | Việc |
|---|---|
| `collage.ts` | `CollageTheme` (màu lấy từ style guide), `STEP`, `onTwos`, nhiễu có seed, `tornPolygon` |
| `pose.ts` | `pose(keys, t, id)`: keyframe giật từng 2 khung, vượt đích, lắc khi chạm, rung tay; preset `slide`, `slap`, `drop`, `hinge`, `flip` |
| `Piece.tsx` | Một mảnh giấy: mép cắt, bóng theo `z` (toạ độ màn hình), mặt sau khi lật. `CutOut` = `Piece` + ảnh PNG |
| `TornPaper.tsx` | Tờ giấy màu xé: mép nhiễu, viền sợi trắng, texture |
| `Rostrum.tsx` | Camera mượt trên bàn (`camAt`), mặt bàn lát texture, `Plane` cho tầng kính có parallax |
| `Slip.tsx` | Mẩu giấy chữ, chế độ đánh máy từng ký tự; `Ransom` chữ cắt báo |
| `ThroughHole.tsx` | Chuyển cảnh xuyên lỗ khoét |
| `cues.ts` | Sinh cue SFX từ keyframe (trượt, chạm, đập, gõ, lật) cho `src/cues.ts` |
| `../scripts/bake_collage.py` | Nướng tài sản: `paper` (texture bàn lát liền), `cutout` (viền giấy xơ, mực trên giấy), `halftone` (mẩu báo) |

Bài kiểm chạy được của mọi component (cách gọi, không phải mẫu thiết kế): `example/`.

Ví dụ tối thiểu, một mảnh trượt vào rồi lắc, có bóng và tiếng:
```tsx
const t = useT();
const k = slide(0.4, 0.9, { x: 960, y: 540, r: -4 }, { dx: -900, dy: 60 });
<Rostrum cam={camAt([{ t: 0, x: 960, y: 540, zoom: 1 }], t)} table="assets/collage/paper.png">
  <TornPaper x={960} y={600} w={1400} h={520} color={theme.paper2} seed={3} />
  <CutOut src="assets/collage/cup.png" w={420} h={520} p={pose(k, t, "cup")} />
</Rostrum>
// src/cues.ts: ...pieceCues(k, "cup", { x: 960 })
```

## 11. Không gian biến thể

Mỗi video tự quyết: mảnh in nào, câu chuyện, mảnh nào cử động, đường đi camera, nhịp, bảng màu trong khuôn §3, có nhân
vật rối giấy hay không.

- **Ba cấu trúc:** một đồ vật tự kể lịch sử của nó qua các mảnh in liên quan; một nhân vật rối giấy đi qua 3–4 thế giới
  giấy (gu r2s3); một ý tưởng bị tháo thành các biểu tượng in rồi ráp lại thành poster.
- **Ba cách mở:** một cut-out rơi vào khung và chạm bàn đánh thịch ngay khung đầu; bàn trống được phủ từng tờ theo phách;
  một mẩu đánh máy gõ câu đầu tiên trước mọi thứ.
- **Ba cách kết:** con dấu đóng lên tấm collage; camera nâng lên đến khi cả bàn thành một tấm poster; xuyên lỗ quay về
  cảnh đầu (vần với cảnh mở).
