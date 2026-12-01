# Chuyển cảnh · vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".


Khung ở 60 fps; t0 = khung bắt đầu chuyển cảnh (tính trong Sequence của chuyển cảnh). `W=1920, H=1080` (hoặc 1080x1920).
Mọi đoạn code giả định:
```tsx
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Easing } from 'remotion';
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const stepFrame = (fr: number, s: number) => (s <= 1 ? fr : Math.floor(fr / s) * s);
```
Hai cảnh chồng nhau = hai `<Sequence>` gối lên nhau đúng số khung chuyển cảnh; cảnh sau nằm trên.

## Phần chung
- **Không dissolve/crossfade giữa hai cảnh** ở cả 10 ref (crossfade chỉ dùng **trong** một cảnh: nền rack-focus vox-09 a2,
  nội dung video trong thẻ vox-10 a2).
- Chuyển cảnh ngắn: 0 khung (cắt) đến 15 khung; riêng chuyển cảnh bằng camera (A) 68 + 42 khung.
- **Nối bằng chuyển động hoặc phần tử chung** (wipe mang chủ thể theo, push, camera, match cut) được ưu tiên ở A, C;
  B gần như 100 % cắt cứng nhưng cắt "êm" bằng nhoè.
- Chữ không animate ra; chuyển cảnh mang chữ đi.

| Kiểu | A | B | C | Kinh điển |
|---|---|---|---|---|
| 1 Cắt cứng | giữa cảnh khác chủ đề | ~100 % | đổi phụ đề | phổ biến |
| 2 Wipe khối màu bo góc | **có** (3 → 4) | | | |
| 3 Push ngang | | | **có** (chính, cùng 6) | |
| 4 Trồi đè (slide-up cover) | | | **có** | |
| 5 Rơi + đẩy | | | **có** | |
| 6 Blob-zoom | | | **có** (chính: đổi sang ảnh chủ đề mới) | |
| 7 Match cut | **có** (chủ thể xuyên wipe) | **có** (cùng hình) | | |
| 8 Jump zoom | | **có** (trong cảnh) | | |
| 9 Blur cut | | **có** | | |
| 10 Whip ngang nhoè | | **có** | | |
| 11 Mở khung tranh | | **có** | | |
| 12 Camera đẩy + lia (nối cảnh trên cùng nền) | **có** (1 → 2) | | | camera trôi trên bản đồ |

---

## 1. Cắt cứng
t0: khung cuối cảnh cũ → t0+1: khung đầu cảnh mới, không khung trung gian. B: **xen kẽ độ sáng** mỗi lần cắt (nền xám
`#C1C1C1` ↔ đen `#090909` ↔ footage), khung đầu cảnh mới thường còn trống một phần (chỉ con trỏ, chỉ đỉnh đầu người, chỉ
ăng-ten) để vật tự đi vào. Khung nền trống: **6 khung (1 bậc) ở đầu shot** trước từ đầu tiên (check-b); **giữa chuỗi từ**
chỉ khi ref cho thấy (vox-09 a3 "Technologies": 2–4 khung) — chuỗi wasn't → Just → Making → Films thay nhau **liền khung**.
```tsx
<Sequence from={0} durationInFrames={90}><SceneA/></Sequence>
<Sequence from={90} durationInFrames={72}><SceneB/></Sequence>
```

