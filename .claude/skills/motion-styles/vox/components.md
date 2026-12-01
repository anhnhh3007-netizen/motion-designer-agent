# Component · vox (đặc tả)

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


**2026-11-26: đã viết lõi cho A và kinh điển** (danh sách ở `components/README.md`, kiểm bằng `example/`; code dùng giây
thay số khung, bậc fps qua `VoxScene`). Các component còn lại viết theo đặc tả dưới đây khi dùng lần đầu.

Code sẽ nằm ở `components/<Tên>.tsx` (một file mỗi component) khi style được dùng lần đầu hoặc ở bước kiểm chứng; ghi một
dòng vào `components/README.md` khi viết. Quy ước chung:
- Mọi component đọc `useCurrentFrame()` **tương đối với Sequence chứa nó** và nhận `variant: 'A'|'B'|'C'|'K'` hoặc `step`
  để lượng tử khung (`StepTime`). Không dùng `Math.random()`: mọi ngẫu nhiên qua `random(seed)` của Remotion.
- Màu mặc định lấy từ `VOX` (`colors.md` mục 4); font từ `typography.md` mục 2.
- Số khung ở 60 fps; `start` = khung bắt đầu trong Sequence.

## Bảng tổng
| # | Tên | Biến thể | Việc |
|---|---|---|---|
| 1 | `StepTime` | A, B | lượng tử khung 12/10 fps cho cả cây con |
| 2 | `FlatBg` | A | nền phẳng + mảng màu chia khung |
| 3 | `PaperBg` | C, K | giấy nhàu + viền báo xé + dải đen đáy + cọ góc (cố định) |
| 4 | `ArchiveOverlay` | B | scanline + halftone + lệch RGB + hạt/bụi + vignette |
| 5 | `TornEdge` | B, C | đa giác mép xé có seed (dùng chung) |
| 6 | `Cutout` | A, B, C, K | ảnh cắt + viền sticker/băng dính/bóng tuỳ chọn + vào/ra |
| 7 | `PhotoCard` | C | thẻ ảnh/video viền trắng deckle + băng dính + bóng |
| 8 | `TapeLabel` | C | nhãn băng giấy xé đen/sáng |
| 9 | `HaloDisc` | A, B | đĩa tròn phẳng/vầng sáng sau chủ thể + hào quang |
| 10 | `BrushBlob` | C | đốm/vệt/cọ góc vàng |
| 11 | `SunburstRays` | C | tia vẽ tay quanh đốm |
| 12 | `Highlighter` | K, C | vệt tô dạ quang chạy dưới chữ |
| 13 | `HandDrawnMark` | B, C, K | khoanh/mũi tên/X/gạch đứt vẽ dần |
| 14 | `CalloutBox` | A, B | nhãn hộp + đường dẫn gấp khúc |
| 15 | `SubtitleChunk` | C | phụ đề cụm 1–3 từ, pop, từ khoá có cọ + gạch đỏ |
| 16 | `WordByWord` | A, B | chữ hiện từng từ (fade / blur-in / bật cỡ / đậm dần / trồi trong mặt nạ) |
| 17 | `TypeOn` | B, K | gõ ký tự (rơi-bật / con trỏ / trượt lên / ngẫu nhiên) |
| 18 | `ColorWipe` | A | wipe khối màu bo góc nghiêng |
| 19 | `PushTransition` | C | push ngang / rơi / trồi đè |
| 20 | `BlobZoom` | C | chuyển cảnh qua đốm vàng |
| 21 | `BlurCut` | B | nhoè ra/vào quanh cú cắt, whip ngang |
| 22 | `JumpZoom` | B | phóng nhảy trong cảnh |
| 23 | `CameraRig` | A, B, K | camera ảo zoom/pan trên ảnh tĩnh lớn (nhãn gắn thế giới) |
| 24 | `CounterRoll` | B, K | cuộn số/năm dọc, đếm số |
| 25 | `FrameReveal` | B | footage trong khung tranh thu nhỏ |

## Đặc tả

