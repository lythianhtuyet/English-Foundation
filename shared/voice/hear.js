// Listens to one sentence and says, for every sound, how likely it is that the learner really said it.
// Everything runs inside the browser: the recording is never sent anywhere.
// Model: sherpa-onnx-kws-zipformer-zh-en-3M-2025-12-20 (k2-fsa), a small network that hears English phonemes.
// Method: compare the whole sentence with versions where one sound is missing or changed (likelihood ratio).
const TOK = {"AA0": 3, "AA1": 4, "AA2": 5, "AE0": 6, "AE1": 7, "AE2": 8, "AH0": 9, "AH1": 10, "AH2": 11, "AO0": 12, "AO1": 13, "AO2": 14, "AW0": 15, "AW1": 16, "AW2": 17, "AY0": 18, "AY1": 19, "AY2": 20, "B": 21, "CH": 22, "D": 23, "DH": 24, "EH0": 25, "EH1": 26, "EH2": 27, "ER0": 28, "ER1": 29, "ER2": 30, "EY0": 31, "EY1": 32, "EY2": 33, "F": 34, "G": 35, "HH": 36, "IH0": 37, "IH1": 38, "IH2": 39, "IY0": 40, "IY1": 41, "IY2": 42, "JH": 43, "K": 44, "L": 45, "M": 46, "N": 47, "NG": 48, "OW0": 49, "OW1": 50, "OW2": 51, "OY0": 52, "OY1": 53, "OY2": 54, "P": 55, "R": 56, "S": 57, "SH": 58, "T": 59, "TH": 60, "UH0": 61, "UH1": 62, "UH2": 63, "UW0": 64, "UW1": 65, "UW2": 66, "V": 67, "W": 68, "Y": 69, "Z": 70, "ZH": 71};
const VOWELS = new Set('AA AE AH AO AW AY EH ER EY IH IY OW OY UH UW'.split(' '));
// Sounds that a learner may say in place of the right one.
const SWAP = Object.fromEntries(Object.entries({ B: 'P V M', CH: 'JH T SH', D: 'T N DH Z', DH: 'D Z TH', F: 'P V S', G: 'K NG', HH: '', JH: 'CH Z SH S T D', K: 'G T HH', L: 'N W R UW', M: 'N NG B', N: 'M NG L', NG: 'N M K', P: 'B F T', R: 'L W Z', S: 'SH T Z TH', SH: 'S CH Z T', T: 'D S CH K', TH: 'T S F', V: 'F B W P', W: 'V R', Y: 'Z JH', Z: 'S SH T D', ZH: 'JH SH S D', AA: 'AO AE AH', AE: 'EH AA AH', AH: 'AA AE EH IH AO UH ER', AO: 'AA OW', AW: 'AA AH OW', AY: 'AA AE EY IH', EH: 'AE EY IH', ER: 'AH AO EH R', EY: 'EH IY AE', IH: 'IY EH AH', IY: 'IH EY', OW: 'AO UW AH', OY: 'AO', UH: 'UW AO', UW: 'UH OW' }).map(([k, v]) => [k, v.split(' ').filter(Boolean)]));
// Changes that are close enough to be "almost right".
const NEAR = new Set('Z-S JH-CH JH-Z D-T D-DH T-D B-P V-F V-W G-K SH-CH S-Z TH-T TH-S DH-D N-NG NG-N L-R R-L CH-JH CH-SH K-G P-B F-V W-V'.split(' '));
export const near = (want, got) => want.split('|').some(w => VOWELS.has(w) ? VOWELS.has(got) : NEAR.has(w + '-' + got));

