# map_explainer · Video giải thích trên bản đồ vệ tinh

> Thế giới là một tấm ảnh vệ tinh được làm tối; camera ảo bay, zoom và kéo lùi trên nó, còn mọi chú thích (viền nước
> phát sáng, tên địa danh, người que, đường nối, thẻ tư liệu) được đặt lên mặt đất. Một màu nhấn neon dẫn mắt.
>
> Tham chiếu (chỉ học ngữ pháp, không chép nhân vật, bố cục, font hay nhạc, không nêu tên trong video): dòng video essay
> bản đồ trên YouTube (camera bay trên ảnh vệ tinh, viền nước phát sáng, thẻ báo nổi); ref `map_explainer-01`. Gu riêng
> của người dùng: chưa có mẫu đã chấm của style này; các gu chung liên quan: nền tối được khi có màu nhấn rực và năng
> lượng (AB1-B), camera bám vật + match cut (AB1-B), cảnh chữ + hình có ≥ 1 lớp hình quanh chữ (yêu cầu 2026-12-01).
>
> File này giữ **những gì đúng với mọi video theo style này**. Luật đã duyệt và gu học từ ref nằm ở `rules.md` và xếp
> trên file này (thứ tự ưu tiên trong `../SKILL.md`). Cách dựng: `recipe.md`. Engine: `components/`.

## 1. Bản chất, và nó KHÔNG phải là gì

Dấu hiệu nhận ra ngay:
- **Hai sân khấu, cùng một màu nhấn:** ảnh vệ tinh thật (ngày hoặc đèn đêm) làm tối 35-55%, và **sân khấu than** tối
  phẳng (`#101010`–`#212121`, hạt nhẹ, có thể lưới mờ) cho biểu đồ, sơ đồ, thẻ tư liệu, chân dung cắt. Không giấy kem.
- **Viền quốc gia / vùng vẽ ra bằng nét neon** phát sáng (một màu nhấn), vùng đang nói có thể tô đặc màu thứ hai.
- **Camera ảo là người kể chuyện**: mọi chuyển ý đi bằng zoom vào, kéo lùi, bay theo cung giữa hai điểm trên cùng một
  tấm bản đồ.
- **Chữ địa danh / tiêu đề grotesk cực đậm trắng**, cụm nhấn đổi sang màu nhấn; nhãn nhỏ nằm trên mặt đất.
- **Tư liệu là thẻ nổi** trên bản đồ: ảnh chụp bài báo có câu tô màu nhấn, ảnh cũ có nhãn năm, biểu đồ đường.

**Không phải** `vox`: vox là bàn hồ sơ giấy kem (hoặc flat cutout / archive screen), ảnh tư liệu cắt là nhân vật, nhấn
bằng tô dạ quang và khoanh tay; ở đây nền là địa lý thật, camera bay trên địa cầu, giấy không xuất hiện.
**Không phải** `infographic`: infographic là biểu đồ trên nền phẳng; ở đây biểu đồ chỉ là thẻ ghé qua trên bản đồ.
**Không phải** `isometric`: không có khối 30°, góc nhìn là thẳng từ trên xuống (nadir) hoặc nghiêng nhẹ của camera.
**Không phải** `cg_realistic`: không có địa hình 3D bay qua núi như mô phỏng bay; bản đồ là tấm ảnh phẳng có zoom.
**Không phải** video quay người dẫn: người dẫn và cảnh quay stock của ref nằm ngoài phạm vi motion graphics.

## 2. Chất liệu và cách code mô phỏng

- **Tấm nền:** ảnh vệ tinh equirectangular của toàn cầu (thế giới, châu lục) và ảnh vệ tinh độ phân giải cao cho thành
  phố / khu phố. Tất cả là tài sản ảnh tĩnh trong `public/`; camera ảo = biến đổi (scale, translate) của tấm ảnh theo
  toạ độ địa lý, không dùng bản đồ sống mỗi khung (khó ổn định khi render, xem `recipe.md`).
- **Xử lý tấm nền** (nướng trước bằng script, không tính lúc chạy): brightness 0,45-0,65, saturation 0,6-0,8, vignette
  nhẹ, có thể tông xanh-lục lạnh. Bản đèn đêm giữ đen, đèn vàng trắng.