### 1. `StepTime`
- Props: `step: number` (A = 5, B = 6, C/K = 1) · `children`.
- Hành vi: cung cấp context `useStepFrame()` trả `Math.floor(frame/step)*step`. Component con dùng `useStepFrame()` thay
  cho `useCurrentFrame()`. Ngoại lệ trong B: `<OffthreadVideo>`, `TypeOn`, hạt/bụi đọc frame thật (prop `unstepped`).

### 2. `FlatBg`
- Props: `color` (mặc định `VOX.A.bgOchre`) · `split?: { side: 'left'|'right'; at: number /*0–1, vd .445*/; color: string; noise?: number /*0,04*/ }` · `ground?: { y: number /*.886*/; color: string }`.
- Hành vi: nền phẳng std = 0; mảng chia khung mép thẳng sắc (A4); dải đất (A1). Không hạt trừ `split.noise`.

### 3. `PaperBg`
- Props: `src?: string` (ảnh giấy nhàu; không có thì dùng filter `crumple`) · `edges?: boolean` (viền báo 4 % hai bên) ·
  `bottomStrip?: boolean` (giấy đen xé y 93–100 %) · `cornerBrushes?: boolean` · `tone?: 'cream'|'classic'` · `seed`.
- Hành vi: **không bao giờ animate, không remount** giữa các trang (đặt ngoài mọi Sequence cảnh). Giấy code: nền `#F0EADF`
  + filter `crumple` surfaceScale 50 (`textures.md` §2; đích TB `#E2DDD2`–`#E6E1D7`, std 6–8). Cọ góc trên x 88–100 %, y 0–2,3 %;
  cọ dưới-trái x 0–10 %, y 89–97 %; viền báo là các mảnh xé không đều 3–7 %W. `classic`: kem `K.cream` + hạt 0,08, không viền.

### 4. `ArchiveOverlay`
- Props: `scanline = true` (lớp `overlay` xám chu kỳ 0,424 %H, ±15/255 trên nền xám, tự mất trên nền đen) · `rgb = 0.0012`
  (độ lệch **mỗi kênh**, tỉ lệ W) · `grain = .06` · `dust = 'auto'` (nhiều trên nền tối) · `vignette = 0` (chỉ bật ≤ .08 khi
  `dark`/footage) · `soften = 0` (tuỳ chọn 0,6 px) · `dark: boolean` · `children`.
- Hành vi: bọc ngoài cảnh; áp `soften` rồi filter `RgbSplit` lên `children` (nền đặc) với **dấu kênh theo `dark`**
  (`textures.md` §10: viền nhìn thấy luôn xanh trái/trên, đỏ phải/dưới), rồi phủ scanline, hạt (seed đổi mỗi 4 khung),
  bụi/xước (seed đổi mỗi 4 khung), vignette. Halftone không ở đây (thuộc `Cutout`/footage: prop `halftone`).

### 5. `TornEdge`
- Props: `width`, `height`, `edges: { top?: number; right?: number; bottom?: number; left?: number }` (biên độ px) ·
  `step = [6, 14]` · `seed` · `fiber?: string` (màu sợi trắng `#F4F0E8`, dày 2–3 px).
- Hành vi: trả `clipPath: polygon(...)` + lớp sợi phía sau. Dùng cho `PhotoCard`, `TapeLabel`, `PaperBg`, giấy nhãn B.

### 6. `Cutout`
- Props: `src` · `x, y, w` (% khung) · `rotate = 0` · `look: 'flat'|'sticker'|'archive'` · `tape?: 'tl'|'tr'|'both'` ·
  `shadow?: boolean` · `halftone?: boolean` · `tone?: 'bw'|'sepia'|'color'` ·
  `enter?: { kind: 'rise'|'drop'|'slide-left'|'slide-right'|'pop'|'scale-anchor'|'none'; start: number; dur: number; dist?: number; easing?: string; from?: number }` ·
  `z`.
