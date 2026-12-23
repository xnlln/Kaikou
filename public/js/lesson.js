import { WORDS, SENTENCES, exampleFor, toneOf, plain, unitOf } from './course.js'; import * as st from './store.js'; import { say, blip, preload } from './audio.js';
import { h, zh, py, pyWord, btn, icon, focus, listenPair, playBtn, shuffle, sample, contourSvg, speakTask, optionKeys } from './ui.js';
const VOW = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
export function withTone(syl, tone) { const p = plain(syl).replace(/v/g, 'ü'); if (tone === 5) return p; let i = p.search(/[ae]/); if (i < 0) i = p.indexOf('ou'); if (i < 0) for (let k = p.length - 1; k >= 0; k--) if (VOW[p[k]]) { i = k; break; } return p.slice(0, i) + VOW[p[i]][tone - 1] + p.slice(i + 1); }
function toneOptions(w) { const right = w.syl.join(' ').toLowerCase(), set = new Set([right]); let g = 0; while (set.size < 4 && g++ < 200) { const s = w.syl.map(x => x.toLowerCase()); const idx = s.map((x, i) => i).filter(i => toneOf(s[i]) !== 5); if (!idx.length) return null; const k = idx[Math.floor(Math.random() * idx.length)]; s[k] = withTone(s[k], 1 + Math.floor(Math.random() * 4)); if (idx.length > 1 && Math.random() < .4) { const j = idx[Math.floor(Math.random() * idx.length)]; s[j] = withTone(s[j], 1 + Math.floor(Math.random() * 4)); } set.add(s.join(' ')); } return shuffle([...set]).map(x => ({ syl: x.split(' '), ok: x === right })); }
export function distract(w, n = 3) { const near = shuffle(WORDS.filter(x => x.h !== w.h && x.m !== w.m && !(x.unit === w.unit && x.m.split(';')[0] === w.m.split(';')[0]))); const a = near.filter(x => x.unit === w.unit || st.learned(x.h)); return [...new Set([...a, ...near])].slice(0, n); }

function choices(it, x, opts, draw, two) {
  const f = x.f, bs = opts.map((o, i) => h('button.opt', { onclick: () => { bs.forEach((b, j) => { b.disabled = true; if (opts[j].ok) b.classList.add('right'); }); if (!o.ok) bs[i].classList.add('wrong'); x.answer(o.ok); } }, draw(o), h('kbd', i + 1)));
  optionKeys(f, bs, e => { if (e.key === ' ') { e.preventDefault(); it.w && say(it.w.h); } }); return h('div.opts', { class: two ? 'two' : '' }, bs);
}
const wordAnswer = w => h('div', { style: 'display:flex;gap:12px;align-items:center' }, playBtn(w.h), h('div', h('div', h('span', { class: 'han', style: 'font-size:22px' }, w.h, ' '), pyWord(w)), h('div.small', w.m)));

