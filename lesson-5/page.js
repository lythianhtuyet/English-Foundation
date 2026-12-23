// Texts and small tools of Lesson 5 for app.js. Lesson words and exercises are in lesson.js, pictures in pictures.js.
LESSON.page = ({ P, quiz, mark, state, moreCards }) => {
  const spot = k => { const t = LESSON.towns.find(t => t[0] == k); return t ? `“${LESSON.spot(t)}”` : 'Choose a picture. Ask the question and answer it. Then press the picture.'; };
  // Build a question: choose who, then what.
  const WHOM = [['you', 'I'], ['your sister', 'she', 1], ['Min-ho', 'he', 1], ['they', 'they'], ['your friends', 'they']];
  const DO = [['like swimming', 'like', 'swimming', 'Where'], ['play chess', 'play', 'chess', 'When'], ['listen to music', 'listen', 'to music', 'How often']];
  const machine = () => {
    const [w, he, one] = WHOM[state().subj] || WHOM[0], n = state().form, [, v, rest, wh] = DO[n], d = one ? 'does' : 'do', D = one ? 'Does' : 'Do';
    return `<h3>Build a question</h3><p>Choose a person. Then choose an activity.</p><div class="seg">${WHOM.map((x, i) => `<button data-subj="${i}" aria-pressed="${x[0] == w}">${x[0]}</button>`).join('')}</div><div class="seg">${DO.map((x, i) => `<button data-form="${i}" aria-pressed="${i == n}">${x[0]}</button>`).join('')}</div><p class="mach" aria-live="polite"><em>${D}</em> ${w} ${v} ${rest}?</p><p class="ask">Yes, ${he} <em>${d}</em>. / No, ${he} <em>${d}n’t</em>.</p>${n ? `<p class="ask">${wh} <em>${d}</em> ${w} ${v} ${rest}?</p>` : ''}<p>${one ? 'One person: does. The verb has no -s.' : 'I, you, we, they and two or more people: do.'}</p>`;
  };
  // do and does, and the words for how often, are the grammar of this lesson. The texts are coloured word by word.
  const S = 'do|does|don’t|doesn’t|always|usually|often|sometimes|never';
  const ends = t => t.replace(RegExp(`(?<![\\p{L}’])(${S})(?![\\p{L}’])`, 'giu'), '<i class="mb">$&</i>');
  return {
    start: { title: 'Free time', lead: 'Lesson 5, the second lesson of Topic 2: Daily Life and Free Time. In this lesson you ask and answer questions about hobbies and free time.',
      first: () => `<h3>First, what do you see?</h3><p>Look at the picture above. What do people in the park do in their free time? Which activity do you like? Ask three people in your class the question. Who has the same hobby as you?</p><div class="lines">${P('x-ask', LESSON.sample[0])}${P('x-answer', LESSON.sample[1])}</div>`,
      can: ['use 15 words for hobbies and free time', 'say the long /iː/ in team and the short /ɪ/ in swim', 'ask questions with do and does', 'say how often you do something', 'say what you like doing', 'read about free time in the Mekong Delta', 'plan, write and correct a text about your free time'] },
    vocab: { title: 'Hobbies and free time', spot, more: () => `<div class="band"><div class="stackv"><h2>More words for free time</h2><p>You need these easier words too. Look at the picture and say the word. Then press the card.</p>${moreCards()}${quiz('e2')}</div></div>
  <div class="band tint"><div class="stackv"><h2>What do they do in their free time?</h2><p>Look at the pictures. Ask and answer with your partner. Then press a picture to listen.</p><p class="ask" id="townsay" aria-live="polite">${spot(state().town)}</p>${daySvg(state().town)}<div class="seg" id="towns">${LESSON.towns.map(([k, t]) => `<button data-town="${k}" aria-pressed="${state().town == k}">${t}</button>`).join('')}</div>
  <p class="small">Say his for a man or a boy: his free time. Say her for a woman or a girl: her free time.</p></div></div>` },
    pron: { title: 'Long /iː/ and short /ɪ/: team, swim', lead: 'English has two sounds that are close to the Vietnamese <b>i</b>. The long <i class="ip">/iː/</i> is in <b>team</b>, <b>read</b> and <b>free</b>: smile and hold the sound. The short <i class="ip">/ɪ/</i> is in <b>swim</b>, <b>film</b> and <b>cinema</b>: relax your mouth and stop quickly. Many learners say both in the same way. Then <b>leave</b> sounds like <b>live</b>, and <b>sheep</b> sounds like <b>ship</b>.', hint: 'Listen again. Is the sound long or short?', tip: 'The letters ee and ea are usually long: meet, team. One letter i between consonants is usually short: film, sing. In reading and swimming, the ending -ing is short too.', video: ['5hBDAUCDXN8', 'Video: ship or sheep? Long and short i', 'The two sounds /iː/ and /ɪ/. Opens YouTube.'] },
    machine,
    grammar: {
      forms: () => { const T = LESSON.theory, list = L => `<ul class="poss wide2">${L.map(([a, b, e, n]) => `<li><b>${a}</b><span class="pat">${mark(b)}</span><span class="eg">${mark(e)}</span>${P('g-' + n, 'Listen')}</li>`).join('')}</ul>`; return `<h3>Questions and short answers</h3>${list(T.own)}<h3>How often?</h3>${list(T.names)}<p class="small">The numbers are only a guide.</p>`; },
      under: 'words say how often.', use: 'Use these questions and sentences to talk about free time.', notes: 'play or go, how often, and be or do' },
    listen: { title: 'A free-time survey', lead: 'Linh has some homework: a survey about free time. She asks Min-ho some questions.', art: talkSurvey, home: 'The right club for Daniel', homeLead: 'Daniel wants a new hobby. Trang tells him about the clubs at the Youth House in Can Tho.', homeArt: talkClubs },
    speak: { title: 'Talk about your free time', vstep: 'Free time is a common topic in VSTEP Speaking, Part 1.', a: 'Do you like music?', b: 'Yes, I do. I often listen to music on the bus, and I sometimes sing at home. I’m not very good at it! What about you? Do you play the guitar?', pair: 'Find someone who … Walk around the class and ask questions: Do you play chess? Do you often go to the cinema? Do you enjoy cooking? Write a different name for each activity. Then tell the class: Nga enjoys cooking. She cooks every Sunday.' },
    read: { title: 'Free time in the Mekong Delta', people: 'Three people, three hobbies', email: 'Lucy’s free time', colour: 'Colour do, does and how often', mark: ends },
    home: ['Finish the steps you did not do in class. Then write a second draft.', 'Learn the 15 words. Say team and reading with a long /iː/, and swimming and cinema with a short /ɪ/.', 'Record your answers to the ten speaking questions.']
  };
};