- Hành vi: `flat` (A): không viền, không bóng, `sepia(.6) contrast(1.15)`. `sticker` (C): viền trắng 5–6 px (`feMorphology`),
  bóng `0 4px 8px rgba(0,0,0,.3)`, nghiêng tĩnh ±1–3° nếu `rotate` không truyền. `archive` (B): viền mềm, halftone, không bóng.
  `enter` lấy easing mặc định theo biến thể (`motion.md` mục 2). Không có `exit` (ra bằng chuyển cảnh).

### 7. `PhotoCard`
- Props: `children` (ảnh/`OffthreadVideo`) · `x, y, w, h` · `rotate` (±1–4°) · `tape: 'tl'|'tr'|'both'|'none' = 'none'` ·
  `deckle = 4` (biên độ mép) · `border = .012` (tỉ lệ W; ảnh màn hình/bản đồ 1–1,5 %W, ảnh in/polaroid .025) ·
  `scroll?: { from: number; to: number; start: number; dur: number }` (cuộn nội dung bên trong, a1 2b) · `enter`.
- Hành vi: viền trắng `#F4F0E8`, bóng `4px 6px 6px rgba(40,30,20,.3)`; băng dính (khi bật) rộng 13–20 % thẻ, cao 2–3 %H.
  **Nội dung thẻ thường là clip ngắn** (bàn tay + kính lúp trượt, con trỏ) chạy trong khung tĩnh; không có clip thì dựng
  bằng `CameraRig` trong thẻ hoặc trượt sticker **bên trong** `overflow:hidden` (không để sticker tràn ra ngoài thẻ).

### 8. `TapeLabel`
- Props: `text` · `tone: 'dark'|'light'` · `x, y` (tâm) · `rotate` (±1–3°, trái dấu thẻ) · `icon?: ReactNode` · `start` ·
  `anchorCard?: { bottom: number }` (đặt `top = bottom − 0,6 × cao nhãn`).
- Hành vi: chữ Montserrat 800 HOA; vào `spring({damping:12, stiffness:220, mass:.6})` scale 0,3 → 1,08 → 1 trong ~10 khung,
  gốc ở tâm.

### 9. `HaloDisc`
- Props: `cx, cy` (%) · `d` (%H) · `color` · `halo?: { rings: number /*2–3*/; opacity: number[] /*[.35,.2,.1]*/; grow: number /*1.25*/ }` ·
  `glow?: 'radial'` (B: vầng elip) · `start` · `dur = 14–24` · `rise?: boolean` (mọc từ dưới thay vì scale).
- Hành vi: scale 0 → 1 `Easing.out(Easing.cubic)`, **không vượt**; hào quang nở 1 → 1,25 trong 28 khung gần tuyến tính. Đặt
  z: sau chủ thể, có thể trước hoặc sau chữ (A3: chữ < đĩa < người).

### 10. `BrushBlob`
- Props: `shape: 'blob'|'stroke'|'corner'` · `cx, cy` · `r` hoặc `w, h` · `color = VOX.C.yellow` · `src?` (PNG cọ thật) ·
  `start` · `scale?` (điều khiển ngoài) · `seed`.
- Hành vi: `blob`: scale 0 → 1 trong 2–4 khung `Easing.out(Easing.back(1.4))`; `stroke`: vệt sau chữ, đi cùng chữ (không tự
  animate); `corner`: cố định. Mép méo + sợi cọ bằng filter `brush` (`textures.md` mục 5).
- Vai trò: (1) đốm **sau vật cắt** (C2, C3, Ø 40–45 %W, lộ rõ); (2) đốm **phương tiện chuyển cảnh** của `BlobZoom` — sau khi
  thẻ phóng xong thì nằm **sau thẻ**, chỉ ló 1–3 %H ở mép (không để đốm to lộ dưới-trái thẻ); (3) cọ góc cố định nhỏ.

### 11. `SunburstRays`
- Props: `cx, cy, r` · `count = 10` · `color` (vàng; đỏ cho "cảnh báo") · `start` · `seed`.
- Hành vi: hiện trong 4–6 khung (scale từ tâm), sau đó mỗi tia đổi dài 0,8–1,0 theo `noise2D` chu kỳ ~18 khung.

