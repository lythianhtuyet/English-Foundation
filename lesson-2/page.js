// Texts and small tools of Lesson 2 for app.js. Lesson words and exercises are in lesson.js, pictures in pictures.js.
LESSON.page = ({ P, quiz, mark, state, moreCards }) => {
  const who = k => LESSON.towns.find(t => t[0] == k);
  const spot = k => { const t = who(k); return t ? `“This is ${t[1]}, Mai’s <b>${t[2]}</b>. ${t[3]}”` : 'Who is this? Say: “This is …, Mai’s …”'; };
  // Build a sentence: choose who, then what.
  const OWN = [['I', 'My', 'I → my'], ['you', 'Your', 'you → your'], ['he', 'His', 'he → his (a man)'], ['she', 'Her', 'she → her (a woman)'], ['we', 'Our', 'we → our'], ['they', 'Their', 'they → their'], ['Mai', 'Mai’s', 'One person: name + ’s'], ['my parents', 'My parents’', 'Two people, the word ends in -s: add ’'], ['the children', 'The children’s', 'Two or more people, the word does not end in -s: add ’s']];
  const THING = ['home', 'teacher', 'birthday'];
  const machine = () => {
    const [w, own, rule] = OWN[state().subj] || OWN[0], n = state().form, low = /^Mai/.test(own) ? own : own[0].toLowerCase() + own.slice(1);
    const [yes, ask] = [[`<em>${own}</em> home is near the river.`, `Where is <em>${low}</em> home?`], [`<em>${own}</em> teacher is very kind.`, `Who is <em>${low}</em> teacher?`], [`<em>${own}</em> birthday is in May.`, `When is <em>${low}</em> birthday?`]][n];
    return `<h3>Build a sentence</h3><p>Choose a person. Then choose a thing.</p><div class="seg">${OWN.map((x, i) => `<button data-subj="${i}" aria-pressed="${x[0] == w}">${x[0]}</button>`).join('')}</div><div class="seg">${THING.map((x, i) => `<button data-form="${i}" aria-pressed="${i == n}">${x}</button>`).join('')}</div><p class="mach" aria-live="polite">${yes}</p><p class="ask">${ask}</p><p>${rule}</p>`;
  };
  // my, his … and ’s are the grammar of this lesson. ’s after he, she, it, that … is a short form of is.
  const own = t => t.replace(/\b(my|your|his|her|its|our|their)\b|\b(?!(?:he|she|it|that|what|who|where|there|let)’s)(\p{L}+)(’s)(?=[\s.,]|$)(?!\s(?:a|an|the|not|only)\b)|(\p{L}s)(’)(?=\s\p{L})/giu, (m, w, a, b, c, d) => w ? `<i class="mb">${w}</i>` : a ? `${a}<i class="mb">${b}</i>` : `${c}<i class="mb">${d}</i>`);
  return {
    start: { title: 'My family', lead: 'Lesson 2 of Topic 1: Me and My Family. In this lesson you talk about the people in your family and what belongs to them.',
      first: () => `<h3>First, four names</h3><p>Write the names of four people in your family. Give the paper to your partner. Your partner asks: “Who is …?”</p><div class="lines">${P('x-ask', 'Who is Nam?')}${P('x-answer', 'He’s my brother.')}</div>`,
      can: ['use 15 words for people in a family', 'say the two th sounds, /θ/ and /ð/', 'use my, your, his, her, our, their and ’s', 'ask and answer ten questions about families', 'read about families in the Mekong Delta', 'plan, write and correct a text about your family'] },
    vocab: { title: 'People in a family', spot, more: () => `<div class="band"><div class="stackv"><h2>More family words</h2><p>You need these easier words too. Look at the picture and say the word. Then press the card.</p>${moreCards()}${quiz('e2')}</div></div>
  <div class="band tint"><div class="stackv"><h2>Mai’s family tree</h2><p>Press a person. Listen and repeat. Then draw your own family tree and talk about it.</p><p class="ask" id="townsay" aria-live="polite">${spot(state().town)}</p>${treeSvg(state().town)}<div class="seg" id="towns">${LESSON.towns.map(([k, t]) => `<button data-town="${k}" aria-pressed="${state().town == k}">${t}</button>`).join('')}</div></div></div>` },
    pron: { title: 'The two th sounds: /θ/ and /ð/', lead: 'Vietnamese does not have these sounds. Many learners say <i class="ip">/t/</i> for <i class="ip">/θ/</i>, and <i class="ip">/d/</i> or <i class="ip">/z/</i> for <i class="ip">/ð/</i>. Then <b>three</b> sounds like <b>tree</b>, and <b>they</b> sounds like <b>day</b>. Put your tongue between your teeth and push the air out.', hint: 'Listen again. Is it a long, soft sound or a short stop?', tip: 'Do not hide your tongue. For /θ/ and /ð/, the tip of your tongue is between your teeth. For /t/ and /d/, it is behind them.', video: ['x6Pdp8GBwTM', 'Video: how do I pronounce the th sounds?', 'BBC Learning English. Opens YouTube.'] },
    machine,
    grammar: {
      forms: () => { const T = LESSON.theory; return `<h3>Possessive words</h3><ul class="poss">${T.own.map(([a, b, e, n]) => `<li><b>${a} → <em>${b}</em></b><span class="eg">${mark(e)}</span>${P('g-' + n, 'Listen')}</li>`).join('')}</ul><h3>Names and nouns</h3><ul class="poss wide2">${T.names.map(([a, b, e, n]) => `<li><b>${a}</b><span class="pat">${mark(b)}</span><span class="eg">${mark(e)}</span>${P('g-' + n, 'Listen')}</li>`).join('')}</ul>`; },
      under: 'words are the noun: the person or thing that belongs to somebody.', use: 'Use my, your, his … and ’s to talk about these four things.', notes: 'Do not mix these up' },
    listen: { title: 'A family photo', lead: 'Linh shows Min-ho a photo on her phone.', art: talkPhoto, home: 'At a family wedding', homeLead: 'Trang’s cousin gets married in Sa Dec today, and Daniel is a guest.', homeArt: talkWedding },
    speak: { title: 'Talk about your family', vstep: 'Family is a common topic in VSTEP Speaking Part 1.', a: 'What’s your father’s job?', b: 'He’s a farmer in Ca Mau, and my mother is a cook. They’re always busy, but they’re happy. And your father?', pair: 'Draw your family tree. Show it to a partner and talk about it for one minute. Your partner asks questions: Who is …? How old is …?' },
    read: { title: 'Families near the river', people: 'Three voices from one family', email: 'Mai’s family', colour: 'Colour my, his, her … and ’s', mark: own },
    home: ['Finish the steps you did not do in class. Then write a second draft.', 'Learn the 15 words. Put your tongue between your teeth in mother, father and birthday.', 'Record your answers to the ten speaking questions.']
  };
};