- **Đường và vùng** (toạ độ thế giới, vẽ SVG theo phép chiếu của tấm nền): viền nét 2-4 px ở 1080p, glow 2 lớp
  (blur 6 px + 18 px, độ mờ 0,6 / 0,3); vùng tô đặc độ mờ 0,55-0,75 có glow cùng màu; cung nối là đường cong trắng hoặc
  màu nhấn, vẽ ra theo `strokeDashoffset`.
- **Thẻ tư liệu** (toạ độ màn hình): ảnh bài báo / ảnh cũ có viền trắng 6-10 px, bóng đổ mềm, xoay ±0-4°; câu quan trọng
  tô bằng khối màu nhấn sau chữ.
- **Người que / icon**: SVG trắng phẳng, không viền, không mặt; đặt trên mặt đất, có bóng nhẹ.
- **Tài sản là điều kiện của style**: thiếu ảnh vệ tinh thì style không còn là chính nó. Nguồn hợp lệ ở `recipe.md`.
  Chỉ có code: vẽ được viền nước, đường, chữ, thẻ trên nền xanh than có hạt, nhưng đó là mức thấp, báo người dùng trước.

## 3. Logic màu

- Nền là **màu thật của ảnh vệ tinh đã làm tối** (xanh biển sâu, lục xám, nâu đất), đen đèn đêm, hoặc **than phẳng**
  `#101010`–`#212121` (ví dụ map_explainer-01: `#1B1B1B`). Không có nền phẳng sáng; thẻ tư liệu sáng được nổi trên nền tối.
- Khối màu lớn chỉ dùng cho **bảng chương / mùa** (khối đỏ đô, lục, vàng đất, cam đất phẳng, độ bão hoà vừa), không làm nền
  cả video.
- **Một màu nhấn neon** cho viền đang nói, cụm từ khoá, đường biểu đồ, mũi tên. Ví dụ: vàng chanh `#CBF04D`–`#CFF257`
  (map_explainer-01).
- **Một màu thứ hai** (tuỳ chọn) chỉ để tô vùng đối chiếu (nước thứ hai, phe thứ hai). Ví dụ: xanh dương phát sáng
  ~`#4A8FE0` (map_explainer-01).
- Đỏ chỉ cho chấm sự kiện / cảnh báo; trắng cho chữ chính, người que, cung nối.
- Không tô màu nhấn lên ảnh tư liệu; không dùng hơn ba màu bão hoà trong một khung.
- Gu chung: nền tối được khi có màu nhấn rực và năng lượng; tránh "tối bí ẩn không chủ thể" (luật cứng chung), nên mỗi
  khung tối phải có chủ thể và màu nhấn nhìn thấy được.

## 4. Chữ và phụ đề

- **Font:** grotesk cực đậm có đủ dấu tiếng Việt: **Be Vietnam Pro 800-900** hoặc **Inter 800-900** (qua
  `@remotion/google-fonts`, subset `vietnamese`), dự phòng **Montserrat 800-900** (máy đã cài, đủ dấu) hoặc **SF Pro
  Display**. Không dùng Avenir Next, Futura (thiếu dấu, `vox/typography.md` §1). Kiểm từng ký tự trước khi dựng.
- **Vai trò:** tiêu đề / địa danh HOA trắng, cap 8-18% chiều cao khung (địa danh hook có thể ~40%); cụm nhấn cùng câu đổi
  sang màu nhấn; nhãn trên mặt đất chữ thường đậm 600-700 cap 2,5-3,5%, có thể chạy dọc theo đường phố hoặc biên giới;
  số liệu đậm màu nhấn kèm đơn vị nhỏ trắng.
- **Chữ thuộc thế giới:** nhãn địa danh dính vào toạ độ, đi theo camera; tiêu đề lớn thì ở toạ độ màn hình.
- **Vào / ra:** trồi lên 20-40 px + mờ dần vào 8-12 khung ease-out; địa danh lớn có thể zoom xuyên (§6). Giữ chữ
  ≥ max(1,8 s, thời gian đọc + 0,6 s).
