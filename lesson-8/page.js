// Texts and small tools of Lesson 8 for app.js. Lesson words and exercises are in lesson.js, pictures in pictures.js.
LESSON.page = ({ P, quiz, mark, state, moreCards }) => {
  const spot = k => { const t = LESSON.towns.find(t => t[0] == k); return t ? `“${LESSON.spot(t)}”` : 'Choose a picture. Ask the question and answer it. Then press the picture.'; };
  // Build a sentence: choose a thing, then what kind of sentence.
  const THINGS = [['balcony', 'a balcony', 1], ['fridge', 'a fridge', 1], ['chairs', 'chairs', 0], ['shelves', 'shelves', 0], ['furniture', 'furniture', 2]];
  const KINDS = ['Positive', 'Negative', 'Question', 'Short answer'];
  const machine = () => {
    const [w, one, k] = THINGS[state().subj] || THINGS[0], n = state().form || 0, be = k ? 'is' : 'are', some = k == 1 ? one : `some ${w}`, any = k == 1 ? one : `any ${w}`, home = 'in the flat';
    const s = [`There <em>${k ? '’s' : 'are'}</em> ${some} ${home}.`.replace('There <em>’s', 'There<em>’s'), `There <em>${be}n’t</em> ${any} ${home}.`, `<em>${be == 'is' ? 'Is' : 'Are'} there</em> ${any} ${home}?`, `Yes, there <em>${be}</em>. / No, there <em>${be}n’t</em>.`][n];
    const why = [k == 1 ? 'One thing: there’s a …' : k ? 'Furniture has no -s, so use there’s some …' : 'Two or more things: there are some …', k == 1 ? 'One thing: there isn’t a …' : k ? 'Furniture has no -s: there isn’t any …' : 'Two or more things: there aren’t any …', `In a question, ${be} goes before there.`, k ? 'Say the full form at the end: Yes, there is. Do not say Yes, there’s.' : 'The question has are, so the answer has are.'][n];
    return `<h3>Build a sentence</h3><p>Choose a thing. Then choose the kind of sentence.</p><div class="seg">${THINGS.map((y, i) => `<button data-subj="${i}" aria-pressed="${y[0] == w}">${y[0]}</button>`).join('')}</div><div class="seg">${KINDS.map((y, i) => `<button data-form="${i}" aria-pressed="${i == n}">${y}</button>`).join('')}</div><p class="mach" aria-live="polite">${s}</p><p>${why}</p>`;
  };
  // There is and there are are the grammar of this lesson.
  const there = t => t.replace(/(?<![\p{L}’])(there(?:’s|\s+(?:is|are|was|were)(?:n’t)?)|(?:is|are)\s+there)(?![\p{L}])/giu, '<i class="mb">$&</i>');
  return {
    start: { title: 'My home', lead: 'Lesson 8, the first lesson of Topic 3: Home and Hometown. In this lesson you describe your home and say where things are.',
      first: () => `<h3>First, what do you see?</h3><p>Look at the picture above. How many rooms are there? What is there in each room? Where is the cat? Then ask three people in your class: Do you live in a house or a flat?</p><div class="lines">${P('x-ask', LESSON.sample[0])}${P('x-answer', LESSON.sample[1])}</div>`,
      can: ['use 15 words for rooms, furniture and homes', 'say /tʃ/ in chair and /dʒ/ in fridge', 'say what there is and what there isn’t in a place', 'use in, on, at, next to and under', 'ask about a flat or a room to rent', 'read a story about a house that moves', 'plan, write and correct a description of your home'] },
    vocab: { title: 'Rooms and furniture', spot, more: () => `<div class="band"><div class="stackv"><h2>More words for the home</h2><p>You need these easier words too. Look at the picture and say the word. Then press the card.</p>${moreCards()}${quiz('e2')}</div></div>
  <div class="band tint"><div class="stackv"><h2>Where’s the cat?</h2><p>Look at the pictures. Ask and answer with your partner. Then press a picture to listen.</p><p class="ask" id="townsay" aria-live="polite">${spot(state().town)}</p>${daySvg(state().town)}<div class="seg" id="towns">${LESSON.towns.map(([k, t]) => `<button data-town="${k}" aria-pressed="${state().town == k}">${t}</button>`).join('')}</div>
  <p class="small">Where’s = Where is. In the answer, it’s = it is.</p></div></div>` },
    pron: { title: '/tʃ/ and /dʒ/: chair, fridge', lead: 'The sound <i class="ip">/tʃ/</i> is in <b>chair</b>, <b>kitchen</b> and <b>furniture</b>. The sound <i class="ip">/dʒ/</i> is in <b>fridge</b>, <b>orange</b> and <b>large</b>. Your tongue and lips do the same thing, but you use your voice only for <i class="ip">/dʒ/</i>. Many learners lose these sounds at the end of a word: then <b>fridge</b> sounds like “frit”.', hint: 'Listen again. Is there a voice in the sound (jeep) or only air (cheap)?', tip: 'In furniture and picture, the letters tu are /tʃ/. In fridge and orange, the letters dge and ge are /dʒ/. The last letter e is silent, so do not add a vowel at the end.', video: ['PYh8wJaLZdM', 'Video: chair and job', 'The two sounds /tʃ/ and /dʒ/. Opens YouTube.'] },
    machine,
    grammar: {
      forms: () => { const T = LESSON.theory, list = L => `<ul class="poss wide2">${L.map(([a, b, e, n]) => `<li><b>${a}</b><span class="pat">${mark(b)}</span><span class="eg">${mark(e)}</span>${P('g-' + n, 'Listen')}</li>`).join('')}</ul>`; return `<h3>there is, there are</h3>${list(T.own)}<h3>Where is it?</h3>${list(T.names)}`; },
      under: 'words show the place.', use: 'Use these sentences to talk about a home.', notes: 'a, some and any, short answers, and furniture' },
    listen: { title: 'Trang’s new flat', lead: 'Trang has got a new flat in Can Tho. Min-ho calls her and asks about it.', art: talkFlat, home: 'A room to rent', homeLead: 'Thu is a nurse. She wants to rent a room, and she calls Mr Minh about his advert.', homeArt: talkRent },
    speak: { title: 'Talk about your home', vstep: 'Your home is a common topic in VSTEP Speaking, Part 1. In this lesson you also learn to describe a place.', a: 'What is there in your bedroom?', b: 'There’s a bed next to the window, and there’s a small table. There aren’t any chairs, so I study on my bed. It’s small, but it’s comfortable. What about you? Is there a balcony in your home?', pair: 'Draw your room, but do not show the picture. Describe it: There’s a bed on the left. There are two shelves on the wall. Your partner draws it. Then look at the two pictures. What is different?' },
    read: { title: 'Homes in the Mekong Delta', people: 'Three people, three homes', email: 'An email from Daniel', colour: 'Colour there is and there are', mark: there },
    home: ['Finish the steps you did not do in class. Then write a second draft.', 'Learn the 15 words. Say chair, kitchen and furniture with /tʃ/, and fridge with /dʒ/ at the end.', 'Record your answers to the ten speaking questions.']
  };
};
