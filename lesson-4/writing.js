/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'a daily routine and telling the time, with the present simple (positive and negative), always, usually, never, first, then, after that, and before and after to join sentences',
  // Common verbs of this lesson, for the tip under each sentence of the plan.
  verbs: /\b(wakes?|gets?|goes|go|starts?|finish(es)?|works?|cooks?|drinks?|eats?|sleeps?|walks?|runs?|plays?|watch(es)?|reads?|do|does|helps?|stud(y|ies)|teach(es)?|sells?|takes?|leaves?|makes?|meets?|cleans?|listens?|sees?|wash(es)?|brush(es)?|rides?|drives?|checks?|looks?|helps?|buys?|sits?|stays?|talks?|visits?|writes?|needs?|puts?|turns?|relax(es)?|feels?|arrives?|feeds?|cares?|prays?|sweeps?|tid(y|ies)|chats?|calls?|says?|uses?|leaves?|returns?|spends?|practi[sc]es?)\b/i,
  ui: { title: 'My day', lead: 'Write about your day in seven steps.', by: 'Linh', draftBy: 'Nhi', other: 'Min-ho, 20, a student from Busan who gets up at six, has noodles for breakfast, studies in the morning and plays football in the evening', otherName: 'Min-ho', step2: 'Use the words of this lesson with the present simple.', plan: 'Plan your text', notes: 'Write short notes about your normal day.' },
  // the lines in the list "Check your text"
  checks: [['Three or more times (at six, in the evening, at night …)', { test: x => (x.match(/\b(at (about )?(an? )?(\d|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|half|quarter|noon|midnight|night|the weekend)|in the (morning|afternoon|evening)|on (mon|tues|wednes|thurs|fri|satur|sun|week)days?)\b/gi) || []).length > 2 }], ['don’t, doesn’t or never', /\b(do|does)(n't| not)\b|\bnever\b/i], ['words from Step 3: then, after that, before or after', /\b(then|after that|before|after)\b/i]],
  draft: ['my day starts at six o’clock.', 'I wake up in six o’clock.', 'Then I am have a shower.', 'My mother make breakfast for me.', 'I no have lunch at home.', 'My father doesn’t works in the evening.', 'I go always to bed at ten.'],
  // key, question, example note, sentence starter
  plan: [['who', 'Who are you? What do you do?', 'student, Can Tho', 'I’m a … in …. / I work in ….'],
    ['wake', 'What time do you wake up?', '5.30, alarm', 'I wake up at …. / I usually get up at ….'],
    ['first', 'What do you do first? And then?', 'shower, get dressed, noodles', 'First I …. Then I … and ….'],
    ['work', 'When do your lessons or your work start and finish?', '7.00 to 11.00', 'My … start at … and finish at ….'],
    ['after', 'What do you do after that?', 'lunch, café', 'After that, I …. / In the afternoon I ….'],
    ['not', 'What don’t you do on a normal day?', 'no work in the evening', 'I don’t …. / I never ….'],
    ['best', 'What is the best part of your day? Why?', 'evening, quiet', 'My favourite time is … because ….']],
  joinSay: 'You know and, but and because. Now learn four ways to put a day in order.',
  links: [['Then', 'says what you do next. It starts a new sentence', 'I have a shower. Then I get dressed.'], ['After that,', 'says what you do next, too. Put a comma after it', 'I finish work at six. After that, I cook dinner.'], ['before', 'joins two sentences. The words after it say what happens second', 'I have breakfast before I go to school.'], ['after', 'joins two sentences. The words after it say what happens first', 'I relax after I finish my homework.']],
  // Free practice after the exercise in Step 3: endings with the learner's own ideas, then a short text to make better.
  boost: { about: 'your day', useSay: '*then* or *After that*, *before* and *after*',
    ends: [['I always drink water before', '', 'I have breakfast'], ['I get home at five. Then', '', 'I help my mother'], ['I feel happy after', '', 'I finish my homework'], ['On Sunday I go to the market. After that,', '', 'I cook lunch']],
    text: ['I wake up at five.', 'I have a shower.', 'I have breakfast.', 'I go to school at half past six.', 'My lessons finish at eleven.', 'I have lunch with my friends.', 'I go home.'], from: 'seven', to: [3, 4],
    uses: [['then or after that', /\bthen\b|\bafter that\b/i], ['before', /\bbefore\b/i], ['after', /\bafter\b(?!\s+that)/i]],
    facts: [['the time you wake up', /\bwake up\b[^.]*\b(five|5)\b/i], ['the shower and breakfast', /\bshower\b[^]*\bbreakfast\b|\bbreakfast\b[^]*\bshower\b/i], ['school at half past six', /\b(half past six|6[:.]30)\b/i], ['lunch with friends', /\blunch\b[^]*\bfriends\b/i]],
    model: 'I wake up at five. Then I have a shower and have breakfast before I go to school at half past six. After my lessons finish at eleven, I have lunch with my friends. After that, I go home.' },
  tasks: {
    p: { name: 'My day', min: 60, max: 80, title: 'Write about your day', say: 'Write 60 to 80 words about your normal day for the class page. Say what you do and when. Write one or two things that you don’t do. Use first, then or after that.', first: 'I wake up at …',
      points: ['who you are and what time you wake up', 'what you do in the morning, in the right order', 'what you do in the afternoon and in the evening', 'something you don’t do', 'the best part of your day, with a reason'], reader: 'classmates; friendly style' },
    e: { name: 'An email about your routine', min: 90, max: 110, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 90 to 110 words.', first: 'Dear Olivia,',
      points: ['describe your morning, with times', 'say what you do in the afternoon and in the evening', 'say what is different at the weekend', 'ask Olivia two questions about her day'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'How are you? I’ve got a new job in a café! I love it, but my day starts at five in the morning. I get dressed in the dark, and I never have breakfast at home. I finish at two, and then I sleep for an hour!', 'What about you? What is your daily routine? What do you do at the weekend? Tell me everything!', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. Your day starts very early!'], ['Ask back', 'What do you do in the evening? Do you work …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. Your day starts very early!', 'I wake up at half past five because my lessons start at seven. First I have a shower. Then I have noodles for breakfast. I finish at eleven, and I usually have lunch with Min-ho. In the afternoon I work in a café too! After that, I have dinner at home and go to bed at ten.', 'At the weekend I don’t have an alarm, so I get up at eight. I always go to the market with my friends.', 'What do you do in the evening? Do you work at the weekend?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Is my day in the right order? Do I use then, after that, before and after, not only and, but and because?'], ['Vocabulary', 'Do I use different verbs and time words? Do I write at, in and on correctly?'], ['Grammar', 'Do he, she and it have a verb with -s? Do I use don’t or doesn’t + verb?']]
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
  w3: { title: 'Make longer sentences', say: 'Match, join and choose. Use then, after that, before and after.', items: [
    ...[['I set an alarm before …', 'I go to bed.', 'I wake up.', 'in the morning.', 0], ['He gets up at five. Then …', 'a shower.', 'he has a shower.', 'to have a shower.', 1], ['She’s always hungry after …', 'she has lunch.', 'she’s eating.', 'she plays football.', 2]].map(([big, ...o]) => { const k = o.pop(); return { note: 'Choose the best ending.', big, o, a: o[k], list: 1, hint: 'Read the whole sentence with each ending. What happens first? What happens second?' }; }),
    ...[['I wash my hands _ I have dinner.', 'before'], ['We go home _ our lessons finish.', 'after'], ['First I get dressed, and _ I have breakfast.', 'then']].map(([q, a]) => ({ note: 'Choose the missing word.', q, a, o: ['after', 'before', 'then'], hint: 'Which thing happens first? Before and after join two sentences. Then goes at the start or after and.' })),
    { note: 'Write one sentence. Use <b>before</b>.', big: 'I have a shower. Then I go to bed.', long: 1, a: ['I have a shower before I go to bed.', 'Before I go to bed, I have a shower.', 'I have a shower before going to bed.'], hint: 'You go to bed second, so put it after before.' },
    { note: 'Write one sentence. Use <b>after</b>.', big: 'I finish work. Then I meet my friends.', long: 1, a: ['I meet my friends after I finish work.', 'After I finish work, I meet my friends.', 'I meet my friends after finishing work.', 'After finishing work, I meet my friends.'], hint: 'You finish work first, so put it after the word after.' },
    { note: 'Write the second sentence again. Use <b>After that</b>.', big: 'I have lunch. I work in a café.', long: 1, a: ['After that, I work in a café.', 'I have lunch. After that, I work in a café.'], hint: 'After that starts the new sentence.' },
    { note: 'Which one says all of this in the best way?', big: 'I wake up at five. I have a shower. I have breakfast.', o: ['I wake up at five and then a shower and breakfast.', 'I wake up at five. Then I have a shower before I have breakfast.', 'I wake up at five before then I have a shower and breakfast.'], a: 'I wake up at five. Then I have a shower before I have breakfast.', list: 1, hint: 'Look for correct sentences in the right order. Then and before need a person and a verb.' }] },
  w4: { title: 'Correct Nhi’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'My day starts at six o’clock.', 'My day start at six o’clock.', 'my day starts at six o’clock', 0],
    [1, 'I wake up on six o’clock.', 'I wake up at six o’clock.', 'I am wake up at six o’clock.', 1],
    [2, 'Then I has a shower.', 'Then I’m have a shower.', 'Then I have a shower.', 2],
    [3, 'My mother is make breakfast for me.', 'My mother makes breakfast for me.', 'My mother do make breakfast for me.', 1],
    [4, 'I don’t have lunch at home.', 'I doesn’t have lunch at home.', 'I not have lunch at home.', 0],
    [5, 'My father don’t work in the evening.', 'My father isn’t work in the evening.', 'My father doesn’t work in the evening.', 2],
    [6, 'I go to always bed at ten.', 'I always go to bed at ten.', 'I am always go to bed at ten.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Nhi writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'Which small word goes before a time?', 'Do you need am before have?', 'My mother is one person. What does the verb need?', 'Use don’t, not no.', 'Does the verb take -s after doesn’t?', 'Where does always go?'][d] }; }) }
});
