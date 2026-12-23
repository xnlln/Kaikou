import { ac, stop } from './audio.js';
const WORKLET = `registerProcessor('tap',class extends AudioWorkletProcessor{process(i){const c=i[0][0];if(c)this.port.postMessage(c.slice(0));return true}})`;
let ready;
async function setup() { const c = ac(); ready ||= c.audioWorklet.addModule(URL.createObjectURL(new Blob([WORKLET], { type: 'text/javascript' }))); await ready; return c; }
function to16k(chunks, sr) { const n = chunks.reduce((s, c) => s + c.length, 0), x = new Float32Array(n); let o = 0; for (const c of chunks) { x.set(c, o); o += c.length; } if (sr === 16000) return x;
  const r = sr / 16000, out = new Float32Array(Math.floor(n / r)); for (let i = 0; i < out.length; i++) { const a = i * r, b = Math.min(n, a + r); let s = 0, k = 0; for (let j = Math.floor(a); j < b; j++) { s += x[j]; k++; } out[i] = s / k; } return out; }
// Records until you stop talking. Resolves to 16 kHz samples, or null if nothing was said.
export async function record({ onLevel, signal, max = 10000, silence = 1000 } = {}) {
  stop();
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('This browser has no microphone access here.');
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); }
  catch (e) { throw new Error(e.name === 'NotFoundError' ? 'No microphone found. Plug one in and try again.' : 'The microphone is blocked. Allow it from the icon next to the address bar, then try again.'); }
  const c = await setup(), src = c.createMediaStreamSource(stream), tap = new AudioWorkletNode(c, 'tap'), mute = c.createGain(); mute.gain.value = 0; src.connect(tap).connect(mute).connect(c.destination);
  const chunks = []; let t = 0, floor = 1, heard = 0, last = 0, acc = 0, cnt = 0;
  return new Promise(res => {
    let over = false; const end = () => { if (over) return; over = true; clearTimeout(guard); tap.port.onmessage = null; src.disconnect(); tap.disconnect(); mute.disconnect(); stream.getTracks().forEach(x => x.stop()); onLevel?.(0); res(heard > 0.08 ? { pcm: to16k(chunks, c.sampleRate), sr: 16000 } : null); };
    const guard = setTimeout(end, max + 1500); signal?.addEventListener('abort', end);
    tap.port.onmessage = e => { const d = e.data; chunks.push(d); for (const v of d) acc += v * v; cnt += d.length;
      if (cnt >= c.sampleRate * .03) { const l = Math.sqrt(acc / cnt), dt = cnt / c.sampleRate; t += dt; acc = cnt = 0; if (t < .35) floor = Math.min(floor, l); const loud = l > Math.max(.008, Math.min(floor, .03) * 2.6); if (loud) { heard += dt; last = t; } onLevel?.(Math.min(1, l * 9));
        if (heard > .12 && t - last > silence / 1000) end(); else if (!heard && t > 6) end(); else if (t * 1000 > max) end(); } };
  });
}
export async function transcribe({ pcm }) { const r = await fetch('/api/listen', { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: pcm }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error === 'loading' ? 'Speech recognition is still starting. Try again in a few seconds.' : 'Speech recognition isn’t running. Restart Kaikou with start.bat.'); return j.text; }