## 2. Wipe khối màu bo góc (A · vox-08 shot 3 → 4)
Đo lại khung-từng-khung 2026-11-23 (vox-08 7,40–7,90 s, 30 fps, bậc 12 fps; t0 = 7,43 s). Mép trước đo ở giữa khung (y 50 %).
| Khung | Trạng thái |
|---|---|
| t0 (= mốc cắt − 4; trong file cảnh: **khung đầu của shot chữ**) | khối đỏ `#A61C00` ló **mũi tròn** ở góc dưới phải (x 96–100 %, y ~90 %) |
| t0+6 | mép trước ~78 %W (chỉ đi ~20 %: **khởi đầu chậm**); ảnh cảnh mới đã ló sau mép sau ở x > 94 % |
| t0+10 | mép trước ~19 %W ở giữa, 28 % ở đỉnh, 12 % ở đáy (mép "/" nghiêng ~20–25°, đầu dưới bo tròn lớn R ≈ 0,3H, như mũi viên thuốc); còn tam giác nền cũ ở góc trên trái |
| t0+16 | phủ kín bên trái (đỏ x 0–58 % ở giữa); mép sau (ranh giới đỏ/ảnh) cũng "/": 66 % đỉnh, 43 % đáy |
| t0+20 | ranh giới đỏ/ảnh 47 / 47 / 42 % (gần thẳng) |
| t0+26 | ranh giới **thẳng đứng 44,5 %W**, đứng yên |
| t0+13 → t0+30 | chủ thể (một lớp duy nhất, trên khối đỏ) dịch +20 %W, tâm đầu 52 → 72 %W, `Easing.out(Easing.sin)` (đầu 53 / 59 / 65 / 70 / 73 % ở t0+14 / 18 / 22 / 26 / 30) |
Tốc độ mép trước theo bậc: 20 % → 60 % → 20 % quãng (chậm–nhanh–chậm), tức **ease-in-out**, không phải ease-out. Khối đỏ là một
**dải**: ảnh mới lộ ngay sau mép sau, chạy theo mép trước, rồi mép sau dừng ở 44,5 %W (không dùng `clip-path` mép thẳng mở từ
57,7 %). Cảnh cũ (nền, chữ, đĩa) nằm dưới khối đỏ; chủ thể là phần tử nối (match cut, xem 7).
```tsx
const WipeBlock: React.FC<{ color?: string }> = ({ color = '#A61C00' }) => {
  const f = stepFrame(useCurrentFrame(), 5);
  // mép trước = cạnh trái khối, đo ở đáy; ở giữa khung lệch phải thêm ~0,1W do nghiêng
  const x = interpolate(f, [0, 15], [0.93 * W, -0.22 * W], { ...clamp, easing: Easing.bezier(0.45, 0, 0.55, 1) });
  // render thử: f0 mũi ló x 98–100 % · f5 mép 91/82/76 % (đỉnh/giữa/đáy) · f10 24/15/9 % · f15 phủ kín (khớp đo ±5 %)
  const R = 0.3 * H;
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 1.05 * H - 1.65 * H, width: 1.6 * W, height: 1.65 * H,
        background: color, borderRadius: `0 0 0 ${R}px`,           // chỉ bo góc trái-dưới (mũi tròn)
        transform: `translateX(${x}px) rotate(20deg)`,             // +20°: mép trước thành "/"
        transformOrigin: '0 100%' }} />                             {/* quay quanh góc trái-dưới, nằm ở y 1,05H */}
    </AbsoluteFill>
  );
};
// Ảnh cảnh mới lộ sau mép sau của dải (ranh giới "/" rồi thẳng dần), KHÔNG chứa chủ thể:
const PhotoReveal: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = stepFrame(useCurrentFrame(), 5);
  const m = interpolate(f, [5, 15, 20, 25], [0.96, 0.55, 0.46, 0.445], clamp) * W; // ranh giới ở giữa khung
  const s = interpolate(f, [5, 15, 20, 25], [0, 0.11, 0.03, 0], clamp) * W;        // nửa độ nghiêng (đỉnh lệch phải)
  return <AbsoluteFill style={{ clipPath: `polygon(${m + s}px 0, ${W}px 0, ${W}px ${H}px, ${m - s}px ${H}px)` }}>{children}</AbsoluteFill>;
};
// Chủ thể: dx = interpolate(f, [13, 30], [0, 0.2 * W], { ...clamp, easing: Easing.out(Easing.sin) })
// thứ tự lớp: <SceneOld/> <WipeBlock/> <PhotoReveal/> <SubjectCutout/>
```

