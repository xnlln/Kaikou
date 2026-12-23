// Compares what the recogniser heard with the target, by sound rather than by character.
import { pinyin } from 'pinyin-pro';
import { plain } from './course.js';
const deR = s => s.length > 2 && s.endsWith('r') ? s.slice(0, -1) : s;
const soft = s => s.replace(/^zh/, 'z').replace(/^ch/, 'c').replace(/^sh/, 's').replace(/ng$/, 'n').replace(/^l/, 'n').replace(/^r/, 'n');
export function heardSyl(text) { const han = [...text].filter(c => /\p{Script=Han}|〇/u.test(c)).join('').replace(/(?<!女|^)儿(?!子)/g, ''); return han ? pinyin(han, { toneType: 'none', type: 'array' }).map(s => plain(s)) : []; }
const sim = (a, b) => a === b || (a === 'shei' && b === 'shui') ? 1 : soft(a) === soft(b) ? 0.8 : 0;
export function match(toks, text) {
  const want = toks.flatMap((t, i) => t.syl.map(s => ({ s: deR(plain(s)), i }))), got = heardSyl(text), n = want.length, m = got.length;
  const D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + sim(want[i - 1].s, got[j - 1]));
  const hit = new Array(n).fill(0); for (let i = n, j = m; i && j;) { const s = sim(want[i - 1].s, got[j - 1]); if (s && Math.abs(D[i][j] - D[i - 1][j - 1] - s) < 1e-4) { hit[i - 1] = s; i--; j--; } else if (D[i - 1][j] >= D[i][j - 1]) i--; else j--; }
  const per = toks.map((_, i) => { const v = want.map((w, k) => w.i === i ? hit[k] : -1).filter(x => x >= 0); return v.some(x => !x) ? 'miss' : v.some(x => x < 1) ? 'near' : 'hit'; });
  const extra = Math.max(0, m - n) * 0.35, score = Math.max(0, (D[n][m] - extra) / n);
  return { score, per, ok: score >= 0.74, text };
}