// ---- 80 mel features, the same as Kaldi's ----
const N = 512, WIN = 400, HOP = 160;
const win = Float64Array.from({ length: WIN }, (_, i) => Math.pow(.5 - .5 * Math.cos(2 * Math.PI * i / (WIN - 1)), .85));
const mel = f => 1127 * Math.log(1 + f / 700);
const BANK = (() => { const lo = mel(20), hi = mel(7600), d = (hi - lo) / 81; return Array.from({ length: 80 }, (_, b) => { const l = lo + b * d, c = l + d, r = c + d, w = []; for (let k = 0; k < 256; k++) { const m = mel(k * 16000 / N); if (m > l && m < r) w.push([k, m <= c ? (m - l) / d : (r - m) / d]); } return w; }); })();
function fft(re, im) {
  for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= N; len <<= 1) { const a = -2 * Math.PI / len; for (let i = 0; i < N; i += len) for (let k = 0; k < len / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k, q = p + len / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c; re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y; } }
}
export function features(a) {
  const n = a.length, T = Math.floor((n + HOP / 2) / HOP), out = new Float32Array(T * 80), f = new Float64Array(WIN), re = new Float64Array(N), im = new Float64Array(N);
  for (let t = 0; t < T; t++) {
    const s = t * HOP + HOP / 2 - WIN / 2; let mean = 0;
    for (let i = 0; i < WIN; i++) { let j = s + i; while (j < 0 || j >= n) j = j < 0 ? -j - 1 : 2 * n - 1 - j; f[i] = a[j]; mean += a[j]; }
    mean /= WIN; for (let i = 0; i < WIN; i++) f[i] -= mean;
    for (let i = WIN - 1; i > 0; i--) f[i] -= .97 * f[i - 1]; f[0] -= .97 * f[0];
    re.fill(0); im.fill(0); for (let i = 0; i < WIN; i++) re[i] = f[i] * win[i]; fft(re, im);
    for (let b = 0; b < 80; b++) { let e = 0; for (const [k, w] of BANK[b]) e += w * (re[k] * re[k] + im[k] * im[k]); out[t * 80 + b] = Math.log(Math.max(e, 1.1920929e-7)); }
  }
  return { T, x: out };
}

// ---- The network ----
let ort, enc, dec, joi, ready;
// get(name) returns the bytes of a file; ortLib is the onnxruntime-web module.
export function load(get, ortLib) {
  return ready ||= (async () => {
    ort = await ortLib(); const [w, e, d, j] = await Promise.all(['ort.wasm', 'encoder.onnx', 'decoder.onnx', 'joiner.onnx'].map(get));
    ort.env.wasm.numThreads = 1; ort.env.wasm.wasmBinary = w; ort.env.wasm.wasmPaths = { mjs: new URL('ort-wasm.js', import.meta.url).href };
    const make = b => ort.InferenceSession.create(new Uint8Array(b), { executionProviders: ['wasm'] });
    enc = await make(e); dec = await make(d); joi = await make(j);
  })().catch(e => { ready = null; throw e; });
}
const DIM = 320;
async function encode(audio, shapes) {
  const a = new Float32Array(audio.length + 20800); a.set(audio, 4800);
  const { T, x } = features(a); let st = {}; for (const [k, s] of Object.entries(shapes)) { const n = s.reduce((p, q) => p * q, 1); st[k] = k == 'processed_lens' ? new ort.Tensor('int64', new BigInt64Array(n), s) : new ort.Tensor('float32', new Float32Array(n), s); }
  const parts = [];
  for (let s = 0; s + 45 <= T; s += 32) {
    const r = await enc.run({ x: new ort.Tensor('float32', x.slice(s * 80, (s + 45) * 80), [1, 45, 80]), ...st });
    parts.push(r.encoder_out.data); st = Object.fromEntries(Object.keys(st).map(k => [k, r['new_' + k]]));
  }
  const E = new Float32Array(parts.reduce((n, p) => n + p.length, 0)); let o = 0; for (const p of parts) { E.set(p, o); o += p.length; }
  return E;
}
const add = (a, b) => a > b ? a + Math.log1p(Math.exp(b - a)) : b + Math.log1p(Math.exp(a - b));
const total = l => { const m = Math.max(...l); return m + Math.log(l.reduce((s, v) => s + Math.exp(v - m), 0)); };
const LOW = -1e9;
const group = p => p.split('|').flatMap(q => VOWELS.has(q) ? [0, 1, 2].map(s => TOK[q + s]) : [TOK[q]]);
const rep = p => { p = p.split('|')[0]; return VOWELS.has(p) ? TOK[p + 1] : TOK[p]; };