const EX = {
  card(it, x) { const { w } = it, ex = exampleFor(w); it.nograde = true;
    x.f.body.append(h('div.mid', h('div.bigword', h('div.contours', w.syl.map(y => contourSvg(toneOf(y), 48, 30, 4))), h('div.hz', { lang: 'zh-CN' }, w.h), h('div.py', pyWord(w)), h('div.en', w.m)), listenPair(w.h), ex && h('div.ex', h('div.body', zh(ex, { size: 20, pinyin: 'show' }), h('div.small.dim', ex.en)), playBtn(ex.zh))));
    x.f.foot.append(h('p', { class: 'lead', style: 'text-align:center;margin-bottom:12px' }, 'Say it out loud twice before you go on.'), btn('Next', x.next, 'wide')); x.f.keys = e => { if (e.key === 'Enter') x.next(); if (e.key === ' ') { e.preventDefault(); say(w.h); } }; setTimeout(() => x.f.alive && say(w.h), 250); },
  listen(it, x) { const { w } = it; const o = shuffle([{ w, ok: true }, ...distract(w).map(w => ({ w }))]); x.f.body.append(h('div.mid', h('p.ask', 'What did you hear?'), listenPair(w.h), choices(it, x, o, k => h('span', k.w.m)))); x.show = () => wordAnswer(w); setTimeout(() => x.f.alive && say(w.h), 250); },
  read(it, x) { const { w } = it; const o = shuffle([{ w, ok: true }, ...distract(w).map(w => ({ w }))]); x.f.body.append(h('div.mid', h('p.ask', 'What does this mean?'), h('div.bigword', h('div.hz', { lang: 'zh-CN' }, w.h)), choices(it, x, o, k => h('span', k.w.m)))); x.show = () => { say(w.h); return wordAnswer(w); }; },
  pick(it, x) { const { w } = it; const o = shuffle([{ w, ok: true }, ...distract(w).map(w => ({ w }))]); x.f.body.append(h('div.mid', h('p.lead', 'Pick the Chinese for'), h('p.ask', w.m), choices(it, x, o, k => h('span', h('span.hz', k.w.h), h('span', { class: 'small', style: 'display:block' }, pyWord(k.w))), true))); x.show = () => { say(w.h); return wordAnswer(w); }; },
  tone(it, x) { const { w } = it, o = toneOptions(w); if (!o || o.length < 4) return EX.pick(it, x); x.f.body.append(h('div.mid', h('p.ask', 'Which tones do you hear?'), h('div.bigword', h('div.hz', { lang: 'zh-CN', style: 'font-size:72px' }, w.h), h('div.en', w.m)), listenPair(w.h), choices(it, x, o, k => h('span', { style: 'display:flex;gap:12px;align-items:center' }, h('span.contours', k.syl.map(y => contourSvg(toneOf(y), 26, 18, 3))), h('b', k.syl.map(y => h('span.t' + toneOf(y), y)))), true))); x.show = () => wordAnswer(w); setTimeout(() => x.f.alive && say(w.h), 250); },
  build(it, x) { const { s } = it; x.f.body.append(h('div.mid', h('div', h('p.lead', 'Build the sentence'), h('p.ask', s.en)), builder(s, x.f, ok => x.answer(ok)))); x.show = () => { say(s.zh); return h('div', { style: 'display:flex;gap:12px;align-items:center' }, playBtn(s.zh), zh(s, { size: 21, pinyin: 'show' })); }; },
  say(it, x) { const { s } = it; let shown = !it.recall; const hold = h('div');
    const draw = () => hold.replaceChildren(shown ? h('div', { style: 'display:grid;gap:14px' }, zh(s, { size: 30 }), h('div', { style: 'display:flex;gap:10px' }, playBtn(s.zh), playBtn(s.zh, { rate: .65, label: 'Play slowly' }))) : h('button.btn.gray.sm', { onclick: () => { shown = true; it.peek = true; draw(); say(s.zh); } }, icon('eye', 20), 'Show me the Chinese')); draw();
    const t = speakTask({ line: s, f: x.f, onPass: (m, r, n) => x.answer(true, m.self ? 'Good' : n === 1 && !it.peek ? 'Clear. I understood every word.' : 'Got it'), onSkip: () => { it.skip = true; x.next(); } });
    x.f.body.append(h('div.mid', h('div', h('p.lead', it.recall ? 'Say this in Chinese' : 'Listen, then say it'), h('p.ask', s.en)), hold, t.el)); x.show = () => h('div', { style: 'display:flex;gap:12px;align-items:center' }, playBtn(s.zh), zh(s, { size: 21, pinyin: 'show' }));
    x.f.keys = e => { if (e.key === ' ') { e.preventDefault(); t.mic.go(); } }; if (!it.recall) setTimeout(() => x.f.alive && say(s.zh), 250); },
};
export function builder(s, f, done) {
  const slot = h('div.slot', { 'aria-label': 'Your sentence' }), bank = h('div.tiles'); const chosen = []; const need = s.toks.length;
  const extra = need < 7 ? sample(WORDS.filter(w => st.learned(w.h) && !s.toks.some(t => t.h === w.h)), 2) : []; let over = false;
  const face = t => [h('span.py', t.syl.join('')), h('span.hz', t.h)];
  const mk = shuffle([...s.toks, ...extra]).map(t => { const b = h('button.tile', { onclick: () => { if (over) return; b.disabled = true; say(t.h); const c = h('button.tile', { onclick: () => { if (over) return; c.remove(); chosen.splice(chosen.findIndex(q => q.c === c), 1); b.disabled = false; chk.disabled = true; } }, face(t)); chosen.push({ t, c }); slot.append(c); chk.disabled = chosen.length < need; } }, face(t)); return b; }); bank.append(...mk);
  const go = () => { if (over || chosen.length < need) return; over = true; chk.remove(); done(chosen.map(c => c.t.h).join('') === s.toks.map(t => t.h).join('')); }; const chk = btn('Check', go, 'wide'); chk.disabled = true; f.keys = e => { if (e.key === 'Enter') go(); }; return h('div', { style: 'display:grid;gap:20px' }, slot, bank, chk);
}

