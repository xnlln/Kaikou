import { toneOf, plain, wordOf } from './course.js'; import { S } from './store.js'; import { say, playPcm, stop, blip } from './audio.js'; import { record, transcribe } from './mic.js'; import { shapeAt } from './tone.js'; import { match } from './match.js';
export function h(tag, props, ...kids) {
  const [name, ...cls] = tag.split('.'); const e = document.createElement(name || 'div'); if (cls.length) e.className = cls.join(' ');
  if (props && (props instanceof Node || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const [k, v] of Object.entries(props || {})) { if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className += ' ' + v; else if (k === 'style') e.style.cssText = v; else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.flat(9).filter(x => x != null && x !== false)); if (tag.startsWith('button') && !e.hasAttribute('type')) e.type = 'button'; return e;
}
export function s(tag, attrs = {}, ...kids) { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); e.append(...kids); return e; }
const P = {
  today: 'M12 3v2M5 6l1.4 1.4M3 13h2M19 13h2M17.600 7.400 19 6M7 17a5 5 0 1 1 10 0M3 20h18', learn: 'M4 5.500C6.500 4 9.500 4 12 5.800 14.500 4 17.500 4 20 5.500V19c-2.500-1.400-5.500-1.400-8 .4-2.500-1.800-5.500-1.800-8-.4zM12 6v13', play: 'M7 8h10a4 4 0 0 1 4 4.500l-.6 4a2.300 2.300 0 0 1-4 1.100L14.500 16h-5l-1.900 1.600a2.300 2.300 0 0 1-4-1.100l-.6-4A4 4 0 0 1 7 8zM8 10.500v3M6.500 12h3M16 12h.01', talk: 'M12 4c5 0 9 3.200 9 7.200s-4 7.200-9 7.200c-1 0-2-.1-2.900-.4L5 20l.8-3.400C4.100 15.300 3 13.400 3 11.200 3 7.200 7 4 12 4z', words: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6',
  gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.500v5M9 14.500v5', x: 'M6 6l12 12M18 6 6 18', chev: 'M9 5l7 7-7 7', back: 'M15 5l-7 7 7 7', check: 'M5 12.500l4.500 4.500L19 7.500', sound: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21', stop: 'M7 7h10v10H7z', slow: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.500 4.500', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', ear: 'M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.500M10 9.500a2 2 0 0 1 4 0c0 1.500-1.500 2-1.500 3', bulb: 'M9 17h6M10 20h4M8.500 14A6 6 0 1 1 15.500 14c-.7.7-.5 1.500-.5 3H9c0-1.500.2-2.300-.5-3z', pen: 'M4 20l1-4.500L16.500 4 20 7.500 8.500 19zM14 6.500l3.500 3.500',
};
export const icon = (n, z = 24) => s('svg', { viewBox: '0 0 24 24', width: z, height: z, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, s('path', { d: P[n] }));

const COL = t => `var(--t${t})`;
export function contourSvg(tone, w = 34, hh = 24, sw = 3.4) { const g = s('svg', { viewBox: `0 0 ${w} ${hh}`, width: w, height: hh, 'aria-hidden': 'true' }); if (tone === 5) { g.append(s('circle', { cx: w / 2, cy: hh / 2 + 2, r: sw * .75, fill: COL(5) })); return g; } let d = ''; for (let i = 0; i <= 14; i++) { const x = i / 14; d += (i ? 'L' : 'M') + (sw / 2 + x * (w - sw)).toFixed(1) + ' ' + (hh / 2 - shapeAt(tone, x) / 5.6 * (hh / 2 - sw / 2)).toFixed(1); } g.append(s('path', { d, fill: 'none', stroke: COL(tone), 'stroke-width': sw, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })); return g; }
export const py = syl => h('span.py', syl.map((x, i) => h('span.t' + toneOf(x), (i ? ' ' : '') + x)));
export const pyWord = w => h('span', w.syl.map(x => h('span.t' + toneOf(x), x)));

let popEl; const closePop = () => { popEl?.remove(); popEl = null; };
document.addEventListener('pointerdown', e => { if (popEl && !popEl.contains(e.target)) closePop(); }, true);
function pop(t, at) { closePop(); say(t.h); const r = at.getBoundingClientRect(); popEl = h('div.pop', { role: 'status' }, h('div', h('div', { class: 'han', style: 'font-size:24px' }, t.h), h('div.small', py(t.syl))), h('div.small', t.m)); document.body.append(popEl); const b = popEl.getBoundingClientRect(); popEl.style.left = Math.max(10, Math.min(innerWidth - b.width - 10, r.left + r.width / 2 - b.width / 2)) + 'px'; popEl.style.top = (r.top - b.height - 8 > 8 ? r.top - b.height - 8 : r.bottom + 8) + 'px'; }
// A Chinese line: pinyin above characters, every word tappable.
export function zh(line, { size = 24, marks, pinyin, tap = true } = {}) {
  const mode = pinyin || S.settings.pinyin; const e = h('div.zh', { class: mode === 'tap' ? 'hide' : mode === 'off' ? 'none' : '', style: `font-size:${size}px`, lang: 'zh-CN' },
    line.toks.map((t, i) => h(tap ? 'button' : 'span', { class: (marks?.[i] || '') + (t.after ? ' punct' : ''), onclick: tap ? ev => { ev.stopPropagation(); e.classList.remove('hide', 'none'); pop(t, ev.currentTarget); } : null }, py(t.syl), h('span.hz', t.h, t.after ? h('i', t.after) : null)))); return e;
}
export function playBtn(text, { voice = 'f', rate = 1, big, label = 'Play', plain } = {}) { const b = h('button.icon', { class: (big ? 'big ' : '') + (plain ? 'plain' : ''), 'aria-label': label, title: label, onclick: async e => { e.stopPropagation(); await b.go(); } }, rate < 1 ? h('span.slow', 'Slow') : icon('sound', big ? 30 : 22)); b.go = async () => { b.classList.add('playing'); await say(text, { voice, rate }); b.classList.remove('playing'); }; return b; }
export const listenPair = (text, o = {}) => h('div.pair', playBtn(text, { ...o, big: true, label: 'Play' }), playBtn(text, { ...o, big: true, rate: .65, label: 'Play slowly' }));
export const btn = (label, onclick, cls = '') => h('button.btn', { class: cls, onclick }, label);
export function seg(opts, value, on, label) { const e = h('div.seg', { role: 'group', 'aria-label': label }, opts.map(([v, l]) => h('button', { 'aria-pressed': String(v === value), onclick: ev => { e.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false')); ev.currentTarget.setAttribute('aria-pressed', 'true'); on(v); } }, l))); return e; }
export const meter = v => h('div.meter', h('i', { style: `width:${Math.round(v * 100)}%` }));
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const sample = (a, n) => shuffle(a).slice(0, n);

// Overlays
const stack = [];
addEventListener('keydown', e => { const top = stack.at(-1); if (!top) return; if (e.key === 'Escape') { e.preventDefault(); return top.close(); } if (e.target.matches?.('input')) { if (e.key === 'Enter') top.keys?.(e); return; } if (e.metaKey || e.ctrlKey || e.altKey) return; if (e.key === 'Enter' && e.target.matches?.('button') && document.activeElement === e.target && !top.enterFirst) return; top.keys?.(e); });
export function focus({ title, onClose, meter: showMeter = true } = {}) {
  const fill = h('i', { style: 'width:0%' }), stat = h('div.stat.num'), body = h('div.fbody'), foot = h('div.ffoot'); const back = document.activeElement;
  const f = { body, foot, stat, keys: null, alive: true, progress: v => fill.style.width = v * 100 + '%', close() { if (!f.alive) return; f.alive = false; stop(); f.abort?.abort(); stack.splice(stack.indexOf(f), 1); el.classList.add('out'); setTimeout(() => el.remove(), 260); onClose?.(); back?.isConnected && back.focus({ preventScroll: true }); } };
  const el = h('div.focus', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('div.fbar', h('button.icon.plain', { 'aria-label': 'Close', onclick: () => f.close() }, icon('x')), showMeter ? h('div.meter', fill) : h('div', { style: 'flex:1;text-align:center;font-weight:600' }, title), stat), body, foot);
  f.el = el; document.body.append(el); stack.push(f); el.querySelector('button').focus({ preventScroll: true }); document.activeElement.blur(); return f;
}
export function sheet(title, content, onClose) {
  const back = document.activeElement; const o = { close() { stop(); stack.splice(stack.indexOf(o), 1); el.remove(); onClose?.(); back?.isConnected && back.focus({ preventScroll: true }); } };
  const x = h('button.icon', { 'aria-label': 'Close', onclick: () => o.close(), style: 'width:34px;height:34px;color:var(--ink2)' }, icon('x', 18));
  const el = h('div.scrim', { onclick: e => e.target === el && o.close() }, h('div.sheet', { role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('header', h('h2', title), x), content)); document.body.append(el); stack.push(o); x.focus({ preventScroll: true }); return o;
}

// The microphone button. Calls back with {pcm, sr, text} once you stop talking.
export function micButton({ onHeard, onFail, f, needText = true, hint = 'Tap and speak', silence = 1000 }) {
  const lab = h('div.small.dim', { 'aria-live': 'polite' }, hint); let ctl = null;
  const b = h('button.mic', { 'aria-label': 'Speak' }, icon('mic', 36)); const set = (c, i, t) => { b.className = 'mic ' + c; b.replaceChildren(icon(i, 36)); lab.textContent = t; };
  const go = async () => { if (b.classList.contains('busy')) return; if (ctl) return ctl.abort(); ctl = new AbortController(); if (f) f.abort = ctl;
    try { set('rec', 'stop', 'Listening… tap when you’re done'); const r = await record({ signal: ctl.signal, silence, onLevel: v => b.style.setProperty('--lv', v) }); if (f && !f.alive) return;
      if (!r) { set('', 'mic', 'I didn’t hear anything. Try again, a bit louder.'); return; }
      if (needText) { set('busy', 'mic', 'Checking…'); r.text = await transcribe(r); if (f && !f.alive) return; } set('', 'mic', hint); onHeard(r);
    } catch (e) { set('', 'mic', hint); onFail?.(e.message); } finally { ctl = null; } };
  b.onclick = go; const el = h('div.micwrap', b, lab); el.go = go; return el;
}
// A full speaking task: say this line, see which words landed.
export function speakTask({ line, f, onPass, onSkip, voice = 'f', onTry, skipLabel = 'Skip for now' }) {
  const out = h('div', { 'aria-live': 'polite' }); let tries = 0, last = null; const err = h('div');
  const mic = micButton({ f, onHeard: r => { last = r; const m = match(line.toks, r.text); tries++; onTry?.(m, r); blip(m.ok);
      if (m.ok) return onPass(m, r, tries);
      out.replaceChildren(h('div.ex', { style: 'display:grid;gap:10px' }, h('b', m.score > .4 ? 'Close. Work on the marked words.' : r.text ? 'That came out differently.' : 'I couldn’t make that out.'), zh(line, { marks: m.per, size: 24, pinyin: 'show' }), r.text ? h('div.small.dim', 'I heard: ', h('span.han', r.text)) : null, h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap' }, btn('Hear yourself', () => playPcm(last.pcm, last.sr), 'gray sm'), btn('Hear it right', () => say(line.zh, { voice, rate: .8 }), 'gray sm')))); },
    onFail: m => { err.replaceChildren(h('div.err', m, h('div', { style: 'margin-top:8px' }, btn('I said it out loud', () => onPass({ score: 1, self: true }, null, 1), 'gray sm')))); } });
  return { el: h('div', { style: 'display:grid;gap:16px' }, out, err, mic, onSkip ? h('div', { style: 'text-align:center' }, h('button.link', { onclick: onSkip }, skipLabel)) : null), mic };
}
export const optionKeys = (f, btns, extra) => f.keys = e => { const i = '1234'.indexOf(e.key); if (i >= 0 && btns[i] && !btns[i].disabled) btns[i].click(); else extra?.(e); };