// audio: 16 kHz mono samples. phones: the sentence as a list such as ['L', 'AE|EH', …].
// Returns for each phone {p: 0..1, heard: '' if missing, or another sound, gone: how well 'missing' explains the recording too (0 = just as well, below 0 = worse)}.
// A long answer is first matched to the sounds as a whole, then checked in short pieces, so it does not fill the memory.
export async function score(audio, phones, step) {
  const E = await encode(audio, STATES), n = phones.length; if (n <= 48) return check(E, phones);
  const at = await align(E, phones), out = [], SIZE = 32, EDGE = 4;
  for (let i = 0; i < n; i += SIZE) {
    const j = Math.min(n, i + SIZE), a = Math.max(0, i - EDGE), b = Math.min(n, j + EDGE);
    const r = await check(E.slice((a ? at[a - 1] + 1 : 0) * DIM, (b < n ? Math.max(at[b], at[b - 1] + 1) : E.length / DIM) * DIM), phones.slice(a, b));
    out.push(...r.slice(i - a, j - a)); step?.(j / n); await new Promise(r => setTimeout(r));
  }
  return out;
}
// The best moment for every sound (Viterbi).
async function align(E, phones) {
  const T = E.length / DIM, n = phones.length, y = Array.from({ length: n + 1 }, (_, u) => [0, 0, ...phones.slice(0, u).map(rep)].slice(-2));
  const D = (await dec.run({ y: new ort.Tensor('int64', BigInt64Array.from(y.flat().map(BigInt)), [n + 1, 2]) })).decoder_out.data;
  const from = new Uint8Array((n + 1) * T); let prev = null;
  for (let u = 0; u <= n; u++) {
    const d = new Float32Array(T * DIM), v = D.subarray(u * DIM, (u + 1) * DIM); for (let t = 0; t < T; t++) d.set(v, t * DIM);
    const l = (await joi.run({ encoder_out: new ort.Tensor('float32', E, [T, DIM]), decoder_out: new ort.Tensor('float32', d, [T, DIM]) })).logit.data, V = l.length / T, g = u < n ? group(phones[u]) : null, here = new Float64Array(T), next = new Float64Array(T);
    // here[t]: best way to be at time t after u sounds; next[t]: the same, with sound u+1 said at t
    for (let t = 0; t < T; t++) {
      const r = l.subarray(t * V, t * V + V); let m = -Infinity, z = 0; for (const x of r) if (x > m) m = x; for (const x of r) z += Math.exp(x - m); z = m + Math.log(z);
      const come = prev ? prev[t] : t ? LOW * 2 : 0, wait = t ? here[t - 1] : LOW * 2; from[u * T + t] = come >= wait ? 1 : 0;
      const best = Math.max(come, wait); here[t] = best + r[0] - z; if (g) next[t] = best + total(g.map(k => r[k])) - z;
    }
    prev = next;
  }
  const at = Array(n); let t = T - 1; for (let u = n; u > 0; u--) { while (t > 0 && !from[u * T + t]) t--; at[u - 1] = t; } return at;
}
async function check(E, phones) {
  const T = E.length / DIM, n = phones.length, seen = new Map();
  const last2 = l => [0, 0, ...l.map(rep)].slice(-2);
  const need = l => { const c = last2(l), k = c.join(); if (!seen.has(k)) seen.set(k, { c }); };
  const cut = (l, a, b) => l.slice(Math.max(0, a), b), swaps = p => { const ok = p.split('|'); return [...new Set(ok.flatMap(q => SWAP[q]))].filter(q => !ok.includes(q)); };
  // find every context first, so the network can run in a few large batches
  const plans = phones.map((p, i) => [[], ...swaps(p).map(q => [q])]);
  for (let u = 0; u <= n; u++) need(cut(phones, u - 2, u));
  plans.forEach((pl, i) => pl.forEach(q => { const s = [...phones.slice(0, i), ...q]; if (q.length) need(s); if (i + 1 < n) { need([...s, phones[i + 1]]); need(s); if (i + 2 < n) need([...s, phones[i + 1]].slice(-2)); } else need(s); }));
  const L = [...seen.values()], dr = await dec.run({ y: new ort.Tensor('int64', BigInt64Array.from(L.flatMap(x => x.c.map(BigInt))), [L.length, 2]) }), D = dr.decoder_out.data, PER = 12;
  for (let s = 0; s < L.length; s += PER) {
    const b = Math.min(PER, L.length - s), e = new Float32Array(b * T * DIM), d = new Float32Array(b * T * DIM);
    for (let k = 0; k < b; k++) { e.set(E, k * T * DIM); const v = D.subarray((s + k) * DIM, (s + k + 1) * DIM); for (let t = 0; t < T; t++) d.set(v, (k * T + t) * DIM); }
    const l = (await joi.run({ encoder_out: new ort.Tensor('float32', e, [b * T, DIM]), decoder_out: new ort.Tensor('float32', d, [b * T, DIM]) })).logit.data, V = l.length / (b * T);
    for (let k = 0; k < b; k++) { const o = new Float32Array(T * V); for (let t = 0; t < T; t++) { const a = (k * T + t) * V; let m = -Infinity, z = 0; for (let v = 0; v < V; v++) m = Math.max(m, l[a + v]); for (let v = 0; v < V; v++) z += Math.exp(l[a + v] - m); z = m + Math.log(z); for (let v = 0; v < V; v++) o[t * V + v] = l[a + v] - z; } L[s + k].lp = o; L[s + k].V = V; }
  }
  const ctx = l => seen.get(last2(l).join());
  const emit = (l, p) => { const { lp, V } = ctx(l), g = group(p), r = new Float64Array(T); for (let t = 0; t < T; t++) r[t] = total(g.map(v => lp[t * V + v])); return r; };
  const stay = (r, l) => { const { lp, V } = ctx(l); for (let t = 1; t < T; t++) r[t] = add(r[t], r[t - 1] + lp[(t - 1) * V]); return r; };
  const go = (col, l, p) => { const e = emit(l, p); return stay(col.map((v, t) => v + e[t]), [...l, p]); };
  const A = [stay(Float64Array.from({ length: T }, (_, t) => t ? LOW : 0), [])], B = [];
  phones.forEach((p, u) => A.push(go(A[u], cut(phones, u - 2, u), p)));
  for (let u = n; u >= 0; u--) {
    const l = cut(phones, u - 2, u), { lp, V } = ctx(l), e = u < n ? emit(l, phones[u]) : null, b = new Float64Array(T); let nx = u == n ? 0 : LOW;
    for (let t = T - 1; t >= 0; t--) { let v = lp[t * V] + nx; if (e) v = add(v, e[t] + B[u + 1][t]); b[t] = v; nx = v; }
    B[u] = b;
  }
  const full = B[0][0];
  const variant = (i, q) => {
    let l = cut(phones, i - 2, i), col = A[i];
    if (q.length) { col = go(col, l, q[0]); l = [...l, q[0]]; }
    if (i + 1 >= n) { const { lp, V } = ctx(l); return col[T - 1] + lp[(T - 1) * V]; }
    col = go(col, l, phones[i + 1]); l = [...l, phones[i + 1]];
    if (i + 2 >= n) { const { lp, V } = ctx(l); return col[T - 1] + lp[(T - 1) * V]; }
    const e = emit(l, phones[i + 2]); return total(Array.from(col, (v, t) => v + e[t] + B[i + 3][t]));
  };
  return phones.map((p, i) => { const v = plans[i].map(q => variant(i, q)), k = v.indexOf(Math.max(...v)); return { p: Math.exp(full - total([full, ...v])), heard: plans[i][k][0] || '', gone: v[0] - v[k] }; });
}
// Sizes of the network's memory between two pieces of sound.
const STATES = {"cached_key_0":[64,1,128],"cached_nonlin_attn_0":[1,1,64,96],"cached_val1_0":[64,1,48],"cached_val2_0":[64,1,48],"cached_conv1_0":[1,128,7],"cached_conv2_0":[1,128,7],"cached_key_1":[32,1,128],"cached_nonlin_attn_1":[1,1,32,96],"cached_val1_1":[32,1,48],"cached_val2_1":[32,1,48],"cached_conv1_1":[1,128,7],"cached_conv2_1":[1,128,7],"cached_key_2":[16,1,128],"cached_nonlin_attn_2":[1,1,16,96],"cached_val1_2":[16,1,48],"cached_val2_2":[16,1,48],"cached_conv1_2":[1,128,7],"cached_conv2_2":[1,128,7],"cached_key_3":[8,1,256],"cached_nonlin_attn_3":[1,1,8,96],"cached_val1_3":[8,1,96],"cached_val2_3":[8,1,96],"cached_conv1_3":[1,128,7],"cached_conv2_3":[1,128,7],"cached_key_4":[16,1,128],"cached_nonlin_attn_4":[1,1,16,96],"cached_val1_4":[16,1,48],"cached_val2_4":[16,1,48],"cached_conv1_4":[1,128,7],"cached_conv2_4":[1,128,7],"cached_key_5":[32,1,128],"cached_nonlin_attn_5":[1,1,32,96],"cached_val1_5":[32,1,48],"cached_val2_5":[32,1,48],"cached_conv1_5":[1,128,7],"cached_conv2_5":[1,128,7],"embed_states":[1,128,3,19],"processed_lens":[1]};
