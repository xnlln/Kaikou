// Kaikou: a small local server. Serves the app, saves progress to data/progress.json, and turns speech into text on this PC.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const ROOT = path.dirname(fileURLToPath(import.meta.url)), PUB = path.join(ROOT, 'public'), DATA = path.join(ROOT, 'data'), SAVE = path.join(DATA, 'progress.json');
const PORT = Number(process.env.PORT) || 5178;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.mp3': 'audio/mpeg', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const VENDOR = { '/vendor/hanzi-writer.js': 'node_modules/hanzi-writer/dist/index.esm.js' };

let rec = null, recError = null;
function loadRecogniser() {
  try {
    const s = createRequire(import.meta.url)('sherpa-onnx-node');
    rec = new s.OfflineRecognizer({ featConfig: { sampleRate: 16000, featureDim: 80 }, modelConfig: { paraformer: { model: path.join(ROOT, 'models/model.int8.onnx') }, tokens: path.join(ROOT, 'models/tokens.txt'), numThreads: 2, provider: 'cpu' } });
    console.log('Speech recognition ready.');
  } catch (e) { recError = String(e.message || e); console.log('Speech recognition is off:', recError); }
}
const body = (req, max) => new Promise((ok, no) => { const b = []; let n = 0; req.on('data', c => { n += c.length; if (n > max) { no(new Error('too large')); req.destroy(); } else b.push(c); }); req.on('end', () => ok(Buffer.concat(b))); req.on('error', no); });
const json = (res, code, v) => { res.writeHead(code, { 'content-type': 'application/json', 'cache-control': 'no-store' }); res.end(JSON.stringify(v)); };
const file = (res, f, cache) => fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end('Not found'); } res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': cache ? 'max-age=604800' : 'no-cache' }); res.end(d); });

http.createServer(async (req, res) => {
  try {
    if (!/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.host || '')) { res.writeHead(403); return res.end(); }
    const origin = req.headers.origin; if (origin && !/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) { res.writeHead(403); return res.end(); }
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/api/progress') {
      if (req.method === 'GET') return fs.readFile(SAVE, 'utf8', (e, d) => { let v = null; try { v = e ? null : JSON.parse(d); } catch {} json(res, 200, v); });
      if (req.method === 'PUT') { const v = JSON.parse((await body(req, 5e6)).toString()); fs.mkdirSync(DATA, { recursive: true }); fs.writeFileSync(SAVE + '.tmp', JSON.stringify(v)); fs.renameSync(SAVE + '.tmp', SAVE); return json(res, 200, { ok: true }); }
    }
    if (p === '/api/listen') {
      if (req.method === 'GET') return json(res, 200, { ready: !!rec, error: recError });
      const b = await body(req, 16000 * 4 * 30); if (!rec) return json(res, 503, { error: recError || 'loading' });
      const samples = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + (b.length & ~3))); const st = rec.createStream();
      st.acceptWaveform({ samples, sampleRate: 16000 }); rec.decode(st); return json(res, 200, { text: rec.getResult(st).text });
    }
    if (VENDOR[p]) return file(res, path.join(ROOT, VENDOR[p]), true);
    if (p.startsWith('/vendor/pinyin-pro/')) { const base = path.join(ROOT, 'node_modules/pinyin-pro/dist/esm'), f = path.normalize(path.join(base, p.slice(19))); if (!f.startsWith(base + path.sep)) { res.writeHead(403); return res.end(); } return file(res, f, true); }
    if (p.startsWith('/strokes/')) { const c = p.slice(9).replace(/\.json$/, ''); if ([...c].length !== 1 || !/^\p{Script=Han}$/u.test(c)) { res.writeHead(404); return res.end(); } return file(res, path.join(ROOT, 'node_modules/hanzi-writer-data', c + '.json'), true); }
    const f = path.normalize(path.join(PUB, p === '/' ? 'index.html' : p)); if (!f.startsWith(PUB + path.sep)) { res.writeHead(403); return res.end(); }
    file(res, f, p.startsWith('/audio/'));
  } catch (e) { if (!res.headersSent) json(res, 400, { error: String(e.message || e) }); }
}).on('error', e => { console.log(e.code === 'EADDRINUSE' ? `Kaikou is already running at http://localhost:${PORT}` : e.message); process.exit(e.code === 'EADDRINUSE' ? 0 : 1); })
  .listen(PORT, '127.0.0.1', () => { console.log(`Kaikou is running: http://localhost:${PORT}\nKeep this window open while you learn. Close it to stop.`); setTimeout(loadRecogniser, 50); });
