/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'a day at home: what people usually do (present simple) and what they are doing at the moment (present continuous), with housework words, right now, take out, look after, and joining ideas with When or After at the start, until, and at the same time',
  // Common verbs of this lesson, for the tip under each sentence of the plan.
  verbs: /\b(am|is|are|cook(s|ing)?|clean(s|ing)?|wash(es|ing)?|tid(y|ies|ying)|do|does|doing|mak(e|es|ing)|tak(e|es|ing)|help(s|ing)?|sleep(s|ing)?|shar(e|es|ing)|work(s|ing)?|stud(y|ies|ying)|watch(es|ing)?|read(s|ing)?|play(s|ing)?|sit(s|ting)?|listen(s|ing)?|talk(s|ing)?|wait(s|ing)?|carr(y|ies|ying)|look(s|ing)?|go|goes|going|get(s|ting)?|have|has|having|like(s)?|love(s)?|want(s)?|need(s)?|feel(s|ing)?|relax(es|ing)?|writ(e|es|ing)|eat(s|ing)?|drink(s|ing)?|live(s)?|stay(s|ing)?|buy(s|ing)?|feed(s|ing)?|water(s|ing)?)\b|[’'](m|s|re)\b/i,
  ui: { title: 'At home today', lead: 'Write about your home at the moment in seven steps.', by: 'Linh', draftBy: 'Bao', other: 'Trang, 24, from Sa Dec, whose family is getting ready for Tet: her mother is washing the curtains, her father usually works in the garden but today he is painting the gate, and Trang is making rice cakes with her aunt', otherName: 'Trang', step2: 'Use the words of this lesson. Think: is it happening now, or is it a routine?', plan: 'Plan your text', notes: 'Think about your home now. Write short notes.' },
  // the lines in the list "Check your text"
  checks: [['am, is, are + verb + -ing', /(\b(am|is|are)|[’'](m|s|re))\s+(not\s+)?(\w+ly\s+)?\w+ing\b/i], ['usually, always or every …', /\b(usually|always|often|never|every)\b/i], ['now, at the moment, right now or today', /\b(now|at the moment|today|this morning|this evening|this week)\b/i], ['a joining word from Step 3: when, after, until or at the same time', /\b(when|after|until|at the same time)\b/i]],
  draft: ['today is Sunday, and I’m at home.', 'My mother cooking lunch.', 'My father is wash his motorbike.', 'My sisters is cleaning the floor.', 'My brother is usually playing football on Sunday.', 'I’m loving Sunday.', 'I’m happy because share the housework.'],
  // key, question, example note, sentence starter
  plan: [['where', 'What day is it? Where are you?', 'Monday, holiday, at home', 'It’s …, and I’m at …. / Today is …, so I’m at ….'],
    ['usual', 'What do you usually do at this time?', 'lessons', 'I usually … on …, but today I’m …ing.'],
    ['person', 'What is one person in your family doing now?', 'mother, cook breakfast', 'My … is …ing at the moment.'],
    ['other', 'What is another person doing?', 'father, clean boat', 'My … is …ing, and my … is …ing.'],
    ['diff', 'Who is doing something different today?', 'brother, usually sleep, today wash dishes', 'My … usually …, but today he’s / she’s …ing.'],
    ['me', 'What are you doing? Why?', 'tidy room, mess', 'I’m …ing because ….'],
    ['share', 'Who does the housework in your home?', 'share, everybody', 'We share …. / My … always …, and I ….']],
  joinSay: 'You can use when, before and after in the middle of a sentence. Now put them at the start, and learn two new ways to join ideas.',
  links: [['When …,', 'can start a sentence. Put a comma in the middle', 'When I cook, my brother washes the dishes.'], ['After …,', 'can start a sentence, too. The first action comes after it', 'After I finish my homework, I tidy my desk.'], ['until', 'says when an action stops', 'He usually sleeps until nine o’clock.'], ['At the same time,', 'starts a new sentence. Two things happen together', 'Mum is cooking. At the same time, she’s talking on the phone.']],
  // Free practice after the exercise in Step 3: endings with the learner's own ideas, then a short text to make better.
  boost: { about: 'your home', useSay: '*When*, *After* and *until*',
    ends: [['When my mother is busy,', '', 'I cook dinner'], ['On Sunday I usually sleep until', '', 'eight o’clock'], ['I’m writing in English now. At the same time,', '', 'my sister is watching TV'], ['After I have dinner,', '', 'I wash the dishes']],
    text: ['On Sunday my father sleeps.', 'He gets up at nine.', 'My mother cooks.', 'She listens to music.', 'We have breakfast.', 'I wash the dishes.', 'My sister cleans the floor.'], from: 'seven', to: [3, 4],
    uses: [['when', /\bwhen\b/i], ['after', /\bafter\b/i], ['until', /\buntil\b/i]],
    facts: [['nine o’clock', /\b(nine|9)\b/i], ['mother and music', /\bmusic\b/i], ['the dishes', /\bdishes\b/i], ['the floor', /\bfloor\b/i]],
    model: 'On Sunday my father sleeps until nine. When my mother cooks, she listens to music. After we have breakfast, I wash the dishes and my sister cleans the floor.' },
  tasks: {
    p: { name: 'At home today', min: 60, max: 80, title: 'Write about your home at the moment', say: 'Imagine it is a free day, and you are at home. Write 60 to 80 words for the class page. Say what people are doing now and what they usually do. Use one item from the extra language.', first: 'I usually … , but today …',
      points: ['the day, the time and where you are', 'what two people are doing at the moment', 'something that is different today: usually …, but today …', 'what you are doing and why', 'who does the housework in your home'], reader: 'classmates; friendly style' },
    e: { name: 'An email about your day', min: 90, max: 110, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 90 to 110 words.', first: 'Dear Olivia,',
      points: ['say where you are and what you are doing at the moment', 'say what other people near you are doing', 'say who does the housework in your home and what you usually do', 'ask Olivia two questions about her new house'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'How are you? I’m living in a new house now! I share it with three friends, and it’s great, but it’s always a mess. Jack is the worst. He never washes his dishes! At the moment I’m sitting in the kitchen, and the washing machine is making a terrible noise.', 'What are you doing at the moment? Is your family at home too? Who does the housework in your home?', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. Your new house sounds fun!'], ['Ask back', 'Is your room …? Who usually …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. Your new house sounds fun!', 'It’s Sunday morning, and I’m at home in Ca Mau. At the moment I’m writing to you in the garden. My mother is doing the shopping, my father is washing his boat, and my brother is looking after our little cousins. They’re very noisy!', 'We usually share the housework. My brother and I wash the dishes, and I tidy the kitchen every evening. My father cooks on Sunday, so we’re all waiting for his fish soup!', 'Is your room big? Who usually cooks in your house?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Do I start with the day and the place? Do I write about one person at a time? Do I use when, after, until and at the same time, not only and, but and because?'], ['Vocabulary', 'Do I use different words for housework? Do I use do and make correctly?'], ['Grammar', 'Do I use am, is, are + -ing for now? Do I use the present simple for routines? Do he and she have a verb with -s?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['I usually have lessons on Monday, but today is a holiday, so I’m at home in Ca Mau.', 'It says why this day is different.', 'It describes the house.', 'It gives an opinion.'],
    ['It’s eight o’clock, and everybody is busy.', 'It ends the text.', 'It gives the time and the main idea.', 'It gives a reason.', 1],
    ['My mother is cooking breakfast, and my father is cleaning his boat.', 'It says what they do every day.', 'It asks a question.', 'It says what two people are doing now.', 2],
    ['My brother usually sleeps until nine, but today he’s washing the dishes!', 'It shows a routine and a change.', 'It gives the time of breakfast.', 'It says who cooks.'],
    ['I’m tidying my room because it’s a mess.', 'It says what she never does.', 'It gives an action and a reason.', 'It describes her brother.', 1],
    ['We always share the housework, so we have time to relax together.', 'It starts a new topic.', 'It says who is late.', 'It ends with a family routine and its result.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['cooking is mother breakfast my', 'My mother is cooking breakfast.'],
    ['doing are you what now', 'What are you doing now?', 'Now what are you doing?'],
    ['isn’t today working he', 'He isn’t working today.', 'Today he isn’t working.'],
    ['the usually we housework share', 'We usually share the housework.', 'Usually we share the housework.'],
    ['out taking the he’s rubbish', 'He’s taking out the rubbish.', 'He’s taking the rubbish out.'],
    ['room tidying she right_now is her', 'She is tidying her room right now.', 'Right now she is tidying her room.'],
    ['after sister I’m my looking', 'I’m looking after my sister.'],
    ['every_day the makes bed she', 'She makes the bed every day.', 'Every day she makes the bed.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1, hint: 'Find the person first. Then look for am, is or are and the verb with -ing. Usually goes before the verb.' })) },
  w3: { title: 'Make longer sentences', say: 'Match, join and choose. Use when, after, until and at the same time.', items: [
    ...[['When my parents are at work, …', 'I look after my sister.', 'busy at the moment.', 'because I’m at home.', 0], ['Dad is cleaning the boat. At the same time, …', 'he usually sleeps.', 'he’s listening to the radio.', 'the radio.', 1], ['We’re staying at home until …', 'it’s raining.', 'at the market.', 'the rain stops.', 2]].map(([big, ...o]) => { const k = o.pop(); return { note: 'Choose the best ending.', big, o, a: o[k], list: 1, hint: 'Read the whole sentence with each ending. Look for a person or thing and a verb. Does the ending make sense?' }; }),
    ...[['I can’t go out _ I finish my homework.', 'until'], ['The floor is always dirty _ a party.', 'after'], ['Please be quiet _ the baby is sleeping.', 'when']].map(([q, a]) => ({ note: 'Choose the missing word.', q, a, o: ['after', 'until', 'when'], hint: 'Until: it stops at that time. After: one thing, then the next. When: at that time.' })),
    { note: 'Write one sentence. Start with <b>When</b>.', big: 'I cook. My sister washes the dishes.', long: 1, a: ['When I cook, my sister washes the dishes.', 'When my sister washes the dishes, I cook.', 'My sister washes the dishes when I cook.'], hint: 'Put when before I cook, and a comma in the middle.' },
    { note: 'Write one sentence. Use <b>until</b>.', big: 'She’s waiting. Then the rain stops.', long: 1, a: ['She’s waiting until the rain stops.'], hint: 'What stops the waiting? Put it after until. Do not use then.' },
    { note: 'Write the second sentence again. Use <b>At the same time</b>.', big: 'I’m cooking. I’m helping my brother with his homework.', long: 1, a: ['At the same time, I’m helping my brother with his homework.', 'I’m cooking. At the same time, I’m helping my brother with his homework.'], hint: 'At the same time starts the new sentence.' },
    { note: 'Which one says all of this in the best way?', big: 'We have dinner. Dad washes the dishes. I clean the table.', o: ['After have dinner, Dad washes the dishes and clean the table.', 'We have dinner until Dad washes the dishes, I clean the table.', 'After we have dinner, Dad washes the dishes and I clean the table.'], a: 'After we have dinner, Dad washes the dishes and I clean the table.', list: 1, hint: 'What happens first? After needs a person and a verb.' }] },
  w4: { title: 'Correct Bao’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'today is Sunday, and I’m at home', 'Today is Sunday, and I’m at home.', 'Today is Sunday, and I at home.', 1],
    [1, 'My mother is cooking lunch.', 'My mother is cook lunch.', 'My mother are cooking lunch.', 0],
    [2, 'My father washing his motorbike.', 'My father is washes his motorbike.', 'My father is washing his motorbike.', 2],
    [3, 'My sisters are cleaning the floor.', 'My sisters cleaning the floor.', 'My sisters are clean the floor.', 0],
    [4, 'My brother usually play football on Sunday.', 'My brother usually plays football on Sunday.', 'My brother plays usually football on Sunday.', 1],
    [5, 'I’m love Sunday.', 'I loving Sunday.', 'I love Sunday.', 2],
    [6, 'I’m happy because our share the housework.', 'I’m happy because we share the housework.', 'I’m happy because sharing the housework.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Bao writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'You need is before the verb with -ing.', 'You need is and a verb with -ing.', 'Two sisters: is or are?', 'Usually shows a routine. Which form do you need?', 'Can love have -ing here?', 'After because you need a person and a verb.'][d] }; }) }
});
