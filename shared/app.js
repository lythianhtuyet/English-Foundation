{
const PARTS = [['start', 'Start'], ['vocabulary', 'Vocabulary'], ['pronunciation', 'Pronunciation'], ['grammar', 'Grammar'], ['listening', 'Listening'], ['speaking', 'Speaking'], ['reading', 'Reading'], ['writing', 'Writing']];
const HAS = { vocabulary: ['pic', 'e1', 'e2'], pronunciation: ['e3', 'e4'], grammar: ['e5', 'e6', 'e7'], listening: ['e8', 'e9'], reading: ['r1', 'r2', 'r3', 'r4'], writing: Write.IDS };
const KEY = 'english-foundation-' + LESSON.id;
const blank = () => ({ q: {}, said: {}, card: 0, text: '', draft: {}, town: '', flip: {}, snd: 0, read: 0, reads: {}, readNote: '', slow: false, subj: 1, form: 0, heard: {}, open: {}, exam: { a: [], done: false }, race: {}, chat: Chat.fresh(), talks: {}, rl: 'A1', mark: '', w: Write.blank() });
let st = blank(), PG;      // PG: the texts and pictures of this lesson, from page.js
const $ = s => document.querySelector(s), main = $('#main');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 2600); };
const tickIcon = '<svg viewBox="0 0 16 16" aria-label="done"><path d="M2 8.5l4 4L14 4" fill="none" stroke="currentColor" stroke-width="3"/></svg>';

// ---- Sound ----
const slug = w => w.replace(/ /g, '-').replace(/’/g, '');      // wake up: the clip is w-wake-up.mp3 and the card is card-wake-up
const au = new Audio(); let queue = [], btnOn = null, onStep = null;
function stop() { au.pause(); queue = []; btnOn?.classList.remove('on'); btnOn = null; onStep?.(-1); onStep = null; }
function play(ids, btn, step) {
  const same = btn && btn === btnOn; stop(); if (same) return;
  queue = [...ids]; btnOn = btn; btn?.classList.add('on'); onStep = step || null; next(0);
}
function next(n) {
  if (!queue.length) return stop();
  const f = queue.shift(); au.src = f.startsWith('blob:') ? f : 'sound/' + slug(f) + '.mp3'; au.playbackRate = st.slow ? .75 : 1; au.dataset.n = n; onStep?.(n);
  au.play().catch(e => { if (e.name != 'AbortError') { stop(); toast('The sound did not play. Press the button again.'); } });
}
au.onended = () => { const n = +au.dataset.n + 1; setTimeout(() => btnOn && next(n), 250); };
au.onplay = () => au.playbackRate = st.slow ? .75 : 1;
const P = (ids, label, cls = '') => `<button class="play ${cls}" data-play="${ids}">${label}</button>`;
const slowBtn = () => `<button data-act="slow" aria-pressed="${st.slow}">${st.slow ? 'Slow speed: on' : 'Slow speed: off'}</button>`;

