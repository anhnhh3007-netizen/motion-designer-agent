// node mix_vo.mjs <tên> [--vo-vol 1.0] [--music-vol 0.55] [--sfx-vol 0.4] [--lufs -13.5]
// Video có voice over: chạy SAU render.mjs. Ghép out/<tên>/silent.mp4 + audio/vo.wav (từ vo_place.py)
// + audio/music.wav (tự hạ khi có giọng, sidechain) + audio/sfx.wav (nếu có) -> out/<tên>/<tên>.mp4 (ghi đè bản
// music+sfx mà render.mjs vừa tạo), stereo, chuẩn hoá độ to, đỉnh ≤ -1 dBFS, rồi chạy check.mjs.
// Chạy từ thư mục gốc của project.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import ffmpeg from 'ffmpeg-static';

const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const name = argv.find((x, i) => !x.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
if (!name) { console.error('usage: node mix_vo.mjs <tên> [--vo-vol 1] [--music-vol 0.55] [--sfx-vol 0.4]'); process.exit(1); }
const D = `out/${name}`, SILENT = `${D}/silent.mp4`, VO = `${D}/audio/vo.wav`, MUSIC = `${D}/audio/music.wav`, SFX = `${D}/audio/sfx.wav`, OUT = `${D}/${name}.mp4`;
for (const f of [SILENT, VO, MUSIC]) if (!existsSync(f)) { console.error(`thiếu ${f}`); process.exit(1); }
const hasSfx = existsSync(SFX);
const fc = [
  `[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=${opt('vo-vol', '1.0')},asplit=2[vo][key]`,
  `[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=${opt('music-vol', '0.55')}[m]`,
  `[m][key]sidechaincompress=threshold=0.02:ratio=8:attack=15:release=400[md]`,
  ...(hasSfx ? [`[3:a]aresample=48000,aformat=channel_layouts=stereo,volume=${opt('sfx-vol', '0.4')}[s]`] : []),
  `[vo][md]${hasSfx ? '[s]' : ''}amix=inputs=${hasSfx ? 3 : 2}:duration=longest:normalize=0,loudnorm=I=${opt('lufs', '-13.5')}:TP=-2:LRA=11,alimiter=limit=0.79:level=disabled[a]`,
].join(';');
execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', SILENT, '-i', VO, '-i', MUSIC, ...(hasSfx ? ['-i', SFX] : []), '-filter_complex', fc,
  '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', OUT], { stdio: 'inherit' });
console.log(`done: ${OUT}  (giọng + nhạc tự hạ${hasSfx ? ' + sfx' : ''})`);
execFileSync(process.execPath, [new URL('./check.mjs', import.meta.url).pathname, OUT], { stdio: 'inherit' });
