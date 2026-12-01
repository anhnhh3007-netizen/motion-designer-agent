#!/usr/bin/env node
// Cầu nối Remotion <-> Motion studio. Chạy từ thư mục gốc của video (~/Downloads/<tên-video>/).
//
//   node $R/rmx.mjs init <tên> [--w 1920 --h 1080 --fps 60 --dur 15 --bpm 120]
//        dựng project Remotion tối thiểu (KHÔNG có thiết kế nào), nối node_modules dùng chung, tạo out/<tên>/
//        và <tên>_music.mjs (nhạc tổng hợp bằng code, motion-audio)
//   node $R/rmx.mjs sync <tên> [--no-remap]
//        out/<tên>/{vo.json, transcript.json, beats.json} -> src/timing.gen.ts (+ cập nhật dur trong src/film.json)
//        có vo.json của vo_place.py: transcript.json tính theo giây của vo_goc.wav, mỗi từ được dời theo cụm chứa nó
//        (chunks[].src -> word_at) để khớp audio/vo.wav; --no-remap khi transcript.json đã tính trên vo.wav
//   node $R/rmx.mjs contact <tên> [--times a,b,c] [--step s] [--offset s] [--phone] [--out tên] [--cols n] [--tile px]
//        giống contact.mjs của studio: contact.png (mỗi phách) / strip.png (--times) / phone.png (--phone)
//        mọi sheet ghi vào out/<tên>/review/ (ảnh tạm ở review/frames/, bị xoá mỗi lần chụp)
//        --video <file.mp4>: lấy khung từ chính file đã render (bản nháp / bản cuối) thay vì render lại
//   node $R/rmx.mjs cues <tên>
//        src/cues.ts (mảng cue, giây) -> out/<tên>/cues_decl.json cho sfx.mjs
//   node $R/rmx.mjs render <tên> [--draft] [--no-audio] [--no-auto] [--music-vol 0.8] [--sfx-vol 1.0] [--vo-vol 1] [--lufs -13.5]
//        có audio/vo.wav: các mức âm chuyển nguyên cho mix_vo.mjs (mặc định của nó: nhạc 0.55, SFX 0.4)
//        remotion render --muted -> out/<tên>/silent.mp4 ; cues -> sfx.mjs ; trộn (mix_vo.mjs nếu có audio/vo.wav,
//        không thì nhạc + SFX về -14 LUFS) ; check.mjs ; rồi chuyển video vào out/<tên>/review/:
//        <tên>.mp4 (bản cuối) hoặc <tên>_nhap.mp4 (--draft, 30 fps) + silent.mp4
// Xem trước: `npx remotion studio --no-open` (chạy nền) -> URL cho người dùng kéo thanh thời gian ở điểm dừng khung chính.
//
// Biến môi trường: REMOTION_MODULES (mặc định ~/.motion-studio/remotion_lib/node_modules)
//                  REMOTION_DOCS    (mặc định ~/.motion-studio/remotion-docs)
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, rmSync, readdirSync, renameSync, copyFileSync, symlinkSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ffmpeg from 'ffmpeg-static';

const HERE = dirname(fileURLToPath(import.meta.url));
const S = resolve(HERE, '../../motion-studio/scripts');
const X = resolve(HERE, '../../sound-effects/scripts');
const MODULES = process.env.REMOTION_MODULES || join(homedir(), '.motion-studio/remotion_lib/node_modules');

const argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const flag = (k) => argv.includes('--' + k);
const [CMD, NAME] = argv;
const die = (m) => { console.error(m); process.exit(1); };
if (!CMD || !NAME) die('usage: node rmx.mjs <init|sync|contact|cues|render> <tên> [tuỳ chọn]  (xem đầu file)');
if (!/^[a-z0-9-]+$/.test(NAME)) die(`tên "${NAME}" chỉ được có chữ thường không dấu, số và "-"`);
const DIR = `out/${NAME}`;
const readJSON = (f) => JSON.parse(readFileSync(f, 'utf8'));
const film = () => { if (!existsSync('src/film.json')) die('không thấy src/film.json: chạy từ thư mục gốc của video, sau "rmx.mjs init"'); return readJSON('src/film.json'); };
const remotion = (args, o = {}) => {
  const r = spawnSync(process.execPath, [join(MODULES, '@remotion/cli/remotion-cli.js'), ...args], { stdio: o.quiet ? 'pipe' : 'inherit', encoding: 'utf8' });
  if (r.status !== 0) die(`remotion ${args[0]} lỗi${o.quiet ? ':\n' + (r.stderr || r.stdout).slice(-3000) : ''}`);
  return r;
};
const node = (script, args) => execFileSync(process.execPath, [script, ...args], { stdio: 'inherit' });

