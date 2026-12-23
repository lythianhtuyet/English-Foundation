// River race: a grammar game. LESSON.game in lesson.js holds the questions, so a new lesson only needs new questions there.
//   {t:'pick', q:'She _ from Hue.', o:[…], a:'is', p:'be'}      choose the missing word
//   {t:'judge', q:'She friendly.', fix:'She is friendly.', p:'miss'}      right or wrong? (no fix = the sentence is right)
//   {t:'order', a:'Is|she|a|teacher|?', p:'ask'}      put the words in order
const Race = (() => {
  const END = 10, SPEED = { slow: 14, normal: 9, fast: 6 };      // steps to the market; seconds for each step of the other boat
  const NAMES = { slow: 'Slow boat', normal: 'Normal', fast: 'Fast boat', two: 'Two players' };
  let g = null, tick = 0, wait = 0, mode = 'slow', sound = true, ac = null, best = {}, onBest = () => { };
  const $ = s => document.querySelector(s), esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const load = n => Array.from({ length: Math.min(n, 9) }, (_, i) => `<circle cx="${-74 + i % 5 * 24 + (i > 4 ? 12 : 0)}" cy="${i > 4 ? -26 : -7}" r="12" fill="${['#f2a51d', '#d8322f', '#7ab648'][i % 3]}"/>`).join('');
  const boatSvg = (n, c) => `<svg viewBox="-135 -80 270 118" aria-hidden="true">${boat(0, 0, 1, load(n) + seller)}<path d="M-104 0V-58L-62-44L-104-30" fill="${c}" stroke="${c}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  function tone(...f) {
    if (!sound) return; try { ac ||= new AudioContext(); ac.resume(); f.forEach((h, i) => { const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + i * .11; o.type = 'triangle'; o.frequency.value = h; v.gain.setValueAtTime(.12, t); v.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(v).connect(ac.destination); o.start(t); o.stop(t + .24); }); } catch (e) { }
  }
  const lane = i => `<div class="lane"><div class="boatw" id="boat${i}" style="--p:${(g ? g.pos[i] : i ? 0 : 0) / END}">${boatSvg(g ? g.right[i] : 3, i ? '#ffc72c' : '#cf2c66')}<b>${mode == 'two' ? 'Player ' + (i + 1) : i ? 'Bay’s boat' : 'You'}</b></div></div>`;
  const scene = () => `<div class="river" role="img" aria-label="Two boats on the river. The market is on the right."><svg class="water" viewBox="0 0 1000 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round">${[[90, 40], [330, 70], [610, 34], [800, 84], [200, 140], [480, 170], [740, 150], [900, 196]].map(([x, y]) => `<path d="M${x} ${y}q14-9 28 0t28 0"/>`).join('')}</g>${lotus(430, 24, .5)}${lotus(560, 196, .6)}${lotus(860, 128, .45)}</svg>${lane(0)}${lane(1)}<div class="market" aria-hidden="true"><svg viewBox="0 0 70 200" preserveAspectRatio="none"><path fill="#ffc72c" d="M0 0H70V200H0Z"/><path d="M0 0H23V29H0ZM46 0H70V29H46ZM23 29H46V57H23ZM0 57H23V86H0ZM46 57H70V86H46ZM23 86H46V114H23ZM0 114H23V143H0ZM46 114H70V143H46ZM23 143H46V171H23ZM0 171H23V200H0ZM46 171H70V200H46Z" fill="#12343a"/></svg><b>Cai Rang market</b></div></div>`;
  const setup = () => `<p>Your boat goes to Cai Rang floating market. Each right answer moves your boat. Three right answers in a row give you a good wind: two steps!</p>
    <div class="seg" role="group" aria-label="Type of game">${Object.entries(NAMES).map(([k, t]) => `<button data-race="mode" data-v="${k}" aria-pressed="${k == mode}">${t}${best[k] ? ` <span aria-label="best: ${best[k]} stars">${'★'.repeat(best[k])}</span>` : ''}</button>`).join('')}</div>
    <p class="small">${mode == 'two' ? 'Use one phone or computer. Take turns: Player 1, then Player 2.' : `Bay’s boat moves every ${SPEED[mode]} seconds. It waits when you read an explanation.`}</p>
    <div class="row"><button class="go" data-race="start">Start the race</button><button data-race="sound" aria-pressed="${sound}">Sound: ${sound ? 'on' : 'off'}</button></div>`;
  const line = (q, w) => esc(q).replace('_', w ? `<em>${w}</em>` : '<span class="gap"></span>');
  const full = q => q.t == 'pick' ? q.q.replace('_', q.a).replace(' ’m', '’m') : q.t == 'judge' ? q.fix || q.q : q.a.split('|').join(' ').replace(/ ([.?,])/g, '$1');
  function ask() {
    const q = g.q, who = mode == 'two' ? `<b class="who w${g.turn}">Player ${g.turn + 1}</b>` : '';
    const body = q.t == 'pick' ? `<p>${who}Choose the right word.</p><p class="ask big">${line(q.q)}</p><div class="opts">${q.o.map(o => `<button data-race="answer" data-v="${o}">${o}</button>`).join('')}</div>`
      : q.t == 'judge' ? `<p>${who}Is this sentence right or wrong?</p><p class="ask big">${esc(q.q)}</p><div class="opts"><button data-race="answer" data-v="right">Right</button><button data-race="answer" data-v="wrong">Wrong</button></div>`
        : `<p>${who}Press the words in the right order.</p><p class="ask big made" aria-live="polite">${g.made.map(i => esc(g.words[i])).join(' ') || '<span class="gap"></span>'} ${g.end}</p><div class="opts">${g.words.map((w, i) => `<button data-race="word" data-v="${i}" ${g.made.includes(i) ? 'disabled' : ''}>${esc(w)}</button>`).join('')}<button class="mini" data-race="undo" ${g.made.length ? '' : 'disabled'}>Go back</button></div>`;
    return `<div tabindex="-1" id="raceq" class="stackv">${body}</div>`;
  }
  const verdict = () => `<div tabindex="-1" id="raceq" class="stackv" aria-live="polite">${g.last.ok ? `<p class="fb ok">${g.last.wind ? 'Right! Three in a row: a good wind!' : 'Right!'} ${esc(full(g.q))}</p>` : `<p class="fb no">Not yet. ${g.q.t == 'judge' && !g.q.fix ? 'This sentence is right' : 'The right sentence'}: ${esc(full(g.q))}</p><p>${LESSON.game.points[g.q.p][1]}</p><div class="row"><button class="go" data-race="next">Go on</button></div>`}</div>`;
  function over() {
    const two = mode == 'two', w = g.win, bad = Object.entries(g.bad).sort((a, b) => b[1] - a[1]);
    return `<div tabindex="-1" id="raceq" class="stackv"><h3>${two ? `Player ${w + 1} wins the race!` : w ? 'Bay’s boat got there first. Try again!' : 'You win! Your boat is at the market.'}</h3>
      ${two ? '' : `<p class="stars" role="img" aria-label="${g.stars} of 3 stars">${'★'.repeat(g.stars)}<span>${'★'.repeat(3 - g.stars)}</span></p>`}<p>${two ? `Right answers: Player 1 has ${g.right[0]}, Player 2 has ${g.right[1]}.` : `Right answers: ${g.right[0]}. Mistakes: ${g.miss}.`}</p>
      ${bad.length ? `<p><b>Look at these points again:</b></p><ul>${bad.map(([p]) => `<li><b>${LESSON.game.points[p][0]}:</b> ${LESSON.game.points[p][1]}</li>`).join('')}</ul>` : !two && w ? '' : '<p><b>No mistakes. Excellent!</b></p>'}
      <div class="row"><button class="go" data-race="start">Play again</button><button data-race="menu">Change the game</button></div></div>`;
  }
  const html = () => `<div class="stackv"><h2 id="game">Game: River race</h2>${scene()}<div class="quiz" id="race">${panel()}</div></div>`;
  const panel = () => !g ? setup() : g.state == 'new' ? '' : g.state == 'ask' ? ask() : g.state == 'told' ? verdict() : over();
  function draw(focus = true) { const e = $('#race'); if (!e) return; e.innerHTML = panel(); if (focus) $('#raceq')?.focus({ preventScroll: true }); }
  const move = i => { const e = $('#boat' + i); if (e) { e.style.setProperty('--p', Math.min(g.pos[i], END) / END); e.querySelector('svg').outerHTML = boatSvg(g.right[i], i ? '#ffc72c' : '#cf2c66'); } };
  const redraw = () => { const e = $('#game')?.parentElement.parentElement; if (e) e.innerHTML = html(); };
  function stop() { clearInterval(tick); clearTimeout(wait); g = null; }
  function next() {
    clearTimeout(wait); if (g.state == 'told' && mode == 'two') g.turn = 1 - g.turn;
    if (!g.deck.length) g.deck = mix(LESSON.game.items); g.q = g.deck.shift(); g.state = 'ask'; g.made = [];
    if (g.q.t == 'order') { const w = g.q.a.split('|'), end = w.pop(); if (!/^I(’m)?$/.test(w[0]) && !LESSON.game.names.includes(w[0])) w[0] = w[0][0].toLowerCase() + w[0].slice(1); g.end = end; do g.words = mix(w); while (g.words.join() == w.join()); g.goal = w.join(' '); }
    draw();
  }
  function start() {
    stop(); g = { pos: [0, 0], right: [0, 0], row: [0, 0], miss: 0, bad: {}, turn: 0, deck: [], state: 'new' };
    // the first questions are the easy kind; then all kinds together
    const all = mix(LESSON.game.items), easy = all.filter(q => q.t == 'pick').slice(0, 2); g.deck = [...easy, ...all.filter(q => !easy.includes(q))];
    redraw(); next(); let s = 0;
    if (mode != 'two') tick = setInterval(() => { if (g?.state != 'ask' || document.hidden) return; if ((s += .25) >= SPEED[mode]) { s = 0; g.pos[1]++; move(1); if (g.pos[1] >= END) finish(1); } }, 250);
  }
  function finish(w) {
    clearInterval(tick); clearTimeout(wait); g.state = 'over'; g.win = w; g.stars = w ? 1 : g.miss < 2 ? 3 : 2;
    if (mode != 'two' && !w && g.stars > (best[mode] || 0)) { best[mode] = g.stars; onBest(best); }
    w && mode != 'two' ? tone(330, 262) : tone(523, 659, 784, 1047); draw();
  }
  function answer(ok) {
    const t = g.turn; g.state = 'told'; g.last = { ok };
    if (ok) {
      g.right[t]++; g.row[t]++; g.last.wind = g.row[t] % 3 == 0; g.pos[t] += g.last.wind ? 2 : 1; move(t); tone(523, 784);
      draw(); wait = setTimeout(() => g.pos[t] >= END ? finish(t) : next(), g.last.wind ? 1900 : 1400);
    } else { g.row[t] = 0; g.miss++; g.bad[g.q.p] = (g.bad[g.q.p] || 0) + 1; g.deck.splice(3, 0, g.q); tone(247, 208); draw(); }       // the question comes back later
  }
  const on = {
    mode(v) { mode = v; g = null; redraw(); $(`[data-race=mode][data-v=${v}]`)?.focus({ preventScroll: true }); }, start, next,
    menu() { stop(); redraw(); $('[data-race=start]')?.focus({ preventScroll: true }); },
    sound() { sound = !sound; draw(false); $('[data-race=sound]')?.focus({ preventScroll: true }); tone(523, 784); },
    answer(v) { if (g.state == 'ask') answer(g.q.t == 'pick' ? v == g.q.a : (v == 'right') == !g.q.fix); },
    word(v) { if (g.state != 'ask') return; g.made.push(+v); if (g.made.length == g.words.length) answer(g.made.map(i => g.words[i]).join(' ') == g.goal); else { draw(false); $('#race [data-race=word]:not(:disabled)')?.focus({ preventScroll: true }); } },
    undo() { g.made.pop(); draw(false); $('#race [data-race=word]:not(:disabled)')?.focus({ preventScroll: true }); }
  };
  return { html, stop, press: d => on[d.race](d.v), init(b, f) { best = b; onBest = f; }, peek: () => g };
})();
