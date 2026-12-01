# Texture · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Tham số px tính ở cạnh ngắn 1080 (16:9 cao 1080; 9:16 rộng 1080). Mọi nhiễu dùng **seed cố định** (render lại ra cùng
hình); nhiễu "sống" đổi seed theo bậc khung, không theo `Math.random()`.

## 0. Ai dùng texture gì
| Texture | A flat | B archive | C paper | Kinh điển | Cần tài sản? |
|---|---|---|---|---|---|
| Nền phẳng tuyệt đối (std = 0) | **có** | | | | không |
| Giấy nhàu | | | **có** (cố định) | giấy hạt nhẹ | nên có ảnh; code thay được |
| Viền báo xé | | | **có** | | nên có ảnh; code thay được |
| Mép xé (dải đen đáy, nhãn, thẻ) | | giấy xé có nhãn | **có** | | không |
| Đốm/vệt cọ vàng | | | **có** | | PNG cọ thật đẹp hơn; code thay được |
| Tô dạ quang | | | | **có** | không |
| Scanline | | **có** (toàn khung; chỉ thấy trên nền sáng/footage, gần như mất trên nền đen) | | | không |
| Halftone | | **có** (trên ảnh/footage) | rất nhẹ trên sticker | | không |
| Lệch màu RGB | | **có** (toàn khung) | | | không |
| Hạt / bụi / xước | rất nhẹ (0,04–0,05) | **có** (rõ trên nền đen) | | hạt giấy | không |
| Vignette | | **không** trên nền xám (đo: góc − tâm < 1/255); nền đen/footage ≤ 0,1 | | | không |
| Mềm chữ (blur 0,5–0,7 px, gốc 720p phóng) | | tuỳ chọn | | | không |
| Sticker viền trắng + bóng | | | **có** | ảnh cắt viền trắng (vox-02) | **PNG cắt nền** |
| Thẻ ảnh viền trắng + băng dính + bóng | | | **có** | | ảnh nội dung |
| Ảnh B&W/sepia cắt sát, không viền, không bóng | **có** | **có** (viền hơi mềm) | | **có** | **PNG cắt nền** |
| Nét vẽ tay (bút dạ) | | mũi tên mảnh | **có** | **có** | không |

## 1. Nền phẳng (A)
`<AbsoluteFill style={{background: VOX.A.bgOchre}}/>`. **Không** hạt, không vignette, không giấy (vox-08 a1: độ lệch chuẩn
vùng nền = 0). Ngoại lệ: mảng đỏ gạch có lốm đốm rất nhẹ (std ≈ 2/255, a2) → lớp hạt opacity 0,04 (mục 9).
Ảnh trong A: `filter: sepia(.6) contrast(1.15)` (hoặc grade sẵn), cắt sát mép, không viền, không bóng (vox-08 a1, a2).

## 2. Giấy nhàu (C; kinh điển: giấy hạt)
**Tốt nhất**: ảnh `paper_crumpled.jpg` (giấy kraft/kem nhàu thật, ≥ 2400 px) `objectFit: cover`, phủ màu về `C.paper` bằng
`mix-blend-mode: multiply` trên nền `#F2EEE6`. **Thay bằng code** (đứng yên, không animate):
```tsx
<svg width="100%" height="100%" style={{position:'absolute', inset:0}}>
  <filter id="crumple" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.003" numOctaves="5" seed="7" result="big"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="3" result="small"/>
    <feComposite in="big" in2="small" operator="arithmetic" k2="0.75" k3="0.35" result="h"/>
    <feDiffuseLighting in="h" surfaceScale="50" lightingColor="#FFFFFF" result="lit">
      <feDistantLight azimuth="235" elevation="60"/>
    </feDiffuseLighting>
  </filter>
  <rect width="100%" height="100%" fill="#F0EADF"/>
  <rect width="100%" height="100%" filter="url(#crumple)" style={{mixBlendMode:'multiply'}} opacity={0.5}/>
</svg>
```
**Đích đo** (vox-10, vùng giấy trống, đo lại 2026-11-23): trung bình `#E2DDD2`–`#E6E1D7`, độ lệch chuẩn độ sáng **6–8/255**,
p5–p95 ≈ 208–231. Code trên đã render thử ở 1080x1920 (Chromium): TB `#E5DFD5`, std 6,6, p5–p95 209–230 → **đạt**.
Code cũ (`surfaceScale 3`, nền `#E5E0D7`, opacity .55) ra `#D8D3CB`, std 0,9: tối hơn ~15/255 và gần như phẳng. **Không**
hạ `surfaceScale` dưới ~35 (std < 5). Nhược điểm còn lại: nếp ra "sần" tròn, giấy thật có nếp gãy thẳng, sắc; có ảnh giấy
nhàu thật thì vẫn dùng ảnh. Kiểm lại sau khi đổi kích thước khung: đo TB và std vùng trống bằng Python/PIL trên khung render.
Kinh điển: chỉ thêm hạt (mục 9, opacity 0,06–0,1, multiply) lên `K.cream`.