// ---------------------------------------------------------------- init
if (CMD === 'init') {
  if (!existsSync(join(MODULES, 'remotion'))) die(`THIẾU thư viện Remotion ở ${MODULES} (đặt REMOTION_MODULES=<đường dẫn node_modules>)`);
  if (existsSync('src/film.json')) die('đã có project ở đây (src/film.json) — không ghi đè');
  const w = +opt('w', 1920), h = +opt('h', 1080), fps = +opt('fps', 60), dur = +opt('dur', 15);
  for (const d of ['src', 'public', `${DIR}/assets`, `${DIR}/audio`, `${DIR}/docs`]) mkdirSync(d, { recursive: true });
  if (!existsSync('node_modules')) symlinkSync(MODULES, 'node_modules');
  for (const [l, t] of [['public/assets', `../${DIR}/assets`], ['public/audio', `../${DIR}/audio`]])
    if (!existsSync(l)) symlinkSync(t, l);
  if (!existsSync('package.json')) writeFileSync('package.json', JSON.stringify({ name: NAME, private: true, type: 'module' }, null, 2) + '\n');
  const tpl = resolve(HERE, '../assets');
  for (const f of ['tsconfig.json', 'remotion.config.ts', 'src/index.ts', 'src/Root.tsx', 'src/Video.tsx', 'src/time.ts', 'src/cues.ts'])
    if (!existsSync(f)) copyFileSync(join(tpl, f.replace('/', '__')), f);
  writeFileSync('src/film.json', JSON.stringify({ id: NAME, w, h, fps, dur }, null, 1) + '\n');
  // nhạc tổng hợp bằng code (motion-audio), cùng mẫu với new_video.mjs
  const music = `${NAME}_music.mjs`, bpm = +opt('bpm', 120);
  if (!existsSync(music)) {
    const synth = './' + relative(process.cwd(), join(S, 'synth.mjs'));
    writeFileSync(music, readFileSync(resolve(S, '../assets/music_template.mjs'), 'utf8').replaceAll('__NAME__', NAME)
      .replaceAll('__TITLE__', NAME).replaceAll('__DUR__', String(dur)).replaceAll('__BPM__', String(bpm)).replaceAll('__SYNTH__', synth));
  }
  writeFileSync('src/timing.gen.ts', '// sinh bởi rmx.mjs sync — không sửa tay\nexport const VO: Record<string, number> = {};\nexport const CHUNKS: { key: string; word_at: number; end: number }[] = [];\nexport const WORDS: { text: string; start: number; end: number }[] = [];\nexport const BEATS = { bpm: 0, beats: [] as number[], downbeats: [] as number[], hits: [] as number[] };\nexport const AUDIO: string[] = [];\n');
  console.log(`project Remotion: ${resolve('.')}\n  ${w}x${h} ${fps}fps ${dur}s  composition "${NAME}"   nhạc: ${music} (${bpm} BPM)\n  node_modules -> ${MODULES}\n  public/assets -> ${DIR}/assets, public/audio -> ${DIR}/audio`);
  process.exit(0);
}

