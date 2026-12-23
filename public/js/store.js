import { WORDS, UNITS, SENTENCES, wordOf } from './course.js';
const DEF = { v: 1, t: 0, words: {}, units: {}, days: {}, best: {}, settings: { theme: 'auto', pinyin: 'show', speed: 1, perDay: 6 } };
export let S = structuredClone(DEF);
const merge = o => ({ ...structuredClone(DEF), ...o, settings: { ...DEF.settings, ...(o?.settings || {}) } });
export async function load() {
  let a = null, b = null;
  try { a = JSON.parse(localStorage.kaikou || 'null'); } catch {}
  try { b = await (await fetch('/api/progress')).json(); } catch {}
  S = merge((b?.t || 0) >= (a?.t || 0) ? b || a : a);
}
let timer;
const push = () => fetch('/api/progress', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(S), keepalive: true }).catch(() => {});
export function save() { S.t = Date.now(); try { localStorage.kaikou = JSON.stringify(S); } catch {} clearTimeout(timer); timer = setTimeout(push, 400); }
export function replace(o) { S = merge(o); save(); }
export const reset = () => replace({ settings: S.settings });

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return dayKey(d); };
export const today = () => (S.days[dayKey()] ||= { n: 0, steps: {} });
export function count(n = 1) { today().n += n; save(); }
export function markStep(s) { today().steps[s] = true; save(); }
export function streak() { let n = 0, i = S.days[dayKey()]?.n ? 0 : 1; while (S.days[addDays(-i)]?.n) { n++; i++; } return n; }

// Spaced review: right answers push a word further away, a miss brings it back today.
export function grade(h, ok) {
  const w = S.words[h] || { ivl: 0, reps: 0, miss: 0 };
  if (ok) { w.ivl = w.ivl < 1 ? 1 : w.ivl < 2 ? 3 : Math.min(180, Math.round(w.ivl * 2.2)); w.reps++; } else { w.ivl = 0; w.miss++; }
  w.due = addDays(w.ivl); S.words[h] = w; save();
}
export const learned = h => !!S.words[h];
export const known = () => WORDS.filter(w => learned(w.h));
export const due = () => { const k = dayKey(); return known().filter(w => S.words[w.h].due <= k).sort((a, b) => S.words[a.h].ivl - S.words[b.h].ivl); };
export const level = h => { const w = S.words[h]; return !w ? 0 : w.ivl < 1 ? 1 : w.ivl < 7 ? 2 : w.ivl < 21 ? 3 : 4; };
export const unitProgress = u => u.words.filter(w => learned(w.h)).length / u.words.length;
export const currentUnit = () => UNITS.find(u => unitProgress(u) < 1) || UNITS.at(-1);
// Takes a couple extra rather than leaving one or two words for a lonely last batch.
export const newWords = (u, n) => { const r = u.words.filter(w => !learned(w.h)); return r.length <= n + 2 ? r : r.slice(0, n); };
// Sentences made only of words you've met (plus any extra ones passed in)
export const sayable = (extra = []) => { const x = new Set(extra.map(w => w.h)); return SENTENCES.filter(s => s.toks.every(t => !t.word || learned(t.h) || x.has(t.h))); };
export const pool = (min = 14) => { const k = known(); for (const w of WORDS) { if (k.length >= min) break; if (!k.includes(w)) k.push(w); } return k; };
export function best(game, score) { const b = S.best[game] || 0; const rec = score > b; if (rec) S.best[game] = score; save(); return rec; }