### 12. `Highlighter`
- Props: `width` (px hoặc `'100%'` của chữ) · `color = VOX.K.highlighter` · `start` · `dur = 18–36` · `skew = 0` (nghiêng theo
  tài liệu 5–10°) · `children` (dòng chữ).
- Hành vi: `scaleX` 0 → 1 từ trái, `Easing.inOut(Easing.cubic)`, `mix-blend-mode: multiply`, opacity .85; khớp mốc từ được đọc.

### 13. `HandDrawnMark`
- Props: `kind: 'circle'|'ellipse'|'arrow'|'curvedArrow'|'x'|'underlineDashed'|'cutLine'|'crescent'` · `path?: string` (tự
  vẽ) · `box: {x,y,w,h}` · `color` (đỏ `C.red` / vàng / mực B) · `width` (C 6–10 px, B 3–4 px) · `start` · `dur` ·
  `easing` · `turns = 1.15` (vòng) · `seed`.
- Hành vi: `strokeDasharray = L`, `strokeDashoffset` L → 0; mặc định dur: vòng 12–20 (15 khi khoanh theo phụ đề), mũi tên 15–30,
  X 2 nét × 8 khung so le 4; đầu mũi tên vẽ sau thân. Mốc: vòng khoanh liên quan từ khoá đặt `start = t(cụm từ khoá) − 6…9`
  (`motion.md` §8); vòng bắt đầu từ phía phải, to ~80 % rộng thẻ khi khoanh vùng trong thẻ. Méo nét bằng `feDisplacementMap scale 4`. `underlineDashed` không vẽ dần (xuất hiện cùng chữ).

### 14. `CalloutBox`
- Props: `text` · `box: { x, y, w, h }` (A: 225x78 px ở scale 1) · `target: { x, y }` · `leader: { color: 'dark'|'light'; elbow: number /*2,5 %W*/ }` ·
  `boxColor = VOX.A.label` · `textColor = VOX.A.oxblood` · `openFrom: 'left'|'right'` · `start` · `lineDur = 16` ·
  `boxDur = 30–45` · `style: 'A'|'B'` (B: nhãn xanh `#117EBE` bóng cứng lệch 1 %, vào bằng trượt 8 khung).
- Hành vi A: vẽ đường dẫn 2 đoạn (từ hộp về vật hoặc từ vật ra), xong thì hộp mở `clip-path inset` từ đầu đường dẫn
  (`bezier(.35,0,.25,1)`, khung đầu p = 0,03), chữ bị hộp che theo. Gắn trong `CameraRig` để zoom/pan cùng ảnh.

### 15. `SubtitleChunk`
- Props: `cues: { t: number /*khung*/; text: string; key?: boolean }[]` · `y = .75` · `size` / `keySize` (`typography.md` C) ·
  `tilt = 0` (tuỳ chọn 0…−2) · `spring = { damping: 11, stiffness: 260, mass: .6 }` · `from = .45`.
- Hành vi: tại mỗi `t` thay **cứng** cụm trước; pop spring (vượt 1,09–1,16), rotate tilt → 0 trong 12 khung. `key: true` áp cho
  **cả cụm**: mọi từ cỡ `keySize`; **một** `BrushBlob shape="stroke"` sau cả cụm (108–112 % rộng cụm, xoay −2…−4°) +
  `HandDrawnMark kind="underlineDashed"` 4–6 gạch đỏ chia đều dưới cả cụm, cùng khung, scale theo chữ. Luôn ở **z trên cùng**
  (trên nhân vật nửa thân).
  Viền kem `paint-order: stroke`, bóng mềm. Tự xuống 2 dòng khi > 16 ký tự (9:16) / 22 (16:9).

### 16. `WordByWord`
- Props: `words: { text: string; t: number; color?: string; size?: number; x?: number; y?: number }[]` ·
  `mode: 'fade'|'fadeRise'|'maskRise'|'blurIn'|'popScale'|'opacityRamp'|'single'` · `font` · `dur` · `align`.