## 3. Push ngang (C · vox-10, một trong hai kiểu chuyển "trang" chính, cùng blob-zoom)
| Khung | Trạng thái |
|---|---|
| t0−4 | đốm cọ vàng tròn bật đủ cỡ trong 2 khung, che chỗ nối (a1) |
| t0 → t0+6…9 | lớp nội dung cũ đi ra một phía 100 %W, lớp mới vào từ phía kia; **nền giấy, viền xé, dải đáy đứng yên** |
| t0+6…9 | mới vào chỗ, không vượt (a2: "không thấy vượt đà") |
Thời lượng 6 khung (a1: 2–4 khung gốc) đến 9–10 khung (a2: 0,15–0,17 s). **Hướng: hai chiều gần ngang nhau** (vox-10, đo lại
2026-11-23: cũ ra phải ở 2,47 / 5,9 / 9,93 s; cũ ra trái, mới từ phải ở 3,50 / 7,47 / 13,27 s) → **đổi hướng xen kẽ** giữa hai
cú push liền nhau; không mặc định "trang mới từ trái". Nhân vật nửa thân phía dưới (nếu có) **chìm xuống đáy** cùng lúc
(12 khung, ease-in); phụ đề cụm mới đổi cứng đúng khung push.
**Chọn push hay blob-zoom**: push khi trang mới cùng chủ đề/tiếp tục liệt kê (thẻ sau thay thẻ trước); blob-zoom khi thẻ
mới là **ảnh chủ đề mới** đến sau một trang collage nhiều vật (vox-10 2,47 s: trang tiêu đề → thẻ bản đồ).
```tsx
const Push: React.FC<{ dir?: 1 | -1; dur?: number; old: React.ReactNode; next: React.ReactNode }> =
  ({ dir = 1, dur = 8, old, next }) => {
  const fr = useCurrentFrame();
  const xOld = interpolate(fr, [0, dur], [0, dir * W], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.6) });
  const xNew = interpolate(fr, [0, dur], [-dir * W, 0], { ...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1) });
  return (<>
    <AbsoluteFill style={{ transform: `translateX(${xOld}px)` }}>{old}</AbsoluteFill>
    <AbsoluteFill style={{ transform: `translateX(${xNew}px)` }}>{next}</AbsoluteFill>
  </>);
}; // đặt bên trong <PaperBg/> (nền không đi theo)
```

## 4. Trồi đè · slide-up cover (C · vox-10 shot 3 → 4)
| Khung | Trạng thái |
|---|---|
| t0 | thẻ mới ở y +55 %H (dưới đáy), xoay −4°, scale 0,95 |
| t0+8 | vượt: scale ~1,05 |
| t0+12 | vào chỗ y 17–60 %, xoay −1°, scale 1; cụm cũ biến mất **sau** thẻ (unmount ở t0+12) |
Phụ đề cụm mới pop cùng lúc (vượt mạnh tới 1,2).
```tsx
const SlideUpCover: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const fr = useCurrentFrame();
  const p = spring({ frame: fr, fps: 60, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  const y = interpolate(p, [0, 1], [0.55 * H, 0]);
  const rot = interpolate(p, [0, 1], [-4, -1]);
  const s = interpolate(fr, [0, 8, 12], [0.95, 1.05, 1], clamp);
  return <AbsoluteFill style={{ transform: `translateY(${y}px) rotate(${rot}deg) scale(${s})` }}>{children}</AbsoluteFill>;
};
```

## 5. Rơi + đẩy (C · vox-10 7,47 s)
t0: cụm cũ đẩy ra trái (6 khung, ease-in) · t0+1 → t0+6: thẻ mới rơi từ trên 40 %H, dừng gắt `bezier(.2,.9,.3,1)` ·
t0+6 → t0+12: nhãn của thẻ pop (spring) trễ 6 khung.
```tsx
const y = interpolate(fr - 1, [0, 5], [-0.4 * H, 0], { ...clamp, easing: Easing.bezier(0.2, 0.9, 0.3, 1) });
const xOld = interpolate(fr, [0, 6], [0, -W], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.6) });
```

