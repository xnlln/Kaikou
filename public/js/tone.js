// Pitch tracking and tone shape matching. Pure functions, so they can be tested without a browser.
export const SHAPES = {              // semitones around the middle of the voice, 0..1 in time
  1: [2.4, 2.5, 2.5, 2.5, 2.4],
  2: [-1.6, -1.9, -0.6, 1.6, 3.8],
  3: [-0.4, -3, -4.6, -4, -0.6],
  4: [4.2, 3.4, 0.8, -2.6, -5.4],
};
export const shapeAt = (tone, x) => { const s = SHAPES[tone], p = x * (s.length - 1), i = Math.min(s.length - 2, Math.floor(p)), f = p - i, a = s[i], b = s[i + 1], z = s[i - 1] ?? 2 * a - b, c = s[i + 2] ?? 2 * b - a; return .5 * (2 * a + (b - z) * f + (2 * z - 5 * a + 4 * b - c) * f * f + (3 * a - z - 3 * b + c) * f ** 3); };

export function pitchTrack(pcm, sr) {
  const step = Math.max(1, Math.round(sr / 16000)); let x = pcm, r = sr;
  if (step > 1) { r = sr / step; x = new Float32Array(Math.floor(pcm.length / step)); for (let i = 0; i < x.length; i++) { let a = 0; for (let j = 0; j < step; j++) a += pcm[i * step + j]; x[i] = a / step; } }
  const win = Math.round(r * 0.032), hop = Math.round(r * 0.01), lo = Math.floor(r / 500), hi = Math.floor(r / 70);
  let peak = 0; const out = [];
  for (let s = 0; s + win + hi < x.length; s += hop) { let e = 0; for (let i = s; i < s + win; i++) e += x[i] * x[i]; e = Math.sqrt(e / win); peak = Math.max(peak, e); out.push({ t: s / r, e, s }); }
  const gate = Math.max(0.004, peak * 0.09);
  for (const f of out) {
    f.f0 = 0; if (f.e < gate) continue;
    const d = new Float32Array(hi + 1); let sum = 0, best = 0;                       // YIN
    for (let L = 1; L <= hi; L++) { let a = 0; for (let i = 0; i < win; i++) { const v = x[f.s + i] - x[f.s + i + L]; a += v * v; } sum += a; d[L] = sum ? a * L / sum : 1; }
    for (let L = lo; L < hi; L++) if (d[L] < 0.18) { while (L + 1 < hi && d[L + 1] < d[L]) L++; best = L; break; }
    if (!best) { let m = 1; for (let L = lo; L < hi; L++) if (d[L] < m) { m = d[L]; best = L; } if (m > 0.35) best = 0; }
    if (best) { const a = d[best - 1], b = d[best], c = d[best + 1], q = a + c - 2 * b; f.f0 = r / (best + (q ? (a - c) / (2 * q) : 0)); }
  }
  return out;
}

const median = a => { const b = [...a].sort((x, y) => x - y); return b[b.length >> 1]; };
export function contour(pcm, sr, n = 32) {
  const tr = pitchTrack(pcm, sr); const runs = []; let cur = [], gap = 0;
  for (const f of tr) { if (f.f0) { cur.push(f); gap = 0; } else if (cur.length && ++gap > 9) { runs.push(cur); cur = []; gap = 0; } }
  if (cur.length) runs.push(cur);
  const run = runs.sort((a, b) => b.reduce((s, f) => s + f.e, 0) - a.reduce((s, f) => s + f.e, 0))[0];
  if (!run || run.length < 9) return null;
  const top = Math.max(...run.map(f => f.e)); while (run.length > 9 && run.at(-1).e < top * 0.22) run.pop();   // drop the fading tail
  const mid = median(run.map(f => f.f0));
  let pts = run.map(f => ({ t: f.t, v: 12 * Math.log2(f.f0 / mid) }));
  pts.forEach(p => { while (p.v > 9) p.v -= 12; while (p.v < -10) p.v += 12; });     // octave slips
  pts = pts.map((p, i) => ({ t: p.t, v: median(pts.slice(Math.max(0, i - 2), i + 3).map(q => q.v)) }));
  const cut = Math.floor(pts.length * 0.06); pts = pts.slice(cut, pts.length - cut);
  const t0 = pts[0].t, t1 = pts.at(-1).t, v = [];
  for (let i = 0; i < n; i++) { const t = t0 + (t1 - t0) * i / (n - 1); let k = pts.findIndex(p => p.t >= t); if (k <= 0) { v.push(pts[Math.max(0, k)].v); continue; } const a = pts[k - 1], b = pts[k]; v.push(a.v + (b.v - a.v) * ((t - a.t) / (b.t - a.t || 1))); }
  return { v, mid, dur: t1 - t0 };
}

const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
export function classify(c) {
  const n = c.v.length, m = avg(c.v), u = c.v.map(x => x - m); const dist = {};
  for (const t of [1, 2, 3, 4]) {
    const raw = u.map((_, i) => shapeAt(t, i / (n - 1))), rm = avg(raw), s = raw.map(x => x - rm);
    let best = 1e9; for (const k of t === 1 ? [1] : t >= 3 ? [0.35, 0.45, 0.6, 0.8, 1, 1.25, 1.6] : [0.6, 0.8, 1, 1.25, 1.6]) best = Math.min(best, Math.sqrt(avg(u.map((x, i) => (x - s[i] * k) ** 2))) / (0.7 + 0.3 * k));
    dist[t] = best;
  }
  const order = [1, 2, 3, 4].sort((a, b) => dist[a] - dist[b]);
  return { tone: order[0], dist, order };
}
// 0..100: how close the drawn line is to the target shape
export function score(c, target) { const r = classify(c); const base = Math.max(0, 100 - r.dist[target] * 17); return { ...r, score: Math.round(r.tone === target ? Math.max(62, base) : Math.min(55, base)) }; }
export function fitted(c, target) { const s = c.v.map((_, i) => shapeAt(target, i / (c.v.length - 1))); const o = avg(s) - avg(c.v); return c.v.map(x => x + o); }
