// node check.mjs <video.mp4|audio.wav>  -> thời lượng, các luồng, độ to tích hợp, đỉnh âm thật.
// Cảnh báo: âm thanh câm (-inf / dưới -40 LUFS), độ to lệch mục tiêu -14 LUFS quá 1 LU.
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const file = process.argv[2];
if (!file) { console.error('usage: node check.mjs <file>'); process.exit(1); }
const info = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' }).stderr;
const dur = (info.match(/Duration: ([\d:.]+)/) || [])[1];
const streams = info.split('\n').filter((l) => /Stream #/.test(l)).map((l) => l.trim().replace(/^Stream #\S+\s*/, ''));
console.log(`file:     ${file}\nduration: ${dur}`);
streams.forEach((s) => console.log(`stream:   ${s.slice(0, 110)}`));
if (streams.some((s) => s.includes('Audio'))) {
  const out = spawnSync(ffmpeg, ['-hide_banner', '-i', file, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const I = parseFloat((out.match(/I:\s+(-?[\d.inf]+) LUFS/g) || []).pop()?.match(/(-?[\d.]+|-inf)/)[0]);
  const TP = parseFloat((out.match(/Peak:\s+(-?[\d.]+|-inf) dBFS/g) || []).pop()?.match(/(-?[\d.]+|-inf)/)[0]);
  console.log(`loudness: ${I} LUFS (target -14)   true peak: ${TP} dBFS`);
  if (!Number.isFinite(I) || I < -40) { console.log('PROBLEM: audio is silent or nearly silent'); process.exitCode = 2; }
  else if (Math.abs(I + 14) > 1 && file.endsWith('.mp4')) console.log('NOTE: loudness is more than 1 LU off -14 LUFS');
} else console.log('audio:    none');
