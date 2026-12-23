/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'free time and hobbies, with the present simple, like / love / enjoy + -ing, always, often, sometimes, never, once a week, good at, interested in, and joining ideas with when, or, before + -ing and after + -ing',
  // Common verbs of this lesson, for the tip under each sentence of the plan.
  verbs: /\b(plays?|likes?|loves?|enjoys?|hates?|prefers?|goes|go|watch(es)?|listens?|reads?|draws?|sings?|dances?|cooks?|swims?|runs?|walks?|rides?|relax(es)?|makes?|meets?|helps?|works?|stud(y|ies)|takes?|spends?|practi[sc]es?|visits?|wants?|needs?|learns?|collects?|chats?|talks?|buys?|bakes?|grows?|sleeps?|writes?|travels?|gets?|gives?|do|does|feels?|joins?|teach(es)?|sews?|fish(es)?|cycles?|jogs?|wins?|starts?|finish(es)?|sees?|looks?|uses?|stays?|sits?|eats?|drinks?|think(s)?|knows?)\b/i,
  ui: { title: 'My free time', lead: 'Write about your free time in seven steps.', by: 'Linh', draftBy: 'Bao', other: 'Min-ho, 20, a student from Busan who plays football in a team, plays the guitar badly, sometimes watches films at home and goes swimming on Sunday', otherName: 'Min-ho', step2: 'Use the words of this lesson with the present simple.', plan: 'Plan your text', notes: 'Write short notes about your free time.' },
  // the lines in the list "Check your text"
  checks: [['like, love or enjoy + -ing', /\b(like|love|enjoy|hate)s?\s+(\w+ly\s+)?\w+ing\b/i], ['often, sometimes, never or once a week', /\b(often|sometimes|usually|always|never)\b|\b(once|twice|three times) a (week|month|day|year)\b/i], ['good at, interested in or favourite', /\bgood at\b|\binterested in\b|\bfavou?rite\b/i], ['a joining word from Step 3: when, or, before or after', /\b(when|or|before|after)\b/i]],
  draft: ['in my free time I play badminton.', 'I enjoy to swim.', 'My brother play the guitar.', 'I go often to the cinema.', 'I good at drawing.', 'My sister don’t like football.', 'I read every night because relax.'],
  // key, question, example note, sentence starter
  plan: [['free', 'When are you free?', 'evening, weekend', 'I’m free in the …. / I don’t have a lot of free time, but ….'],
    ['hobby', 'What is your favourite hobby?', 'reading', 'My favourite hobby is …. / I love …ing.'],
    ['why', 'Why do you like it?', 'helps me relax', 'I like it because ….'],
    ['often', 'How often do you do it? With whom?', 'every night, alone', 'I … once a week with …. / I often ….'],
    ['more', 'What other activities do you enjoy?', 'cinema, badminton', 'I sometimes …. / I also enjoy …ing.'],
    ['not', 'What don’t you like?', 'sad films', 'I don’t like …. / I’m not very good at ….'],
    ['friend', 'What does a friend or a person in your family do?', 'Thao, dance', 'My friend … often …. / My sister enjoys …ing.']],
  joinSay: 'You know and, but and because. Now learn four more ways to join ideas.',
  links: [['when', 'says the time. It joins two sentences', 'I listen to music when I cook.'], ['or', 'gives two things. You do one of them', 'In the evening I read or draw.'], ['before + -ing', 'says what you do second', 'I read before going to bed.'], ['after + -ing', 'says what you do first', 'I have a shower after playing football.']],
  // Free practice after the exercise in Step 3: endings with the learner's own ideas, then a short text to make better.
  boost: { about: 'your free time', useSay: '*when*, *or*, and *before* or *after* + *-ing*',
    ends: [['I usually listen to music when', '', 'I do my homework'], ['At the weekend I meet my friends or', '', 'go to the cinema'], ['I often relax after', '', 'finishing my homework'], ['I never play games before', '', 'going to bed']],
    text: ['I finish work at five.', 'I go swimming.', 'I go home.', 'I cook dinner.', 'I listen to music at the same time.', 'In the evening I read.', 'Sometimes I draw.'], from: 'seven', to: [3, 4],
    uses: [['when', /\bwhen\b/i], ['or', /\bor\b/i], ['before or after + -ing', /\b(before|after)\s+\w+ing\b/i]],
    facts: [['the time you finish work', /\b(five|5)\b/i], ['swimming', /\bswim(ming)?\b/i], ['music and dinner', /\bmusic\b[^]*\b(dinner|cook)|\b(dinner|cook)[^]*\bmusic\b/i], ['reading and drawing', /\bread(ing)?\b[^]*\bdraw(ing)?\b|\bdraw(ing)?\b[^]*\bread(ing)?\b/i]],
    model: 'After finishing work at five, I go swimming before going home. I listen to music when I cook dinner. In the evening I read or draw.' },
  tasks: {
    p: { name: 'My free time', min: 60, max: 80, title: 'Write about your free time', say: 'Write 60 to 80 words about your free time for the class page. Say what you like doing, how often you do it and why. Use one item from the extra language.', first: 'In my free time I …',
      points: ['when you are free', 'your favourite hobby and why you like it', 'how often you do it', 'something you don’t like or are not good at', 'what a friend or a person in your family does'], reader: 'classmates; friendly style' },
    e: { name: 'An email about free time', min: 90, max: 110, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 90 to 110 words.', first: 'Dear Olivia,',
      points: ['say when you are free and what you like doing', 'explain why you like your favourite hobby and how often you do it', 'say what young people do in the evening in your town', 'ask Olivia two questions about her free time'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'How are you? I finish work at two, so now I have some free time! I’m in a film club. We watch old films every Thursday, and then we talk about them. I’m also interested in drawing, but I’m terrible at it!', 'What do you do in your free time? What’s your favourite hobby? What do young people do in your town in the evening? I want to know!', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. Your film club sounds great!'], ['Ask back', 'Do you often …? What kind of films do you …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. Your film club sounds great!', 'I work in the afternoon, so I’m free in the evening and at the weekend. My favourite hobby is reading. I read every night because it helps me relax. I also enjoy playing badminton with Thao once a week. I’m not very good at it, but we laugh a lot!', 'In my town, young people often meet by the river in the evening. Some people dance or sing, and my friends usually drink tea and talk.', 'What kind of films do you like? Do you often go to the cinema?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Do I start with my favourite hobby and then add other activities? Do I use when, or, and before or after + -ing, not only and, but and because?'], ['Vocabulary', 'Do I use different words for hobbies? Do I use play and go correctly?'], ['Grammar', 'Do I use -ing after like, love and enjoy? Do often and sometimes go before the verb? Do he and she have a verb with -s?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['I work in the afternoon, so I don’t have a lot of free time.', 'It says when she is busy.', 'It gives a reason for a hobby.', 'It describes a friend.'],
    ['My favourite hobby is reading.', 'It ends the text.', 'It gives the most important hobby.', 'It says how often she reads.', 1],
    ['I read every night before going to bed because it helps me relax.', 'It gives another hobby.', 'It says what she doesn’t like.', 'It gives how often and why.', 2],
    ['I often go to the cinema with my friend Thao, but we don’t like sad films.', 'It adds an activity and something she doesn’t like.', 'It says when the cinema opens.', 'It asks a question.'],
    ['I’m not very good at it, but I enjoy it!', 'It says why she stops.', 'It gives two sides of an activity.', 'It gives a time.', 1],
    ['At the weekend I love cooking for my friends.', 'It says when she works.', 'It names her best friend.', 'It ends with a different activity and a new time.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['hobby favourite chess is my', 'My favourite hobby is chess.', 'Chess is my favourite hobby.'],
    ['enjoy I music to listening', 'I enjoy listening to music.'],
    ['often cinema we the go to', 'We often go to the cinema.'],
    ['swimming a_week I once go', 'I go swimming once a week.', 'Once a week I go swimming.'],
    ['drawing is my at good brother', 'My brother is good at drawing.'],
    ['like she doesn’t films sad', 'She doesn’t like sad films.'],
    ['in are interested they music', 'They are interested in music.'],
    ['sometimes Sunday cooks he on', 'He sometimes cooks on Sunday.', 'On Sunday he sometimes cooks.', 'Sometimes he cooks on Sunday.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1, hint: 'Start with the person. Often and sometimes go before the verb. Once a week goes at the end.' })) },
  w3: { title: 'Make longer sentences', say: 'Match, join and choose. Use when, or, and before or after + -ing.', items: [
    ...[['I listen to music when …', 'on the bus.', 'I do my homework.', 'a guitar.', 1], ['At the weekend we go swimming or …', 'play chess.', 'we’re tired.', 'because it’s fun.', 0], ['He always drinks water after …', 'he football.', 'to run.', 'playing football.', 2]].map(([big, ...o]) => { const k = o.pop(); return { note: 'Choose the best ending.', big, o, a: o[k], list: 1, hint: 'Read the whole sentence with each ending. When needs a person and a verb. After and before can take verb + -ing.' }; }),
    ...[['Do you play chess _ football?', 'or'], ['Please don’t talk to me _ I’m reading.', 'when'], ['I have a cup of tea _ going to bed.', 'before']].map(([q, a]) => ({ note: 'Choose the missing word.', q, a, o: ['after', 'before', 'or', 'when'], hint: 'Two things and one choice: or. A person and a verb: when. A verb with -ing: before or after. Which one happens first?' })),
    { note: 'Write one sentence. Use <b>when</b>.', big: 'I’m free. I play the guitar.', long: 1, a: ['I play the guitar when I’m free.', 'When I’m free, I play the guitar.'], hint: 'When goes before I’m free.' },
    { note: 'Write one sentence. Use <b>after</b> + <b>-ing</b>.', big: 'I finish work. Then I go swimming.', long: 1, a: ['I go swimming after finishing work.', 'After finishing work, I go swimming.', 'After finishing work, I go for a swim.'], hint: 'You finish work first. After + finish + -ing.' },
    { note: 'Write one sentence. Use <b>or</b>.', big: 'On Sunday I watch a film. Sometimes I read a book.', long: 1, a: ['On Sunday I watch a film or read a book.', 'On Sunday I watch a film or I read a book.', 'I watch a film or read a book on Sunday.', 'On Sunday I watch a film or sometimes read a book.', 'On Sunday I watch a film or sometimes I read a book.'], hint: 'Put or between the two activities. You do not need the word sometimes.' },
    { note: 'Which one says all of this in the best way?', big: 'I play football. I’m tired. I relax at home.', o: ['I’m tired after playing football, so I relax at home.', 'I’m tired after play football and relax at home.', 'When tired I play football, or I relax at home.'], a: 'I’m tired after playing football, so I relax at home.', list: 1, hint: 'After needs verb + -ing. When needs a person and a verb.' }] },
  w4: { title: 'Correct Bao’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'in my free time I play badminton', 'In my free time I play badminton.', 'In my free time I plays badminton.', 1],
    [1, 'I enjoy swimming.', 'I enjoy swim.', 'I am enjoy swimming.', 0],
    [2, 'My brother is play the guitar.', 'My brother playing the guitar.', 'My brother plays the guitar.', 2],
    [3, 'I often go to the cinema.', 'I go to often the cinema.', 'I am often go to the cinema.', 0],
    [4, 'I good in drawing.', 'I’m good at drawing.', 'I do good at drawing.', 1],
    [5, 'My sister isn’t like football.', 'My sister not like football.', 'My sister doesn’t like football.', 2],
    [6, 'I read every night because it relax.', 'I read every night because it helps me relax.', 'I read every night because helps relax.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Bao writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'Which form comes after enjoy?', 'My brother is one person. What does the verb need?', 'Where does often go?', 'Good is an adjective. Which verb do you need?', 'One person: don’t or doesn’t?', 'After because you need a person or a thing, and a verb.'][d] }; }) }
});
