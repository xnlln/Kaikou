// Each day's batch of new words should unlock sentences to say. Prints batches that unlock fewer than 2.
import { UNITS, SENTENCES } from '../public/js/course.js';
const known = new Set(); let thin = 0;
for (const u of UNITS) for (let i = 0; i < u.words.length;) { const b = u.words.length - i <= 8 ? u.words.slice(i) : u.words.slice(i, i + 6); i += b.length; b.forEach(w => known.add(w.h)); const n = SENTENCES.filter(s => s.toks.every(t => !t.word || known.has(t.h)) && s.toks.some(t => b.some(w => w.h === t.h))); if (n.length < 2) { thin++; console.log(u.id, b.map(w => w.h).join(' '), '->', n.length); } }
console.log('thin batches', thin);