// ---- Checking answers ----
// Makes short and full forms equal, and ignores capitals, final punctuation and extra spaces.
const norm = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\bcan't\b/g, 'can not').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'s got\b/g, ' has got').replace(/'s\b/g, ' is').replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim();
const Q = id => st.q[id] ||= { i: 0, r: [] };
const right = r => r && r.done;
function quizHtml(id) {
  const z = QUIZ[id], s = Q(id), n = z.items.length, it = z.items[s.i], r = s.r[s.i], done = z.items.every((_, i) => right(s.r[i]));
  const shown = r?.done ? (Array.isArray(it.a) ? it.a[0] : it.a) : '';
  let b = '';
  if (it.pic) b += `<div class="qpic">${PIC[it.pic].replace(/aria-label="[^"]*"/, 'aria-label="Picture for this question"')}</div>`;
  if (it.flag) b += `<div class="qflag">${flag(it.flag)}</div>`;
  if (it.note) b += `<p>${it.note}</p>`;
  if (it.big) b += `<p class="ask">${it.big}</p>`;
  if (it.q) b += `<p class="ask">${it.q.replace('_', `<span class="gap">${shown || '&nbsp;'}</span>`)}</p>`;
  if (it.audio) b += `<div class="row">${P(it.audio, 'Listen')}</div>`;
  if (it.o) b += `<div class="opts ${it.list ? 'list' : ''} ${it.ipa ? 'ipa' : ''}">${it.o.map((o, k) => `<button data-pick="${id}" data-v="${esc(o)}" class="${r?.done && o == it.a ? 'ok' : r?.tried?.includes(o) ? 'no' : ''}" ${r?.done || r?.tried?.includes(o) ? 'disabled' : ''}>${it.list ? `<b>${'ABCD'[k]}</b> ` : ''}${o}</button>`).join('')}</div>`;
  else if (!r?.done) b += `${it.tiles ? `<div class="opts">${it.tiles.map(t => `<button data-tile="${id}" ${` ${st.draft[id + s.i] || ''} `.toLowerCase().includes(` ${t.toLowerCase()} `) ? 'disabled' : ''}>${t}</button>`).join('')}<button class="plainb" data-untile="${id}">Start again</button></div>` : ''}<form class="type" data-type="${id}"><input type="text" id="in-${id}" aria-label="Your answer" placeholder="${it.long ? 'Write the sentence' : it.letters ? 'Write the letters' : 'Write one word'}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.draft[id + s.i] || '')}"><button class="go">Check</button></form>`;
  const fb = !r ? '' : r.done ? (r.first ? `<p class="fb ok">Correct!${it.o ? '' : ' ' + shown}</p>` : r.told ? `<p class="fb no">The answer is: ${shown}</p>` : `<p class="fb ok">Correct! You got it on your second try.</p>`) : `<p class="fb no">Not yet. ${hint(it, r)} Try again.</p>`;
  const last = s.r.filter(right).length, ok = s.r.filter(x => x?.first).length;
  return `<div class="row"><h3>${z.title}</h3><span class="small">${last} of ${n} done</span></div><p>${z.say}</p>
  <div class="dots">${z.items.map((_, i) => `<button data-goto="${id}" data-i="${i}" aria-label="Question ${i + 1}" ${i == s.i ? 'aria-current="true"' : ''} class="${right(s.r[i]) ? s.r[i].first ? 'ok' : 'no' : ''}">${i + 1}</button>`).join('')}</div>
  ${b}<div aria-live="polite">${fb}</div>
  <div class="row">${r?.done && !done ? `<button class="go" data-next="${id}">Next question</button>` : ''}${done ? `<b>${ok} of ${n} correct on the first try.</b><button data-redo="${id}">Do it again</button>` : ''}</div>${done && z.words ? again(z, s) : ''}`;
}
// The words to study again: the ones that were wrong the first time.
function again(z, s) {
  const w = [...new Set(z.items.filter((_, i) => !s.r[i].first).map(it => it.w || [it.a].flat()[0]))];
  return w.length ? `<p>Study these words again. Press a word to listen.</p><div class="row">${w.map(x => P('w-' + x, x)).join('')}</div>` : '<p class="fb ok">You know all 15 words. Well done!</p>';
}
function hint(it, r) {
  if (it.hint) return it.hint;
  if (it.o) return it.audio ? PG.pron.hint : 'Read it again.';
  const v = norm(r.tried.at(-1) || ''), a = norm(it.a[0]);
  if (it.long && !/\b(am|is|are|have|has)\b/.test(v)) return /\bgot\b/.test(a) ? 'Where is have got or has got?' : 'Where is am, is or are?';
  if (it.long && v.split(' ').length != a.split(' ').length) return 'Check the number of words.';
  return it.long ? 'Check the word order and the verb.' : 'Check your spelling.';
}
const quiz = id => `<section class="quiz" id="quiz-${id}">${quizHtml(id)}</section>`;
function draw(id, focus) { const e = $('#quiz-' + id); if (!e) return; e.innerHTML = quizHtml(id); if (focus) e.querySelector(focus)?.focus({ preventScroll: true }); nav(); save(); if (HAS.listening.includes(id)) alongDraw('main'); if (HAS.writing.includes(id)) Write.bar(); }
function answer(id, v) {
  const s = Q(id), it = QUIZ[id].items[s.i], r = s.r[s.i] || { tried: [] }; if (r.done || !v.trim()) return;
  const ok = Array.isArray(it.a) ? it.a.some(a => norm(a) == norm(v)) : v == it.a;
  if (ok) { r.done = true; r.first = !r.tried.length; } else { r.tried.push(v); if (r.tried.length > 1) { r.done = true; r.told = true; } }
  s.r[s.i] = r; delete st.draft[id + s.i];
  if (!ok && !r.done && !it.o) st.draft[id + s.i] = v;
  draw(id, r.done ? '[data-next],[data-redo]' : it.o ? '.opts button:enabled' : 'input');
  if (ok && it.after) play([it.after]);
}
// 'r3' means the questions on the long text at the level the learner chose.
const LV = Object.keys(LESSON.reading.levels), lvl = id => id == 'r3' ? 'r' + st.rl : id;
const quizDone = k => { const id = lvl(k); const s = st.q[id]; return !!s && QUIZ[id].items.every((_, i) => right(s.r[i])); };
const partDone = p => HAS[p] ? HAS[p].every(quizDone) && (p != 'writing' || Write.ready()) : p == 'speaking' ? LESSON.ask.every((_, i) => st.said[i]) : false;
function progress() {
  let a = 0, b = LESSON.ask.length + 1;
  for (const id in QUIZ) { if (LV.some(l => 'r' + l == id && l != st.rl)) continue; b += QUIZ[id].items.length; a += (st.q[id]?.r || []).filter(right).length; }
  return [a + Object.values(st.said).filter(Boolean).length + Write.ready(), b];
}

// ---- Parts ----
const head = (t, p, more = '') => `<div class="band"><div class="stackv"><h2>${t}</h2><p>${p}</p>${more}</div></div>`;
const V = {};
V.start = () => { const [a, b] = progress(); return `<div class="hero">${hero()}</div>
  <div class="band hello"><div class="cols"><div class="stackv"><h1>${PG.start.title}</h1><p>${PG.start.lead}</p>
  <div class="row"><a href="#vocabulary"><button class="go" tabindex="-1">${a ? 'Go to vocabulary' : 'Start the lesson'}</button></a></div></div>
  <div class="stackv"><p><b>${a} of ${b}</b> steps done</p><div class="bar"><i style="width:${a / b * 100}%"></i></div><p class="small">Your work stays in this browser, on this device.</p>${a ? '<div class="row"><button class="ghost" data-act="clear">Clear my work</button></div>' : ''}</div></div></div>
  <div class="band"><div class="cols"><div class="stackv">${PG.start.first()}</div>
  <div class="stackv"><h3>After this lesson you can</h3><ul>${PG.start.can.map(x => `<li>${x}</li>`).join('')}</ul></div></div></div>`; };
// Vocabulary card: the picture is on the front, the word is on the back.
// The 15 words of the lesson, and the extra words under them. A country card has two words: the country and the nationality.
const MORE = LESSON.more || LESSON.countries.map(([c, ci, n, ni, e, cv, nv, t]) => [c, ci, 'A1*', e, cv, t, 'n', [n, ni, nv]]);
const SETS = { all: LESSON.words, more: MORE }, clip = w => (MORE.some(r => r[0] == w && r[7]) ? 'n-' : 'w-') + w.toLowerCase();
// How a word is used: v = verb, n = noun, adj = adjective, adv = adverb, pl = plural.
const KIND = { v: 'verb', n: 'noun', 'n pl': 'plural noun', adj: 'adjective', adv: 'adverb', prep: 'preposition', det: 'determiner' }, kind = k => ` <abbr title="${KIND[k]}">(${k})</abbr>`;
// The common phrase of a word, with its meaning (LESSON.phrases, from Lesson 8).
const phrase = w => { const x = LESSON.phrases?.[w]; return x ? P('c-' + w, `<b>${x[0]}</b>`, 'plain phr') + `<p class="vi" lang="vi">${x[1]}</p>` : ''; };
const card = ([w, i, l, e, m, t, k, two]) => { const b = !!st.flip[w]; return `<article class="word ${b ? 'back' : ''}" id="card-${slug(w)}"><div class="turn">
  <button class="side front" data-flip="${w}" aria-label="${PIC[w].match(/aria-label="([^"]*)"/)[1]} Turn the card to see the word" ${b ? 'inert' : ''}>${PIC[w]}<span class="cue">What is the word?</span></button>
  <div class="side rear" data-flip="${w}" ${b ? '' : 'inert'}><b>${w}</b><p class="ipa">${i}${kind(k)}</p>${two ? `<b>${two[0]}</b><p class="ipa">${two[1]}${kind('adj')}</p>` : ''}<div class="top">${P(clip(w), 'Listen')}<span class="lv">${l}</span></div><p class="vi" lang="vi"><b>${m}</b>${two ? `<br><b>${two[2]}</b>` : ''}</p>${phrase(w)}${P('s-' + w.toLowerCase(), `<span>${e}</span>`, 'plain')}<p class="vi" lang="vi">${t}</p><button class="cue" data-flip="${w}">See the picture</button></div></div></article>`; };
const allBack = set => SETS[set].every(([w]) => st.flip[w]);
const allText = set => allBack(set) ? 'Show all pictures' : 'Show all words';
function flip(w, to, sound) {
  st.flip[w] = to; const c = $('#card-' + slug(w)), f = c.querySelector('.front'), b = c.querySelector('.rear');
  c.classList.toggle('back', to); f.inert = to; b.inert = !to; for (const b of document.querySelectorAll('[data-act=all]')) b.textContent = allText(b.dataset.set);
  if (sound) { (to ? b.querySelector('.cue') : f).focus({ preventScroll: true }); to ? play([clip(w)], b.querySelector('.play')) : stop(); }
  save();
}
const allButton = set => `<button data-act="all" data-set="${set}">${allText(set)}</button>`;
const moreCards = () => `<div class="row">${P(MORE.map(r => clip(r[0])), `Play all ${MORE.length} ${LESSON.more ? 'words' : 'countries'}`, 'set')}${allButton('more')}</div><div class="cards n${MORE.length}">${MORE.map(card).join('')}</div>`;
V.vocabulary = () => head(PG.vocab.title, 'Look at the picture and say the word. Then press the card. It turns, and you see and hear the word.', `<div class="row">${P(LESSON.words.map(w => 'w-' + w[0]), 'Play all 15 words', 'go')}<button data-jump="quiz-vhome">Go to the home exercise</button>${allButton('all')}${slowBtn()}</div>
  <div class="cards ${LESSON.phrases ? 'ph' : ''}" id="cards">${LESSON.words.map(card).join('')}</div>
  <p class="small">A1, A2 and B1 show how difficult a word is (Oxford 3000 word list). A star (*) means the word is not in the list, so the level is our estimate. After each word you see how we use it: v = verb, n = noun, adj = adjective, adv = adverb, prep = preposition, pl = plural.</p>`)
  + `<div class="band tint"><div class="cols">${quiz('pic')}${quiz('e1')}</div></div>
  ${PG.vocab.more()}
  <div class="band"><div>${quiz('vhome')}</div></div>` + end('vocabulary');
const yt = (id, t, sub) => `<a class="video" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><svg viewBox="0 0 64 44" aria-hidden="true"><rect width="64" height="44" rx="9" fill="#d8322f"/><path d="M25 12L43 22L25 32Z" fill="#fff"/></svg><span><b>${t}</b><br>${sub}</span></a>`;
function soundInfo() {
  const x = LESSON.sounds[st.snd];
  return `<p class="ask"><span class="ipa">${x.s}</span> as in <b>${x.w}</b></p><ol>${x.how.map(h => `<li>${h}</li>`).join('')}</ol><div class="row"><button class="play go" data-act="mouth">Watch and listen</button></div>${x.v ? yt(x.v, `Video: how to say ${x.s}`, (x.vs || 'BBC Learning English') + '. Opens YouTube.') : ''}`;
}
const soundBtns = () => LESSON.sounds.map((x, i) => `<button data-snd="${i}" aria-pressed="${i == st.snd}"><span class="ipa">${x.s}</span></button>`).join('');
const guide = () => `<div class="band"><div class="stackv"><h2 id="guide">How to make the sound</h2><p>Choose a sound. Watch the mouth move, listen, and copy it. The blue arrow is the air. The yellow line is your voice.</p><div class="seg" id="sndbtns">${soundBtns()}</div><div class="cols"><div>${mouthSvg()}</div><div class="stackv" id="sndinfo">${soundInfo()}</div></div>
  <p class="quote tip"><b>Be careful.</b> ${PG.pron.tip}</p>${yt(...PG.pron.video)}</div></div>`;
const mouthGo = () => { const x = LESSON.sounds[st.snd]; play(['x-' + x.w.toLowerCase().replace(/,/g, '_').replace(/ /g, '-').replace(/’/g, '')], $('#sndinfo [data-act=mouth]')); mouthPlay(x); };
// ---- Reading aloud: the page records one sentence, voice/hear.js checks every sound, aloud.js gives the colours ----
let mic = null, busy = '', myVoice = '', micOff = navigator.mediaDevices?.getUserMedia && window.MediaRecorder && window.WebAssembly ? '' : 'Your browser cannot check your voice. Open this page in a new version of Chrome, Edge, Firefox or Safari. You can still listen and repeat.';
const bare = w => w.replace(/[.,!?]/g, '');
const ipaOf = w => `<span class="ipa snds">/${w.snd.map(g => `<i class="s-${g.c}">${g.ipa}</i>`).join('')}/</span>`;
const slash = g => `/${g.ipa.replace(/[ˈˌ]/g, '')}/`;
function tips(w) {
  const lost = w.snd.filter(g => g.c == 'lost'), near = w.snd.filter(g => g.c == 'near'), out = [];
  for (const g of lost) out.push(g.as ? `${slash(g)} sounded like /${g.as}/.` : `The page did not hear ${slash(g)}${g == w.snd.at(-1) ? ' at the end' : ''}.`);
  for (const g of near) out.push(g.as ? `${slash(g)} sounded like /${g.as}/.` : `${slash(g)} was not very clear.`);
  const help = [...new Set([...lost, ...near].map(slash))].filter(s => LESSON.sounds.some(x => x.s == s));
  return `<li><div class="row"><b class="pw">${bare(w.show)}</b>${ipaOf(w)}</div><p>${out.join(' ')}</p>${help.length ? `<div class="row">${help.map(s => `<button class="mini" data-how="${s}">See how to say ${s}</button>`).join('')}</div>` : ''}</li>`;
}
// Tells the learner what happens between two words in natural speech.
function joins(x) {
  const out = x.words.flatMap((w, i) => { const g = w.snd.at(-1), n = x.words[i + 1]; return !g.link || g.c != 'link' || w.state == 'name' ? [] : [`<li><b>${bare(w.show)} ${bare(n.show)}</b>: ${g.link == 'hold' ? `you can hold ${slash(g)} here. Your tongue stops the air, but you do not let it go.` : `the two ${slash(g)} sounds join. Say one long ${slash(g)}.`}</li>`]; });
  return out.length ? `<details class="joins"><summary>Joining words in this sentence</summary><ul>${out.join('')}</ul></details>` : '';
}
function result(x) {
  if (x.other) return `<p class="fb no">The page did not understand this sentence. Listen again. Then read all the words slowly, near the microphone.</p>`;
  const bad = x.words.filter(w => w.state == 'miss' || w.state == 'almost').sort((a, b) => (b.state == 'miss') - (a.state == 'miss'));
  const say = x.score >= 95 ? 'Very clear! Now change the sentence to talk about you, and say it to your partner.' : x.score >= 75 ? 'Good. Most of your words were clear.' : x.score >= 40 ? 'A good start. Some words were not clear yet.' : 'Not clear yet. Listen again, and read slowly.';
  return `<div class="stackv"><div class="row"><b class="score">${x.score}%</b><span>of the words were clear${x.best > x.score ? `. Your best: ${x.best}%` : ''}</span></div><div class="meter"><i style="width:${x.score}%"></i></div><p><b>${say}</b></p>
  <p class="key"><span><i class="s-good">a</i> right</span><span><i class="s-near">a</i> nearly right</span><span><i class="s-lost">a</i> missing or wrong</span><span><i class="s-link">a</i> joined with the next word, fine</span><span><i class="s-skip">a</i> not checked</span></p>${joins(x)}
  ${bad.length ? `<h3>Words to practise</h3><ul class="prac">${bad.map(tips).join('')}</ul>` : ''}</div>`;
}
function readHtml() {
  const i = st.read, t = LESSON.aloud[i], on = !!mic, x = st.reads[i]?.v == 3 && !on && !busy ? st.reads[i] : null;
  const shown = x && !x.other ? `<div class="says">${x.words.map(w => `<span class="sw w-${w.state}"><b>${esc(w.show)}</b>${ipaOf(w)}</span>`).join('')}</div>` : `<p class="ask big">${t}</p>`;
  return `<div class="qs">${LESSON.aloud.map((_, k) => `<button data-read="${k}" aria-label="Sentence ${k + 1}" class="${st.reads[k]?.v == 3 && st.reads[k].best >= 75 ? 'ok' : ''}" ${k == i ? 'aria-current="true"' : ''} ${on || busy ? 'disabled' : ''}>${k + 1}</button>`).join('')}</div>
  ${shown}
  <div class="row">${on || busy ? '' : P('r-' + (i + 1), 'Listen')}${micOff ? '' : `<button class="go mic ${on ? 'live' : ''}" data-act="check" ${busy ? 'disabled' : ''}>${on ? 'I have finished' : x ? 'Read it again' : 'Read aloud'}</button>`}${myVoice && !on && !busy ? '<button class="play" data-act="mine">Hear my voice</button>' : ''}</div>
  <div aria-live="polite">${on ? '<p class="hear">Listening … Read the sentence now.</p><div class="meter level"><i id="level"></i></div>' : busy ? `<p class="hear" id="busy">${busy}</p>` : micOff ? `<p class="fb no">${micOff}</p>` : st.readNote ? `<p class="fb no">${st.readNote}</p>` : x ? result(x) : ''}</div>`;
}
const readDraw = f => { const e = $('#read'); if (e) { e.innerHTML = readHtml(); f && e.querySelector(f)?.focus({ preventScroll: true }); } save(); };
const setBusy = t => { busy = t; const e = $('#busy'); if (e && t) e.textContent = t; else readDraw(); };
// The listening files (about 17 MB) load once, the first time a learner reads aloud.
const VOICE_MB = 16.9; let ear = null, gotMB = 0;
const fetchPart = async n => {
  const r = await fetch('../shared/voice/' + n); if (!r.ok) throw Error(n); const rd = r.body.getReader(), parts = []; let len = 0;
  for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); len += value.length; gotMB += value.length / 1e6; if (busy) setBusy(loading()); }
  const out = new Uint8Array(len); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer;
};
const loading = () => `Loading the listening tool: ${Math.min(99, Math.round(gotMB / VOICE_MB * 100))}%. You only wait the first time.`;
const getEar = () => ear ||= (async () => { gotMB = 0; const h = await import('./voice/hear.js'); await h.load(fetchPart, () => import('./voice/ort.js')); return h; })().catch(e => { ear = null; throw e; });
const loud = (a, i, n) => { let s = 0; for (let k = i; k < i + n; k++) s += a[k] * a[k]; return Math.sqrt(s / n); };
// Gives 16 kHz sound with the silence cut off, or null if nobody spoke.
async function clean(blob) {
  const b = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(await blob.arrayBuffer()), a = new Float32Array(b.length);
  for (let c = 0; c < b.numberOfChannels; c++) { const d = b.getChannelData(c); for (let i = 0; i < a.length; i++) a[i] += d[i] / b.numberOfChannels; }
  const F = 320, L = []; for (let i = 0; i + F <= a.length; i += F) L.push(loud(a, i, F));
  const top = Math.max(0, ...L), floor = [...L].sort((p, q) => p - q)[Math.floor(L.length / 10)] || 0, on = L.map(v => v > Math.max(top * .04, floor * 2)), first = on.indexOf(true), last = on.lastIndexOf(true);
  if (top < .006 || on.filter(Boolean).length < 20) return null;
  const cut = a.slice(Math.max(0, first * F - 4800), (last + 1) * F + 6400); let peak = 0; for (const v of cut) peak = Math.max(peak, Math.abs(v));
  return cut.map(v => v * .6 / peak);
}
async function check() {
  if (mic) { mic.finish(); return; }
  stop(); st.readNote = ''; const i = st.read, me = mic = { finish() { this.over = true; } };
  readDraw('[data-act=check]'); getEar().catch(() => { });
  let s, blob = null;
  try {
    // The browser's noise filter can remove quiet last sounds, so it is off.
    s = await navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: false, echoCancellation: false, autoGainControl: true } });
    if (me.dead) return;
    const parts = [], m = new MediaRecorder(s), ac = new AudioContext(), an = ac.createAnalyser(), buf = new Float32Array(an.fftSize = 2048); ac.createMediaStreamSource(s).connect(an); ac.resume();
    m.ondataavailable = e => parts.push(e.data); const ended = new Promise(r => m.onstop = r); m.start();
    const t0 = performance.now(); let spoke = 0, last = 0, calm = .02;
    await new Promise(r => {
      const tick = setInterval(() => {
        an.getFloatTimeDomainData(buf); const v = loud(buf, 0, 2048), t = performance.now(), l = $('#level'); if (l) l.style.width = Math.min(100, Math.sqrt(v) * 220) + '%';
        calm = Math.min(calm, Math.max(v, .002)); if (v > Math.max(.012, calm * 4)) { spoke++; last = t; }
        if (me.over || me.dead || t - t0 > 15000 || (spoke > 5 && t - last > 1800) || (spoke <= 5 && t - t0 > 8000)) { clearInterval(tick); r(); }     // stops by itself after a pause
      }, 50);
    });
    m.stop(); await ended; ac.close(); blob = new Blob(parts, { type: m.mimeType });
  } catch (e) {
    if (!me.dead) { if (e.name == 'NotFoundError') micOff = 'The page cannot find a microphone.'; else if (e.name == 'NotAllowedError') micOff = 'The page cannot use your microphone here. Allow the microphone and load the page again, or open the page in Chrome or Edge.'; else st.readNote = 'The microphone is busy. Wait a moment and try again.'; }
  } finally { s?.getTracks().forEach(t => t.stop()); if (mic == me) mic = null; }
  if (me.dead) return;
  if (!blob) { readDraw('[data-act=check]'); return; }
  if (myVoice) URL.revokeObjectURL(myVoice); myVoice = URL.createObjectURL(blob);
  busy = gotMB < VOICE_MB * .98 ? loading() : 'Checking your sounds …'; readDraw();
  try {
    const a = await clean(blob);
    if (!a) st.readNote = 'The page did not hear you. Move closer to the microphone and try again.';
    else {
      const h = await getEar(); setBusy('Checking your sounds …'); await new Promise(r => setTimeout(r, 40));
      const x = judge(LESSON.say[i], await h.score(a, phonesOf(LESSON.say[i])), h.near), old = st.reads[i];
      if (x.other) x.score = 0; x.best = Math.max(x.score, old?.v == 3 ? old.best : 0); st.reads[i] = x;
    }
  } catch (e) { console.error(e); st.readNote = 'The listening tool did not load. Check your internet and try again. If it still does not work, tell your teacher.'; }
  busy = ''; readDraw('[data-act=check]');
}
const leave = () => { if (mic) { mic.dead = true; mic = null; } };
V.pronunciation = () => head(PG.pron.title, PG.pron.lead)
  + guide() + `<div class="band tint"><div class="cols"><div class="stackv"><h3>Hear the difference</h3><p>Listen to the two words. Say them after the speaker.</p><div class="pairs">${LESSON.pairs.map(([a, b]) => `<div>${P('p-' + a.toLowerCase().replace(/ /g, '-').replace(/’/g, ''), a)}${P('p-' + b.toLowerCase().replace(/ /g, '-').replace(/’/g, ''), b)}</div>`).join('')}</div><div class="row">${slowBtn()}</div></div>${quiz('e4')}</div></div>
  <div class="band">${quiz('e3')}</div>
  <div class="band tint"><div class="stackv"><h2>Read aloud and use</h2><p>Listen to the sentence. Then read it aloud. The page checks every sound and shows the words to practise.</p><section class="quiz" id="read">${readHtml()}</section><p class="small">Your voice stays on your device. The page does not send it or keep it. The first time, the page loads a listening tool (17 MB), so use Wi-Fi if you can. A computer checked your sounds and it can be wrong, so also ask your teacher. Read in a quiet room.</p></div></div>` + end('pronunciation');