## 3. Mép xé (dùng chung: viền báo, dải đen đáy, nhãn băng, thẻ deckle)
Hàm tạo đa giác răng cưa có seed:
```ts
import { random } from 'remotion';
// cạnh từ (x0,y0) đến (x1,y1), bước 6–14 px, biên độ amp px, lệch vuông góc
export const tornEdge = (seed: string, x0: number, y0: number, x1: number, y1: number, amp = 8) => {
  const len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
  const pts: string[] = []; let d = 0, i = 0;
  while (d < len) { const t = d / len, o = (random(`${seed}-${i}`) - 0.5) * 2 * amp;
    pts.push(`${x0 + (x1 - x0) * t + nx * o}px ${y0 + (y1 - y0) * t + ny * o}px`);
    d += 6 + random(`${seed}-s${i++}`) * 8; }
  return pts;
};
// clip-path: polygon(...các cạnh nối nhau)
```
| Dùng cho | Biên độ | Bước | Ghi chú |
|---|---|---|---|
| Dải giấy đen đáy (C) | 14–20 px mép trên (gốc ~20 px) | 8–14 px | y 93–100 %; thêm dải sợi trắng `#F4F0E8` 2–3 px ngay dưới mép (đa giác to hơn 3 px đặt phía sau); mảng đen có vân giấy nhẹ (hạt 0,06) |
| Viền báo trái/phải (C) | 8–12 px mép trong | 6–12 px | rộng 3–5 %W, nền `C.newsprint` + chữ báo giả (mục 4) |
| Nhãn băng (C) | 6–10 px ở hai đầu ngắn; 1–2 px trên/dưới | 6–10 px | |
| Thẻ ảnh deckle (C) | 3–6 px | 5–9 px | viền trắng **1–1,5 %W** cho thẻ ảnh màn hình/bản đồ; 2–3 %W cho ảnh in/polaroid |
| Giấy xé chứa nhãn (B shot 19) | 4–6 px | 6 px | giấy `#E8E8E4`, bóng mờ nhẹ |

Cách khác (mép "mềm" kiểu giấy thật): đặt hình chữ nhật trong SVG với
`<feTurbulence baseFrequency="0.05" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="10" xChannelSelector="R" yChannelSelector="G"/>`.

## 4. Viền giấy báo xé (C)
Ảnh dải báo thật là tốt nhất (`torn_newspaper_edge_L/R.png`). Code: div `background: C.newsprint`, chữ giả serif **12–14 px**
màu `#6B6358` opacity 0,7, `columnCount: 2`, `lineHeight: 1.1`, `clip-path` mép trong xé (mục 3), thêm hạt opacity 0,08 và
bóng nhẹ `drop-shadow(2px 0 3px rgba(40,30,20,.25))` về phía trong. Gốc (check-c): **mảnh báo xé to, không đều** — rộng
3–7 %W, có khúc lồi vào tới 8 %W, ngả vàng; dải đều 4 %W với chữ 8 px trông như sọc. Dựng bằng 4–6 mảnh chồng nhau, mỗi
mảnh rộng ngẫu nhiên (seed) 3–7 %W, cao 12–30 %H. Đặt ở hai mép trái/phải, cao 100 %, **không bao giờ di chuyển**.

