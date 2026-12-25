/* Turns the learner's voice into words, for the chat and for the ten questions.
   It uses the page's dictation where the viewer has it, then the browser's own speech recognition. */
const Ears = (() => {
  const wait = {}, use = n => wait[n] ||= window.claude?.use ? window.claude.use(n).then(x => x || null, () => null) : Promise.resolve(null);
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dic = null, rec = null, noMic = '';
  const put = () => rec && rec.on.text([rec.done, rec.live].map(x => x.trim()).filter(Boolean).join(' '));
  function heard(why = '') { const me = rec; if (!me) return; put(); rec = null; me.on.end([me.done, me.live].join(' ').replace(/\s+/g, ' ').trim(), why, [...new Set(me.alts)].filter(Boolean)); }
  // The first words get lost if the learner speaks before the microphone is on, so the page says when to start.
  const ready = () => { if (rec) rec.ready = true; document.querySelectorAll('.earstate').forEach(e => { e.textContent = SPEAK; }); }, SPEAK = 'Listening … Speak now.', state = () => `<span class="hear earstate" role="status">${!rec || rec.ready ? SPEAK : 'Get ready …'}</span>`;
  function refused(code) { return noMic = code == 'audio-capture' ? 'The page cannot find a microphone. Type your answer.' : 'The page cannot use your voice here. Type your answer, or open the page in Chrome or Edge and allow the microphone.'; }
  function start(on) {
    const old = rec; drop(); old?.on.cut?.(); const me = rec = { on, done: '', live: '', alts: [], sr: null };
    if (dic) {
      dic.start().catch(e => {
        let why = 'Press Record again when you are ready.';
        if (e?.code == 'not_granted') { dic = null; why = refused(); } else if (e?.code != 'dismissed') { dic = null; why = Speech ? 'The recording did not start. Press Record again.' : refused(); }
        if (rec == me) heard(why);
      });
    } else {
      let why = '', base = '', tries = 0; const t0 = Date.now();
      const go = () => {
        const r = me.sr = new Speech(); r.lang = 'en-GB'; r.continuous = true; r.interimResults = true; r.maxAlternatives = 5; let alts = [];
        r.onaudiostart = () => rec == me && ready();
        r.onresult = e => { if (rec != me) return; me.done = base; me.live = ''; alts = []; for (const x of e.results) { me[x.isFinal ? 'done' : 'live'] += x[0].transcript + ' '; if (x.isFinal) for (let k = 1; k < x.length; k++) alts.push(x[k].transcript.trim()); } put(); };
        r.onerror = e => { if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(e.error)) why = refused(e.error); else if (e.error == 'network') why = 'The recording needs the internet. Try again, or type your answer.'; };
        // The browser stops by itself when the learner thinks for a few seconds. Then it starts again, so the end of the answer is not lost.
        r.onend = () => { if (rec != me) return; me.alts.push(...alts); alts = []; if (me.live) { me.done += ' ' + me.live + ' '; me.live = ''; } base = me.done; if (me.over || why || Date.now() - t0 > 130000 || ++tries > 40) heard(why); else try { go(); } catch (e) { heard(); } };
        r.start();
      };
      try { go(); } catch (e) { setTimeout(() => rec == me && heard(refused())); }
    }
    return me;
  }
  async function finish() { const me = rec; if (!me) return; me.over = true; if (me.sr) { try { me.sr.stop(); } catch (e) {} return; } try { await dic.stop(); } catch (e) {} if (rec == me) heard(); }
  function drop() { const me = rec; rec = null; if (!me) return; try { me.sr ? me.sr.abort() : dic?.stop()?.catch?.(() => {}); } catch (e) {} }
  use('dictation').then(x => {
    if (!x) return; dic = x;
    x.onPartial(({ text }) => { if (rec && !rec.sr) { rec.live = text; put(); } });
    x.onFinal(({ text }) => { if (rec && !rec.sr) { rec.done += ' ' + text; rec.live = ''; put(); } });
    x.onState(({ state }) => { if (!rec || rec.sr) return; if (state == 'listening') { rec.began = true; ready(); } else if (state == 'idle' && rec.began) { const me = rec; setTimeout(() => rec == me && heard(), 300); } });
  });
  return { ready: (n, f) => use(n).then(f), start, finish, drop, state, can: () => !noMic && !!(dic || Speech), off: () => noMic };
})();
