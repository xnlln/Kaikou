// Checks the course: every token has pinyin, pinyin agrees with a dictionary, HSK 1 is fully covered, words come before they're used.
import { UNITS, WORDS, HSK1, SENTENCES, RESCUE_LINES, plain, allAudio, wordOf, exampleFor, toneOf } from '../public/js/course.js';
import { pinyin } from 'pinyin-pro';
let bad = 0; const say = (...a) => { bad++; console.log(...a); };
const lines = [...SENTENCES, ...RESCUE_LINES, ...UNITS.flatMap(u => u.talk.lines)];
for (const s of lines) for (const t of s.toks) {
  if (t.missing) say('NO PINYIN', t.h, 'in', s.zh);
  const chars = [...t.h].filter((c, i, a) => !(c === '儿' && i === a.length - 1 && i > 0 && /r$/.test(t.p) && !/ér$/.test(t.p)));
  if (t.syl.length !== chars.length) say('SYLLABLES', t.h, t.syl);
}
const seen = new Set();
for (const w of WORDS) {
  if (seen.has(w.h)) say('DUPLICATE', w.h); seen.add(w.h);
  const mine = w.syl.join(' ').toLowerCase(); let ref = pinyin(w.h, { toneSandhi: false }).toLowerCase();
  const norm = s => s.replace(/ (er|r)$/, 'r').replace(/ér$/, 'r');
  const a = mine.split(' '), b = norm(ref).split(' ');
  const diff = plain(a.join(' ')) !== plain(b.join(' ')) || a.some((x, i) => b[i] && toneOf(x) !== toneOf(b[i]) && toneOf(x) !== 5 && toneOf(b[i]) !== 5);
  if (diff) console.log('  review', w.h, '| mine:', mine, '| dictionary:', ref);
  if (!exampleFor(w)) console.log('  no example', w.h);
}
const miss = HSK1.filter(h => !seen.has(h)); if (miss.length) say('HSK1 MISSING', miss.join(' '));
UNITS.forEach((u, i) => { const ok = new Set(UNITS.slice(0, i + 1).flatMap(x => x.words.map(w => w.h)));
  for (const s of [...u.sentences, ...u.talk.lines]) for (const t of s.toks) if (t.word && !ok.has(t.h)) console.log('  early', u.id, t.h, 'in', s.zh); });
console.log(`HSK1 list ${HSK1.length}, words ${WORDS.length}, lines ${lines.length}, audio ${allAudio().length}, problems ${bad}`);
process.exit(bad ? 1 : 0);