## 5. Đốm cọ, vệt cọ, cọ góc (C)
PNG cọ khô thật cho kết quả tốt nhất (`brush_yellow_blob.png`, `brush_yellow_highlight.png`, `brush_yellow_corner.png`).
Code thay thế: hình gốc + méo mép + mặt nạ sợi cọ.
```tsx
<filter id="brush" x="-20%" y="-20%" width="140%" height="140%">
  {/* méo mép */}
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="11" result="warp"/>
  <feDisplacementMap in="SourceGraphic" in2="warp" scale="24" xChannelSelector="R" yChannelSelector="G" result="shape"/>
  {/* sợi cọ: nhiễu kéo dài theo một trục rồi ngưỡng */}
  <feTurbulence type="fractalNoise" baseFrequency="0.004 0.12" numOctaves="2" seed="5" result="streak"/>
  <feComponentTransfer in="streak" result="mask"><feFuncA type="discrete" tableValues="0 1 1 1 1"/></feComponentTransfer>
  <feComposite in="shape" in2="mask" operator="in"/>
</filter>
<circle cx={cx} cy={cy} r={r} fill="#F0C800" filter="url(#brush)"/>
```
| Hình | Kích thước | Tham số | Dẫn chứng |
|---|---|---|---|
| Đốm tròn sau vật (C2, C3) | Ø 40–45 %W (9:16) · Ø 35–40 %H (16:9) | `scale` 20–28, mép răng nhẹ | vox-10 a1 1a, 2a; a2 3b |
| Đốm blob-zoom (chuyển trang) | Ø ~40 %W lúc bật, nở tới ~60 %W khi thẻ phóng qua; **sau đó lùi sau thẻ**, chỉ ló 1–3 %H ở mép trên/dưới thẻ | như trên | vox-10 2,47–3,9 s, check-c |
| Vệt ngang sau từ khoá | rộng 110–112 % chữ, cao 70 % cỡ chữ, lệch trái 6 %, xuống 15 % | `rect rx=20`, `scale` 12–16, sợi cọ `baseFrequency="0.002 0.15"`, xoay -2° | a1, a2 |
| Cọ góc (cố định) | **trên: x 88–100 %, y 0–2,3 %** (mẩu nhỏ ~12 %W); **dưới-trái: x 0–10 %, y 89–97 %** (nằm trên mép dải đen); tràn ra ngoài khung | như vệt ngang | đo lại 2026-11-23 (vox-10 1,0/3,8/12,0 s) |
| Tia "sunburst" quanh đốm | 8–12 vạch, dày ~1 %W, dài 4–7 %W, cách mép đốm 2–3 %W | `<line strokeLinecap="round">`; chiều dài nhấp nháy 0,8–1,0 theo `noise2D(seed, i, frame/18)` (chu kỳ ~0,3 s) | a1, a2 |

## 6. Tô dạ quang (kinh điển)
`<div style={{background: VOX.K.highlighter, mixBlendMode:'multiply', opacity:.85, height:'1.05em',
transform:`scaleX(${p})`, transformOrigin:'left center'}}/>` đặt sau dòng chữ (lệch xuống 0,15em). Mép hơi méo: filter
`feDisplacementMap scale="3"` với `baseFrequency="0.08"`. Trên tài liệu nghiêng 5–10° thì vệt nghiêng theo tài liệu.
Trên ảnh/bản đồ **tối hơn `#C8B890`**: multiply làm vàng đục → dùng `mixBlendMode: 'normal'`, opacity .75, màu `#F0E848`
(vox-10 bản đồ: vệt vàng chanh sáng). Vệt dạ quang **trong ảnh** có thể có sẵn (không animate) khi ảnh là ảnh chụp tài liệu đã tô.