// ---------------------------------------------------------------- sync
if (CMD === 'sync') {
  const F = film(); let VO = {}, CHUNKS = [], WORDS = [], BEATS = { bpm: 0, beats: [], downbeats: [], hits: [] }; const got = [];
  if (existsSync(`${DIR}/vo.json`)) { const v = readJSON(`${DIR}/vo.json`); VO = v.cues || {}; CHUNKS = v.chunks || []; got.push('vo.json'); }
  if (existsSync(`${DIR}/transcript.json`)) {
    const t = readJSON(`${DIR}/transcript.json`), arr = Array.isArray(t) ? t : (t.words || []);
    WORDS = arr.map((w) => ({ text: w.text ?? w.word, start: +(w.start ?? w.startMs / 1000), end: +(w.end ?? w.endMs / 1000) })).filter((w) => w.text && isFinite(w.start));
    got.push(`transcript.json (${WORDS.length} từ)`);
  }
  // giọng đã đặt bằng vo_place.py: dời từng từ từ giây của vo_goc.wav sang timeline của vo.wav
  const placed = CHUNKS.filter((c) => Array.isArray(c.src) && isFinite(c.word_at));
  if (WORDS.length && placed.length && !flag('no-remap')) {
    const shift = (t) => { let c = placed[0]; for (const x of placed) if (x.src[0] - 0.05 <= t) c = x; return c.word_at - c.src[0]; };
    WORDS = WORDS.map((w) => { const d = shift(w.start); return { text: w.text, start: +(w.start + d).toFixed(3), end: +(w.end + d).toFixed(3) }; });
    got[got.length - 1] += ', đã dời theo vo.json';
  }
  if (existsSync(`${DIR}/beats.json`)) { const b = readJSON(`${DIR}/beats.json`); BEATS = { bpm: b.bpm || 0, beats: b.beats || [], downbeats: b.downbeats || [], hits: b.hits || [] }; got.push('beats.json'); }
  const AUDIO = ['vo.wav', 'music.wav', 'sfx.wav'].filter((f) => existsSync(`${DIR}/audio/${f}`));
  if (AUDIO.length) got.push(`audio: ${AUDIO.join(', ')}`);
  // thời lượng: vo.json (giọng đã đặt) > độ dài audio/vo.wav (audio gốc của người dùng) > từ cuối + 1,5 s
  const wavDur = (f) => { const b = readFileSync(f); let o = 12, rate = 0;
    while (o + 8 <= b.length) { const id = b.toString('ascii', o, o + 4), n = b.readUInt32LE(o + 4);
      if (id === 'fmt ') rate = b.readUInt32LE(o + 16); if (id === 'data') return rate ? Math.min(n, b.length - o - 8) / rate : null; o += 8 + n + (n & 1); }
    return null; };
  const vw = `${DIR}/audio/vo.wav`, vd = !VO.end && existsSync(vw) ? wavDur(vw) : null;
  const end = VO.end ?? (vd ? Math.ceil(vd * 10) / 10 + 0.5 : (WORDS.length ? Math.ceil(WORDS.at(-1).end + 1.5) : null));
  if (end) { F.dur = end; writeFileSync('src/film.json', JSON.stringify(F, null, 1) + '\n'); }
  writeFileSync('src/timing.gen.ts', '// sinh bởi rmx.mjs sync — không sửa tay\n' +
    `export const VO: Record<string, number> = ${JSON.stringify(VO)};\n` +
    `export const CHUNKS: { key: string; word_at: number; end: number }[] = ${JSON.stringify(CHUNKS.map(({ key, word_at, end }) => ({ key, word_at, end })))};\n` +
    `export const WORDS: { text: string; start: number; end: number }[] = ${JSON.stringify(WORDS)};\n` +
    `export const BEATS = ${JSON.stringify(BEATS)};\n` +
    `export const AUDIO: string[] = ${JSON.stringify(AUDIO)};\n`);
  console.log(`src/timing.gen.ts <- ${got.join(', ') || '(chưa có file mốc nào)'}${end ? `   dur = ${end}s` : ''}`);
  process.exit(0);
}

// ---------------------------------------------------------------- cues
const exportCues = async () => {
  if (!existsSync('src/cues.ts')) return [];
  const esbuild = await import(pathToFileURL(join(MODULES, 'esbuild/lib/main.js')).href);
  const r = await esbuild.build({ entryPoints: ['src/cues.ts'], bundle: true, format: 'esm', platform: 'node', write: false, logLevel: 'silent' });
  const mod = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
  const cues = mod.CUES || mod.default || [];
  mkdirSync(DIR, { recursive: true });
  writeFileSync(`${DIR}/cues_decl.json`, JSON.stringify(cues, null, 1));
  return cues;
};
if (CMD === 'cues') { const c = await exportCues(); console.log(`${DIR}/cues_decl.json: ${c.length} cue`); process.exit(0); }

// ---------------------------------------------------------------- contact
if (CMD === 'contact') {
  const F = film(); const dur = F.dur;
  let times, name, cols = +opt('cols', 6); const tile = +opt('tile', flag('phone') ? 360 : 480);
  if (opt('times')) { times = opt('times').split(',').map(Number); name = 'strip'; cols = Math.min(cols, times.length); }
  else {
    let beat = 0.5; if (existsSync(`${DIR}/beats.json`)) { const b = readJSON(`${DIR}/beats.json`); if (b.bpm) beat = 60 / b.bpm; }
    const step = +opt('step', beat), off = +opt('offset', step / 2);
    times = []; for (let t = off; t < dur; t += step) times.push(+t.toFixed(3));
    name = flag('phone') ? 'phone' : 'contact';
  }
  name = opt('out', name).replace(/\.png$/, '');
  const last = Math.round(dur * F.fps) - 1;
  const frames = times.map((t) => Math.min(last, Math.max(0, Math.round(t * F.fps))));
  const uniq = [...new Set(frames)];
  const RV = `${DIR}/review`, FR = `${RV}/frames`; rmSync(FR, { recursive: true, force: true }); mkdirSync(FR, { recursive: true });
  if (opt('video')) {
    // từ chính file đã mã hoá (bản nháp / bản cuối): đúng thứ người xem sẽ thấy
    if (!existsSync(opt('video'))) die(`không thấy ${opt('video')}`);
    times.forEach((t, i) => execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(t), '-i', opt('video'), '-frames:v', '1', `${FR}/f${String(i).padStart(3, '0')}.png`]));
  } else {
    remotion(['render', F.id, FR, `--frames=${uniq.join(',')}`, '--image-format=png', `--scale=${flag('phone') ? (360 / F.w).toFixed(4) : 1}`, '--log=error'], { quiet: true });
    const files = readdirSync(FR).filter((f) => f.endsWith('.png'));
    const byFrame = new Map(files.map((f) => [+f.match(/(\d+)\.png$/)[1], f]));
    frames.forEach((fr, i) => { const src = byFrame.get(fr); if (!src) die(`thiếu ảnh khung ${fr}`); copyFileSync(`${FR}/${src}`, `${FR}/f${String(i).padStart(3, '0')}.png`); });
  }
  const rows = Math.ceil(times.length / cols);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', `${FR}/f%03d.png`, '-vf', `scale=${tile}:-1,tile=${cols}x${rows}:padding=6:color=white`, '-frames:v', '1', `${RV}/${name}.png`]);
  console.log(`${RV}/${name}.png  (${cols} cols, row-major)  t = ${times.join(' ')}`);
  process.exit(0);
}