- **Cảnh chữ / chữ + hình** (yêu cầu trực tiếp): cảnh chữ + hình luôn có ≥ 1 lớp hình quanh chữ; trong style này lớp
  đó thường chính là bản đồ, viền nước hoặc thẻ tư liệu.
- Phụ đề: chỉ khi brief yêu cầu (bước chung của mọi style); nếu có, một dòng trắng đậm có bóng ở đáy, không đè lên viền.

## 5. Chất lượng chuyển động

- Mượt từng khung (30/60 fps), **không giật bậc**. Camera ảo ease-in-out dài (0,8-3 s một chặng), có thể nối nhiều chặng
  không cắt.
- Vật xuất hiện: thẻ và nhãn ease-out có lò xo nhẹ (overshoot ≤ 4%), so le 60-120 ms; viền nước vẽ ra 0,4-0,9 s rồi glow
  sáng lên; vùng tô đặc mờ dần vào 0,3 s sau khi viền vẽ xong.
- Không bao giờ chuyển động: tấm bản đồ không tự trôi khi camera không đi (đứng yên có chủ đích), hạt / nhiễu không nhấp
  nháy.
- **Nhịp theo gu người dùng:** cắt cứng của ref 5-8 s là quá chậm; giữ một **sự kiện mỗi 1-2 s** (camera đổi chặng, viền
  vẽ ra, nhãn bật, thẻ vào) dù một cú camera kéo dài 6-15 s. Không có khung đứng yên quá 1,5 s.

## 6. Ngữ pháp camera

| Động tác | Diễn tả | Dùng được cho |
|---|---|---|
| Zoom từ thế giới vào một điểm (scale ×4-×40, 1,2-2,5 s) | "chuyện xảy ra ở đây" | mở một địa điểm; chuyển sang thành phố; đi vào một toà nhà |
| Kéo lùi từ mặt đất lên châu lục / thế giới | "hoá ra nó là một phần của cái lớn hơn" | kết một ý; nối cá nhân với toàn cầu; lộ quy mô |
| Bay theo cung nối hai điểm, cung vẽ trước camera | dòng chảy, quan hệ, di cư | thương mại; viện trợ; một chuyến đi |
| Lia ngang dọc biên giới / tuyến đường | so sánh dọc một đường | sông; đường ống; chuỗi thành phố |
| Đứng yên + lớp chú thích bật dần | cho người xem đọc | số liệu; danh sách sự kiện; so sánh hai vùng |

Luật khung: chủ thể (vùng / điểm đang nói) nằm trong 60% giữa khung; chữ tiêu đề ở 1/3 trên, không đè lên viền đang nói;
vùng an toàn 6% mỗi cạnh (9:16: 10% trên và dưới). Chuyển cảnh dùng được: zoom xuyên qua chữ hoặc qua một điểm, kéo lùi
rồi zoom vào chỗ khác (cùng một tấm bản đồ), cắt thẳng giữa thẻ tư liệu và bản đồ, match cut hình dạng (viền nước → hình
khác). **Cấm** hoà tan, wipe trang trí, xoay quả cầu 3D chung chung không có điểm đến.

## 7. Bảng âm thanh

- Nhạc nền điện tử / cinematic tối giản, trầm, liên tục dưới giọng (ref không có khoảng lặng); giọng hơn nhạc ~10 dB,
  −14 LUFS.
- Foley theo `sound-effects`: camera bay / zoom = `whoosh` (dài theo chặng, pan theo hướng); viền nước vẽ ra = `rise`
  ngắn hoặc `shimmer` nhỏ; nhãn / thẻ bật = `pop` hoặc `click`; con số đếm = `count`; chấm sự kiện đỏ = `tick`; địa danh
  khổng lồ đập vào = `thump`; zoom xuyên chữ = `swipe`.
- Không khí nền: hum thấp rất nhỏ khi ở bản đồ đèn đêm. Khoảng lặng ngắn (0,3-0,6 s, tắt nhạc) trước con số quan trọng.

## 8. Native moves (khoảnh khắc chỉ style này làm được)

