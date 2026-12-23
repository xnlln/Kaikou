// Downloads the speech model (78 MB, once) from the official sherpa-onnx release into models/.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const NAME = 'sherpa-onnx-paraformer-zh-small-2024-03-09', URL_ = `https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/${NAME}.tar.bz2`;
const OUT = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'models'), FILES = ['tokens.txt', 'model.int8.onnx'];
if (FILES.every(f => fs.existsSync(path.join(OUT, f)))) process.exit(0);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kaikou-model-'));
try {
  console.log('Downloading the speech model (78 MB, only once)...');
  const r = await fetch(URL_); if (!r.ok) throw new Error('download failed: ' + r.status);
  fs.writeFileSync(path.join(tmp, 'm.tar.bz2'), Buffer.from(await r.arrayBuffer()));
  const tar = process.platform === 'win32' ? path.join(process.env.SystemRoot, 'System32', 'tar.exe') : 'tar';   // Windows' own tar reads C:\ paths and bz2
  execFileSync(tar, ['-xjf', 'm.tar.bz2'], { cwd: tmp });
  fs.mkdirSync(OUT, { recursive: true }); for (const f of FILES) fs.copyFileSync(path.join(tmp, NAME, f), path.join(OUT, f));
  console.log('Speech model ready.');
} catch (e) { console.log('Could not get the speech model:', e.message, '\nThe app still works, but it can’t check your speaking. Run "npm run model" to try again.'); }
finally { fs.rmSync(tmp, { recursive: true, force: true }); }