// ---------------------------------------------------------------- render
if (CMD === 'render') {
  const F = film(); const draft = flag('draft'), fps = draft ? 30 : F.fps;
  mkdirSync(`${DIR}/audio`, { recursive: true });
  const SILENT = `${DIR}/silent.mp4`, FINAL = `${DIR}/${NAME}.mp4`, t0 = Date.now();
  remotion(['render', F.id, SILENT, '--muted', '--codec=h264', '--crf=16', '--pixel-format=yuv420p', `--props=${JSON.stringify({ fps })}`, '--log=warn']);
  console.log(`silent: ${SILENT}  (${fps} fps, ${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  if (flag('no-audio')) process.exit(0);

  const cues = await exportCues();
  const sfxArgs = [SILENT, '--name', NAME, '--out', DIR];
  if (cues.length) sfxArgs.push('--cues', `${DIR}/cues_decl.json`);
  if (existsSync(`${DIR}/beats.json`)) sfxArgs.push('--beats', `${DIR}/beats.json`);
  if (flag('no-auto')) sfxArgs.push('--no-auto');
  rmSync(`${DIR}/audio/sfx.wav`, { force: true }); // không trộn nhầm SFX cũ
  try { node(join(X, 'sfx.mjs'), sfxArgs); } catch { console.warn('sfx.mjs không tạo được audio/sfx.wav — trộn không có SFX'); }

  const MUSIC = `${DIR}/audio/music.wav`, SFX = `${DIR}/audio/sfx.wav`;
  if (existsSync(`${DIR}/audio/vo.wav`)) node(join(S, 'mix_vo.mjs'), [NAME, ...['vo-vol', 'music-vol', 'sfx-vol', 'lufs'].flatMap((k) => (opt(k) ? ['--' + k, opt(k)] : []))]);
  else {
    const tail = ['-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', FINAL];
    const ins = ['-i', SILENT], parts = [];
    if (existsSync(MUSIC)) { ins.push('-i', MUSIC); parts.push(`[${ins.length / 2 - 1}:a]volume=${opt('music-vol', '0.8')}[m]`); }
    if (existsSync(SFX)) { ins.push('-i', SFX); parts.push(`[${ins.length / 2 - 1}:a]volume=${opt('sfx-vol', '1.0')}[s]`); }
    if (!parts.length) { copyFileSync(SILENT, FINAL); console.log(`không có nhạc/SFX: ${FINAL} không tiếng`); }
    else {
      const lbl = parts.map((p) => p.match(/\[(\w)\]$/)[0]).join('');
      const fc = `${parts.join(';')};${lbl}amix=inputs=${parts.length}:duration=longest:normalize=0,loudnorm=I=-14:TP=-1:LRA=11[a]`;
      execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...ins, '-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-t', String(F.dur), ...tail]);
      node(join(S, 'check.mjs'), [FINAL]);
    }
  }
  // gọn folder: mọi video kết quả (nháp / cuối / không tiếng) nằm trong out/<tên>/review/
  const RV = `${DIR}/review`; mkdirSync(RV, { recursive: true });
  const OUTV = draft ? `${RV}/${NAME}_nhap.mp4` : `${RV}/${NAME}.mp4`;
  renameSync(FINAL, OUTV); renameSync(SILENT, `${RV}/silent.mp4`);
  console.log(`${draft ? 'bản nháp' : 'bản cuối'}: ${OUTV}   (không tiếng: ${RV}/silent.mp4)`);
  process.exit(0);
}

die(`lệnh lạ: ${CMD}`);