export function runSession({ title, items, step, onEnd, newOnes = [] }) {
  const first = new Map(); let i = 0, right = 0, asked = 0, ended = false; const total = items.length;
  const commit = () => { if (ended) return; ended = true; const isNew = new Set(newOnes.map(w => w.h)); const dueNow = new Set(st.due().map(w => w.h)); for (const [k, ok] of first) if (isNew.has(k)) st.grade(k, true); else if (!st.learned(k) || dueNow.has(k) || !ok) st.grade(k, ok); };
  const f = focus({ title, onClose: () => { commit(); onEnd?.(); } }); f.enterFirst = true;
  const x = { f, next() { if (!f.alive) return; f.body.replaceChildren(); f.foot.replaceChildren(); f.keys = null; f.body.scrollTop = 0; if (i >= items.length) return finish(); f.progress(i / items.length); x.it = items[i++]; x.show = null; for (const n of [items[i]]) n && preload(n.w ? n.w.h : n.s.zh); EX[x.it.t](x.it, x); },
    answer(ok, msg) { const it = x.it; asked++; if (it.t !== 'say') blip(ok); if (ok) right++; if (it.w && !it.retry) first.set(it.w.h, (first.get(it.w.h) ?? true) && ok); st.count(1);
      if (!ok && (it.retry || 0) < 2) items.push({ ...it, retry: (it.retry || 0) + 1 });
      const go = btn('Continue', x.next, ok ? 'wide' : 'wide no'); f.foot.replaceChildren(h('div.fb', { class: ok ? 'ok' : 'no', 'aria-live': 'polite' }, h('b', msg || (ok ? 'Right' : 'Not quite')), x.show?.(), go)); f.body.scrollTop = f.body.scrollHeight; f.keys = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); x.next(); } }; } };
  function finish() { f.progress(1); commit(); if (step) st.markStep(step); st.count(1); blip(true); const pct = asked ? Math.round(right / asked * 100) : 100;
    f.body.append(h('div.mid', h('div.result', h('p.lead', title), h('div.score.num', pct + '%'), h('p.dim', asked ? `${right} of ${asked} right` : 'Done')), newOnes.length ? h('div', h('p', { class: 'lead', style: 'margin-bottom:8px' }, 'New words you can use now'), h('div.list', newOnes.map(w => h('div.row', playBtn(w.h), h('div.body', h('span', h('span', { class: 'han', style: 'font-size:20px' }, w.h, ' '), pyWord(w)), h('span.sub', w.m)))))) : null)); f.foot.append(btn('Done', () => f.close(), 'wide')); f.keys = e => e.key === 'Enter' && f.close(); }
  x.next();
}

export function learnItems(ws) { const out = []; for (let i = 0; i < ws.length; i += 2) { const p = ws.slice(i, i + 2); p.forEach(w => out.push({ t: 'card', w })); shuffle(p).forEach(w => out.push({ t: 'listen', w })); if (i) out.push({ t: 'pick', w: ws[i - 1] }); }
  shuffle(ws).forEach((w, i) => out.push({ t: i % 2 ? 'pick' : 'tone', w }));
  const names = new Set(ws.map(w => w.h)); const ss = shuffle(st.sayable(ws).filter(s => s.toks.some(t => names.has(t.h)))).slice(0, 4); ss.forEach((s, i) => out.push({ t: i % 2 ? 'say' : 'build', s })); if (ss[0]) out.push({ t: 'say', s: ss[0], recall: true });
  // Few sentences yet? Say the longer words themselves, so every lesson has speaking in it.
  if (ss.length < 3) ws.filter(w => w.syl.length > 1).slice(0, 3 - ss.length).forEach(w => out.push({ t: 'say', s: { zh: w.h, en: w.m, id: w.h, toks: [{ h: w.h, p: w.p, m: w.m, syl: w.syl, after: '', word: w }] } })); return out; }
export const startLearn = (ws, unit, onEnd, step = 'new') => runSession({ title: 'New words', items: learnItems(ws), newOnes: ws, step, onEnd });
export function startReview(ws, onEnd, step = 'review', title = 'Review') { const kinds = ['listen', 'read', 'pick', 'tone']; const items = ws.map((w, i) => ({ t: kinds[i % 4], w })); const ss = sample(st.sayable(), Math.min(3, Math.ceil(ws.length / 5))); ss.forEach((s, i) => items.splice(Math.floor((i + 1) * items.length / (ss.length + 1)), 0, { t: 'build', s })); runSession({ title, items, step, onEnd }); }
export function startSpeak(ss, onEnd, step = 'speak') { runSession({ title: 'Say it', items: ss.flatMap((s, i) => i < 2 ? [{ t: 'say', s }] : [{ t: 'say', s, recall: true }]).concat(ss.slice(0, 2).map(s => ({ t: 'say', s, recall: true }))), step, onEnd }); }