- Hành vi: `fade` (A, 6–10 khung), `fadeRise` (A, trồi 2,4 %H), `maskRise` (A, trong hộp `overflow:hidden`), `blurIn` (B, blur
  8 → 0, opacity .35 → 1, 6–8 khung), `opacityRamp` (B, .3 → 1, 12–30 khung), `single` (B: mỗi lúc một từ ở tâm, cắt cứng sang từ sau,
  các từ **liền khung**; scale đầu theo vị trí: từ giữa câu .82–.88 trong 2–3 bậc, từ cuối/từ khoá .68 trong 5 bậc = 30 khung;
  từ cuối giữ tới hết Sequence; khoảng trống chỉ `leadIn = 6` ở đầu; font B serif bọc `scaleX(.8)`). Dòng **đã dàn sẵn** (từ hiện tại vị trí cuối, không căn lại).

### 17. `TypeOn`
- Props: `text` · `start` · `perChar = 3–4` · `mode: 'drop'|'caret'|'rise'|'scatter'` · `caret?: { width: '.12em'; blink: 16 }` ·
  `selection?: { width: number; color: string }` (hộp chọn iOS) · `font` · `seed`.
- Hành vi: `drop` (B: ký tự mới lệch xuống .5–.6em, scale .85, opacity .7 trong 1 bước rồi về baseline; dòng căn giữa giãn
  hai phía), `caret` (gõ có con trỏ, tuỳ chọn gõ vào hộp chọn rộng cố định), `rise` (trượt lên 2,5 %H + đậm, so le 5 khung),
  `scatter` (opacity từng ký tự delay 0–24 khung theo seed).

### 18. `ColorWipe`
- Props: `color = VOX.A.bgBrick` · `dir: 'rtl'|'ltr'` · `angle = 20` (mép trước "/") · `radius = .3` (×H, chỉ góc trái-dưới) ·
  `start` · `dur = 15` (phủ kín t0+15…16) · `easing = [.45, 0, .55, 1]` (in-out) ·
  `reveal?: { src: string; edgeTo: number /*.445*/; settle: 26 }` (ảnh mới lộ sau mép sau của dải, ranh giới "/" thẳng dần) ·
  `subject?: { dx: .2; from: 13; to: 30 }`.
- Hành vi: `transitions.md` mục 2 (mã đã render thử khớp số đo); lượng tử theo `StepTime`. Không che các phần tử có z cao hơn
  (chủ thể nối cảnh). Ảnh `reveal` **không chứa chủ thể**. Chữ của cảnh mới bắt đầu ~t0+70 (`motion.md` §8).

### 19. `PushTransition`
- Props: `kind: 'push'|'drop'|'slideUpCover'` · `dir: 1|-1` (xen kẽ giữa hai push liền nhau; không mặc định một hướng) ·
  `dur` (6–12) · `old` · `next` · `accent?: boolean` (bật đốm vàng 4 khung trước) · `sinkCharacter?: boolean` (nhân vật nửa
  thân chìm xuống đáy 12 khung ease-in).
- Hành vi: `transitions.md` mục 3–5; nền `PaperBg` nằm ngoài, không bị đẩy.

### 20. `BlobZoom`
- Props: `cx, cy` · `blobR` (Ø ~40 %W → ~60 %W) · `card` · `old?` · `oldExit?: { dir: 1|-1; from: 4; dur: 8 }` · `dur = 12–15`.
- Hành vi: `transitions.md` mục 6. Kiểu vào trang chính khi thẻ là ảnh chủ đề mới; trang cũ đứng yên lúc đốm bật rồi trượt
  ra (hoặc bị che); sau khi phóng, đốm ở sau thẻ chỉ ló ở mép.

### 21. `BlurCut`
- Props: `out = 4` (khung nhoè trước cắt, 0 → 6 px) · `in = 8` (10 → 0 px) · `scaleIn?: [1.25, 1.08, 1]` · `whip?: { dist: .04; dur: 4 }`.
- Hành vi: `transitions.md` mục 9–10.

