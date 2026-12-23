/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'a daily routine and telling the time, with the present simple (positive and negative), always, usually, never, and first, then, after that',
  // Common verbs of this lesson, for the tip under each sentence of the plan.
  verbs: /\b(wakes?|gets?|goes|go|starts?|finish(es)?|works?|cooks?|drinks?|eats?|sleeps?|walks?|runs?|plays?|watch(es)?|reads?|do|does|helps?|stud(y|ies)|teach(es)?|sells?|takes?|leaves?|makes?|meets?|cleans?|listens?|sees?|wash(es)?|brush(es)?|rides?|drives?|checks?|looks?|helps?|buys?|sits?|stays?|talks?|visits?|writes?|needs?|puts?|turns?|relax(es)?|feels?|arrives?|feeds?|cares?|prays?|sweeps?|tid(y|ies)|chats?|calls?|says?|uses?|leaves?|returns?|spends?|practi[sc]es?)\b/i,
  ui: { title: 'My day', lead: 'Write about your day in seven steps.', by: 'Linh', draftBy: 'Nhi', other: 'Min-ho, 20, a student from Busan who gets up at six, has noodles for breakfast, studies in the morning and plays football in the evening', otherName: 'Min-ho', step2: 'Use the words of this lesson with the present simple.', plan: 'Plan your text', notes: 'Write short notes about your normal day.' },
  // the lines in the list "Check your text"
  checks: [['Three or more times (at six, in the evening, at night …)', { test: x => (x.match(/\b(at (about )?(an? )?(\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|half|quarter|noon|midnight|night|the weekend)|in the (morning|afternoon|evening)|on (mon|tues|wednes|thurs|fri|satur|sun|week)days?)\b/gi) || []).length > 2 }], ['don’t, doesn’t or never', /\b(do|does)(n't| not)\b|\bnever\b/i], ['first, then or after that', /\b(first|then|after that)\b/i]],
  draft: ['my day starts at six o’clock.', 'I wake up in six o’clock.', 'Then I am have a shower.', 'My mother make breakfast for me.', 'I no have lunch at home.', 'My father doesn’t works in the evening.', 'I go always to bed at ten.'],
  // key, question, example note, sentence starter
  plan: [['who', 'Who are you? What do you do?', 'student, Can Tho', 'I’m a … in …. / I work in ….'],
    ['wake', 'What time do you wake up?', '5.30, alarm', 'I wake up at …. / I usually get up at ….'],
    ['first', 'What do you do first? And then?', 'shower, get dressed, noodles', 'First I …. Then I … and ….'],
    ['work', 'When do your lessons or your work start and finish?', '7.00 to 11.00', 'My … start at … and finish at ….'],
    ['after', 'What do you do after that?', 'lunch, café', 'After that, I …. / In the afternoon I ….'],
    ['not', 'What don’t you do on a normal day?', 'no work in the evening', 'I don’t …. / I never ….'],
    ['best', 'What is the best part of your day? Why?', 'evening, quiet', 'My favourite time is … because ….']],
  links: [['and', 'adds an idea', 'I have a shower and get dressed.'], ['but', 'shows a difference', 'I wake up at six, but I get up at seven.'], ['because', 'gives a reason', 'I go to bed early because I’m tired.'], ['so', 'gives a result', 'It’s hot, so we don’t work in the afternoon.']],
  tasks: {
    p: { name: 'My day', min: 60, max: 80, title: 'Write about your day', say: 'Write 60 to 80 words about your normal day for the class page. Say what you do and when. Write one or two things that you don’t do. Use first, then or after that.', first: 'I wake up at …',
      points: ['who you are and what time you wake up', 'what you do in the morning, in the right order', 'what you do in the afternoon and in the evening', 'something you don’t do', 'the best part of your day, with a reason'], reader: 'classmates; friendly style' },
    e: { name: 'An email about your routine', min: 90, max: 110, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 90 to 110 words.', first: 'Dear Olivia,',
      points: ['describe your morning, with times', 'say what you do in the afternoon and in the evening', 'say what is different at the weekend', 'ask Olivia two questions about her day'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'How are you? I’ve got a new job in a café! I love it, but my day starts at five in the morning. I get dressed in the dark, and I never have breakfast at home. I finish at two, and then I sleep for an hour!', 'What about you? What is your daily routine? What do you do at the weekend? Tell me everything!', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. Your day starts very early!'], ['Ask back', 'What do you do in the evening? Do you work …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. Your day starts very early!', 'I wake up at half past five because my lessons start at seven. First I have a shower. Then I have noodles for breakfast. I finish at eleven, and I usually have lunch with Min-ho. In the afternoon I work in a café too! After that, I have dinner at home and go to bed at ten.', 'At the weekend I don’t have an alarm, so I get up at eight. I always go to the market with my friends.', 'What do you do in the evening? Do you work at the weekend?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Is my day in the right order? Do I use first, then, after that, and join ideas with and, but, because, so?'], ['Vocabulary', 'Do I use different verbs and time words? Do I write at, in and on correctly?'], ['Grammar', 'Do he, she and it have a verb with -s? Do I use don’t or doesn’t + verb?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['I’m a student in Can Tho.', 'It says who the writer is.', 'It gives a time.', 'It gives a reason.'],
    ['First I have a shower and get dressed.', 'It ends the text.', 'It gives the first thing in her morning.', 'It says what she doesn’t do.', 1],
    ['My lessons start at seven.', 'It says why she is happy.', 'It describes a person.', 'It says when something starts.', 2],
    ['After that, I work in a café.', 'It says what comes next in her day.', 'It says where she lives.', 'It asks a question.'],
    ['I don’t work in the evening.', 'It gives the time of dinner.', 'It says what she doesn’t do.', 'It describes the café.', 1],
    ['My favourite time is the evening because it’s quiet.', 'It says when she wakes up.', 'It gives the names of her friends.', 'It ends the text with her opinion and a reason.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['up I at wake six', 'I wake up at six.', 'At six I wake up.'],
    ['starts school seven my at', 'My school starts at seven.', 'At seven my school starts.'],
    ['don’t breakfast home I at have', 'I don’t have breakfast at home.', 'At home I don’t have breakfast.'],
    ['usually she dressed gets six at', 'She usually gets dressed at six.', 'Usually she gets dressed at six.', 'At six she usually gets dressed.'],
    ['work in he doesn’t evening the', 'He doesn’t work in the evening.', 'In the evening he doesn’t work.'],
    ['lunch with always we have friends our', 'We always have lunch with our friends.'],
    ['finishes my at five work father', 'My father finishes work at five.', 'At five my father finishes work.'],
    ['after_that go bed I to', 'After that, I go to bed.', 'I go to bed after that.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1, hint: 'Start with the person. Always and usually go before the verb. The time goes at the end.' })) },
  w3: { title: 'Join two ideas', say: 'Use and, but or because. In questions 6 to 8, write one sentence.', items: [
    ...[['First I have a shower _ get dressed.', 'and'], ['My alarm starts at six, _ I don’t get up.', 'but'], ['She goes to bed early _ she’s tired.', 'because'], ['He has breakfast at home, _ he never has lunch there.', 'but'], ['Yen doesn’t work in the afternoon _ it’s very hot.', 'because']].map(([q, a]) => ({ q, a, o: ['and', 'but', 'because'] })),
    { note: 'Use <b>and</b>.', big: 'I have dinner. I do my homework.', long: 1, a: ['I have dinner and I do my homework.', 'I have dinner and do my homework.'], hint: 'Write the two sentences with and between them.' },
    { note: 'Use <b>but</b>.', big: 'I get up early. My sister gets up late.', long: 1, a: ['I get up early, but my sister gets up late.'], hint: 'Write the two sentences with but between them.' },
    { note: 'Use <b>because</b>.', big: 'He goes to bed at nine. His work starts at four.', long: 1, a: ['He goes to bed at nine because his work starts at four.', 'Because his work starts at four, he goes to bed at nine.'], hint: 'The reason comes after because.' }] },
  w4: { title: 'Correct Nhi’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'My day starts at six o’clock.', 'My day start at six o’clock.', 'my day starts at six o’clock', 0],
    [1, 'I wake up on six o’clock.', 'I wake up at six o’clock.', 'I am wake up at six o’clock.', 1],
    [2, 'Then I has a shower.', 'Then I’m have a shower.', 'Then I have a shower.', 2],
    [3, 'My mother is make breakfast for me.', 'My mother makes breakfast for me.', 'My mother do make breakfast for me.', 1],
    [4, 'I don’t have lunch at home.', 'I doesn’t have lunch at home.', 'I not have lunch at home.', 0],
    [5, 'My father don’t work in the evening.', 'My father isn’t work in the evening.', 'My father doesn’t work in the evening.', 2],
    [6, 'I go to always bed at ten.', 'I always go to bed at ten.', 'I am always go to bed at ten.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Nhi writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'Which small word goes before a time?', 'Do you need am before have?', 'My mother is one person. What does the verb need?', 'Use don’t, not no.', 'Does the verb take -s after doesn’t?', 'Where does always go?'][d] }; }) }
});