const machine = () => PG.machine();
// Grammar notes from LESSON.theory: {be} is yellow, [subject] is underlined.
const mark = s => s.replace(/\{([^}]*)\}/g, '<em>$1</em>').replace(/\[([^\]]*)\]/g, '<u>$1</u>');
function theory() {
  const T = LESSON.theory;
  return `<div class="band" id="theory"><div class="stackv"><h2>Form</h2><p>${T.lead}</p>${PG.grammar.forms()}
  <h3>How to make a sentence</h3><ul class="pats">${T.patterns.map(([n, p, e, c]) => `<li><b>${n}</b><span class="pat">${mark(p)}</span><span class="eg">${mark(e)}</span>${P(c, 'Listen')}</li>`).join('')}</ul><p class="small"><u class="k">Underlined</u> ${PG.grammar.under}</p></div></div>
  <div class="band tint"><div class="stackv"><h2>Use</h2><p>${PG.grammar.use}</p><ul class="uses">${T.uses.map(([n, f, e, c, w], k) => `<li>${face(f, ['#fbd5e2', '#d7e6fb', '#e2dcf6'][k % 3])}<div><h3>${n}</h3><p class="eg">${mark(e)}</p><p>${w}</p>${P(c, 'Listen')}</div></li>`).join('')}</ul></div></div>
  <div class="band"><div class="cols"><div class="stackv"><h2>${PG.grammar.notes}</h2>${T.notes.map(([n, w]) => `<div><h3>${n}</h3><p>${w}</p></div>`).join('')}</div><div class="stackv"><h2>Be careful</h2><ul class="fixes">${T.careful.map(([x, y, w]) => `<li><s>${x}</s> <b>${y}</b><span>${w}</span></li>`).join('')}</ul></div></div></div>`;
}
V.grammar = () => head(LESSON.theory.title, 'Read the notes and listen to the examples. Then do the exercises and play the game.', '<div class="row"><button class="go" data-jump="practice">Go to the exercises</button><button data-jump="game">Play the game</button><button data-jump="quiz-home">Home exercise</button></div>')
  + theory() + `<div class="band tint" id="practice"><div class="cols"><div class="quiz" id="machine">${machine()}</div>${quiz('e5')}</div></div>
  <div class="band"><div class="cols">${quiz('e6')}${quiz('e7')}</div></div><div class="band tint"><div>${Race.html()}</div></div><div class="band"><div>${quiz('home')}</div></div>` + end('grammar');
