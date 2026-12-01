# Công thức dựng: map_explainer
Đọc `STYLE.md` trước. File này nói **dựng thế nào** bằng Remotion theo quy trình studio (`motion-remotion`).
Engine (`components/`) chưa có: video đầu tiên theo style này viết engine theo danh sách ở `STYLE.md` §10, kèm bài kiểm
render thật ở `example/`.

## 0. Chọn cảnh (trước storyboard)
Chia kịch bản thành đoạn 2-10 s, gắn chức năng (bảng "Chức năng" trong `scenes.md`), ghi `out/<tên>/docs/scene_beats.json`
(khuôn ở đầu `scripts/scene_pick.py`; `assets` = các loại tài sản bạn cho phép ở brief), rồi:
```bash
python3 ~/.claude/skills/motion-styles/map_explainer/scripts/scene_pick.py plan out/<tên>/docs/scene_beats.json --seed <N>
```
Đọc bảng, đổi cảnh nào không hợp nội dung (ghi lý do), đưa vào `shotlist.md`. Ghi seed vào style guide để bốc lại được.
Cảnh cần `pd` / `ai` / `user` gom thành một danh sách tài sản để hỏi bạn một lần (nguồn, số ảnh, credit).

## 1. Tài sản (điểm dừng: báo nguồn, số ảnh, dung lượng trước khi tải)
Tải ảnh từ mạng là việc cần hỏi người dùng (tên file, nguồn, dung lượng) cho từng lần.

| Tấm | Dùng cho | Nguồn hợp lệ (kiểm lại điều khoản trước khi dùng) |
|---|---|---|
| Toàn cầu ban ngày, equirectangular (8K-21K px) | thế giới, châu lục | NASA Blue Marble Next Generation (public domain, ghi "NASA") |
| Toàn cầu đèn đêm | số liệu điện, đô thị | NASA Black Marble (public domain) |
| Vùng / thành phố độ phân giải cao | zoom xuống phố | Sentinel-2 (Copernicus, miễn phí, ghi nguồn) qua EO Browser / NASA Worldview; hoặc ảnh người dùng đưa |
| Viền quốc gia / tỉnh | viền neon, vùng tô | Natural Earth 1:50m / 1:10m GeoJSON (public domain) |
| Ảnh tư liệu, ảnh bài báo | thẻ tư liệu | Wikimedia Commons / public domain / ảnh người dùng đưa; ghi nguồn nhỏ ở đáy thẻ |

- **Không** dùng ảnh vệ tinh thương mại (Google Earth, Esri World Imagery, Mapbox Satellite) cho video đăng công khai
  khi chưa rõ quyền; **không** sinh ảnh "vệ tinh" bằng AI cho một địa điểm thật (sai sự thật). Ảnh sinh chỉ dùng cho thẻ
  minh hoạ không phải tư liệu, báo credit trước.
- Chỉ có code (người dùng không cho tải): nền xanh than `#0B1418` có hạt + lưới kinh vĩ mờ + viền Natural Earth đặc màu
  lục xám; nói rõ là mức thấp hơn style.

## 2. Nướng tấm nền (`scripts/bake_plates.py`, viết lần đầu dùng)
- Cắt tấm toàn cầu theo vùng cần (giữ equirectangular để toạ độ tuyến tính), xuất 2-3 cấp: thế giới (khung × 2),
  châu lục (khung × 4), vùng (khung × 4).
- Làm tối 0,45-0,65, giảm bão hoà 0,6-0,8, vignette 15%, có thể kéo tông lục-xanh; ghi file + `plates.json`
  (`{file, west, east, south, north, w, h}`) để `geo.ts` chiếu toạ độ.
- Bản đèn đêm: giữ đen, tăng tương phản đèn.

## 3. Camera ảo
- `view(frame) = {lon, lat, zoom}` nội suy giữa các keyframe gắn với mốc lời (`wordAt()` / `vo()`) hoặc phách
  (`onBeat()`); nội suy zoom theo **log(zoom)** + ease-in-out để tốc độ zoom đều mắt.
- Mỗi chặng 0,8-3 s; giữa hai chặng ≤ 1,5 s đứng yên, trong lúc đứng có ≥ 1 sự kiện (nhãn, viền, thẻ).
- Đổi tấm theo cấp zoom: crossfade 6-8 khung đúng lúc camera qua ngưỡng, hai tấm cùng toạ độ.
- Không dùng MapLibre / Mapbox sống mỗi khung (tile nhấp nháy, không tất định); nếu cần thì chụp một tấm tĩnh rồi dùng
  như trên (`remotion-docs/remotion-maps/techniques/static-map`).

## 4. Lớp chú thích
- Viền: GeoJSON → SVG path theo phép chiếu của tấm; `strokeDasharray` = chiều dài path, vẽ ra 0,4-0,9 s; glow = 2 bản
  sao blur 6 px / 18 px. Vùng tô đặc vào sau 0,3 s.
- Địa danh khổng lồ: grotesk 900, cap ~30-45% chiều cao; zoom xuyên = scale 1 → 12 trong 8-10 khung ease-in, cảnh sau
  lộ qua lòng chữ (mask) hoặc khi chữ phủ hết khung.
- Thẻ tư liệu: viền trắng, bóng đổ `0 12px 30px rgba(0,0,0,.45)`, xoay ±0-4°, vào trồi 30 px + lò xo; khối tô câu chạy
  từ trái sang phải 0,3 s, màu nhấn độ mờ 0,9.
- Biểu đồ: đường màu nhấn 4-6 px trên lưới tối, vẽ theo tiến độ, số cuối bật ở đầu đường.

## 5. Âm thanh
Theo `STYLE.md` §7: cue trong `src/cues.ts` gắn đúng khung camera bắt đầu chặng / viền vẽ / thẻ bật. Nhạc thưa dưới
giọng nếu có giọng đọc (`motion-voiceover`).

## 6. Kiểm trước khi giao
- Contact sheet mỗi 0,5 s: không có quãng > 1,5 s không sự kiện; mọi khung có chủ thể + màu nhấn.
- Strip quanh mỗi lần đổi tấm: không giật, không lệch viền.
- Sheet điện thoại: nhãn trên mặt đất và câu tô trên thẻ đọc được ở 360 px.
- Nguồn ảnh ghi ở góc dưới mọi khung có ảnh vệ tinh / tư liệu.
