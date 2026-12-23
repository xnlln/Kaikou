// Listens to every clip with the local recogniser. usage: node tools/check-audio.mjs <part> <parts>   (needs ffmpeg)
import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import { mkdtempSync, readFileSync, rmSync } from 'fs'; import { tmpdir } from 'os'; import { join } from 'path'; import { pinyin } from 'pinyin-pro';
import { allAudio, TONE_SETS, audioKey, plain } from '../public/js/course.js'; import { contour, classify } from '../public/js/tone.js';
// Decodes many clips per ffmpeg call: starting ffmpeg once per clip is what makes this slow.
function decode(keys) {
  const dir = mkdtempSync(join(tmpdir(), 'kaikou-')), out = new Map();
  for (let i = 0; i < keys.length; i += 40) { const b = keys.slice(i, i + 40); execFileSync('ffmpeg', ['-v', 'error', ...b.flatMap(k => ['-i', `public/audio/${k}.mp3`]), ...b.flatMap((k, j) => ['-map', `${j}:a`, '-ac', '1', '-ar', '16000', '-f', 'f32le', join(dir, k)])]);
    for (const k of b) { const d = readFileSync(join(dir, k)); out.set(k, new Float32Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.length))); } }
  rmSync(dir, { recursive: true }); return out;
}
const [, , part, parts] = process.argv;
if (part === 'tones') {
  const all = decode(TONE_SETS.flatMap(s => s.slice(1).filter(Boolean).map(c => audioKey(c)))); let ok = 0, n = 0; for (const s of TONE_SETS) s.slice(1).forEach((c, i) => { if (!c) return; n++; const k = contour(all.get(audioKey(c)), 16000); const r = k && classify(k); if (r?.tone === i + 1) ok++; else console.log('tone', c, 'want', i + 1, 'got', r?.tone, k?.v.filter((_, j) => j % 5 === 0).map(x => x.toFixed(1)).join(' ')); });
  console.log(`tones ${ok}/${n}`);
} else {
  const s = createRequire(import.meta.url)('sherpa-onnx-node');
  const rec = new s.OfflineRecognizer({ featConfig: { sampleRate: 16000, featureDim: 80 }, modelConfig: { paraformer: { model: 'models/model.int8.onnx' }, tokens: 'models/tokens.txt', numThreads: 1, provider: 'cpu' } });
  const py = t => plain(pinyin(t.replace(/[^\u4e00-\u9fff〇]/g, ''), { toneType: 'none' })).replace(/ /g, '');
  const list = allAudio().filter((_, i) => i % parts == part), all = decode(list.map(a => a.key)); let ok = 0;
  for (const a of list) { const st = rec.createStream(); st.acceptWaveform({ samples: all.get(a.key), sampleRate: 16000 }); rec.decode(st); const got = rec.getResult(st).text; if (py(got) === py(a.text)) ok++; else console.log(a.text, '=>', got); }
  console.log(`part ${part}: ${ok}/${list.length}`);
}
