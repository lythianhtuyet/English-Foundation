/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'describing a person: looks and character, with be, have got and adjectives',
  ui: { title: 'A person I like', lead: 'Write about a person you like in seven steps.', by: 'Linh', draftBy: 'Long', other: 'Min-ho, 20, from Busan, who is not very tall, has short black hair and glasses, and is clever and friendly', otherName: 'Min-ho', step2: 'Use the words of this lesson with be and have got.', plan: 'Plan your text', notes: 'Write short notes about a friend, a person in your family, or a person from a film.' },
  // the lines in the list "Check your text"
  checks: [['has got or ’s got for hair, eyes, glasses or a beard', /\b(has|have)\s+(also\s+)?got\b|'(s|ve)\s+got\b/i], ['Three or more words for character (kind, shy, funny …)', { test: x => new Set((x.match(/\b(friendly|funny|quiet|clever|kind|shy|honest|calm|generous|hard-working|cheerful)\b/gi) || []).map(w => w.toLowerCase())).size > 2 }], ['quite, both or cheerful', /\bquite\b|\bboth\b|\bcheerful\b/i]],
  draft: ['my best friend’s name is Duy.', 'He has twenty years old.', 'He is tall, and he has got hair short.', 'He have got brown eyes.', 'He very kind and funny.', 'He is quite shy with new people, he is friendly with me.', 'I like he because he is honest.'],
  // key, question, example note, sentence starter
  plan: [['who', 'Who is this person? How old is he or she?', 'Khoi, best friend, 19', 'My … is …. He’s / She’s … years old.'],
    ['town', 'Where is he or she from?', 'Ca Mau, me too', 'He’s / She’s from …. / We’re both from ….'],
    ['body', 'Is he or she tall, short, slim?', 'quite tall', 'He’s / She’s quite ….'],
    ['face', 'What about hair, eyes, glasses, a beard?', 'short black hair, glasses', 'He’s / She’s got … hair and … eyes.'],
    ['like', 'What is he or she like? Find two words.', 'hard-working, honest', 'He’s / She’s … and ….'],
    ['two', 'What are the two sides of this person?', 'shy, but cheerful with friends', 'He’s / She’s … with new people, but ….'],
    ['why', 'Why do you like this person?', 'calm, good friend', 'I like him / her because ….']],
  links: [['and', 'adds an idea', 'He’s tall, and he’s got glasses.'], ['but', 'shows the other side', 'She’s shy, but she’s very kind.'], ['because', 'gives a reason', 'I like him because he’s honest.'], ['so', 'gives a result', 'He’s funny, so we laugh a lot.']],
  tasks: {
    p: { name: 'A person I like', min: 60, max: 80, title: 'Write about a person you like', say: 'Write 60 to 80 words about a person you like for the class page. Use three or more words for looks and three or more words for character. Use be and have got. Use one new word: quite, both or cheerful.', first: 'My best friend is …',
      points: ['who the person is, with age or hometown', 'what the person looks like', 'what the person is like', 'why you like this person'], reader: 'classmates; friendly style' },
    e: { name: 'An email about your best friend', min: 90, max: 110, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 90 to 110 words.', first: 'Dear Olivia,',
      points: ['say who your best friend is, with age and hometown', 'describe what he or she looks like', 'describe what he or she is like, and why you are friends', 'ask Olivia two questions about her friends or her family'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'How are you? I’ve got a new friend at college! Her name’s Grace. She’s quite short, and she’s got long red hair and green eyes. She’s very funny, and she’s always generous with her chocolate!', 'Who is your best friend? What does he or she look like? What is he or she like? Tell me everything!', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. I’m happy about your new friend!'], ['Ask back', 'What does your brother look like? Is Grace …? Has she got …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. I’m happy about your new friend!', 'My best friend’s name is Thao. She’s nineteen, and she’s from Rach Gia. She isn’t very tall, and she’s slim. She’s got long, curly hair. It’s brown now, but it’s black in her old photos!', 'Thao is quite shy with new people, but she’s always funny with me. We’re both hard-working, so we study together. I like her because she’s honest and very kind.', 'What about your brother, Jack? What does he look like? Has he got a best friend too?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Do I write about looks first and character next? Do I join my ideas with and, but, because, so?'], ['Vocabulary', 'Do I use different words for looks and character? Is the spelling right?'], ['Grammar', 'Is it be for age and character, and have got for hair and eyes? Is the adjective before the noun?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['My best friend is Khoi.', 'It says who the text is about.', 'It describes his hair.', 'It gives a reason.'],
    ['He’s nineteen and we’re both from Ca Mau.', 'It describes his character.', 'It gives his age and their hometown.', 'It gives his job.', 1],
    ['He’s quite tall, and he’s got short black hair and brown eyes.', 'It says why she likes him.', 'It says where he is.', 'It describes his looks.', 2],
    ['Khoi is shy with new people, but he’s always cheerful with his friends.', 'It shows two sides of his character.', 'It describes his friends’ looks.', 'It gives his age.'],
    ['He’s hard-working and honest.', 'It describes his height.', 'It gives two more words for his character.', 'It asks a question.', 1],
    ['I’m happy because he’s my friend.', 'It says where they are from.', 'It describes his eyes.', 'It ends the text with Linh’s feeling.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['friend is kind a she very', 'She is a very kind friend.'],
    ['hair she’s long got black', 'She’s got long black hair.'],
    ['a has white grandfather my got beard', 'My grandfather has got a white beard.'],
    ['quite but he’s friendly he’s shy very', 'He’s quite shy, but he’s very friendly.', 'He’s very shy, but he’s quite friendly.', 'He’s quite friendly, but he’s very shy.', 'He’s very friendly, but he’s quite shy.'],
    ['both Soc_Trang from we’re', 'We’re both from Soc Trang.'],
    ['glasses hasn’t my got sister', 'My sister hasn’t got glasses.'],
    ['always is teacher our calm', 'Our teacher is always calm.'],
    ['because honest like he’s I him', 'I like him because he’s honest.', 'Because he’s honest, I like him.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1, hint: 'Start with the person. An adjective goes before a noun (black hair) or after be (is calm).' })) },
  w3: { title: 'Join two ideas', say: 'Use and, but or because. In questions 6 to 8, write one sentence.', items: [
    ...[['He’s tall _ he’s got brown hair.', 'and'], ['She’s very quiet, _ she isn’t shy.', 'but'], ['I like my aunt _ she’s kind to everyone.', 'because'], ['Mr Tu’s beard is long, _ his hair is short.', 'but'], ['We laugh a lot _ Daniel is very funny.', 'because']].map(([q, a]) => ({ q, a, o: ['and', 'but', 'because'] })),
    { note: 'Use <b>and</b>.', big: 'My cousin is slim. She’s got curly hair.', long: 1, a: ['My cousin is slim and she’s got curly hair.'], hint: 'Write the two sentences with and between them.' },
    { note: 'Use <b>but</b>.', big: 'My brother is clever. He isn’t hard-working.', long: 1, a: ['My brother is clever, but he isn’t hard-working.'], hint: 'Write the two sentences with but between them.' },
    { note: 'Use <b>because</b>.', big: 'I like my teacher. She’s calm.', long: 1, a: ['I like my teacher because she’s calm.', 'Because she’s calm, I like my teacher.', 'Because my teacher is calm, I like her.'], hint: 'The reason comes after because.' }] },
  w4: { title: 'Correct Long’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'My best friend’s name is Duy.', 'My best friend name is Duy.', 'my best friend’s name’s Duy.', 0],
    [1, 'He has got twenty years old.', 'He is twenty years old.', 'He is twenty year old.', 1],
    [2, 'He is tall, and he has got hair is short.', 'He is tall, and he is got short hair.', 'He is tall, and he has got short hair.', 2],
    [3, 'He has got a brown eyes.', 'He has got brown eyes.', 'He has got browns eyes.', 1],
    [4, 'He is very kind and funny.', 'He has very kind and funny.', 'He very kind and very funny.', 0],
    [5, 'He is quite shy with new people because he is friendly with me.', 'He quite shy with new people, but he is friendly with me.', 'He is quite shy with new people, but he is friendly with me.', 2],
    [6, 'I like his because he is honest.', 'I like him because he is honest.', 'I like him because he honest.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Long writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'Which verb do you use for age?', 'Which word comes first: hair or short?', 'He: have or has?', 'Where is the verb?', 'Shy and friendly are two sides. Which word joins them?', 'After like: he, his or him?'][d] }; }) }
});
