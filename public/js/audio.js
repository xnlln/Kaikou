import { audioKey } from './course.js'; import { S } from './store.js';
let ctx; export const ac = () => { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; };
let cur = null; const cache = new Map();
export function stop() { if (cur) { cur.stop(); cur = null; } }
function clip(key) { let a = cache.get(key); if (!a) { a = new Audio(`/audio/${key}.mp3`); a.preload = 'auto'; cache.set(key, a); if (cache.size > 80) cache.delete(cache.keys().next().value); } return a; }
export const preload = (t, v = 'f') => { clip(audioKey(t, v)); };
export function say(text, { voice = 'f', rate = 1 } = {}) {
  stop();
  return new Promise(done => {
    const a = clip(audioKey(text, voice)); let over = false;
    const end = () => { if (over) return; over = true; a.onended = a.onerror = null; if (cur === me) cur = null; done(); };
    const me = cur = { stop() { a.pause(); speechSynthesis?.cancel(); end(); } };
    const tts = () => { if (over) return; if (!window.speechSynthesis) return end(); const u = new SpeechSynthesisUtterance(text); u.lang = 'zh-CN'; u.rate = 0.85 * rate * S.settings.speed; u.onend = u.onerror = end; speechSynthesis.speak(u); };
    a.onended = end; a.onerror = tts; a.preservesPitch = true; a.currentTime = 0; a.playbackRate = rate * S.settings.speed;
    a.play().catch(e => e.name === 'NotAllowedError' || e.name === 'AbortError' ? end() : tts());
  });
}
export function playPcm(pcm, sr) { stop(); return new Promise(done => { const c = ac(), b = c.createBuffer(1, pcm.length, sr); b.copyToChannel(pcm, 0); const n = c.createBufferSource(); n.buffer = b; n.connect(c.destination); n.onended = done; n.start(); cur = { stop() { try { n.stop(); } catch {} done(); } }; }); }
export function blip(ok) { try { const c = ac(), t = c.currentTime; (ok ? [660, 990] : [220, 180]).forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0, t + i * .08); g.gain.linearRampToValueAtTime(.07, t + i * .08 + .01); g.gain.exponentialRampToValueAtTime(.0001, t + i * .08 + .2); o.connect(g).connect(c.destination); o.start(t + i * .08); o.stop(t + i * .08 + .22); }); } catch {} }