### 22. `JumpZoom`
- Props: `tz` · `k = 2` (2–2,5) · `origin` · `blur = true` · `layers?: { k: number }[]` (chữ và nền phóng khác nhau).
- Hành vi: `transitions.md` mục 8.

### 23. `CameraRig`
- Props: `world: { w: number; h: number }` (≥ 1,6× khung) · `keys: { f: number; s: number; px: number; py: number; ease: [number, number, number, number] }[]` ·
  `children` (ảnh + nhãn + nét, cùng hệ toạ độ thế giới).
- Hành vi: nội suy từng đoạn giữa hai key bằng bezier của key đích, dùng công thức `cam(s, px, py)` (`motion.md` mục 7), trên
  khung đã lượng tử. Mẫu A5: `[0 → 1,02 @24 → 1,57 @60] (.55,0,.3,1)` · pan `@118 → @164 (.45,0,.45,1)` ·
  zoom out `@222 → 1,07 @290 (.5,0,.25,1)`. Dùng cho Ken Burns kinh điển (1,0 → 1,06 trong cả cảnh).

### 24. `CounterRoll`
- Props: `values: (number|string)[]` (vd 1940…1990 bước 5) · `start` · `dur = 48–54` · `pitch = .058` (×H) · `easing = [.6,0,.4,1]` ·
  `mask = true` · `motionBlur = true` · `font` · `format?` (dấu chấm nghìn kiểu Việt: `1.000`).
- Hành vi: cột số trượt lên, `translateY = −offset × pitch`; mặt nạ `linear-gradient(transparent, #000 35%, #000 65%, transparent)`;
  nhoè dọc theo vận tốc; lượng tử theo `StepTime` (B). Biến thể đếm số liệu (kinh điển): một số nội suy giá trị, làm tròn theo
  đơn vị, màu nhấn vàng, nguồn số liệu bắt buộc (prop `source`).

### 25. `FrameReveal`
- Props: `src` (footage/ảnh) · `frameSrc` (PNG khung tranh có lỗ) · `box` (21–79 %W, 26–64 %H) · `from = 1.9` · `dur = 90` ·
  `blur = 10` · `caption?: WordByWord props`.
- Hành vi: `transitions.md` mục 11.

## Ghép theo biến thể (cây gợi ý)
```
A: <StepTime step={5}><FlatBg/><CameraRig><HaloDisc/><Cutout look="flat"/><WordByWord/><CalloutBox/></CameraRig><ColorWipe/></StepTime>
B: <ArchiveOverlay><StepTime step={6}><FlatBg color="#C1C1C1"/> | <Cutout look="archive" halftone/><TypeOn/><WordByWord mode="single"/><JumpZoom/></StepTime></ArchiveOverlay> + <BlurCut/>
C: <PaperBg/><PushTransition>…<PhotoCard/><Cutout look="sticker"/><TapeLabel/><BrushBlob/><SunburstRays/><HandDrawnMark/>…</PushTransition><SubtitleChunk/>
K: <PaperBg tone="classic"/><CameraRig><Cutout look="sticker"/><Highlighter/><HandDrawnMark/></CameraRig><CounterRoll/>
```

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): `ArchiveOverlay` rgb .0012 mỗi kênh có dấu theo nền, vignette 0, scanline overlay, soften; `PaperBg` giấy mới + vị trí cọ góc; `PhotoCard` viền .012, băng dính mặc định không, nội dung động trong thẻ; `BrushBlob` ba vai trò; `HandDrawnMark` mốc trước từ khoá; `SubtitleChunk` tilt 0, từ khoá cả cụm, z trên cùng; `WordByWord single` scale theo vị trí từ, từ cuối giữ; `ColorWipe` +20°, in-out, dải + ảnh lộ sau mép sau; `PushTransition` hướng xen kẽ, nhân vật chìm; `BlobZoom` trang cũ đẩy ra, đốm lùi sau thẻ.
