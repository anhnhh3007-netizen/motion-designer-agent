# Công thức dựng: vox - Video giải thích kiểu Vox

> **Bốn chế độ (2026-11-26, sau video france-protests):** mỗi video chọn vox-08 (flat cutout), vox-09 (archive screen), vox-10 (bàn hồ sơ giấy, hệ gộp cũ) hoặc tự do (trộn 08/09/10 + tự sáng tạo, đổi theo chương, giữ sợi chỉ chung). Số đo "theo biến thể A/B/C" trong file này là giá trị của preset vox-08/09/10 (`components/looks.ts`); luật chế độ ở `rules.md` mục "Chế độ".

Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`. Style là gì (bất biến): `STYLE.md`. Luật đã
duyệt: `rules.md` (P1–P19, đứng trên file này). Số đo chi tiết: `colors.md`, `typography.md`, `layout.md`, `textures.md`,
`motion.md`, `transitions.md`, `components.md`. Giọng đọc là bước chung của mọi style (SKILL.md); file này chỉ ghi cách
hình khớp với lời.

`$V = ~/.claude/skills/motion-styles/vox`

## 1. Chọn chế độ và bốc bảng phong cách (điểm dừng)
1. **Hỏi người dùng chọn chế độ** (không có mặc định): vox-08 flat cutout · vox-09 archive screen · vox-10 bàn hồ sơ giấy ·
   tự do. Mỗi lựa chọn kèm một dòng mô tả lấy từ `rules.md` mục "Chế độ".
   Chọn **tự do** thì hỏi tiếp **mức trộn**: ít · vừa · nhiều · tất cả (không giới hạn) (`rules.md` bảng "Mức trộn").
2. Từ thư mục project: `python3 $V/scripts/vox_look.py --mode 08|09|10|free [--mix it|vua|nhieu|tatca] --chapters <số chương> --video <tên> [--seed N]`
   → `out/<tên>/docs/look.json`, `look.md`, `src/look.json`. Số chương = số phần lớn của khung thời lượng.
3. **Xem trước (điểm dừng)**: dựng 1–2 khung thử (một chương sáng, một chương khác nền nếu có) bằng
   `rmx.mjs contact <tên> --times …`, gửi kèm `look.md` (có seed). Người dùng OK thì dựng; "bốc lại" thì chạy lại không
   `--seed` (hoặc seed khác), gửi lại.
4. Style guide của video ghi mục "Theo style vox": chế độ, seed, quy luật chương, thành phần Claude tự sáng tạo thêm.

## 2. Tài sản hình (điểm dừng nếu cần ảnh sinh hay tải ảnh)
- Ảnh tư liệu thật: public domain / CC0 (tải về khi người dùng đồng ý từng lần, ghi nguồn), ảnh người dùng có quyền, hoặc
  ảnh sinh theo **một** mô tả chung (*"archival black-and-white photograph / engraving, single subject, plain white
  background, no text"*), báo credit và chờ duyệt.
- Không người dẫn thật, footage phim lưu trữ (luật cứng riêng, P4). Bài báo, người thật, sự kiện, logo ứng dụng được nhắc tới: **ảnh thật** có nguồn (yêu cầu trực tiếp 2026-12-01, thay P19).
- **Tách nền nhân vật / đồ vật trong ảnh chụp thật** (2026-11-30): `swift $V/scripts/cutout_vision.swift <ảnh> <out.png> [--all|--largest|--index N] [--list] [--pad 0.04]` (Vision của macOS 14+, offline); kết quả PNG nền trong cho `Cutout` (sticker / cut / archive). Toà nhà phẳng thường không tách được (NO_SUBJECT): dùng ảnh chữ nhật. Logo lọt ngẫu nhiên trong ảnh (đài, hãng xe) mà câu chuyện không nhắc tới: cắt bỏ hoặc làm mờ.
- Tách nền: `python3 ~/.claude/skills/motion-styles/collage/scripts/bake_collage.py cutout anh.png out/<tên>/assets/vox/x.png --margin 0 --rough 0`
  (A, B cắt sát); C và kinh điển dùng `look="sticker"` của `Cutout` (viền trắng vẽ lúc chạy) hoặc `--margin 8`.
- Số liệu: mỗi con số có nguồn, ghi `docs/FACTS.md` của video và chú thích nhỏ góc dưới.

## 3. Font
`node ~/.claude/skills/motion-studio/scripts/fontcheck.mjs "<font máy>" --text "<chữ thật trên màn hình>"` phải ra **OK**
(không "THIẾU DẤU"). Font Google lấy từ `components/fonts.ts` (subset vietnamese). Bảng thay thế: `typography.md` §2.

## 4. Dựng bằng engine
Chép engine: `cp $V/components/*.ts* src/vox/`, rồi `import { … } from "./vox"`, `import { useLookFonts } from "./vox/fonts"`,
`import lookJson from "./look.json"`. Cách gọi đầy đủ: `$V/example/modes/Video.tsx`.

| Việc | Dùng |
|---|---|
| Bọc mỗi cảnh/chương theo bảng phong cách | `const look = lookFromJson(lookJson, chương)`; 09: `archiveFor(look, sốCảnh)`; `<LookScene look={look} split?>…</LookScene>` (nền + lớp phủ + provider) |
| Font / màu chữ trong cảnh | `const F = useLookFonts()` (`F.sans`, `F.serifStyle`), `const L = useLook()` (`L.accent`, `L.alert`, `textColor(L)`); component tự lấy mặc định theo look |
| Thời gian | `useVoxT()` (đã lượng tử theo `look.step`), `useRawT()` cho thứ không lượng tử; vật vào: `usePop()` |
| Nền | tự động trong `LookScene` (`LookBg`); thẻ màu trên nền: `ColorCard` |
| Camera ảo | `<CameraRig keys={[{t, s, x, y, ease}]}>`, parallax `layered` + `CamLayer`; Ken Burns: `kenBurns()` |
| Ảnh tư liệu + màu sau ảnh | `<PhotoBacker x y r at />` rồi `<Cutout src x y w h enter={{type, at}} />` (kiểu xử lý theo `look.photo`) |
| Chữ theo lời | `<WordByWord text times={…wordAt} keywords size />` (kênh nhấn theo look), `<TypeOn text at size />` |
| Tô / khoanh / mũi tên / X | `<Highlighter at>…</Highlighter>`, `<HandDrawnMark kind box at />` |
| Nhãn hộp / hồ sơ | `<CalloutBox anchor box text at />`; khi `look.dossier`: `RedString`, `Stamp`, `TapeLabel` |
| Chuyển cảnh | `<LookTransition kind={look.transitions[0 hoặc khác]} at from to />` trong khoảng `TRANSITION_TAIL[kind]`; jump zoom trong cảnh: `<JumpZoom at k>` |
| Tiếng (xúc giác, `sound.md`) | `src/cues.ts`: `placeCue`, `wordCues`, `typeOnCues`, `markCue`, `highlightCue`, `calloutCues`, `peelCue`, `stringCue`, `stampCue`, `countCue`, `transitionCue(kind)`, `darkChapterCue`, `revealCue`, `strikeCue`, `slamCue` từ cùng mốc |

## 5. Nhịp
- Có lời: mọi mốc chữ / nét / nhãn theo `wordAt()` (nét khoanh bắt đầu 0,1–0,15 s trước từ khoá). Không lời: lưới nhịp nhạc.
- Liệt kê mốc sự kiện của mỗi cảnh: khoảng cách lớn nhất ≤ 1 s, trung bình 1–2 s (`motion.md` §6). Thiếu thì thêm nét /
  nhãn / camera trôi / `HaloDisc pulse`.
- Chữ không vào cùng lúc với chuyển cảnh; chữ không có hoạt cảnh ra.

## 6. Kiểm trước khi giao (thêm vào `motion-critique`)
- [ ] Đúng chế độ đã chọn: 08/09/10 giữ một bảng phong cách cả video; tự do giữ đủ sợi chỉ chung, nền/ảnh/lớp phủ chỉ đổi
      ở ranh giới chương và đúng quy luật trong `look.md`.
- [ ] Khung có ảnh B&W luôn có ≥ 1 nhấn màu (đĩa, nhãn, vệt); không khung nào đơn sắc.
- [ ] Không khung đứng yên > 1 s; mỗi 1–2 s có sự kiện.
- [ ] Không dissolve; chữ không animate ra.
- [ ] `fontcheck.mjs` OK cho mọi font; nhìn khung render có "ơ ư ặ ộ" đúng nét.
- [ ] Mọi số liệu có nguồn; bài báo, người thật, sự kiện, logo được nhắc tới là ảnh thật có ghi nguồn; không người dẫn quay thật.
- [ ] Đọc được trên điện thoại (`rmx.mjs contact --phone`); chữ trong vùng an toàn (`layout.md` §1).

## 7. Mức làm được
- Có ảnh tư liệu + engine: **tốt** cho A và kinh điển; B, C cần viết thêm component (khoảng một buổi mỗi biến thể).
- Chỉ code: chữ + đồ hoạ chức năng, dễ thành infographic. Báo người dùng trước.
