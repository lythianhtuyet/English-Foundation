/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'talking about your family, with my, his, her, our, their and ’s',
  ui: { title: 'My family', lead: 'Write about your family in seven steps.', by: 'Linh', draftBy: 'Long', other: 'Mai, 20, from Can Tho, whose mother is a nurse and whose brother Nam is married', otherName: 'Mai', step2: 'Use the family words of this lesson with my, his, her, their and ’s.', plan: 'Plan your text', notes: 'Write short notes about your family. You can also write about a family you know, or a family from a film.' },
  // the lines in the list "Check your text"
  checks: [['Two or more of my, his, her, our, their', { test: x => new Set((x.match(/\b(my|his|her|our|their)\b/gi) || []).map(w => w.toLowerCase())).size > 1 }], ['’s or s’ for a person (my father’s name)', /\b(?!(?:he|she|it|that|there|what|who|where|how|let)'s)[\p{L}]+'s\s+(?!(?:a|an|the|not|in|from|at|very)\b)\p{L}|\p{L}s'\s+\p{L}/iu], ['There are, close to or get on well with', /\bthere (are|is)\b|\bclose to\b|\bgets? on well with\b/i]],
  draft: ['there are four people in my family.', 'My father name is Tuan.', 'My mother is a teacher. His school is in Soc Trang.', 'I have one brother, brother’s name is Minh.', 'He is married and he wife is a nurse.', 'I am close my grandmother.', 'I get on well with my cousin because they are very kind.'],
  // key, question, example note, sentence starter
  plan: [['size', 'How many people are in your family?', '5 people', 'There are … people in my family.'],
    ['father', 'What is your father’s name? What is his job?', 'Hai, farmer', 'My father’s name is …, and he’s ….'],
    ['mother', 'What about your mother?', 'cook', 'My mother is …, and her ….'],
    ['sib', 'Tell the reader about a brother, a sister or a cousin.', 'Duc, brother, student', 'My … is …, and … name is ….'],
    ['close', 'Who are you close to? Why?', 'grandmother, kind', 'I’m close to my … because ….'],
    ['aunt', 'Tell the reader about an aunt or an uncle.', 'aunt, teacher, Ca Mau', 'My … is … in ….'],
    ['well', 'Who do you get on well with?', 'aunt’s sons, twins', 'I get on well with … because ….']],
  links: [['and', 'adds an idea', 'He’s a student, and his name is Duc.'], ['but', 'shows a difference', 'My family is big, but our home is small.'], ['because', 'gives a reason', 'I’m close to her because she’s kind.'], ['so', 'gives a result', 'They’re twins, so their birthdays are on the same day.']],
  tasks: {
    p: { name: 'My family', min: 50, max: 70, title: 'Write about your family', say: 'Write 50 to 70 words about your family for the class page. Use at least six family words, my, his, her or their, and ’s. Use one new phrase: there are, close to or get on well with.', first: 'There are … people in my family.',
      points: ['how many people are in the family', 'your father or your mother: name or job', 'one more relative and one fact about him or her', 'who you are close to or get on well with'], reader: 'classmates; friendly style' },
    e: { name: 'An email about your family', min: 80, max: 100, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 80 to 100 words.', first: 'Dear Olivia,',
      points: ['say how many people are in your family and who they are', 'describe your parents', 'tell her about your favourite relative, and why', 'ask Olivia two questions about her family'], reader: 'Olivia, a friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'Thanks for your last email. Today is my dad’s birthday, so all my family are here. There are four of us: my mum, my dad, my brother Jack and me. Jack is fourteen and he’s very funny.', 'Is your family big? What are your parents like? Who is your favourite relative, and why?', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email. Happy birthday to your dad!'], ['Ask back', 'What is your mum’s job? Do you get on well with …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. Happy birthday to your dad!', 'There are five people in my family: my parents, my grandmother, my brother and me. My father is a farmer, and my mother is a cook. They’re always busy, but they’re very kind.', 'My favourite relative is my grandmother. Her name’s Sen and she’s seventy. I’m close to her because she’s funny, and her stories are great.', 'What about you? Are your grandparents in Leeds too? Do you get on well with your brother?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Are my ideas in a good order? Do I join them with and, but, because, so?'], ['Vocabulary', 'Do I use different family words? Is the spelling right?'], ['Grammar', 'Is it his for a man and her for a woman? Is there ’s after a person’s name? Does every sentence have a verb?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['There are five people in my family.', 'It says how big her family is.', 'It gives their ages.', 'It says where they are.'],
    ['My father’s name is Hai and he’s a farmer.', 'It describes her home.', 'It gives his name and his job.', 'It gives a reason.', 1],
    ['My brother is a student, and his name is Duc.', 'It tells you about her cousin.', 'It asks a question.', 'It joins two facts about her brother.', 2],
    ['My grandmother is seventy, and I’m close to her.', 'It gives her age and says how Linh feels.', 'It gives her job.', 'It says where she is from.'],
    ['My aunt is a teacher in Ca Mau.', 'It gives her name and age.', 'It gives her job and her place.', 'It says who her husband is.', 1],
    ['Her sons are twins, and I get on well with them.', 'It describes her brothers.', 'It gives her sons’ names.', 'It says that Linh and her cousins are good friends.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['people there my in are family six', 'There are six people in my family.', 'In my family there are six people.'],
    ['name mother’s is my Hanh', 'My mother’s name is Hanh.', 'Hanh is my mother’s name.'],
    ['is wife a his nurse', 'His wife is a nurse.'],
    ['to I’m my close aunt', 'I’m close to my aunt.'],
    ['parents’ is my Tra_Vinh home in', 'My parents’ home is in Tra Vinh.'],
    ['uncle’s are children twins my', 'My uncle’s children are twins.'],
    ['well my I with cousins on get', 'I get on well with my cousins.'],
    ['is her not husband teacher a', 'Her husband is not a teacher.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1, hint: 'The person comes first, with ’s or a word such as my or her. Then put the noun and the verb.' })) },
  w3: { title: 'Join two ideas', say: 'Use and, but or because. In questions 6 to 8, write one sentence.', items: [
    ...[['My father is a farmer _ my mother is a cook.', 'and'], ['My family is big, _ our home is small.', 'but'], ['I’m close to my grandmother _ she’s very kind.', 'because'], ['My uncle is fifty, _ he isn’t married.', 'but'], ['The twins are sad _ their mother is abroad.', 'because']].map(([q, a]) => ({ q, a, o: ['and', 'but', 'because'] })),
    { note: 'Use <b>and</b>.', big: 'My brother is a student. His name is Duc.', long: 1, a: ['My brother is a student and his name is Duc.'], hint: 'Write the two sentences with and between them.' },
    { note: 'Use <b>but</b>.', big: 'My aunt’s home is in Ca Mau. Her job is in Bac Lieu.', long: 1, a: ['My aunt’s home is in Ca Mau, but her job is in Bac Lieu.'], hint: 'Write the two sentences with but between them.' },
    { note: 'Use <b>because</b>.', big: 'I get on well with my cousin. He’s funny.', long: 1, a: ['I get on well with my cousin because he’s funny.', 'Because he’s funny, I get on well with my cousin.'], hint: 'The reason comes after because.' }] },
  w4: { title: 'Correct Long’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'There is four people in my family.', 'There are four people in my family.', 'there are four people in my family', 1],
    [1, 'My father’s name is Tuan.', 'My father name’s is Tuan.', 'Name my father is Tuan.', 0],
    [2, 'My mother is a teacher. She school is in Soc Trang.', 'My mother is a teacher. Their school is in Soc Trang.', 'My mother is a teacher. Her school is in Soc Trang.', 2],
    [3, 'I have one brother, and his name is Minh.', 'I have one brother, and her name is Minh.', 'I have one brother, his name Minh.', 0],
    [4, 'He is married, and him wife is a nurse.', 'He is married, and his wife is a nurse.', 'He is married, and his wife a nurse.', 1],
    [5, 'I am close with my the grandmother.', 'I close to my grandmother.', 'I am close to my grandmother.', 2],
    [6, 'I get on well my cousins because they are very kind.', 'I get on well with my cousins because they are very kind.', 'I get on well with my cousins because their are very kind.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Long writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter. Four people: is or are?', 'The name of my father: where is ’s?', 'His mother is a woman. Which word goes before school?', 'You need a word to join the ideas, and a short word for “brother’s”.', 'He → which word goes before wife?', 'Look at the phrase: be close … my grandmother.', 'One cousin or two? Look at they.'][d] }; }) }
});
