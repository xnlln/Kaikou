// The scorer must accept every sentence when heard correctly, and reject a different one.
const { match } = await import('../public/js/match.js'); const { SENTENCES, UNITS, RESCUE_LINES } = await import('../public/js/course.js');
const all = [...SENTENCES, ...RESCUE_LINES, ...UNITS.flatMap(u => u.talk.lines)]; let bad = 0, wrong = 0;
for (const s of all) { const m = match(s.toks, s.zh); if (!m.ok || m.per.some(p => p !== 'hit')) { bad++; console.log('should pass', s.zh, m.score.toFixed(2), m.per.join()); } }
all.forEach((s, i) => { const o = all[(i + 37) % all.length]; if (o.id !== s.id && match(s.toks, o.zh).ok) { wrong++; console.log('should fail', s.zh, '<-', o.zh); } });
console.log(`accepted ${all.length - bad}/${all.length}, wrongly accepted ${wrong}`); process.exit(bad || wrong ? 1 : 0);