// ---- Conversations: play, then questions, then the text with yellow words (it opens after all the work is done) ----
const CONV = {
  main: { d: LESSON.dialogue, t: LESSON.times, pre: 'd-', art: () => PG.listen.art(), steps: () => HAS.listening.map(id => [`${QUIZ[id].title} (${Q(id).r.filter(right).length} of ${QUIZ[id].items.length})`, quizDone(id)]) },
  home: { d: LESSON.homeListen.dialogue, t: LESSON.homeListen.times, pre: 'h-', art: () => PG.listen.homeArt(), steps: () => [['Answer the five questions and check them', st.exam.done]] }
};
const steps = k => [['Listen to the whole conversation', !!st.heard[k]], ...CONV[k].steps()];
const isOpen = k => st.open[k] ||= steps(k).every(s => s[1]);      // once open, it stays open
const player = k => `<div class="talk idle" id="talk-${k}">${CONV[k].art()}</div><div class="row"><button class="play go" data-talk="${k}">Play the conversation</button>${slowBtn()}</div>`;
function along(k) {
  if (!isOpen(k)) return `<h2>Listen and read</h2><p>The text of the conversation opens here when you finish these steps:</p><ul class="steps">${steps(k).map(([s, ok]) => `<li class="${ok ? 'ok' : ''}">${ok ? tickIcon : '<i></i>'}<span>${s}</span></li>`).join('')}</ul>`;
  return `<h2>Listen and read</h2><p>Press play. The word you hear turns yellow. Listen, look at the word, and read aloud with the speakers. Press a small button to hear one line again.</p>
  <div class="row"><button class="play go" data-line="all" data-k="${k}">Play and read</button>${slowBtn()}</div>
  <div class="script" id="script-${k}">${CONV[k].d.map(([w, t], i) => `<div class="ln"><button class="play" data-line="${i}" data-k="${k}" aria-label="Play line ${i + 1}"></button><p><b>${w}:</b> ${t.split(' ').map(x => `<span>${x}</span>`).join(' ')}</p></div>`).join('')}</div>`;
}
let frame = 0;
function readLines(k, v, b) {
  const { d, t: T, pre } = CONV[k], lines = v == 'all' ? d.map((_, i) => i) : [+v], box = $('#script-' + k), L = [...box.children]; let now = -1;
  const clear = () => box.querySelectorAll('.w').forEach(e => e.classList.remove('w'));
  const paint = () => {
    if (now < 0) return; const t = T[now], s = au.currentTime, W = L[now].querySelectorAll('p span'); let n = -1; while (n + 1 < W.length && s >= t[n + 1]) n++;
    const w = !au.src.endsWith(`/${pre}${now + 1}.mp3`) || s > t.at(-1) + .05 ? null : W[n]; if (w ? !w.classList.contains('w') : true) { clear(); w?.classList.add('w'); }
    frame = requestAnimationFrame(paint);
  };
  play(lines.map(i => pre + (i + 1)), b, n => {
    cancelAnimationFrame(frame); clear(); L.forEach(e => e.classList.remove('now')); now = n < 0 ? -1 : lines[n];
    if (now >= 0) { L[now].classList.add('now'); const r = L[now].getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 20) scrollBy({ top: r.top - innerHeight * .4, behavior: 'smooth' }); paint(); }
  });
}
const third = d => [...new Set(d.map(x => x[0]))][2];      // a third speaker, if there is one
function playTalk(k, b) {
  const { d, pre } = CONV[k], box = $('#talk-' + k), end = d.length - 1; let at = -1;
  play(d.map((_, i) => pre + (i + 1)), b, n => {
    box.className = 'talk ' + (n < 0 ? 'idle' : d[n][0] == d[0][0] ? 'on-l' : d[n][0] == third(d) ? 'on-r' : 'on-m');
    if (n < 0 && at == end && au.ended && !st.heard[k]) { st.heard[k] = true; save(); alongDraw(k); } at = n;
  });
}
function alongDraw(k) { const e = $('#along-' + k); if (!e || $('#script-' + k)) return; e.innerHTML = along(k); if (isOpen(k)) { save(); toast('Well done! The text is open now. Listen and read.'); } }
// Home listening: choose all the answers first, then check them, as in a test.
function exam() {
  const { items } = LESSON.homeListen, { a, done } = st.exam, n = items.filter((_, i) => a[i] != null).length, ok = items.filter((x, i) => a[i] == x.a).length;
  return `<ol class="exam">${items.map((x, i) => `<li><fieldset><legend>${x.q}</legend>${x.o.map((o, j) => `<button data-exam="${i}" data-v="${j}" aria-pressed="${a[i] == j}" class="${done ? j == x.a ? 'ok' : a[i] == j ? 'no' : '' : ''}" ${done ? 'disabled' : ''}><b>${'ABCD'[j]}</b><span>${o}</span></button>`).join('')}${done ? `<p class="fb ${a[i] == x.a ? 'ok' : 'no'}">${a[i] == x.a ? 'Correct.' : `The answer is ${'ABCD'[x.a]}.`} ${x.why}</p>` : ''}</fieldset></li>`).join('')}</ol>
  <div class="row" aria-live="polite">${done ? `<b class="score">${ok} of 5</b><span>correct answers</span><button data-act="examAgain">Do it again</button>` : `<button class="go" data-act="examCheck" ${n < items.length ? 'disabled' : ''}>Check my answers</button><span class="small">${n} of ${items.length} answered</span>`}</div>`;
}
const examDraw = f => { $('#exam').innerHTML = exam(); f && $(f)?.focus({ preventScroll: true }); save(); };
V.listening = () => head(PG.listen.title, PG.listen.lead + ' First listen without the text. Then do the exercises. After that you can read the text and listen again.', '<div class="row"><button data-jump="homelisten">Home listening</button></div>')
  + `<div class="band tint"><div class="stackv">${player('main')}</div></div>
  <div class="band"><div class="cols">${quiz('e8')}${quiz('e9')}</div></div>
  <div class="band tint"><div class="stackv" id="along-main">${along('main')}</div></div>
  <div class="band"><div class="stackv"><h2 id="homelisten">Home listening: ${PG.listen.home}</h2><p>Do this at home. ${PG.listen.homeLead} The questions have four choices, A, B, C and D, like the questions in the VSTEP listening test.</p>
  <h3>Words to help you</h3><ul class="gloss">${LESSON.homeListen.words.map(([w, i, m]) => `<li><b>${w}</b> <span class="ipa">${i}</span> ${m}</li>`).join('')}</ul>${player('home')}<p>Read the questions first. Listen, and choose one answer for each question. You can listen again before you check.</p><section class="quiz" id="exam">${exam()}</section></div></div>
  <div class="band tint"><div class="stackv" id="along-home">${along('home')}</div></div>` + end('listening');
