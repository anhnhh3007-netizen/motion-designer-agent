// node <skill>/scripts/fontcheck.mjs ["Font A" "Font B" ...] [--text "chuỗi mẫu"]
// Kiểm tra font nào thật sự hiển thị trong Chromium headless (trình render chỉ thấy font đã cài trên máy).
// Cách đo: vẽ chuỗi mẫu bằng font đó và bằng font dự phòng monospace; bề rộng bằng nhau = THIẾU font.
// Không truyền tên font thì kiểm tra một danh sách font tiêu đề/giao diện thường gặp trên macOS.
// Chạy từ thư mục gốc của project (cần playwright trong node_modules).
import { chromium } from 'playwright';

const argv = process.argv.slice(2);
const ti = argv.indexOf('--text');
const TEXT = ti >= 0 ? argv[ti + 1] : 'Một ngụm đổi cả ngày ĐƯỢC Ặ 0123';
const names = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--text');
const DEFAULT = [
  'Avenir Next Condensed', 'Avenir Next', 'Futura', 'Gill Sans', 'Helvetica Neue', 'DIN Condensed',
  'DIN Alternate', 'Impact', 'Didot', 'Bodoni 72', 'Baskerville', 'Georgia', 'Rockwell',
  'American Typewriter', 'SF Pro Display', 'Inter', 'Montserrat', 'Be Vietnam Pro', 'Menlo',
];
const list = names.length ? names : DEFAULT;

const b = await chromium.launch(); const p = await b.newPage();
await p.setContent('<canvas id=c width=1600 height=200></canvas>');
const rows = await p.evaluate(({ list, TEXT }) => {
  const g = document.getElementById('c').getContext('2d');
  return list.map((f) => {
    const res = {};
    for (const wt of [400, 800]) {
      g.font = `${wt} 60px "${f}", monospace`; const a = g.measureText(TEXT).width;
      g.font = `${wt} 60px monospace`; const m = g.measureText(TEXT).width;
      res[wt] = a !== m;
    }
    return { f, ok: res[400] || res[800], bold: res[800] };
  });
}, { list, TEXT });
await b.close();
for (const r of rows) console.log(`${r.ok ? 'OK    ' : 'THIẾU '} ${r.f}${r.ok && !r.bold ? '  (không thấy bản đậm 800)' : ''}`);
console.log(`=> ${rows.filter((r) => r.ok).length}/${rows.length} font hiển thị được. Chuỗi mẫu: "${TEXT}"`);