Thư viện đầy đủ (47 cảnh theo chức năng nội dung, cả bản đồ lẫn sân khấu than) ở **`scenes.md`**; bốc cảnh cho một kịch
bản bằng `scripts/scene_pick.py`. Dưới đây là các move đặc trưng nhất.

- **Zoom từ quỹ đạo xuống phố.** Bắt đầu ở châu lục, zoom liền mạch qua 2-3 tấm ảnh độ phân giải tăng dần, kết ở một
  con phố có nhãn chạy dọc đường. *Hợp với:* một cuộc biểu tình ở quảng trường; nhà máy ở một khu công nghiệp; ngôi
  trường của một nhân vật.
- **Viền nước sáng lên theo lời.** Đúng lúc tên nước được đọc, biên giới vẽ ra bằng nét neon rồi vùng tô đặc mờ vào.
  *Hợp với:* điểm danh các nước có cùng hiện tượng; so sánh hai nước; vùng bị ảnh hưởng của một chính sách.
- **Chữ địa danh khổng lồ rồi xuyên qua.** Tên địa danh đập vào giữa khung, camera đẩy thẳng qua lòng chữ sang cảnh sau.
  *Hợp với:* mở một chương theo địa điểm; chuyển từ thành phố này sang thành phố khác; tên một sự kiện.
- **Bản đồ đèn đêm làm số liệu.** Chuyển tấm nền sang ảnh đèn đêm, vùng tối chính là dữ liệu (thiếu điện, đô thị hoá),
  kèm con số màu nhấn. *Hợp với:* tỉ lệ có điện; mật độ dân; một vùng mất điện sau thiên tai.
- **Người que trên mặt đất.** Người que trắng đứng trên ảnh vệ tinh khu nhà, nối bằng nhãn / hộp thoại viền màu nhấn.
  *Hợp với:* quan hệ gia đình hai thế hệ; một người đi làm xa; khoảng cách nhà – trường.
- **Cung nối hai lục địa.** Cung trắng vẽ ra từ nước A sang nước B, camera bay theo, nước B tô màu thứ hai. *Hợp với:*
  viện trợ / bảo lãnh; dòng di cư; chuỗi cung ứng.

### Cảnh ngoài bản đồ (sân khấu than), dùng xen giữa các chặng bản đồ
Xem từ ref `map_explainer-01` (mốc giờ là ví dụ). Không dùng lại: người dẫn quay thật, cảnh quay stock. Bài báo, người thật,
sự kiện và logo ứng dụng dùng **ảnh thật** (yêu cầu trực tiếp 2026-12-01, `scenes.md` mục "Luật chung").
- **Sân khấu ẩn dụ có vạch đất.** Nền than, một đường đất trắng nét tay ở 1/4 dưới; người que trắng và một hình minh hoạ
  nhỏ (thùng đồ, cọc tiền, vali) nối bằng đường kẻ mảnh; chữ nhấn màu nhấn (2:08-2:24). *Hợp với:* hai người / hai thế
  hệ đối diện; một món đồ đổi chủ; khoảng cách giữa hai lựa chọn.
- **Thẻ tư liệu xếp chồng.** 2-4 thẻ bài báo / bài mạng xã hội trắng lệch nhau, mỗi thẻ một câu tô màu nhấn (8:12, 14:08,
  0:40). *Hợp với:* dẫn chứng báo chí; phản ứng của dư luận; ba nguồn cùng nói một điều.
- **Biểu đồ đường màu nhấn.** Đường neon dày vẽ ra trên lưới tối, khoanh tròn đỏ điểm quan trọng, mũi tên chéo có nhãn
  %, nhãn đỉnh/đáy (12:16-12:40, 11:28 hai đường đỏ / màu nhấn so sánh). *Hợp với:* giá, chỉ số; tỉ lệ theo năm; hai
  nhóm so sánh.
- **Hai cột khổng lồ.** Hai cột màu nhấn chiếm cả khung, số to trên đỉnh, một số bị khoanh đỏ (4:32). *Hợp với:* trước /
  sau; hai nhóm tuổi; kỳ vọng / thực tế.