function speak() {
  const i = st.card, [q, s] = LESSON.ask[i], n = LESSON.ask.filter((_, k) => st.said[k]).length;
  return `<div class="qs">${LESSON.ask.map((_, k) => `<button data-card="${k}" aria-label="Question ${k + 1}" class="${st.said[k] ? 'ok' : ''}" ${k == i ? 'aria-current="true"' : ''}>${k + 1}</button>`).join('')}</div>
  <div class="speech">${face('emma', '#e2dcf6')}<p>${q}</p></div><div class="row">${P('q-' + (i + 1), 'Hear the question')}</div>
  <p>Start your answer like this:</p><ul class="starts">${s.map(x => `<li>${x}</li>`).join('')}</ul>
  <div class="answer" id="answer">${Answer.html()}</div>
  <div class="row"><button data-act="said">Next question</button><button data-act="random">Choose a question for me</button><span class="small" id="said-n">${n} of 10 answered</span></div>`;
}
V.speaking = () => head(PG.speak.title, 'Listen to each question and record your answer. Give two sentences or more. You get feedback with the VSTEP speaking bands. ' + PG.speak.vstep)
  + `<div class="band tint"><div class="cols"><section class="quiz" id="speak">${speak()}</section><div class="stackv"><h3>Keep the conversation going</h3><p>After your answer, ask back or react.</p><ul class="chips">${LESSON.react.map(r => `<li>${r}</li>`).join('')}</ul><h3>Example</h3><p class="quote"><b>A:</b> ${PG.speak.a}<br><b>B:</b> ${PG.speak.b}</p><div class="stackv" id="profile">${Answer.profile()}</div><h3>In class</h3><p>${PG.speak.pair}</p><p class="small">Your browser writes down your words. Some browsers send your voice to their own speech service for this. The page checks your sounds on your own device. You do not have to give real personal details.</p></div></div></div>` + end('speaking');
