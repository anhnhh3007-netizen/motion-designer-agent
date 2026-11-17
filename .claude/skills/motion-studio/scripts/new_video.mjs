// node <skill>/scripts/new_video.mjs <tên> [--title "Tiêu đề"] [--dur 15] [--bpm 120]
// Chạy từ thư mục gốc của project. Tạo ./<tên>.html và ./<tên>_music.mjs từ các file mẫu của skill
// và tạo out/<tên>/. Không ghi đè file đã có. Đồng thời kiểm tra bộ công cụ đã cài đủ chưa.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { createRequire } from 'node:module';

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const name = argv.find((a, i) => !a.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
if (!name || !/^[a-z0-9][a-z0-9_-]*$/i.test(name)) { console.error('usage: node new_video.mjs <name> [--title T] [--dur 15] [--bpm 120]   (name: letters, digits, - _)'); process.exit(1); }
const title = opt('title', name.toUpperCase()), dur = Number(opt('dur', 15)), bpm = Number(opt('bpm', 120));

// kiểm tra bộ công cụ: thư viện phải tìm được từ thư mục gốc của project
const req = createRequire(resolve('package.json'));
const missing = ['playwright', 'ffmpeg-static'].filter((m) => { try { req.resolve(m); return false; } catch { return true; } });
if (missing.length) {
  console.error(`missing in this project: ${missing.join(', ')}\n  npm init -y && npm i -D playwright ffmpeg-static && npx playwright install chromium`);
  process.exit(1);
}

const assets = new URL('../assets/', import.meta.url).pathname;
const synth = './' + relative(process.cwd(), new URL('./synth.mjs', import.meta.url).pathname);
const html = `${name}.html`, music = `${name}_music.mjs`;
for (const f of [html, music]) if (existsSync(f)) { console.error(`${f} already exists -- pick another name or edit it directly`); process.exit(1); }
const fill = (s) => s.replaceAll('__NAME__', name).replaceAll('__TITLE__', title).replaceAll('__DUR__', String(dur))
  .replaceAll('__BPM__', String(bpm)).replaceAll('__SYNTH__', synth);
writeFileSync(html, fill(readFileSync(assets + 'template.html', 'utf8')));
writeFileSync(music, fill(readFileSync(assets + 'music_template.mjs', 'utf8')));
mkdirSync(`out/${name}`, { recursive: true });
console.log(`created ${html}, ${music}, out/${name}/   (${dur}s @ ${bpm} BPM, beat ${60 / bpm}s, bar ${240 / bpm}s)`);