- **Tháp dân số + thẻ báo.** Tháp đỏ-xanh, khung màu nhấn ôm nhóm đang nói, nhãn thế hệ bên phải (8:36-9:00). *Hợp với:*
  cơ cấu tuổi; một thế hệ đang lớn lên; so hai năm.
- **Bảng chương / mùa.** Khối màu phẳng chiếm khung, chữ HOA khổng lồ đè mép, nhãn dán màu nhấn ghi giai đoạn, con số
  thống kê ở đáy (7:32-7:56). *Hợp với:* các giai đoạn lịch sử; các bước của một chu kỳ; ba-bốn kịch bản.
- **Dòng thời gian khối màu.** 4-5 khối màu đứng thành hàng trên trục năm, cung chấm nối hai đầu có nhãn "khoảng N năm",
  chân dung cắt đứng ở khối cuối (8:28, 10:44 thanh mùa có vạch "đang ở đây"). *Hợp với:* chu kỳ; lịch sử một ngành; vị trí
  của hiện tại.
- **Chân dung cắt nền viền sticker.** Ảnh đen trắng cắt nền có viền màu nhấn / kem 6-8 px, icon nhỏ trang trí quanh
  (9:08-9:16); hai chân dung đối diện "A vs B" có nhãn dán đỏ (13:04). *Hợp với:* một gia đình qua thời gian; hai thế hệ;
  nhân vật lịch sử.
- **Ảnh đôi có nhãn và đánh số.** 2-3 ảnh tư liệu cạnh nhau, nhãn trắng góc trên, số 1-2-3 bật lần lượt (6:20-6:36,
  12:48). *Hợp với:* so sánh hai thời kỳ; liệt kê ba nguyên nhân; trước / sau.
- **Đám đông người que.** Hàng người que xám nhân bản tràn khung, một người trắng nổi lên giữa, chữ vẽ tay / mũi tên
  vòng đỏ (9:24-9:32). *Hợp với:* "một trong số đông"; áp lực xã hội; vòng lặp giữa các thế hệ.
- **Sơ đồ icon tròn.** Icon nét trắng trong vòng tròn, mũi tên nối hai cột "trước → sau", từ khoá đỏ / màu nhấn dưới mỗi
  icon (10:20-10:28); sơ đồ cây hộp nhỏ có người que "bạn ở đây" (11:16). *Hợp với:* nhân quả; trải nghiệm → hành vi; vị
  trí trong một hệ thống.
- **Thẻ chương.** Nền đen, "CHƯƠNG N" nhỏ + tiêu đề HOA hai dòng, một từ màu nhấn, đường kẻ chữ L vẽ ra (7:00, 10:12).
  *Hợp với:* mở chương; câu hỏi lớn; chuyển phần.
- **Ảnh minh hoạ với nhãn dán giấy.** Một ảnh màu ấm (ảnh có quyền hoặc ảnh sinh, báo credit) có nhãn giấy kraft xé dán
  lên từng người (10:52-11:00). *Hợp với:* ba thế hệ trong một gia đình; vai trò trong nhóm; giới thiệu nhân vật.

## 9. Lỗi của chất liệu và cách sửa

- **Ảnh vệ tinh vỡ khi zoom sâu** (một tấm toàn cầu bị phóng ×40): chia thành 2-3 tấm theo cấp zoom, chuyển tấm khi
  camera đi qua ngưỡng bằng crossfade 6-8 khung đã khớp toạ độ.
- **Viền lệch khỏi ảnh** vì phép chiếu khác nhau: vẽ viền bằng đúng phép chiếu của tấm nền (equirectangular cho ảnh
  toàn cầu NASA) và kiểm bằng một khung có bờ biển rõ.
- **Mọi khung tối, nhìn như "tối bí ẩn"** (luật cứng chung): mỗi khung phải có chủ thể và màu nhấn; tối 45-55% chứ không
  đen kịt; thẻ tư liệu sáng xen vào phá đơn điệu.
