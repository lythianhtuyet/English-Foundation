// A side view of the mouth that moves from rest to the position of a consonant.
// Tongue points, from back to tip: root, back, body, blade, tip. lip = how open the lips are (0 closed, 1 open).
const MOUTH = {
  rest: { t: [[232, 214], [222, 180], [186, 166], [150, 172], [124, 186]], lip: 1, vel: 1, round: 0, bite: 0 },
  lips: { t: [[232, 214], [222, 180], [186, 168], [150, 174], [126, 186]], lip: 0, vel: 0, round: 0, bite: 0 },
  ridge: { t: [[232, 214], [222, 184], [186, 170], [146, 156], [122, 145]], lip: .7, vel: 1, round: 0, bite: 0 },
  near: { t: [[232, 214], [222, 182], [186, 164], [146, 148], [122, 156]], lip: .55, vel: 1, round: 0, bite: 0 },
  back: { t: [[232, 214], [222, 176], [188, 148], [154, 136], [130, 158]], lip: .6, vel: 1, round: 1, bite: 0 },
  backstop: { t: [[232, 214], [222, 176], [188, 148], [152, 129], [124, 145]], lip: .6, vel: 1, round: 1, bite: 0 },
  teeth: { t: [[232, 214], [222, 184], [186, 172], [142, 174], [99, 181]], lip: .85, vel: 1, round: 0, bite: 0 },      // the tip between the teeth: /θ/, /ð/
  ee: { t: [[232, 214], [222, 184], [184, 150], [144, 142], [118, 172]], lip: .55, vel: 1, round: -.6, bite: 0 },         // the front of the tongue is high, the lips smile: /iː/
  ih: { t: [[232, 214], [222, 182], [186, 160], [146, 157], [121, 178]], lip: .8, vel: 1, round: 0, bite: 0 },          // a little lower, relaxed lips: /ɪ/
  uh: { t: [[232, 214], [222, 181], [186, 164], [148, 166], [122, 182]], lip: .75, vel: 1, round: 0, bite: 0 },          // everything is relaxed: /ə/
  eh: { t: [[232, 214], [222, 183], [186, 167], [147, 165], [121, 182]], lip: 1.05, vel: 1, round: -.2, bite: 0 },          // the tongue is in the middle, at the front: /e/
  ash: { t: [[232, 214], [222, 188], [189, 180], [150, 180], [120, 190]], lip: 1.5, vel: 1, round: -.4, bite: 0 },        // the mouth is wide open, the tongue is low: /æ/
  curl: { t: [[232, 214], [222, 180], [188, 158], [156, 164], [134, 146]], lip: .7, vel: 1, round: 1, bite: 0 },         // the tip is up and touches nothing: /r/
  velar: { t: [[232, 214], [214, 128], [178, 150], [146, 168], [122, 182]], lip: .8, vel: 1, round: 0, bite: 0 },       // the back of the tongue stops the air: /k/, /g/
  bite: { t: [[232, 214], [222, 180], [186, 168], [150, 176], [126, 188]], lip: .35, vel: 1, round: 0, bite: 1 } };