## 6. Blob-zoom (C · vox-10 2,47–2,80 s và 17,03–17,3 s)
Đo lại 2026-11-23 trên vox-10 2,33–2,63 s (30 fps): kiểu vào **trang chính** đầu tiên của video là blob-zoom, không phải push.
| Khung | Trạng thái |
|---|---|
| t0 | đốm cọ vàng tròn Ø ~40 %W (x 25–65 %, y 22–55 %, hoặc lệch góc trên phải x 45–85 % y 18–45 %) bật trên **trang cũ còn đứng yên**; trong đốm là thẻ mới thu nhỏ ~0,3 như huy hiệu; phụ đề cụm mới pop cùng khung |
| t0+4 → t0+12 | trang cũ (cả cụm collage) **trượt ra một bên** 100 %W ease-in (vox-10 2,47: ra phải) — hoặc đứng yên rồi bị thẻ che (17,03 s) |
| t0+2 → t0+12 | thẻ mới phóng từ tâm đốm ra vị trí: scale 0,3 → ~1,05 → 1 (spring damping 12, vượt nhẹ), đốm nở theo tới Ø ~60 %W |
| t0+12 | thẻ ở chỗ; trang cũ đã ra hết/unmount; **đốm lùi ra sau thẻ, chỉ ló 1–3 %H ở mép trên/dưới thẻ** suốt trang (không để đốm to lộ dưới-trái) |
| t0+4 → t0+22 | nhân vật/vật phụ trồi từ đáy (16–18 khung) |
| t0+16 → t0+22 | (tuỳ chọn) tia vàng hiện quanh thẻ |
Tổng ~12–15 khung (0,2–0,25 s).
```tsx
const BlobZoom: React.FC<{ cx: number; cy: number; card: React.ReactNode }> = ({ cx, cy, card }) => {
  const fr = useCurrentFrame();
  const blob = interpolate(fr, [0, 6], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const p = spring({ frame: fr - 6, fps: 60, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const s = interpolate(p, [0, 1], [0.3, 1]);
  const tx = interpolate(p, [0, 1], [cx - W / 2, 0]), ty = interpolate(p, [0, 1], [cy - H / 2, 0]);
  return (<>
    <BrushBlob cx={cx} cy={cy} r={0.2 * W} scale={blob} />
    <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${fr < 6 ? 0.3 * blob : s})` }}>{card}</AbsoluteFill>
  </>);
}; // trang cũ: bọc trong <AbsoluteFill> với translateX = interpolate(fr, [4, 12], [0, dir * W], { ...clamp, easing: Easing.bezier(0.5, 0, 0.9, 0.6) })
// sau khi phóng xong, vẽ <BrushBlob> ở z SAU thẻ (cùng tâm thẻ, Ø ≈ rộng thẻ × 0,5) để chỉ ló ở mép
```

## 7. Match cut (A, B)
- **A · chủ thể xuyên wipe** (vox-08 3 → 4): ảnh người cắt nền render **ngoài** hai Sequence cảnh, sống qua mốc cắt, z cao
  hơn khối wipe và ảnh mới. Người cắt nền và người trong ảnh mới là **cùng một lớp, toạ độ liên tục**: ảnh cảnh mới **không
  chứa người** (đã xoá/che người khỏi ảnh nền), hoặc nếu ảnh có sẵn người thì tắt người cắt nền **đúng khung** ảnh hiện và
  hai bản trùng toạ độ. Không bao giờ để thấy hai người cùng lúc (lỗi khi ảnh lộ xong ở t0+26 mà người cắt nền còn dịch tới
  t0+30).
- **B · cùng hình đổi bối cảnh** (vox-09 shot 17 → 20): tháp + sóng đỏ của cảnh trước xuất hiện lại phóng 2,2× trên tờ
  giấy, rồi camera lùi lộ ra tờ giấy trong phòng họp (2,2 → 1 trong 18 khung, → 0,73 đến khung 108), giấy vo lại (thay
  sprite 1 khung).
```tsx
// A
<Sequence from={0} durationInFrames={160}><SceneName/></Sequence>
<Sequence from={152} durationInFrames={170}><WipeBlock/><SceneLab/></Sequence>
<Sequence from={20} durationInFrames={190}><SubjectCutout/></Sequence>  {/* nối hai cảnh */}
```

## 8. Jump zoom (B · vox-09 a1 B, D)
Trong cùng cảnh, ở khung tz: scale nhảy 1 → 2,0–2,5 **không nội suy**; tuỳ chọn nhoè 0 → 8 px trong 4 khung trước tz và
10 → 0 px trong 12 khung sau tz (`bezier(.16,1,.3,1)`). Chữ và nền có thể phóng khác tỉ lệ (chữ ×1,6, giấy ×2,5) vì là hai
lớp. Tâm phóng đặt vào điểm quan tâm (mặt người: 60 %, 30 %; con trỏ gõ: x 40 %).
```tsx
const JumpZoom: React.FC<{ tz: number; k?: number; origin?: string; children: React.ReactNode }> =
  ({ tz, k = 2, origin = '60% 30%', children }) => {
  const fr = useCurrentFrame();
  const s = fr < tz ? 1 : k;
  const blur = fr < tz ? interpolate(fr, [tz - 4, tz], [0, 8], clamp)
                       : interpolate(fr, [tz, tz + 12], [10, 0], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origin, filter: `blur(${blur}px)` }}>{children}</AbsoluteFill>;
};
```

## 9. Blur cut (B)
t_end−4 → t_end: cảnh cũ nhoè 0 → 6 px · cắt · t0 → t0+6…8: cảnh mới nhoè 8–10 → 0 px, có thể kèm scale 1,25 → 1,08
(footage). Cảm giác cắt nhanh mà êm.
```tsx
const BlurOut: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{ filter: `blur(${interpolate(fr, [dur - 4, dur], [0, 6], clamp)}px)` }}>{children}</AbsoluteFill>;
};
const BlurIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const fr = useCurrentFrame();
  const b = interpolate(fr, [0, 8], [10, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const s = interpolate(fr, [0, 8, 80], [1.25, 1.08, 1], clamp);
  return <AbsoluteFill style={{ filter: `blur(${b}px)`, transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
```

## 10. Whip ngang nhoè (B · vox-09 D → E, B → C)
2–6 khung cuối cảnh: cả cảnh dịch trái 4 %W (hoặc tiếp đà trôi 25 %W ease-in) kèm nhoè ngang, rồi cắt sang khung tối.
```tsx
// trong <svg><defs>: <filter id="hblur"><feGaussianBlur stdDeviation="12 0"/></filter>
const p = interpolate(fr, [dur - 4, dur], [0, 1], clamp);
style={{ transform: `translateX(${-0.04 * W * p}px)`, filter: p > 0 ? 'url(#hblur)' : 'none' }}
```

## 11. Mở khung tranh (B · vox-09 a3 D → E)
| Khung | Trạng thái |
|---|---|
| t_end−24 → t_end | footage cảnh cũ nhoè 0 → 10 px, `Easing.in(Easing.quad)` |
| t0 | cắt: cùng footage, nay nằm **trong khung tranh mạ vàng**, scale 1,9, nhoè 10 px (khung tranh tràn ngoài khung hình) |
| t0 → t0+30 | nhoè 10 → 0 |
| t0 → t0+90 | cả khung tranh thu 1,9 → 1 `bezier(.16,1,.3,1)` (nhanh đầu, đuôi dài); caption hiện từng từ dưới khung |
```tsx
const FrameReveal: React.FC<{ src: string; frameSrc: string }> = ({ src, frameSrc }) => {
  const fr = stepFrame(useCurrentFrame(), 6);
  const s = interpolate(fr, [0, 90], [1.9, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const b = interpolate(fr, [0, 30], [10, 0], clamp);
  return (
    <AbsoluteFill style={{ background: '#BBBBBC' }}>
      <div style={{ position: 'absolute', left: '21%', top: '26%', width: '58%', height: '38%',
        transform: `scale(${s})`, filter: `blur(${b}px)` }}>
        <OffthreadVideo src={src} style={{ position: 'absolute', inset: '9%', width: '82%', height: '82%', objectFit: 'cover' }} />
        <Img src={frameSrc} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
      </div>
    </AbsoluteFill>
  );
}; // OffthreadVideo, Img import từ 'remotion'
```

## 12. Camera đẩy + lia nối cảnh (A · vox-08 shot 1 → 2)
| Khung | Trạng thái |
|---|---|
| t0 → t0+68 | "world" zoom ×1 → 2,9, tâm (53 %, 35 %), `bezier(.6,0,.85,1)` (ease-in, dừng gắt); trong lúc này nội dung chốt cảnh (ảnh tròn, nhãn) hiện ra |
| t0+68 → t0+84 | giữ 8–16 khung |
| t0+84 → t0+126 | world tilt lên + lùi: translateY 0 → +1,3H, scale ×1 → ×0,6, `Easing.in(Easing.cubic)` |
| t0+110 → t0+142 | cảnh mới **trên cùng màu nền** tự đi vào (tay trượt ngang 32 khung ease-out); hai cảnh chồng ~15 khung |
```tsx
const f = stepFrame(useCurrentFrame(), 5);
const zoom = interpolate(f, [0, 68], [1, 2.9], { ...clamp, easing: Easing.bezier(0.6, 0, 0.85, 1) });
const k = interpolate(f, [84, 126], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
const world = { transform: `translateY(${k * 1.3 * H}px) scale(${zoom * (1 - 0.4 * k)})`, transformOrigin: '53% 35%' };
```
Kinh điển (vox-01, 04): thay vì cắt, camera trôi trên một mặt phẳng lớn (bản đồ) sang vùng tiếp theo trong 90–180 khung
`Easing.inOut(Easing.sin)`, dùng `CameraRig`.

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): wipe A viết lại theo đo khung-từng-khung (ease-in-out `bezier(.45,0,.55,1)`, xoay +20° mép "/", chỉ bo góc trái-dưới, khối là dải và ảnh lộ sau mép sau tới 44,5 %W ở t0+26, chủ thể một lớp dịch +20 %W t0+13→30, t0 = khung đầu shot chữ); match cut A không còn hai người; push C đổi hướng xen kẽ, chọn push/blob-zoom; blob-zoom là kiểu vào trang chính (trang cũ đẩy ra, đốm lùi sau thẻ); khung xám trống B chỉ ở đầu shot.
