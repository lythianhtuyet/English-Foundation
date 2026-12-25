// Pictures for the course, drawn as SVG strings. Every scene uses the same people and colours.
const C = { sky:'#c9ecee', water:'#2b9aa0', deep:'#0b4f57', pink:'#e23f77', sun:'#ffc72c', leaf:'#3f9150', leaf2:'#2c6e3d', wood:'#8a5a3a', wood2:'#6b4229', paper:'#ffffff', ink:'#12343a', skin:'#f0c19c', skin2:'#dfa67c', red:'#d8322f', blue:'#2d62b5' };
const svg = (w, h, body, label, cls = '') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;
const txt = (x, y, s, size = 16, fill = C.ink, more = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-weight="700" ${more}>${s}</text>`;

// Curly hair: a row of circles over the head.
const curl = (c, r) => `<g fill="${c}"><path d="M-34-2C-38-44 38-44 34-2C28-16 14-24 0-24S-28-16-34-2Z"/>${[[-37, -4], [-37, -20], [-28, -34], [-14, -42], [2, -45], [17, -41], [30, -32], [37, -18], [37, -3], [-20, -24], [-6, -27], [8, -27], [22, -22]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}</g>`;
// A person from the chest up. (x, y) is the middle of the face.
function person(x, y, s, o = {}) {
  const { hair = '#2a1c18', shirt = C.pink, style = 'short', cap, glasses, wave, tash, old, beard, beardLong, blush, eyes, mouth, nobody, skin = C.skin, shade = C.skin2 } = o;
  const back = { long: `<path d="M-38 0C-42-50 42-50 38 0L42 66Q30 74 22 62L-22 62Q-30 74-42 66Z" fill="${hair}"/>`, bun: `<circle cx="0" cy="-46" r="15" fill="${hair}"/>`,
    curls: `<g fill="${hair}">${[[-40, -4], [-46, 16], [-43, 38], [-33, 54], [40, -4], [46, 16], [43, 38], [33, 54]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="15"/>`).join('')}</g>` }[style] || '';
  const front = {
    long: `<path d="M-35 2C-40-50 40-50 35 2C30-14 18-20 4-21C-10-20-28-16-35 2Z" fill="${hair}"/>`,
    bun: `<path d="M-35 0C-38-48 38-48 35 0C28-20 10-24 0-24S-28-20-35 0Z" fill="${hair}"/>`,
    short: `<path d="M-35-2C-44-52 42-56 36-2C32-14 28-20 20-22C4-14-16-16-26-22C-32-16-34-8-35-2Z" fill="${hair}"/>`,
    pig: `<g fill="${hair}"><circle cx="-41" cy="-6" r="13"/><circle cx="41" cy="-6" r="13"/><path d="M-35-1C-40-50 40-50 35-1C28-18 14-26 0-22C-14-26-28-18-35-1Z"/></g><g fill="${C.sun}"><circle cx="-33" cy="-12" r="4.5"/><circle cx="33" cy="-12" r="4.5"/></g>`,
    thin: `<path d="M-36 6C-43-12-39-30-25-33C-30-22-31-10-30 2ZM36 6C43-12 39-30 25-33C30-22 31-10 30 2Z" fill="${hair}"/>`,
    curly: curl(hair, 11), curls: curl(hair, 13),
    wavy: `<path d="M-37 14C-52-10-36-52 0-47C38-52 50-10 37 14C36-6 28-18 12-24C0-14-24-14-30-6Z" fill="${hair}"/>` }[style];
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}
  ${wave ? `<path d="M44 84Q78 60 70 20" stroke="${shirt}" stroke-width="22" fill="none" stroke-linecap="round"/><circle cx="69" cy="8" r="13" fill="${skin}"/>` : ''}
  ${nobody ? '' : `<path d="M-58 132C-60 74-36 60 0 58S60 74 58 132Z" fill="${shirt}"/><path d="M20 60C48 66 60 82 58 132H34C38 104 34 78 20 60Z" fill="#000" opacity=".12"/>`}
  <path d="M-12 26H12V58Q0 72-12 58Z" fill="${shade}"/>
  <ellipse cx="-35" cy="4" rx="6" ry="8" fill="${skin}"/><ellipse cx="35" cy="4" rx="6" ry="8" fill="${shade}"/>
  <path d="M-34-4C-34-36 34-36 34-4C34 24 18 40 0 40S-34 24-34-4Z" fill="${skin}"/>
  ${beard ? `<path d="M-35 4C-38 34-${beardLong ? '24 58-20 104Q0 118 20 104C24 58' : '26 58 0 60S'} 38 34 35 4C30 16 20 14 13 12Q0 5-13 12C-20 14-30 16-35 4Z" fill="${beard}"/>` : ''}${front}
  ${eyes == 'shut' ? '<path d="M-19 4Q-13 10-7 4M7 4Q13 10 19 4" stroke="#1d1a1a" stroke-width="2.8" fill="none" stroke-linecap="round"/>' : eyes == 'laugh' ? '<path d="M-19 6Q-13-3-7 6M7 6Q13-3 19 6" stroke="#1d1a1a" stroke-width="2.8" fill="none" stroke-linecap="round"/>' : `<circle cx="${eyes == 'side' ? -16 : -13}" cy="${eyes == 'side' ? 6 : 4}" r="3.6" fill="#1d1a1a"/><circle cx="${eyes == 'side' ? 10 : 13}" cy="${eyes == 'side' ? 6 : 4}" r="3.6" fill="#1d1a1a"/>`}
  <path d="M-19-6Q-13-10-7-6M7-6Q13-10 19-6" stroke="${hair}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${mouth == 'small' ? '<path d="M-6 21Q0 25 6 21" stroke="#a4483f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : mouth == 'sad' ? '<path d="M-8 25Q0 17 8 25" stroke="#a4483f" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : mouth == 'laugh' ? '<path d="M-14 15Q0 40 14 15Z" fill="#8c2f3c" stroke="#a4483f" stroke-width="2" stroke-linejoin="round"/><path d="M-11 16H11L9 20H-9Z" fill="#fff"/>' : '<path d="M-11 18Q0 30 11 18Z" fill="#fff" stroke="#a4483f" stroke-width="2" stroke-linejoin="round"/>'}
  <circle cx="-22" cy="14" r="${blush ? 8 : 5}" fill="${C.pink}" opacity="${blush ? .6 : .25}"/><circle cx="22" cy="14" r="${blush ? 8 : 5}" fill="${C.pink}" opacity="${blush ? .6 : .25}"/>
  ${tash ? `<path d="M-13 17Q-6 9 0 13Q6 9 13 17Q6 16 0 17Q-6 16-13 17Z" fill="${hair}"/>` : ''}${old ? `<path d="M-26 4q-4 2-5 6M26 4q4 2 5 6M-10-22q10-4 20 0M-17 22q-3 4-1 8M17 22q3 4 1 8" stroke="${shade}" stroke-width="2" fill="none" stroke-linecap="round"/>` : ''}
  ${glasses ? `<g fill="none" stroke="#222" stroke-width="2.6"><circle cx="-13" cy="4" r="10"/><circle cx="13" cy="4" r="10"/><path d="M-3 4H3"/></g>` : ''}
  ${cap ? `<path d="M-32-26Q0-14 32-26V-38H-32Z" fill="#16262b"/><path d="M-58-42L0-64L58-42L0-20Z" fill="#22393f"/><path d="M40-42V-14" stroke="${C.sun}" stroke-width="3"/><circle cx="40" cy="-10" r="5" fill="${C.sun}"/>` : ''}
  </g>`;
}
const WHO = { linh: { style: 'long', shirt: C.pink }, minho: { style: 'short', shirt: C.blue, glasses: true }, emma: { style: 'long', hair: '#c58a3d', shirt: '#6b4fa0', skin: '#f7d3bb', shade: '#e6b394' }, nam: { style: 'short', shirt: C.leaf }, trang: { style: 'long', shirt: '#e08a1e' }, daniel: { style: 'short', hair: '#9a6a34', shirt: C.leaf, skin: '#f7d3bb', shade: '#e6b394' } };

const palm = (x, y, s, lean = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0Q${lean - 4}-50 ${lean - 3}-100L${lean + 4}-100Q${lean + 4}-50 7 0Z" fill="${C.wood}"/><g transform="translate(${lean}-100)" fill="${C.leaf}"><path d="M0 0Q-30-34-66-8Q-32-14 0 0Z"/><path d="M0 0Q30-34 66-8Q32-14 0 0Z" fill="${C.leaf2}"/><path d="M0 0Q-44-4-56 32Q-28 8 0 0Z" fill="${C.leaf2}"/><path d="M0 0Q44-4 56 32Q28 8 0 0Z"/><path d="M0 0Q-18-46-34-46Q-4-48 0 0Z"/><path d="M0 0Q12-44 34-48Q8-52 0 0Z" fill="${C.leaf2}"/><circle cx="-6" cy="6" r="6" fill="#8d6a2f"/><circle cx="6" cy="8" r="6" fill="#7a5a26"/></g></g>`;
const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="12" rx="46" ry="9" fill="${C.leaf2}"/><path d="M0 8Q-40 4-38-16Q-18-14 0 8Q18-14 38-16Q40 4 0 8Z" fill="#f38bb0"/><path d="M0 8Q-26-10-18-32Q-4-22 0 8Q4-22 18-32Q26-10 0 8Z" fill="#f7a9c5"/><path d="M0 8Q-14-20 0-40Q14-20 0 8Z" fill="#fbd0de"/></g>`;
const boat = (x, y, s, load = '') => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="26" rx="120" ry="7" fill="${C.deep}" opacity=".35"/>${load}<path d="M-130-14Q-90 4 0 4T130-14Q104 26 60 26H-60Q-104 26-130-14Z" fill="${C.wood}"/><path d="M-116-3Q-60 14 0 14T116-3Q104 26 60 26H-60Q-100 26-116-3Z" fill="${C.wood2}"/><g fill="#fff"><ellipse cx="104" cy="2" rx="8" ry="6"/></g><circle cx="106" cy="2" r="3"/></g>`;
const fruit = [[-60,'#f2a51d'],[-42,'#f2a51d'],[-24,'#d8322f'],[-6,'#d8322f'],[12,'#7ab648'],[30,'#7ab648']].map(([x, c], i) => `<circle cx="${x}" cy="${i % 2 ? -8 : -4}" r="12" fill="${c}"/><circle cx="${x + 8}" cy="${i % 2 ? -22 : -18}" r="11" fill="${c}"/>`).join('');
const seller = `<g transform="translate(74 -30)"><path d="M-20 36Q-18 0 0 0T20 36Z" fill="#7b4aa0"/><circle cx="0" cy="-10" r="12" fill="${C.skin}"/><path d="M-28-12Q0-42 28-12Q0-18-28-12Z" fill="#ecd59a"/><path d="M0-32Q18-26 28-12Q12-17 0-17Z" fill="#d4b56c"/></g>`;
// Cable-stayed bridge like the one over the Hau River.
const bridge = (x, y, s, c = '#5d8f96') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" fill="none"><path d="M-330 0H330" stroke-width="7"/><g stroke-width="1.6">${[-1, 1].flatMap(t => [30, 55, 80, 105, 130].flatMap(d => [`<path d="M${t * 140}-${104 - d * .3}L${t * 140 - d} 0"/>`, `<path d="M${t * 140}-${104 - d * .3}L${t * 140 + d} 0"/>`])).join('')}</g><path d="M-150 44L-140-112L-130 44M130 44L140-112L150 44M-146 0H-134M134 0H146" stroke-width="6"/></g>`;
const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-40 12Q-50-8-28-10Q-22-30 0-24Q20-34 28-12Q50-10 42 12Z" fill="#fff" opacity=".85"/>`;
const bubble = (x, y, w, h, tail, c = '#fff') => `<path transform="translate(${x} ${y})" d="M14 0H${w - 14}Q${w} 0 ${w} 14V${h - 14}Q${w} ${h} ${w - 14} ${h}H${tail < w / 2 ? tail + 26 : tail}L${tail} ${h + 18}L${tail < w / 2 ? tail + 4 : tail - 24} ${h}H14Q0 ${h} 0 ${h - 14}V14Q0 0 14 0Z" fill="${c}"/>`;

const JACK = `<g><path fill="#012169" d="M0 0H60V30H0Z"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L30 15H25L0 2.5ZM60 0H55L30 12.5V15ZM60 30L30 15H35L60 27.5ZM0 30H5L30 17.5V15Z" fill="#c8102e"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#c8102e" stroke-width="6"/></g>`;
const star = (x, y, r, n, c, k = .45) => `<polygon fill="${c}" points="${Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * k : r; return (x + q * Math.cos(a)).toFixed(2) + ',' + (y + q * Math.sin(a)).toFixed(2); }).join(' ')}"/>`;
const bars = br => [-26, -22, -18].map((y, i) => br[i] ? `M-6 ${y}H-.5M.5 ${y}H6` : `M-6 ${y}H6`).join('');
const bars2 = br => [18, 22, 26].map((y, i) => br[i] ? `M-6 ${y}H-.5M.5 ${y}H6` : `M-6 ${y}H6`).join('');
// Each flag is drawn on a 90 x 60 field.
const FLAG = {
  Vietnam: `<path fill="#da251d" d="M0 0H90V60H0Z"/>${star(45, 31, 18, 5, '#ff0', .382)}`,
  Japan: `<path fill="#fff" d="M0 0H90V60H0Z"/><circle cx="45" cy="30" r="18" fill="#bc002d"/>`,
  Thailand: `<path fill="#a51931" d="M0 0H90V60H0Z"/><path fill="#f4f5f8" d="M0 10H90V50H0Z"/><path fill="#2d2a4a" d="M0 20H90V40H0Z"/>`,
  England: `<path fill="#fff" d="M0 0H90V60H0Z"/><path fill="#ce1124" d="M39 0H51V60H39ZM0 24H90V36H0Z"/>`,
  Korea: `<path fill="#fff" d="M0 0H90V60H0Z"/><g transform="translate(45 30) scale(1.25)"><g transform="rotate(-56.31)"><path d="${bars([0, 0, 0])}${bars2([1, 1, 1])}" stroke="#000" stroke-width="2"/><circle r="12" fill="#cd2e3a"/><path fill="#0047a0" d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z"/></g><g transform="rotate(-123.69)"><path d="${bars([1, 0, 1])}${bars2([0, 1, 0])}" stroke="#000" stroke-width="2"/></g></g>`,
  Australia: `<path fill="#012169" d="M0 0H90V60H0Z"/><g transform="scale(.75 1)">${JACK}</g>${star(22.5, 45, 8, 7, '#fff')}${star(67.5, 50, 4.4, 7, '#fff')}${star(56, 27, 4.4, 7, '#fff')}${star(67.5, 10, 4.4, 7, '#fff')}${star(77.5, 23, 4.4, 7, '#fff')}${star(72, 32.5, 2.6, 5, '#fff')}` };
const flagAt = (n, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${FLAG[n]}<path d="M0 0H90V60H0Z" fill="none" stroke="#0002" stroke-width="1.5"/></g>`;
const flag = n => `<svg class="flag" viewBox="0 0 90 60" role="img" aria-label="Flag of ${n}">${FLAG[n]}</svg>`;
const globe = (x, y, r) => `<g transform="translate(${x} ${y}) scale(${r / 50})"><circle r="50" fill="#58b7d6"/><g fill="${C.leaf}"><path d="M-30-38Q-10-46 4-38Q10-26-4-20Q-8-8-20-12Q-40-16-30-38Z"/><path d="M-14 0Q4-2 6 12Q0 34-10 38Q-20 20-14 0Z"/><path d="M18-26Q34-30 42-14Q48 2 36 6Q24-2 18-26Z"/><path d="M24 20Q38 16 40 24Q30 36 24 20Z"/></g><path d="M20-46A50 50 0 0 1 20 46A62 62 0 0 0 20-46Z" fill="#000" opacity=".12"/></g>`;
const badge = (x, y, r, t) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.sun}"/>${txt(x, y + r * .36, t, r)}`;

const bg = c => `<path fill="${c}" d="M0 0H320V220H0Z"/>`;
const S = (label, body) => svg(320, 220, body, label, 'pic');
const talk = (a = WHO.linh, b = WHO.minho, top = 'English class', under = 'Teacher: Emma', label = 'Linh and Min-ho in an English class') => svg(640, 220, `<path fill="#cfe9e6" d="M0 0H640V220H0Z"/><rect x="190" y="18" width="260" height="104" rx="6" fill="${C.deep}"/><rect x="190" y="18" width="260" height="104" rx="6" fill="none" stroke="${C.wood}" stroke-width="8"/>${txt(320, 62, top, 24, '#fff')}${txt(320, 96, under, 18, '#fff')}<path d="M0 196H640V220H0Z" fill="${C.wood}"/><g class="who-l">${person(110, 98, .95, a)}</g><g class="who-m">${person(530, 98, .95, b)}</g>`, label);
const face = (k, c) => `<svg class="face" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="40" fill="${c}"/><svg width="80" height="80" viewBox="0 0 80 80">${person(40, 38, .62, WHO[k])}</svg></svg>`;
const hat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-66-14Q0-74 66-14Q0-28-66-14Z" fill="#ecd59a"/><path d="M0-46Q44-34 66-14Q30-24 0-24Z" fill="#d4b56c"/><path d="M-40-20Q0-34 40-20M-24-32Q0-40 24-32" stroke="#c9a85c" stroke-width="2" fill="none"/></g>`;
const waves = (x0, x1, y0, y1, n, c = '#fff') => `<g stroke="${c}" stroke-width="4" opacity=".4" stroke-linecap="round">${Array.from({ length: n }, (_, i) => `<path d="M${x0 + (i * 173) % (x1 - x0)} ${y0 + (i * 37) % (y1 - y0)}h${40 + (i * 29) % 50}"/>`).join('')}</g>`;
