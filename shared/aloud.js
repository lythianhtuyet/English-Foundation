// Turns the numbers from voice/hear.js into colours. No page code here, so it can be tested alone.
// LESSON.say holds one list per sentence: [word, 'ipa:SOUND ipa:SOUND …', 'name' for names, which are not checked].
//   A|B  both sounds are right      ?  a weak sound that can be silent here, such as h in "her"
//   no ipa before ':'  a sound that is not shown or checked
// link() then adds the rules of connected speech between two words, so the data does not need them.
const VOW = /^(AA|AE|AH|AO|AW|AY|EH|ER|EY|IH|IY|OW|OY|UH|UW)$/, STOP = /^[PBTDKG]$/, NASAL = /^(M|N|NG)$/, VOICELESS = /^(P|T|K|F|TH|S|SH|CH|HH)$/;
const PLACE = { P: 'M', B: 'M', M: 'M', K: 'NG', G: 'NG' };       // /n/ moves to the place of the next sound
const segsOf = s => s.split(' ').map(x => { const [ipa, p] = x.split(':'); return { ipa, p: p.replace('?', ''), free: p.endsWith('?'), link: '' }; });
function link(say) {
  const W = say.map(w => segsOf(w[1]));
  W.forEach((w, i) => {
    if (!W[i + 1] || /[.,!?;:]$/.test(say[i][0])) return;              // no linking across a pause
    const n = W[i + 1].find(g => !g.free) || W[i + 1][0], first = W[i + 1][0], b = n.p.split('|')[0], z = w.at(-1), a = z.p.split('|')[0];
    if (VOW.test(first.p.split('|')[0]) || VOW.test(a) || VOW.test(b) && !first.free) return;        // a last consonant before a vowel is joined and heard clearly
    const f = first.p.split('|')[0];
    if (a == f) { z.link = 'same'; first.p = '='; }                       // nice city: one long sound
    else if (STOP.test(a)) {
      z.link = 'hold';                                                    // isn't my, first language: the stop is held, no air
      const y = w.at(-2);
      if (y && NASAL.test(y.p.split('|')[0])) { if (NASAL.test(f)) y.link = 'same'; else if (y.p == 'N' && PLACE[f]) y.p += '|' + PLACE[f]; }      // isn't my: /n/ runs into /m/
      if (f == 'Y') z.p += a == 'T' ? '|CH' : a == 'D' ? '|JH' : '';       // don't you
    }
    else if (a == 'N' && PLACE[f]) z.p += '|' + PLACE[f];                 // ten people
    else if (a == 'S' && /^(SH|Y)$/.test(f)) z.p += '|SH';                // this year
    else if (a == 'Z' && /^(SH|Y|JH|CH)$/.test(f)) z.p += '|ZH' + (VOICELESS.test(f) ? '|SH|S' : '');       // is Japanese
    else if (a == 'Z' && VOICELESS.test(f)) z.p += '|S';                  // is Tran: /z/ loses its voice
  });
  return W;
}
const phonesOf = say => link(say).flatMap(w => w.map(g => g.p)).filter(p => p != '=');
// How strict the check is. A sound is right from the first number up, and missing or wrong below the second.
// These came from readings with and without the last sounds, also with noise and with soft endings. Higher numbers = stricter.
const LEVEL = { mid: [.05, .01], end: [.1, .02], stop: [.05, .01] }, FAINT = -14.5;
// The same mouth position with and without voice. At the end of a word the voice is often lost in natural speech, so both are right.
const PAIR = { B: 'P', D: 'T', G: 'K', V: 'F', Z: 'S', JH: 'CH', DH: 'TH' }, sameMouth = (p, h) => PAIR[p] == h || PAIR[h] == p;
const levelOf = (g, end, last, heard) => !end || heard ? LEVEL.mid : last && STOP.test(g.p) ? LEVEL.stop : LEVEL.end;
const IPA_OF = { B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z' };
// got: one {p, heard} for each sound. near(want, heard): are the two sounds close?
function judge(say, got, near) {
  let k = -1; const W = link(say);
  const words = say.map(([show, , name], i) => {
    const snd = W[i].map((g, n, l) => {
      if (g.p != '=') k++;
      let { p, heard, gone } = got[k], c = 'good', as = ''; const end = n == l.length - 1, last = end && /[.!?]$/.test(show);
      if (end && p < .1 && gone > FAINT) heard = '';       // almost nothing was there, so call it missing
      const [good, bad] = levelOf(g, end, last, heard);
      if (name || g.free && p < .9) c = 'skip';
      else if (g.link) c = 'link';           // right with or without the air, so never an error
      else if (p < good && !(end && sameMouth(g.p, heard) && gone < FAINT - 2)) {
        if (!heard) c = p < bad ? 'lost' : 'near';
        else { c = p < bad && !near(g.p, heard) ? 'lost' : 'near'; if (p < .1) as = IPA_OF[heard] || ''; }
      }
      return { ipa: g.ipa, c, as, p, link: g.link };
    }).filter(g => g.ipa);
    const has = c => snd.some(g => g.c == c);
    return { show, snd, state: name ? 'name' : has('lost') ? 'miss' : has('near') ? 'almost' : 'clear' };
  });
  const c = words.filter(w => w.state != 'name'), all = c.flatMap(w => w.snd).filter(g => g.c != 'skip' && g.c != 'link');
  const score = c.reduce((t, w) => t + (w.state == 'clear' ? 1 : w.state == 'almost' ? .5 : 0), 0) / c.length;
  return { v: 3, words, score: Math.round(score * 100), other: all.filter(g => g.c == 'lost').length > all.length * (score < .3 ? .3 : .5) };   // other: this was not the sentence
}
if (typeof module != 'undefined') module.exports = { judge, phonesOf, link };