- **Camera trôi lờ đờ, khung đứng yên lâu** (rẻ tiền và trái gu nhịp): chặng camera ≤ 3 s, có sự kiện mỗi 1-2 s.
- **Glow quá tay thành kiểu "neon gaming"**: glow ≤ 2 lớp, độ mờ ≤ 0,6; không glow chữ trắng.
- **Thẻ báo chữ nhỏ không đọc được trên điện thoại**: chỉ giữ tiêu đề + một câu tô màu nhấn, phóng câu đó ≥ 3% chiều cao.
- **Bản quyền ảnh**: không dùng ảnh vệ tinh thương mại hay ảnh báo không rõ quyền; theo nguồn ở `recipe.md`, ghi nguồn
  nhỏ ở góc dưới.
- **Bản đồ sống (MapLibre / Mapbox) nhấp nháy tile khi render**: dùng tấm ảnh tĩnh đã nướng, không tải tile mỗi khung.

## 10. Engine

Chưa có, viết khi style được dùng lần đầu, kèm bài kiểm ở `example/`. Component cần có:
- `MapPlate.tsx`: tấm nền equirectangular / ảnh vùng; prop `view = {lon, lat, zoom}` → transform; đổi tấm theo cấp zoom.
- `geo.ts`: hàm chiếu `lonLat → px` khớp tấm nền; nội suy camera (ease-in-out theo log(zoom) để zoom đều mắt).
- `CountryOutline.tsx`: vẽ GeoJSON (Natural Earth) thành SVG path, vẽ ra theo `strokeDashoffset`, glow 2 lớp, tô vùng.
- `ArcLine.tsx`: cung nối hai điểm, vẽ ra theo tiến độ, camera bám đầu cung.
- `PlaceTitle.tsx`: địa danh khổng lồ + zoom xuyên chữ.
- `DocCard.tsx`: thẻ ảnh bài báo / ảnh cũ có viền trắng, nhãn năm, khối tô câu.
- `GroundLabel.tsx`, `Figure.tsx` (người que), `LineChart.tsx` (đường màu nhấn trên lưới tối), `cues.ts` (cue SFX §7).
- Sân khấu than: `CharcoalStage.tsx` (nền + hạt + lưới + vạch đất nét tay), `BarPair.tsx`, `Pyramid.tsx`, `EraPanel.tsx`
  (bảng chương / mùa), `BlockTimeline.tsx`, `StickerPortrait.tsx` (chân dung cắt viền sticker), `CrowdField.tsx`,
  `IconFlow.tsx`, `ChapterCard.tsx`, `PaperTag.tsx`.
- `scripts/bake_plates.py`: cắt / làm tối / giảm bão hoà tấm nền, xuất theo khổ khung (chưa có).
- `scripts/scene_pick.py` (đã có): bốc cảnh từ `scenes.md` theo chức năng của từng đoạn kịch bản, có seed, không lặp.

## 11. Không gian biến thể

Mỗi video tự quyết: địa điểm và thứ tự đi qua, đường đi camera, nền ngày hay đèn đêm từng chương, màu nhấn (một màu neon
trong khuôn §3), có màu thứ hai hay không, tỉ lệ thẻ tư liệu so với bản đồ, cảnh mở, cảnh kết.

**Ba cấu trúc:**
1. Điểm danh: câu hỏi → 3-5 nơi có cùng hiện tượng (mỗi nơi 8-15 s) → điểm chung → kết.
2. Hành trình: một vật / một dòng chảy đi từ A đến B qua nhiều chặng trên bản đồ, mỗi chặng một ý.
3. Phóng to dần: từ thế giới → nước → thành phố → một con phố / một người, mỗi cấp một tầng giải thích.

**Ba cách mở:**
1. Bản đồ thế giới có chấm sự kiện nhấp lên lần lượt + câu hỏi tiêu đề.
2. Mở thẳng ở mặt phố có một chi tiết lạ, rồi kéo lùi để lộ vị trí.
3. Tên địa danh khổng lồ đập vào, camera xuyên qua chữ xuống mặt đất.

**Ba cách kết:**
1. Kéo lùi ra toàn cầu, mọi viền đã sáng vẫn còn, câu kết ở giữa.
2. Dòng thời gian / so sánh hai thời điểm đặt trên nền bản đồ mờ.
3. Quay về điểm mở đầu, giờ có thêm lớp chú thích đã tích luỹ, câu hỏi được trả lời.
