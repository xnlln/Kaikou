import { UNITS as RAW, NAMES, RESCUE, TONE_SETS, HSK1, BONUS } from './course-data.js';
export { TONE_SETS, HSK1 };

const MARKS = { ā:1,á:2,ǎ:3,à:4,ē:1,é:2,ě:3,è:4,ī:1,í:2,ǐ:3,ì:4,ō:1,ó:2,ǒ:3,ò:4,ū:1,ú:2,ǔ:3,ù:4,ǖ:1,ǘ:2,ǚ:3,ǜ:4 };
export const toneOf = s => { for (const c of s.toLowerCase()) if (MARKS[c]) return MARKS[c]; return 5; };
export const plain = s => s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC').replace(/ü/g, 'v').toLowerCase();

const LETTERS = 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ';
const isV = c => 'aeiouü'.includes(c) || LETTERS.includes(c);
// Split a pinyin word into syllables, one per hanzi (r at the end stays with the syllable: nǎr).
const FINALS = ['iang','iong','uang','ang','eng','ing','ong','ian','iao','uan','uai','ai','ei','ui','ao','ou','iu','ie','ve','ue','er','an','en','in','un','vn','ia','ua','uo','a','o','e','i','u','v'];
const INIT = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?/;
export function syllables(py) {
  const out = [];
  for (const part of py.split(/[\s'’]+/)) {
    let i = 0; const p = plain(part);
    while (i < p.length) {
      const ini = p.slice(i).match(INIT)[0]; const rest = p.slice(i + ini.length);
      const cands = FINALS.filter(f => rest.startsWith(f));
      // longest final such that what follows is empty or starts a valid syllable (consonant first)
      const fin = cands.find(f => { const a = rest.slice(f.length); return !a || a === 'r' || !isV(a[0]) ; });
      if (!fin) { out.push(part.slice(i)); break; }
      let len = ini.length + fin.length;
      if (rest.slice(fin.length) === 'r') len++;
      out.push(part.slice(i, i + len)); i += len;
    }
  }
  return out;
}

const lex = new Map();       // hanzi -> {h, p, m, unit}
export const WORDS = [];
const parseWords = (txt, unit, taught) => (txt || '').split('\n').filter(Boolean).map(l => {
  const [h, p, m] = l.split('|');
  if (lex.has(h) && !taught) return lex.get(h);
  const w = { h, p, m, unit, id: h, syl: syllables(p), taught };
  if (!lex.has(h) || taught) lex.set(h, w);
  if (taught) WORDS.push(w);
  return w;
});

const DIGIT = '零〇一二三四五六七八九十百';
const DP = { 零:'líng',〇:'líng',一:'yī',二:'èr',三:'sān',四:'sì',五:'wǔ',六:'liù',七:'qī',八:'bā',九:'jiǔ',十:'shí',百:'bǎi' };
const EXTRA = { 汉字: ['Hànzì', 'Chinese character'] };
export const PUNCT = /[，。？！、—,.?!…]/g;

function token(raw) {
  const h = raw.replace(PUNCT, ''); const after = raw.slice(raw.indexOf(h) + h.length);
  if (!h) return { h: raw, p: '', m: '', syl: [], punct: true, after: '' };
  let w = lex.get(h);
  if (!w && [...h].every(c => DIGIT.includes(c))) w = { h, p: [...h].map(c => DP[c]).join(' '), m: 'number', syl: [...h].map(c => DP[c]) };
  if (!w && EXTRA[h]) w = { h, p: EXTRA[h][0], m: EXTRA[h][1], syl: syllables(EXTRA[h][0]) };
  return w ? { h, p: w.p, m: w.m, syl: w.syl, after, word: w.taught ? w : null } : { h, p: '??', m: '??', syl: ['??'], after, missing: true };
}
function parseLine(l) {
  const [zh, en] = l.split('|');
  const toks = zh.split(' ').flatMap(r => {           // "好，谢谢。" -> two tokens
    const parts = r.match(/[^，。？！、—]+[，。？！、—]*|[，。？！、—]+/g) || [r]; return parts;
  }).map(token);
  // tone changes for 不 and 一, written the way they are spoken
  toks.forEach((t, i) => {
    const n = toks[i + 1]; if (!n || !n.syl.length || t.after) return;
    const nt = toneOf(n.syl[0]);
    if (t.h === '不' && nt === 4) { t.p = 'bú'; t.syl = ['bú']; }
    if (t.h === '一' && !['月', '号', '点'].includes(n.h)) { const p = nt === 4 ? 'yí' : 'yì'; t.p = p; t.syl = [p]; }
  });
  return { zh: toks.map(t => t.h + (t.after || '')).join(''), en, toks: toks.filter(t => !t.punct) , id: zh.replace(/ /g, '') };
}

parseWords(NAMES, null, false);
for (const u of RAW) parseWords(u.words, u.id, true);
for (const u of RAW) { parseWords(u.extra, u.id, false); parseWords(u.extra2, u.id, false); }

export const UNITS = RAW.map((u, i) => {
  const unit = { ...u, n: i + 1, words: WORDS.filter(w => w.unit === u.id) };
  unit.sentences = u.sentences.split('\n').map(l => ({ ...parseLine(l), unit: u.id, n: i + 1 }));
  unit.talk = { ...u.talk, id: u.id, unit: u.id, lines: u.talk.lines.split('\n').map((l, k) => ({ ...parseLine(l), who: k % 2 ? 'B' : 'A' })) };
  return unit;
});
export const RESCUE_LINES = RESCUE.split('\n').map(parseLine);
BONUS.split('\n').forEach(l => { const [u, zh, en] = l.split('|'); const unit = UNITS.find(x => x.id === u); unit.sentences.push({ ...parseLine(zh + '|' + en), unit: u, n: unit.n, bonus: true }); });
export const SENTENCES = UNITS.flatMap(u => u.sentences);
export const unitOf = id => UNITS.find(u => u.id === id);
export const wordOf = h => lex.get(h);
export const exampleFor = w => {
  const has = s => s.toks.some(t => t.h === w.h);
  const own = SENTENCES.filter(s => s.unit === w.unit && has(s));
  return own.sort((a, b) => a.toks.length - b.toks.length)[0] || SENTENCES.find(has) || UNITS.flatMap(u => u.talk.lines).find(has) || null;
};

const N = '零一二三四五六七八九';
export function numZh(n) {
  if (n < 10) return N[n];
  if (n < 20) return '十' + (n % 10 ? N[n % 10] : '');
  if (n < 100) return N[Math.floor(n / 10)] + '十' + (n % 10 ? N[n % 10] : '');
  const h = Math.floor(n / 100), r = n % 100;
  return (h === 2 ? '两' : N[h]) + '百' + (!r ? '' : r < 10 ? '零' + N[r] : r < 20 ? '一' + numZh(r) : numZh(r));
}
const priceZh = v => { const y = Math.floor(v), j = Math.round((v - y) * 10); return (y === 2 ? '两' : numZh(y)) + '块' + (j ? N[j] : ''); };
const timeZh = (h, m) => (h === 2 ? '两' : numZh(h)) + '点' + (m === 0 ? '' : m === 30 ? '半' : (m < 10 ? '零' + N[m] : numZh(m)) + '分');
export const NUMBERS = {
  price: [2, 5, 8, 10, 12, 15, 18, 20, 23, 26, 35, 39, 42, 48, 50, 57, 64, 66, 75, 88, 99, 100, 105, 120, 150, 168, 199, 200, 250, 299, 380, 520, 666, 999, 3.5, 6.5, 12.5, 25.8, 39.9, 9.9]
    .map(v => ({ ask: String(v), show: '¥' + v, zh: priceZh(v) })),
  time: [[1,0],[2,0],[2,30],[3,15],[4,0],[5,30],[6,10],[6,45],[7,0],[7,30],[8,5],[8,20],[9,0],[9,40],[10,30],[10,50],[11,15],[12,0],[12,30],[2,20]]
    .map(([h, m]) => ({ ask: `${h}:${String(m).padStart(2, '0')}`, show: `${h}:${String(m).padStart(2, '0')}`, zh: timeZh(h, m) })),
};

// Audio: every clip is keyed by voice + text. f = main female voice, m = partner voice.
export function audioKey(text, voice = 'f') {
  let h1 = 0x811c9dc5, h2 = 0x1b873593;
  for (const c of voice + '|' + text) { const k = c.codePointAt(0); h1 = Math.imul(h1 ^ k, 0x01000193) >>> 0; h2 = Math.imul(h2 ^ k, 0x5bd1e995) >>> 0; h2 = (h2 ^ (h2 >>> 13)) >>> 0; }
  return h1.toString(36) + h2.toString(36);
}
// A single character with two readings is recorded from a same-sounding one.
const SAY = { 只: '知', 喂: '围' };
export function allAudio() {
  const m = new Map(); const add = (t, v = 'f') => t && m.set(audioKey(t, v), { key: audioKey(t, v), text: SAY[t] || t, voice: v });
  WORDS.forEach(w => add(w.h)); SENTENCES.forEach(s => add(s.zh)); RESCUE_LINES.forEach(s => add(s.zh));
  UNITS.forEach(u => u.talk.lines.forEach(l => add(l.zh, l.who === 'A' ? 'm' : 'f')));
  TONE_SETS.forEach(s => s.slice(1).forEach(c => add(c)));
  [...NUMBERS.price, ...NUMBERS.time].forEach(n => add(n.zh));
  return [...m.values()];
}
