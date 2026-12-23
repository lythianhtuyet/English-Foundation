/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'introducing yourself, with am, is and are',
  draft: ['hello! my name Nam and my surname is Pham.', 'I have twenty years old.', 'I am from Long Xuyen, I am in Can Tho at the moment.', 'I not married.', 'I am student.', 'Vietnam is my first language.', 'My hometown beautiful'],
  // key, question, example note, sentence starter
  plan: [['name', 'What is your name? What is your surname?', 'Linh, Tran', 'Hello! My name’s … and my surname is ….'],
    ['age', 'How old are you?', '19', 'I’m … years old.'],
    ['from', 'Where are you from? Where are you now?', 'Ca Mau, Can Tho now', 'I’m originally from …, but I’m in … at the moment.'],
    ['why', 'Why are you there?', 'student', 'I’m here because I’m ….'],
    ['lang', 'Which language is foreign for you?', 'English: foreign', '… isn’t my first language.'],
    ['single', 'Are you married or single?', 'single', 'I’m ….'],
    ['home', 'What is your hometown like?', 'small, beautiful', 'My hometown is …, but it’s ….']],
  links: [['and', 'adds an idea', 'I’m single, and I’m nineteen.'], ['but', 'shows a difference', 'It’s small, but it’s beautiful.'], ['because', 'gives a reason', 'I’m here because I’m a student.'], ['so', 'gives a result', 'I’m a student, so I’m in Can Tho.']],
  tasks: {
    p: { name: 'My profile', min: 40, max: 50, title: 'Write your profile', say: 'Write 40 to 50 words for new students in your class. Give your name, age, hometown, language and one more fact.', first: 'Hello! My name’s …',
      points: ['your name', 'your age', 'where you are from and where you are now', 'your language', 'one fact about your hometown'], reader: 'new students in the class; friendly style' },
    e: { name: 'An email to a new friend', min: 70, max: 90, title: 'Write an email to Olivia', say: 'This task is longer and a little harder. It is a first step to VSTEP Writing Task 1, where you write a letter or an email of at least 120 words. Read Olivia’s email, then write back in 70 to 90 words.', first: 'Dear Olivia,',
      points: ['say who you are', 'describe your hometown', 'say if English is difficult for you, and why', 'ask Olivia two questions'], reader: 'Olivia, a new friend of the same age; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'My name’s Olivia. I’m twenty years old, and I’m a student in Leeds. It’s a big city in England. I’m in an online club for students from different countries.', 'Who are you? Where are you from, and what is your hometown like? Is English difficult for you?', 'Write soon!', 'Olivia'],
      parts: [['Start', 'Dear Olivia,'], ['First line', 'Thank you for your email.'], ['Ask back', 'What about you? Is Leeds …?'], ['End', 'Write soon! Best wishes, + your name']],
      model: ['Dear Olivia,', 'Thank you for your email. My name’s Linh, and I’m nineteen years old. I’m a student in Can Tho at the moment.', 'I’m originally from Ca Mau, in the south of my country. My hometown isn’t big, but it’s beautiful because it’s near the sea.', 'English is a foreign language for me, so it’s sometimes difficult. My teacher is from Australia, and she’s very kind.', 'What about you? Is Leeds your hometown? Is your family there too?', 'Write soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Is the style right for my reader?'], ['Organization', 'Are my ideas in a good order? Do I join them with and, but, because, so?'], ['Vocabulary', 'Do I use different words from the lesson? Is the spelling right?'], ['Grammar', 'Does every sentence have a verb? Do I have some longer sentences?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s profile again. Choose the job of the sentence.', items: [
    ['My name’s Linh and my surname is Tran.', 'It gives her full name.', 'It gives her age.', 'It gives her address.'],
    ['I’m nineteen years old.', 'It gives her address.', 'It gives her age.', 'It gives a reason.', 1],
    ['I’m originally from Ca Mau, but I’m in Can Tho at the moment …', 'It describes her family.', 'It gives her nationality.', 'It says where she is from and where she is now.', 2],
    ['… because I’m a student here.', 'It gives a reason.', 'It asks a question.', 'It gives her age.'],
    ['English isn’t my first language.', 'It describes a city.', 'It tells you about her language.', 'It gives her nationality.', 1],
    ['My hometown is small, but it’s beautiful!', 'It gives a reason.', 'It gives her address.', 'It describes a place.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['surname is Nguyen my', 'My surname is Nguyen.'],
    ['years I’m old nineteen', 'I’m nineteen years old.'],
    ['married not I’m', 'I’m not married.'],
    ['language a is foreign English', 'English is a foreign language.'],
    ['from Vinh_Long originally I’m', 'I’m originally from Vinh Long.', 'Originally I’m from Vinh Long.', 'I’m from Vinh Long originally.'],
    ['very hometown is beautiful my', 'My hometown is very beautiful.'],
    ['Can_Tho from aren’t friends my', 'My friends aren’t from Can Tho.'],
    ['the in moment I’m Can_Tho at', 'I’m in Can Tho at the moment.', 'At the moment I’m in Can Tho.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace('_', ' ')), a, long: 1 })) },
  w3: { title: 'Join two ideas', say: 'Use and, but or because. In questions 6 to 8, write one sentence.', items: [
    ...[['My name’s Linh _ I’m nineteen years old.', 'and'], ['I’m originally from Ca Mau, _ I’m in Can Tho at the moment.', 'but'], ['I’m in Can Tho _ I’m a student here.', 'because'], ['My hometown is small, _ it’s beautiful.', 'but'], ['English is difficult for me _ it isn’t my first language.', 'because']].map(([q, a]) => ({ q, a, o: ['and', 'but', 'because'] })),
    { note: 'Use <b>and</b>.', big: 'My name is Minh. My surname is Le.', long: 1, a: ['My name is Minh and my surname is Le.', 'My surname is Le and my name is Minh.'] },
    { note: 'Use <b>but</b>.', big: 'My address is in Can Tho. My hometown is Ca Mau.', long: 1, a: ['My address is in Can Tho, but my hometown is Ca Mau.', 'My hometown is Ca Mau, but my address is in Can Tho.'] },
    { note: 'Use <b>because</b>.', big: 'I’m abroad. I’m a student in Japan.', long: 1, a: ['I’m abroad because I’m a student in Japan.', 'Because I’m a student in Japan, I’m abroad.'] }] },
  w4: { title: 'Correct Nam’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'Hello! my name is Nam and my surname is Pham.', 'Hello! My name Nam and my surname Pham.', 'Hello! My name is Nam and my surname is Pham.', 2],
    [1, 'I’m twenty years old.', 'I have twenty years.', 'I’m have twenty years old.', 0],
    [2, 'I’m from Long Xuyen because I’m in Can Tho at the moment.', 'I’m from Long Xuyen, but I’m in Can Tho at the moment.', 'I’m from Long Xuyen I’m in Can Tho at the moment.', 1],
    [3, 'I don’t married.', 'I amn’t married.', 'I’m not married.', 2],
    [4, 'I’m a student.', 'I a student.', 'I’m student.', 0],
    [5, 'vietnamese is my first language.', 'Vietnamese is my first language.', 'Vietnamese my first language.', 1],
    [6, 'My hometown is beautiful', 'My hometown is beautiful.', 'my hometown is beautiful.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Nam writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the capital letters. Is there a verb?', 'We use be for age.', 'You need a word to join two different ideas.', 'How do you make I’m negative?', 'A job needs a or an.', 'Is it a country or a language? Look at the capital letter.', 'Look at the first letter, the verb and the full stop.'][d] }; }) }
});
LESSON.write.ui = { title: 'My profile', lead: 'Write about yourself in seven steps.', by: 'Linh', draftBy: 'Nam', other: 'Mai, 20, a student in Can Tho from Soc Trang', otherName: 'Mai', step2: 'Use the words of this lesson with am, is and are.', plan: 'Plan your profile', notes: 'Write short notes about you.' };
LESSON.write.checks = [['am, is or are', /\b(am|is|are)\b|'(m|re)\b/i], ['One negative sentence', /n't\b|\bnot\b/i], ['originally, at the moment or because', /\boriginally\b|\bat the moment\b|\bbecause\b/i]];