// LESSON.more: easier words that also count as words of the lesson. wife, wives and city, cities are one word.
// LESSON.forms: other forms of a word, such as woke up.
const forms = w => LESSON.forms?.[w] || w.replace(/y$/, '(?:y|ies)').replace(/fe$/, '(?:fe|ves)') + '(?:e?s)?';
const used = t => [...LESSON.words, ...LESSON.more || []].filter(([w]) => new RegExp('\\b' + forms(w) + '\\b', 'i').test(t)).map(w => w[0]);
const count = t => (t.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) || []).length;
// Reading. marked() finds the words and the grammar of the lesson, so that the two buttons can colour them.
const WORDS = new RegExp('\\b(' + [...LESSON.words, ...LESSON.more || []].map(([w]) => forms(w)).join('|') + ')\\b', 'gi');
const marked = t => PG.read.mark(esc(t).replace(/&#39;/g, '’').replace(WORDS, '<i class="mw">$1</i>'));
const gloss = L => `<h3>Words to help you</h3><ul class="gloss">${L.map(([w, i, m]) => `<li><b>${w}</b> <span class="ipa">${i}</span> ${m}</li>`).join('')}</ul>`;
const markBtns = () => `<div class="row tints"><button data-mark="w" aria-pressed="${st.mark == 'w'}">Colour the words of this lesson</button><button data-mark="b" aria-pressed="${st.mark == 'b'}">${PG.read.colour}</button></div>`;
// A paragraph that can be read aloud: every word is a span, and data-para is the name of its clip.
// Two words that are one word of the lesson (wakes up) get a sign first, so that both are coloured.
const PAIRS = [...LESSON.words, ...LESSON.more || []].filter(([w]) => w.includes(' ')).map(([w]) => forms(w)), PAIR = PAIRS.length && new RegExp('\\b(?:' + PAIRS.join('|') + ')\\b', 'gi');
const inPair = w => PG.read.mark(esc(w.slice(1)).replace(/^\p{L}+/u, '<i class="mw">$&</i>'));
// Words that belong to a match of a pattern, by their place in the text. PG.read.group finds grammar of two or more words (more peaceful than). Each word is coloured on its own, because the reading lights up one word at a time.
const hits = (t, rx) => { const s = new Set(); if (rx) for (const m of t.matchAll(rx)) { const n = t.slice(0, m.index).split(' ').length - 1; m[0].split(' ').forEach((_, i) => s.add(n + i)); } return s; };
const inGroup = (w, pair) => { const [, a, b, c] = w.match(/^([^\p{L}\p{N}]*)(.*?)([^\p{L}\p{N}’]*)$/su), x = esc(b).replace(/&#39;/g, '’'); return `${esc(a)}<i class="mb">${pair ? `<i class="mw">${x}</i>` : x.replace(WORDS, '<i class="mw">$1</i>')}</i>${esc(c)}`; };
const spoken = (id, t) => { const two = hits(t, PAIR), gr = hits(t, PG.read.group); return `<span data-para="${id}">${t.split(' ').map((w, i) => `<span class="wd">${gr.has(i) ? inGroup(w, two.has(i)) : two.has(i) ? inPair(' ' + w) : marked(w)}</span>`).join(' ')}</span>`; };
const hearText = (ids, label) => `<button class="play go" data-hear="${ids}">${label}</button>`;
function readText(ids, b) {
  const L = ids.map(i => $(`[data-para="${i}"]`)); let now = -1;
  const clear = () => document.querySelectorAll('.wd.w').forEach(e => e.classList.remove('w'));
  const paint = () => {
    if (now < 0) return; const t = LESSON.reading.times[ids[now]], s = au.currentTime, W = L[now].children; let n = -1; while (n + 1 < W.length && s >= t[n + 1]) n++;
    const w = !au.src.endsWith(`/${ids[now]}.mp3`) || s > t.at(-1) + .05 ? null : W[n]; if (w ? !w.classList.contains('w') : true) { clear(); w?.classList.add('w'); }
    frame = requestAnimationFrame(paint);
  };
  play(ids, b, n => {
    cancelAnimationFrame(frame); clear(); now = n;
    let x = $('#stopread'); if (!x) { x = document.createElement('button'); x.id = 'stopread'; x.className = 'go'; x.textContent = 'Stop reading'; x.onclick = stop; document.body.append(x); } x.hidden = n < 0;
    if (n >= 0) { const r = L[n].getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 20) scrollBy({ top: r.top - Math.max(90, Math.min(innerHeight * .3, innerHeight - r.height - 30)), behavior: 'smooth' }); paint(); }
  });
}
function longRead() {
  const R = LESSON.reading, L = R.levels[st.rl], n = L.text.filter(p => p[0] != '{').join(' ').split(/\s+/).length; let k = 0;
  return `<div class="stackv"><h2 id="long">${R.title}</h2><p>This is one story at three levels. Choose the level that is right for you. When it is easy, try the next one.</p>
  <div class="seg" id="levels">${LV.map(l => `<button data-level="${l}" aria-pressed="${l == st.rl}">${l}</button>`).join('')}</div><p class="small"><b>${st.rl}</b>: ${L.about} ${n} words.</p><div class="row">${hearText(L.text.filter(p => p[0] != '{').map((_, i) => `t-${st.rl}-${i + 1}`), 'Listen to the story')}${slowBtn()}</div></div>
  <div class="scene">${SCENE[R.cover]()}</div>
  <div class="readcols"><article class="text">${L.text.map(p => { const m = p.match(/^\{picture:(\w+)\}$/); return m ? `<div class="scene">${SCENE[m[1]]()}</div>` : `<p><span class="pn" aria-label="Paragraph ${++k}">${k}</span>${spoken(`t-${st.rl}-${k}`, p)} <button class="play mini one" data-hear="t-${st.rl}-${k}" aria-label="Listen to paragraph ${k}"></button></p>`; }).join('')}</article>
  <div class="stackv side2">${gloss(L.words)}${quiz('r' + st.rl)}</div></div>`;
}
V.reading = () => { const R = LESSON.reading, m = R.email; return `<div class="${st.mark ? 'mark-' + st.mark : ''}" id="texts">` + head(PG.read.title, 'Read three texts. They use the words and the grammar of this lesson. Look at the pictures first. What do you think each text is about? You can read alone first, then press Listen: the word you hear turns yellow.', `<div class="row"><button class="go" data-jump="long">Go to the long text</button></div>${markBtns()}`)
  + `<div class="band tint"><div class="stackv"><h2>${PG.read.people}</h2><div class="people">${R.people.map(([k, n, t]) => `<article class="person"><div class="scene">${SCENE[k]()}</div><div class="in"><h3>${n}</h3><p>${spoken('t-' + k, t)}</p><div class="row"><button class="play" data-hear="t-${k}">Listen</button></div></div></article>`).join('')}</div><div class="cols"><div class="stackv">${gloss(R.peopleWords)}</div>${quiz('r1')}</div></div></div>
  <div class="band"><div class="stackv"><h2>${PG.read.email}</h2><div class="cols"><article class="mail"><div class="scene">${SCENE.email()}</div><div class="in">${m.from ? `<dl><dt>From</dt><dd>${m.from}</dd><dt>To</dt><dd>${m.to}</dd><dt>Date</dt><dd>${m.date}</dd><dt>Subject</dt><dd><b>${m.subject}</b></dd></dl>` : `<h3>${m.subject}</h3>`}<div class="row">${hearText(m.body.map((_, i) => `t-email-${i + 1}`), m.from ? 'Listen to the email' : 'Listen to the text')}${slowBtn()}</div>${m.body.map((p, i) => `<p>${spoken(`t-email-${i + 1}`, p)}</p>`).join('')}</div></article><div class="stackv">${gloss(R.emailWords)}${quiz('r2')}</div></div></div></div>
  <div class="band tint"><div class="stackv" id="longread">${longRead()}</div></div>
  <div class="band"><div class="cols">${quiz('r4')}<div class="stackv"><h3>Talk about it</h3><p>Ask and answer with a partner.</p><ul>${R.talk.map(t => `<li>${t}</li>`).join('')}</ul></div></div></div></div>` + end('reading'); };
V.writing = () => Write.html()
  + `<div class="band"><div class="stackv"><h3>At home</h3><ul>${PG.home.map(x => `<li>${x}</li>`).join('')}</ul></div></div>` + end('writing');
function end(p) { const i = PARTS.findIndex(x => x[0] == p), a = PARTS[i - 1], b = PARTS[i + 1]; return `<div class="band"><div class="end"><a href="#${a[0]}"><button tabindex="-1">Back: ${a[1]}</button></a><a href="#${b ? b[0] : 'start'}"><button class="go" tabindex="-1">${b ? 'Next: ' + b[1] : 'See my progress'}</button></a></div></div>`; }

// ---- Page ----
const here = () => PARTS.some(p => '#' + p[0] == location.hash) ? location.hash.slice(1) : 'start';
function nav() { const h = here(); $('#nav').innerHTML = PARTS.map(([k, t]) => `<a href="#${k}" ${k == h ? 'aria-current="page"' : ''}>${t}${partDone(k) ? tickIcon : ''}</a>`).join(''); const c = $('#nav [aria-current]'), n = $('#nav'); n.scrollLeft = c.offsetLeft - n.clientWidth / 2 + c.clientWidth / 2; }
function show(top = true) { leave(); Race.stop(); Answer.drop(); Write.drop(); Chat.stop(); stop(); main.innerHTML = V[here()](); nav(); if (top) scrollTo(0, 0); }
function town(k) { st.town = k; document.querySelectorAll('[data-town]').forEach(e => { e.tagName == 'BUTTON' ? e.setAttribute('aria-pressed', e.dataset.town == k) : e.classList.toggle('sel', e.dataset.town == k); }); $('#townsay').innerHTML = PG.vocab.spot(k); play(['m-' + k]); save(); }
const act = {
  slow() { st.slow = !st.slow; au.playbackRate = st.slow ? .75 : 1; document.querySelectorAll('[data-act=slow]').forEach(e => { e.textContent = 'Slow speed: ' + (st.slow ? 'on' : 'off'); e.setAttribute('aria-pressed', st.slow); }); save(); },
  mouth() { mouthGo(); },
  check,
  mine(b) { play([myVoice], b); },
  all(b) { const set = b.dataset.set, to = !allBack(set); stop(); SETS[set].forEach(([w]) => flip(w, to)); },
  examCheck() { st.exam.done = true; examDraw('[data-act=examAgain]'); $('#exam').scrollIntoView({ block: 'start' }); alongDraw('home'); },
  examAgain() { st.exam = { a: [], done: false }; examDraw('[data-exam]'); $('#exam').scrollIntoView({ block: 'start' }); },
  said() { Answer.drop(); st.card = (st.card + 1) % 10; stop(); $('#speak').innerHTML = speak(); $('#speak').scrollIntoView({ block: 'start' }); nav(); save(); },
  random() { Answer.drop(); let l = LESSON.ask.map((_, i) => i).filter(i => i != st.card && !st.said[i]); if (!l.length) l = LESSON.ask.map((_, i) => i).filter(i => i != st.card); st.card = l[Math.random() * l.length | 0]; stop(); $('#speak').innerHTML = speak(); save(); play(['q-' + (st.card + 1)], $('#speak [data-play]')); },
  async copy() { try { await navigator.clipboard.writeText(Write.text()); toast('Copied. Now paste it in a message to your teacher.'); } catch (e) { $('#text').select(); toast('Your text is selected. Press Ctrl+C or Copy.'); } },
  clear(b) { if (b.dataset.sure) { Answer.clear(); st = blank(); Race.init(st.race, b => { st.race = b; save(); }); save(); show(); toast('Your work is cleared.'); } else { b.dataset.sure = 1; b.textContent = 'Press again to clear everything'; } }
};
main.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (a && e.target.tagName == 'BUTTON') { e.preventDefault(); location.hash = a.getAttribute('href'); return; }
  const b = e.target.closest('button,[data-town],[data-flip]'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.play) play(d.play.split(','), b, d.play.includes(',') && /\b(go|set)\b/.test(b.className) ? n => (b.classList.contains('set') ? MORE : LESSON.words).forEach(([w], i) => $('#card-' + slug(w))?.classList.toggle('now', i == n)) : null);
  else if (d.flip) flip(d.flip, !st.flip[d.flip], true);
  else if (d.town) town(d.town);
  else if (d.read) { st.read = +d.read; st.readNote = ''; if (myVoice) { URL.revokeObjectURL(myVoice); myVoice = ''; } stop(); readDraw(`[data-read="${d.read}"]`); }
  else if (d.how) { st.snd = LESSON.sounds.findIndex(x => x.s == d.how); if (!$('#guide')) { save(); addEventListener('hashchange', () => { $('#guide').scrollIntoView(); mouthGo(); }, { once: true }); location.hash = '#pronunciation'; return; } $('#sndbtns').innerHTML = soundBtns(); $('#sndinfo').innerHTML = soundInfo(); $('#guide').scrollIntoView({ behavior: 'smooth' }); mouthGo(); save(); }
  else if (d.snd) { st.snd = +d.snd; stop(); $('#sndbtns').innerHTML = soundBtns(); $('#sndinfo').innerHTML = soundInfo(); $(`[data-snd="${d.snd}"]`).focus(); mouthGo(); save(); }
  else if (d.pick) answer(d.pick, d.v);
  else if (d.tile || d.untile) {       // word buttons: each word goes to the end of the answer
    const id = d.tile || d.untile, i = $('#in-' + id), L = document.querySelectorAll(`[data-tile="${id}"]`);
    if (d.tile) { i.value = (i.value.trim() + ' ' + b.textContent).trim(); b.disabled = true; if ([...L].every(x => x.disabled)) i.form.querySelector('.go').focus(); } else { i.value = ''; L.forEach(x => { x.disabled = false; }); }
    st.draft[id + Q(id).i] = i.value; save();
  }
  else if (d.goto) { Q(d.goto).i = +d.i; stop(); draw(d.goto, `[data-goto][data-i="${d.i}"]`); }
  else if (d.next) { const s = Q(d.next), n = QUIZ[d.next].items.length; do s.i = (s.i + 1) % n; while (right(s.r[s.i])); stop(); draw(d.next, 'input,.opts button'); const it = QUIZ[d.next].items[s.i]; if (it.audio) play([it.audio], $(`#quiz-${d.next} [data-play]`)); }
  else if (d.redo) { st.q[d.redo] = { i: 0, r: [] }; draw(d.redo, 'input,.opts button'); }
  else if (d.subj) { st.subj = +d.subj; $('#machine').innerHTML = machine(); $(`[data-subj="${d.subj}"]`).focus(); save(); }
  else if (d.form) { st.form = +d.form; $('#machine').innerHTML = machine(); $(`[data-form="${d.form}"]`).focus(); save(); }
  else if (d.card) { Answer.drop(); st.card = +d.card; stop(); $('#speak').innerHTML = speak(); $(`[data-card="${d.card}"]`).focus(); save(); }
  else if (d.hear) readText(d.hear.split(','), b);
  else if (d.level) { stop(); st.rl = d.level; $('#longread').innerHTML = longRead(); $(`[data-level="${d.level}"]`).focus({ preventScroll: true }); nav(); save(); }
  else if (d.mark) { st.mark = st.mark == d.mark ? '' : d.mark; $('#texts').className = st.mark ? 'mark-' + st.mark : ''; document.querySelectorAll('[data-mark]').forEach(e => e.setAttribute('aria-pressed', e.dataset.mark == st.mark)); save(); }
  else if (d.race) Race.press(d);
  else if (d.line) readLines(d.k, d.line, b);
  else if (d.talk) playTalk(d.talk, b);
  else if (d.exam) { st.exam.a[d.exam] = +d.v; examDraw(`[data-exam="${d.exam}"][data-v="${d.v}"]`); }
  else if (d.jump) $('#' + d.jump).scrollIntoView({ behavior: 'smooth' });
  else if (d.act) act[d.act](b);
});
main.addEventListener('keydown', e => { if ((e.key == 'Enter' || e.key == ' ') && e.target.matches?.('g[data-town]')) { e.preventDefault(); town(e.target.dataset.town); } });
main.addEventListener('submit', e => { e.preventDefault(); const id = e.target.dataset.type; answer(id, $('#in-' + id).value); });
main.addEventListener('input', e => { if (e.target.id.startsWith('in-')) { const id = e.target.id.slice(3); st.draft[id + Q(id).i] = e.target.value; } save(); });
addEventListener('hashchange', () => show());
const boot = d => { let s = d && d.q ? d : null; if (!s) try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} st = Object.assign(blank(), s || {}); st.w = Object.assign(Write.blank(), st.w); for (const k of ['heard', 'open']) if (typeof st[k] != 'object') st[k] = { main: st[k] };      // older saved work
  if (!st.chat?.log) st.chat = Chat.fresh();
  Answer.init({ state: () => st, save, nav, hush: stop, play, tips, clean, getEar, marks() { document.querySelectorAll('[data-card]').forEach(b => b.classList.toggle('ok', !!st.said[b.dataset.card])); const n = $('#said-n'); if (n) n.textContent = LESSON.ask.filter((_, k) => st.said[k]).length + ' of 10 answered'; } });
  Write.init({ state: () => st, save, nav, hush: stop, toast, used, count, quiz, done: quizDone, face, P });
  Chat.init({ get: () => st.chat, save, hush: stop, slow: () => st.slow });
  Race.init(st.race, b => { st.race = b; save(); }); show(false); };
PG = LESSON.page({ P, quiz, mark, state: () => st, moreCards });
const hot = window.claude?.hot; hot?.snapshot?.(() => st);
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