## 7. Scanline (B)
```tsx
// cao 1920: dải 4 px tối + 4 px sáng (chu kỳ 8 px = 0,42 %H); cao 1080: 2.3px + 2.3px
const half = (0.00424 * H) / 2;
<AbsoluteFill style={{pointerEvents:'none', mixBlendMode:'overlay',
  background:`repeating-linear-gradient(0deg, #606060 0 ${half}px, #A0A0A0 ${half}px ${2 * half}px)`}}/>
```
**Đích đo** (vox-09 9,0 / 10,5 s, nền xám, đo lại 2026-11-23): chu kỳ **0,424 %H**, độ lệch quanh trung bình p5/p95
**−16 / +14 /255** (std ~11, check-b đo ±12), trung bình nền giữ ~192. Trên nền đen (0,3 / 22 / 30 s) scanline **gần như
không thấy** (std 0,1–0,7). Lớp `overlay` xám làm đúng cả hai: render thử trên `#C1C1C1` ra 178–209 (TB 193,5), trên
`#090909` ra 7–11. Code cũ (`rgba(0,0,0,.06)`/`rgba(255,255,255,.03)`) chỉ cho ±3 % và làm tối TB nền. Lớp phải nằm trong
cùng stacking context với cảnh (không bọc trong phần tử có `isolation:isolate`/`filter` riêng). Trên footage xám giữa biên
độ gấp đôi (overlay mạnh nhất ở giữa thang): hạ `opacity` lớp xuống .6 nếu sọc át hình. Phủ trên cùng, không cuộn.

## 8. Halftone (B; C rất nhẹ)
Chỉ áp lên **ảnh/footage**, không lên nền phẳng và chữ (vox-09 a1 mẫu 1). Chu kỳ chấm ~1 %W gốc → **7–11 px** ở cạnh
ngắn 1080; lưới **chéo 45°**.
- **Nhanh** (đủ cho đa số cảnh): lớp chấm phủ trên ảnh
  `background: radial-gradient(circle, rgba(0,0,0,.28) 34%, transparent 36%) 0 0 / 9px 9px; transform: rotate(45deg) scale(1.5);
  mix-blend-mode: multiply; opacity: .35` (vox-09 a2, a3).
- **Thật** (cỡ chấm theo độ tối ảnh): ảnh `grayscale(1) blur(1px)` + lớp `radial-gradient(closest-side, #777, #fff) 0 0 / 9px 9px`
  `mix-blend-mode: multiply`, cả nhóm bọc trong div `filter: contrast(16)` → ra ảnh chấm thuần đen trắng; đặt bản này lên ảnh
  gốc với `mix-blend-mode: multiply; opacity: .4–.5`. Footage động: áp cùng cấu trúc quanh `<OffthreadVideo>`.
- Chấm "lấp lánh" trên footage là do chấm đứng yên còn hình chạy bên dưới: không dịch lớp chấm.

## 9. Hạt, bụi, xước
```tsx
const grainSeed = Math.floor(frame / 4); // đổi hạt mỗi 4 khung (= mỗi 2 khung gốc 30 fps)
<svg style={{position:'absolute', inset:0, mixBlendMode:'overlay', opacity: .06}} width="100%" height="100%">
  <filter id={`g${grainSeed}`}><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={grainSeed}/>
    <feColorMatrix type="saturate" values="0"/></filter>
  <rect width="100%" height="100%" filter={`url(#g${grainSeed})`}/>
</svg>
```
| Biến thể | Hạt opacity | Bụi | Xước |
|---|---|---|---|
| A | 0,04 (mảng đỏ), 0,05 (ảnh nền camera ảo) | không | không |
| B nền đen | 0,08 | 20–40 chấm trắng 1–3 px, opacity 0,3–0,7, vị trí `random(seed)` đổi mỗi 4 khung | 1–2 vạch 1 px dài 5–20 %H, opacity 0,15, sống 2–4 khung, chéo ~70° |
| B nền xám/footage | 0,05 | thưa (5–10 chấm) | hiếm |
| C | 0 (giấy ảnh đã có hạt) | | |
| Kinh điển | 0,06–0,1 (multiply, đứng yên) | | |
Lưới ô mờ trên nền đen (B mở đầu): đường 1 px `rgba(255,255,255,.05)` mỗi 8–9 %W.

## 10. Lệch màu RGB (B)
Áp lên **cả khung** (bọc ngoài cảnh, nền đặc để screen hoạt động đúng):
```tsx
// d = độ lệch MỖI kênh (px); dark = nền tối chữ sáng. Nền sáng chữ tối thì ĐẢO DẤU.
const RgbSplit: React.FC<{ id: string; d: number; dark: boolean }> = ({ id, d, dark }) => {
  const sx = dark ? 1 : -1; // dấu kênh R theo trục x
  return (
    <filter id={id} colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>
      <feOffset in="r" dx={sx * d} dy={sx * d * 0.5} result="r2"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>
      <feOffset in="b" dx={-sx * d} dy={-sx * d * 0.5} result="b2"/>
      <feBlend in="r2" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b2" mode="screen"/>
    </filter>
  );
}; // d = 0.0012 * W (≈ 1,3 px ở rộng 1080, 2,3 px ở rộng 1920)
```
**Hướng**: viền **nhìn thấy** luôn là **xanh lơ ở trái/trên**, **cam/đỏ ở phải/dưới** chữ. Cách đặt dấu:
- **Nền tối, chữ sáng** (`dark = true`): kênh R dx = +d, dy = +d/2; kênh B dx = −d, dy = −d/2.
- **Nền sáng, chữ tối** (`dark = false`, cảnh chữ từng từ trên `B.gray`): **đảo dấu** — R dx = −d, dy = −d/2 (kênh R nằm trái
  và cao hơn kênh B, đúng như đo); B dx = +d, dy = +d/2. Để nguyên dấu của nền tối sẽ ra viền đỏ trái/xanh phải (ngược gốc,
  lỗi vòng 0 của check-b).
**Độ lớn** (đo check-b trên vox-09 8,3–9,9 s): khoảng cách tâm kênh R–B **tổng** ≈ 2 px ở rộng 1080 (dx −1,1…−6,6 px, trung
vị −2; dy ≈ −1) → **mỗi kênh d = 0,1–0,15 %W** (1–1,5 px ở rộng 1080; 2–3 px ở rộng 1920). Giá trị cũ 2,5 px mỗi kênh mạnh
gấp 1,5–2×. Chỉ cho chữ (nhẹ hơn): 2 bản sao chữ `#2F6BFF` lệch −d và `#FF5A2A` lệch +d, opacity 0,5, `mix-blend-mode:
screen` (nền tối) hoặc `multiply` (nền sáng); hai cách này cho cùng hướng viền nhìn thấy.

**Độ mềm**: gốc 720p bị phóng nên chữ mềm ~0,5–1 px. Muốn bám gốc ở bản 1080: bọc cảnh `filter: blur(0.6px)` **trước**
lớp lệch RGB và scanline (tuỳ chọn; bỏ nếu cần chữ sắc trên điện thoại).

## 11. Vignette, light leak (B)
- Vignette: **không dùng trên nền xám `B.gray`** (đo lại 2026-11-23 vox-09 3,5 / 4,5 / 9,0 / 10,5 / 20 s: góc = cạnh = nền,
  chênh < 1/255; check-b bản dựng có `.22` thấy rõ hình elip → lệch rõ). Nền đen/footage: góc tối hơn tâm 0–10/255, phần
  lớn do vầng sáng giữa cảnh, nên nếu cần dùng tối đa
  `radial-gradient(ellipse 75% 70% at 50% 50%, transparent 55%, rgba(0,0,0,.08) 100%)`.
- Vầng sáng sân khấu (nền đen): `radial-gradient(ellipse 120% 70% at 50% 100%, #0B2626 0%, #031212 55%, transparent 75%)`.
- Light leak dọc (cảnh trời xanh): dải rộng 2–4 %W ở x 20 % và 60 %,
  `linear-gradient(90deg, transparent, rgba(200,120,220,.35), transparent)`, `mix-blend-mode: screen`.

## 12. Sticker viền trắng + bóng (C), ảnh cắt sát (A, B)
Ảnh cắt nền là **tài sản bắt buộc** (PNG alpha; tách nền bằng công cụ tách nền, ảnh tư liệu có quyền dùng).
```tsx
<filter id="sticker" x="-10%" y="-10%" width="120%" height="120%">
  <feMorphology in="SourceAlpha" operator="dilate" radius="5" result="fat"/>
  <feFlood floodColor="#F4F0E8"/><feComposite in2="fat" operator="in" result="rim"/>
  <feMerge><feMergeNode in="rim"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
// + CSS trên phần tử bọc: filter: drop-shadow(0 4px 8px rgba(0,0,0,.3))
```
Viền 5–6 px ở cạnh ngắn 1080 (vox-10 a2: 3–4 px trên 720); bóng `0 4px 8px rgba(0,0,0,.3)` (a1) hoặc
`4px 6px 6px rgba(40,30,20,.3)` (a2). Nghiêng tĩnh ±1–3° (seed). Ảnh B&W tương phản cao (`grayscale(1) contrast(1.25)`).
A: **không** viền, **không** bóng. B: viền hơi mềm (`feGaussianBlur stdDeviation=0.6` trên alpha), không bóng; riêng nhóm
người đứng có **bóng mềm dưới chân**: ellipse `radial-gradient(rgba(0,0,0,.35), transparent 70%)` cao 2 %H.

## 13. Thẻ ảnh + băng dính (C)
- Thẻ: viền trắng `#F4F0E8` **1–1,5 %W** cho thẻ ảnh màn hình/bản đồ (check-c đo ~1–1,5 %W), **2–3 %W** cho ảnh in/polaroid;
  mép ngoài xé deckle (mục 3), ảnh/`<OffthreadVideo>` bên trong `overflow:hidden`,
  `filter: drop-shadow(4px 6px 6px rgba(40,30,20,.3))`, nghiêng ±1–4° (thẻ ảnh màn hình: −1,5…−2°).
- Băng dính (**tuỳ chọn**: thẻ ảnh in/tài liệu; thẻ ảnh màn hình/bản đồ của vox-10 2,4–3,5 s **không** có): rộng **13–20 %**
  bề rộng thẻ, **cao 2–3 %H** (40–55 px ở 1920; đo thẻ McDonald's 3,8 s: ~120 × 45 px), `background: rgba(240,232,210,.6)`,
  hai đầu ngắn răng cưa (biên độ 3 px), xoay ±20–45°, đặt ở góc trên (một nửa trên thẻ, một nửa ra ngoài); thêm hạt 0,1
  multiply. Băng cao 5–6 %H (cũ) trông quá to, quá vuông.
- Nhãn băng đen/sáng: `background: C.black` (chữ `#F8F8F8`) hoặc `C.labelLight` (chữ `#202020`), padding 0,5em 1,2em,
  mép xé (mục 3), nghiêng ±1–3° **trái dấu** với thẻ bên dưới.

## 14. Nét vẽ tay (bút dạ) (C, kinh điển, B mũi tên mảnh)
`<path strokeLinecap="round" strokeLinejoin="round" fill="none">`; độ dày: C 6–10 px (a2: 4 px trên 720), B mũi tên 3–4 px
màu `#2D291C`, kinh điển 6–8 px. Dáng không đều: filter
`<feTurbulence baseFrequency="0.03" numOctaves="2" seed="9"/><feDisplacementMap scale="4"/>`. Vòng khoanh = elip lệch vẽ
**1,1–1,2 vòng** (hai nét chồng nhẹ ở điểm khép). Gạch đứt dưới chữ (C): 4–6 `rect rx=3` cao 0,6 %H, xoay ±3°. Đường cắt
gạch đứt đen (C, kéo cắt): 2 px, nét 8 px / hở 6 px.

## 15. Tài sản cần chuẩn bị (tổng)
| Tài sản | Biến thể | Bắt buộc? |
|---|---|---|
| Ảnh tư liệu B&W cắt nền (PNG alpha) | A, B, C, kinh điển | **có** |
| Ảnh lớn ≥ 1,6× khung cho camera ảo | A | có khi dùng CameraRig |
| Giấy nhàu, dải báo xé, cọ vàng (PNG) | C | không (code thay được, ảnh đẹp hơn) |
| Khung tranh mạ vàng có lỗ (PNG) | B | có khi dùng cảnh "mở khung tranh" |
| Bản vẽ sáng chế/bản đồ cổ (scan) | B, kinh điển | có khi cần nền tài liệu |
| Biểu tượng, con trỏ, kính lúp (SVG) | B | vẽ được bằng code |

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): giấy nhàu C viết lại (nền `#F0EADF`, surfaceScale 50, đã render thử đạt TB `#E5DFD5` std 6,6); scanline B đổi sang lớp overlay (±15/255 trên xám, gần 0 trên đen, đúng số đo); lệch RGB có dấu theo nền sáng/tối, mỗi kênh 0,1–0,15 %W; vignette 0 trên nền xám; thẻ viền 1–1,5 %W, băng dính tuỳ chọn và cao 2–3 %H; cọ góc, viền báo, đốm blob-zoom, dạ quang trên ảnh tối theo số đo.
