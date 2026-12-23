// Turns the words of a free answer into the sound lists that aloud.js and voice/hear.js use.
// voice/words.txt holds one word and its British sounds on each line; ^ marks names such as Vietnam.
const Say = (() => {
  const MAP = { A: ['eɪ', 'EY'], I: ['aɪ', 'AY'], W: ['aʊ', 'AW'], Y: ['ɔɪ', 'OY'], Q: ['əʊ', 'OW'], 'ʤ': ['dʒ', 'JH'], 'ʧ': ['tʃ', 'CH'],
    'ɑː': ['ɑː', 'AA|AE|AH'], 'ɔː': ['ɔː', 'AO|AA|OW'], 'ɜː': ['ɜː', 'ER|AH'], 'iː': ['iː', 'IY|IH'], 'uː': ['uː', 'UW|UH'], 'ɪə': ['ɪə', 'IY|IH'], 'ɛə': ['eə', 'EH|AE|EY'], 'ʊə': ['ʊə', 'UH|AO|UW'],
    'ɒ': ['ɒ', 'AA|AO|AH'], 'ʌ': ['ʌ', 'AH|AA'], 'ɛ': ['e', 'EH|AE'], a: ['æ', 'AE|EH|AA'], 'ɪ': ['ɪ', 'IH|IY|EH|AH'], i: ['i', 'IY|IH'], u: ['u', 'UW|UH'], 'ʊ': ['ʊ', 'UH|UW|AH'], 'ə': ['ə', 'AH|IH|EH|AE|ER|AA|UH'], 'ᵊ': ['', 'AH|IH|ER|EH'],
    'ɹ': ['r', 'R'], 'ŋ': ['ŋ', 'NG'], 'θ': ['θ', 'TH'], 'ð': ['ð', 'DH'], 'ʃ': ['ʃ', 'SH'], 'ʒ': ['ʒ', 'ZH|JH|SH'], j: ['j', 'Y'], h: ['h', 'HH'], 'ɡ': ['ɡ', 'G'], b: ['b', 'B'], d: ['d', 'D'], f: ['f', 'F'], k: ['k', 'K'], l: ['l', 'L'], m: ['m', 'M'], n: ['n', 'N'], p: ['p', 'P'], s: ['s', 'S'], t: ['t', 'T'], v: ['v', 'V'], w: ['w', 'W'], z: ['z', 'Z'] };
  const ISV = /^(AA|AE|AH|AO|AW|AY|EH|ER|EY|IH|IY|OW|OY|UH|UW)/;
  // Little words are weak in natural speech, so more than one vowel is right, and /h/ or /d/ can go.
  const WEAK = { a: 'ə:AH|EY|AE?', an: 'ə:AH|AE|EH? n:N', and: 'ə:AE|AH|EH? n:N d:D?', the: 'ð:DH ə:AH|IY|IH?', of: 'ə:AH|AA|AO? v:V', to: 't:T|D ə:AH|UW|UH|IH?', from: 'f:F r:R ə:AH|AA|AO? m:M', for: 'f:F ə:ER|AO|AH|AA?', at: 'ə:AE|AH|EH? t:T', as: 'ə:AE|AH|EH? z:Z', are: 'ɑː:AA|ER|AH|AE', or: 'ɔː:AO|ER|AA|OW', can: 'k:K ə:AE|AH|EH|IH? n:N', is: 'ɪ:IH|AH|IY z:Z', his: 'h:HH? ɪ:IH|IY|AH z:Z', her: 'h:HH? ɜː:ER|AH', he: 'h:HH? iː:IY|IH', him: 'h:HH? ɪ:IH|IY|AH m:M', have: 'h:HH? æ:AE|AH|EH v:V', has: 'h:HH? æ:AE|AH|EH z:Z', had: 'h:HH? æ:AE|AH|EH d:D', was: 'w:W ə:AH|AA|AO? z:Z', were: 'w:W ɜː:ER|AH', your: 'j:Y ɔː:AO|ER|UH|AH', my: 'm:M aɪ:AY', that: 'ð:DH æ:AE|AH|EH t:T', but: 'b:B ʌ:AH|AA t:T', 'i': 'aɪ:AY', student: 'ˈs:S t:T|CH juː:UW|UH d:D|JH|T|N? :AH|IH? n:N t:T', students: 'ˈs:S t:T|CH juː:UW|UH d:D|JH|T|N? :AH|IH? n:N t:T? s:S', in: 'ɪ:IH|AH|IY|EH? n:N', live: 'ˈl:L ɪ:IH|IY|AY v:V', lives: 'ˈl:L ɪ:IH|IY|AY v:V z:Z', read: 'ˈr:R iː:IY|EH|IH d:D', use: 'ˈj:Y uː:UW|UH z:Z|S', "i'm": 'aɪ:AY|AH m:M', "it's": 'ɪ:IH|IY t:T s:S', 'it': 'ɪ:IH|IY t:T', there: 'ð:DH eə:EH|ER|AE?', "isn't": 'ˈɪ:IH|IY z:Z :AH|IH n:N t:T' };
  const PLACE = /\b(can tho|ca mau|an giang|tien giang|hau giang|kien giang|ben tre|soc trang|tra vinh|vinh long|long xuyen|long an|sa dec|bac lieu|dong thap|nha trang|ho chi minh|da nang|da lat|ha noi|hai phong|phu quoc|cai rang|ninh kieu|cao lanh|my tho|rach gia|chau doc|tay ninh|can duoc|binh thuy|o mon|thot not|phong dien)\b/g;
  const NAMES = new Set('lan mai hoa minh linh nam trang tran nguyen le pham huynh vo dang bui ngo duong ly thi van thao ngoc huong tuan anh phuong nhi vy quynh khanh phuc bao khoa thinh tien tuyet yen nga nhung oanh'.split(' '));
  const ONSET = /^(s[ptkfmnlwj]|s[ptk][rlwj]|[pbkɡf][rl]|[tdθ][rw]|ʃr|kw|[pbtdkɡfvmnh]j)$/;
  let lex = null;
  const read = t => { lex = new Map(); for (const l of t.split('\n')) { const [w, p] = l.split(' '); if (p) w[0] == '^' ? lex.set(w.slice(1), [p, 1]) : lex.has(w) || lex.set(w, [p, 0]); } };
  const load = async () => { if (!lex) { const r = await fetch('../shared/voice/words.txt'); if (!r.ok) throw Error('words'); read(await r.text()); } };
  function segs(p) {
    const out = []; let mark = '';
    for (let i = 0; i < p.length;) {
      if ('ˈˌ'.includes(p[i])) { mark = p[i++]; continue; }
      const k = MAP[p.slice(i, i + 2)] && p.slice(i, i + 2) != 'ᵊ' ? p.slice(i, i + 2) : p[i], m = MAP[k]; i += k.length; if (!m) continue;
      out.push({ ipa: m[0], p: m[1], mark }); mark = '';
    }
    out.forEach((g, i) => {        // the stress mark goes before the first consonant of the syllable
      if (!g.mark || !ISV.test(g.p)) return; let j = i;
      if (j && !ISV.test(out[j - 1].p) && out[j - 1].ipa != 'ŋ') { j--; while (j && !ISV.test(out[j - 1].p) && ONSET.test(out.slice(j - 1, i).map(x => x.ipa).join(''))) j--; }
      if (j != i) { out[j].mark = g.mark; g.mark = ''; }
    });
    return out.map((g, i) => {
      const a = out[i - 1], b = out[i + 1]; let q = g.p;
      if (q == 'T' && a && b && ISV.test(a.p) && ISV.test(b.p)) q = 'T|D'; if (q == 'T' && b?.p == 'R') q = 'T|CH'; if (q == 'D' && b?.p == 'R') q = 'D|JH';
      if ((q == 'T' || q == 'D') && b?.p == 'Y') q += q == 'T' ? '|CH' : '|JH';
      if (q == 'G' && a?.p == 'NG' || q == 'Y' || g.ipa == 'ə' || !g.ipa) q += '?';       // weak sounds are never errors
      return `${g.ipa ? g.mark + g.ipa : ''}:${q}`;
    }).join(' ');
  }
  // Endings that the list does not hold: brother's, noodles, visited, cooking.
  function base(w) {
    const f = x => lex.get(x)?.[0]; let r = f(w), m; if (r) return r;
    const add = (b, kind) => { const l = b.slice(-1); return kind == 's' ? b + (/[szʃʒʤʧ]/.test(l) ? 'ɪz' : /[ptkfθ]/.test(l) ? 's' : 'z') : b + (/[td]/.test(l) ? 'ɪd' : /[pkfθsʃʧ]/.test(l) ? 't' : 'd'); };
    if (m = w.match(/^(.+)'s$/)) { r = base(m[1]); return r && add(r, 's'); }
    if (m = w.match(/^(.+)s$/)) { r = f(m[1]) || w.endsWith('ies') && f(w.slice(0, -3) + 'y') || w.endsWith('es') && f(w.slice(0, -2)); if (r) return add(r, 's'); }
    if (m = w.match(/^(.+)ed$/)) { r = f(m[1]) || f(m[1] + 'e') || f(m[1].replace(/(.)\1$/, '$1')) || w.endsWith('ied') && f(w.slice(0, -3) + 'y'); if (r) return add(r, 'd'); }
    if (m = w.match(/^(.+)ing$/)) { r = f(m[1]) || f(m[1] + 'e') || f(m[1].replace(/(.)\1$/, '$1')); if (r) return r + 'ɪŋ'; }
    return null;
  }
  // A rough guess for Vietnamese names. They are never marked; the listener only needs to find the next word.
  function guess(w) {
    const C = { ngh: 'NG|N', ng: 'NG|N', nh: 'N', th: 'T|TH', tr: 'CH|T', ch: 'CH', ph: 'F', kh: 'K|HH', gi: 'Y|Z', qu: 'K', b: 'B', c: 'K', d: 'Y|D|Z', g: 'G', h: 'HH', j: 'JH', k: 'K', l: 'L', m: 'M', n: 'N', p: 'P', q: 'K', r: 'R|Z', s: 'S|SH', t: 'T', v: 'V|Y', w: 'W', x: 'S', z: 'Z', f: 'F' }, X = { a: 'AA|AH|AE', e: 'EH|EY', i: 'IY|IH', o: 'AO|OW|AA', u: 'UW|UH', y: 'IY|IH' }, out = [];
    for (let i = 0; i < w.length;) { const k = [3, 2, 1].map(n => w.slice(i, i + n)).find(x => C[x]); if (k) { out.push(C[k]); i += k.length; } else { if (X[w[i]] && !(out.at(-1) || '').match(ISV)) out.push(X[w[i]]); i++; } }
    return (out.length ? out : ['AH']).map(p => ':' + p).join(' ');
  }
  const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TEN = ' ten twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const num = n => n < 20 ? ONE[n] : n < 100 ? TEN[n / 10 | 0] + (n % 10 ? ' ' + ONE[n % 10] : '') : n < 1000 ? ONE[n / 100 | 0] + ' hundred' + (n % 100 ? ' and ' + num(n % 100) : '') : n >= 2000 && n < 2010 ? 'two thousand' + (n % 10 ? ' and ' + num(n % 10) : '') : n < 10000 && n % 1000 ? num(n / 100 | 0) + ' ' + (n % 100 ? num(n % 100) : 'hundred') : n < 1e6 ? num(n / 1000 | 0) + ' thousand' + (n % 1000 ? ' ' + num(n % 1000) : '') : 'number';
  const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
  function from(text, more = []) {       // more: Vietnamese names in the text
    const t = plain(text).replace(/[’‘`]/g, "'").replace(/\d+/g, d => ' ' + num(+d) + ' ').replace(/[^A-Za-z'.,!?;:\s]/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim(), toks = t.split(/\s+/).filter(x => /[a-z]/i.test(x));
    const low = toks.map(x => x.toLowerCase().replace(/[^a-z']/g, '').replace(/^'+|'+$/g, '')), names = new Set(), line = low.join(' ');
    for (const m of line.matchAll(PLACE)) { const a = line.slice(0, m.index).split(' ').length - 1; m[0].split(' ').forEach((_, k) => names.add(a + k)); }
    for (const x of more) { const m = plain(x).toLowerCase().split(/[^a-z']+/).filter(Boolean); if (m.length) low.forEach((_, i) => { if (m.every((w, k) => low[i + k] == w)) m.forEach((_, k) => names.add(i + k)); }); }
    return toks.flatMap((show, i) => {
      const w = low[i]; if (!w) return []; const start = !i || /[.!?]$/.test(toks[i - 1]), b = names.has(i) ? null : base(w), cap = /^[A-Z]/.test(show);
      const name = names.has(i) || !b || cap && !start && !/^i('|$)/.test(w) && !lex.get(w.replace(/'s$/, ''))?.[1] || cap && NAMES.has(w.replace(/'s$/, ''));
      return [[show, !names.has(i) && WEAK[w] && !(name && cap && !start) ? WEAK[w] : b ? segs(b) : guess(w.replace(/'/g, '')), ...(name ? ['name'] : [])]];
    });
  }
  return { load, read, from };
})();
if (typeof module != 'undefined') module.exports = Say;