// for /əʊ/ and /ɒ/: the tongue is back; low = the mouth is open, oo = the lips are round and nearly closed
MOUTH.low = { t: [[232, 214], [220, 177], [184, 172], [152, 184], [126, 194]], lip: 1.2, vel: 1, round: .6, bite: 0 };
MOUTH.oo = { t: [[232, 214], [219, 158], [186, 152], [156, 168], [130, 184]], lip: .4, vel: 1, round: 1, bite: 0 };
MOUTH.aw = { t: [[232, 214], [219, 166], [185, 160], [155, 175], [128, 190]], lip: .8, vel: 1, round: 1, bite: 0 };         // /ɔː/: round lips, not so closed as oo
MOUTH.hum = { ...MOUTH.lips, vel: 0 };         // the lips are closed, the air goes through the nose: /m/
MOUTH.nose = { ...MOUTH.ridge, vel: 0 };
MOUTH.velarnose = { ...MOUTH.velar, vel: 0 };         // /ŋ/
const mix = (a, b, k) => ({ t: a.t.map((p, i) => p.map((v, j) => v + (b.t[i][j] - v) * k)), ...Object.fromEntries(['lip', 'vel', 'round', 'bite'].map(x => [x, a[x] + (b[x] - a[x]) * k])) });
function mouthParts(m) {
  const p = m.t, f = q => q.map(v => v.toFixed(1)).join(' ');
  let d = `M236 262L${f(p[0])}`;
  for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; d += `C${f([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${f([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${f(c)}`; }
  const t = p[4]; d += `Q${f([t[0] - 6, t[1] + 9])} ${f([t[0] + 12, t[1] + 16])}Q${f([140, 208])} 160 228Q190 250 236 262Z`;
  const y = m.lip * 17 - m.bite * 3, x = m.bite * 13 - m.round * 8, u = -m.round * 8;
  return { tongue: d, velum: `M203 119Q${230 - 2 * (1 - m.vel)} ${112 + 16 * (1 - m.vel)} ${254 - 14 * m.vel * 0 - 16 * (1 - m.vel)} ${112 + 48 * (1 - m.vel)}`, upper: `translate(${u} 0)`, lower: `translate(${x} ${y})` };
}
function mouthSvg() {
  const m = mouthParts(MOUTH.rest);
  return `<svg class="mouth" viewBox="0 0 320 285" role="img" aria-label="Side view of the mouth. It shows the lips, teeth and tongue."><path d="M0 0H320V285H0Z" fill="#cfe9e6"/>
  <path d="M320 0H128C104 24 102 58 96 76Q84 98 58 114Q54 126 84 130L88 158L100 172L100 196Q88 214 94 234Q104 256 150 256Q172 262 174 285H320Z" fill="#f0c19c"/>
  <path d="M80 124Q104 96 150 92Q210 88 244 104Q262 118 264 160V285H238V262L232 200L205 119Q160 112 128 122Q100 130 84 127Z" fill="#c9636b"/>
  <path d="M84 156L104 152Q118 146 124 138Q146 120 172 116Q196 114 206 119Q236 130 240 160L240 262Q176 252 152 226Q128 214 112 204L84 180Z" fill="#8c2f3c"/>
  <path d="M100 150Q118 146 126 136Q146 118 172 114Q194 112 206 118" fill="none" stroke="#f5d3bd" stroke-width="7" stroke-linecap="round"/>
  <path id="m-v" d="${m.velum}" fill="none" stroke="#e79a94" stroke-width="10" stroke-linecap="round"/>
  <path id="m-t" d="${m.tongue}" fill="#f0808d" stroke="#b9485a" stroke-width="2"/>
  <path d="M100 148H112Q112 164 104 173Q98 164 100 148Z" fill="#fff" stroke="#b7c6c8"/><path d="M104 208H117Q116 194 108 187Q103 196 104 208Z" fill="#fff" stroke="#b7c6c8"/>
  <g id="m-u" transform="${m.upper}"><path d="M86 134Q66 142 70 156Q78 166 94 162Q100 152 98 138Z" fill="#d9566b"/></g>
  <g id="m-l" transform="${m.lower}"><path d="M94 163Q76 160 72 172Q72 190 92 194Q102 186 100 170Z" fill="#d9566b"/></g>
  <g id="m-air" fill="none" stroke="#1f55b5" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity="0"><path id="m-a"/></g>
  <g id="m-voice" fill="none" stroke="#ffd84a" stroke-width="7" stroke-linecap="round" opacity="0"><path d="M216 270q7-10 14 0t14 0t14 0t14 0t14 0"/></g>
  <g font-size="14" font-weight="700" fill="#12343a"><text x="14" y="28">nose</text><path d="M34 34L66 104" stroke="#12343a"/><text x="14" y="232">lips</text><path d="M32 218L66 186" stroke="#12343a"/><text x="176" y="205" fill="#5c1522">tongue</text><text x="272" y="252" >voice</text></g></svg>`;
}
const AIR = { nose: 'M150 104H92Q74 112 62 138M52 128L62 139L74 131', mouth: 'M92 164H34M46 153L34 164L46 175', none: '' };
let mouthRun = 0;
// s: {pose, then, air, voice}. Moves in, holds, lets go, and comes back.
function mouthPlay(s, done) {
  const id = ++mouthRun, el = k => document.getElementById('m-' + k), R = MOUTH.rest, A = MOUTH[s.pose], B = MOUTH[s.then || s.pose], t0 = performance.now(), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const set = (m, air, voice) => { const q = mouthParts(m); el('t').setAttribute('d', q.tongue); el('v').setAttribute('d', q.velum); el('u').setAttribute('transform', q.upper); el('l').setAttribute('transform', q.lower); el('a').setAttribute('d', AIR[s.air]); el('air').setAttribute('opacity', air); el('voice').setAttribute('opacity', voice); };
  if (still) { set(B, 1, s.voice); done?.(); return; }
  const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
  (function step(now) {
    if (id != mouthRun || !el('t')) return;
    const t = now - t0, blink = .75 + .25 * Math.sin(t / 90);
    if (t < 600) set(mix(R, A, ease(t / 600)), 0, 0);
    else if (t < 1300) set(A, s.stop ? 0 : blink, s.voice ? blink : 0);
    else if (t < 1500) set(mix(A, B, ease((t - 1300) / 200)), s.stop ? 1 : blink, s.voice ? blink : 0);
    else if (t < 2300) set(B, s.stop ? Math.max(0, 1 - (t - 1500) / 600) : blink, s.voice ? s.stop && !s.then ? 0 : blink : 0);
    else { set(B, 0, 0); done?.(); return; }                    // stays in position so the learner can copy it
    requestAnimationFrame(step);
  })(t0);
}
