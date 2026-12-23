/* The Writing tab: words and exercises of this lesson. write.js draws the tab, so for a new lesson change only this file. */
LESSON.write = {
  topic: 'my home: rooms, furniture and where things are, with there is / there are and in, on, at, next to, and downstairs, a view of, at the back of',
  // Common verbs of this lesson, for the tip under each sentence of the plan.
  verbs: /\b(am|is|are|isn’t|aren’t|isn't|aren't|live(s)?|rent(s)?|stay(s)?|have|has|got|like(s)?|love(s)?|want(s)?|need(s)?|study|studies|sleep(s)?|cook(s)?|sit(s)?|read(s)?|watch(es)?|eat(s)?|drink(s)?|relax(es)?|work(s)?|play(s)?|share(s)?|help(s)?|talk(s)?|visit(s)?|feel(s)?|look(s)?|see(s)?|go|goes|spend(s)?|do|does|can|make(s)?|give(s)?|keep(s)?)\b|[’'](m|s|re)\b/i,
  ui: { title: 'My home', lead: 'Describe your home in seven steps.', by: 'Linh', draftBy: 'Bao', other: 'Vinh, 25, who rents a flat on the twelfth floor in Can Tho with his brother: there are two bedrooms, a comfortable sofa and a balcony with chilli plants, but there isn’t a garden, and the neighbours often visit', otherName: 'Vinh', step2: 'Use the words of this lesson. Think: one thing (there is) or two or more things (there are)?', plan: 'Plan your text', notes: 'Think about the place where you live. Write short notes.' },
  // the lines in the list "Check your text"
  checks: [['there is or there’s', /\bthere\s*([’']s|\s+is)(?!\s*(n[’']t|not))\b/i], ['there are, there isn’t or there aren’t', /\bthere\s+(are|isn[’']t|aren[’']t|is not)/i], ['a place: next to, on, in front of, upstairs …', /\b(next to|on the|under|between|behind|in front of|near|opposite|upstairs|downstairs|at the back)\b/i]],
  draft: ['i live in a small house with my family.', 'In my house has four rooms.', 'There is two bedrooms upstairs.', 'My bed is next the window.', 'There aren’t some chairs in my room.', 'The living room is comfortable, there’s a big sofa.', 'I like the garden because is quiet.'],
  // key, question, example note, sentence starter
  plan: [['home', 'What kind of home is it? Where is it?', 'rented room, old house, near university', 'I live in a … in …. / I rent a … near ….'],
    ['rooms', 'What rooms are there?', 'two bedrooms, small kitchen', 'There are …, and there’s ….'],
    ['room', 'What is there in your room? Where is it?', 'bed, window, table, lamp', 'There’s a … next to …, and there’s a … on ….'],
    ['not', 'What isn’t there? What do you do then?', 'no chairs, study on my bed', 'There isn’t a … / There aren’t any …, so I ….'],
    ['fav', 'What is your favourite place? Why?', 'balcony, view of the river', 'My favourite place is the … because ….'],
    ['near', 'Who lives near you? What are they like?', 'friendly, dinner together', 'My neighbours are …, and ….'],
    ['want', 'What do you want for your home? Why?', 'bigger table, a lot of books', 'I want a … because ….']],
  links: [['and', 'adds an idea', 'There’s a bed, and there’s a small table.'], ['but', 'shows a difference', 'It’s small, but it’s comfortable.'], ['because', 'gives a reason', 'I like the balcony because it’s quiet.'], ['so', 'gives a result', 'There aren’t any chairs, so I sit on the floor.']],
  tasks: {
    p: { name: 'My home', min: 70, max: 90, title: 'Describe your home', say: 'Write 70 to 90 words for the class page. Say where you live, what there is and what there isn’t, and what you like best. Use one item from the extra language.', first: 'I live in … , and there …',
      points: ['what kind of home it is and where it is', 'the rooms, with there is and there are', 'your room: what there is and where it is', 'something that there isn’t', 'your favourite place and the reason'], reader: 'classmates; friendly style' },
    e: { name: 'An email to a guest', min: 100, max: 120, title: 'Write an email to Sophie', say: 'This task is longer and a little harder. In VSTEP Writing Task 1 you write a letter or an email of at least 120 words. Read Sophie’s email, then write back in 100 to 120 words.', first: 'Dear Sophie,',
      points: ['describe your home: the rooms and the place', 'say where Sophie can sleep and what there is in the room', 'say one thing that there isn’t, and what she can do about it', 'tell her about the neighbours or the street, and ask her one question'], reader: 'Sophie, an English friend who comes to stay for a week; friendly style, with a greeting and an ending',
      mail: ['Hi!', 'I’m so excited! My flight to Can Tho is next month, and I can stay at your home for a week. Thank you!', 'Can you tell me about your home? Is it a house or a flat? Where can I sleep? Is there anything that I need to bring? And what is your street like? Are there any shops or cafés near your home?', 'See you soon,', 'Sophie'],
      parts: [['Start', 'Dear Sophie,'], ['First line', 'I’m so happy that you’re coming!'], ['Help your guest', 'There isn’t a …, so please bring …. / Don’t worry, ….'], ['Ask back', 'Are there any things that you …?'], ['End', 'See you soon! Best wishes, + your name']],
      model: ['Dear Sophie,', 'I’m so happy that you’re coming! My home is a small house near the river. There’s a living room and a kitchen downstairs, and there are two bedrooms upstairs.', 'You can sleep in my room. It’s small, but it’s comfortable. There’s a bed next to the window, and there’s a view of the garden. There isn’t a hairdryer in the house, so please bring yours.', 'Our street is quiet in the evening, but there’s a noisy market at the back of the house in the morning. Our neighbours are friendly, and they want to meet you! Is there any food that you don’t eat? My mother loves cooking for guests.', 'See you soon!', 'Best wishes,', 'Linh'] }
  },
  marks: [['Task fulfilment', 'Do I write about every point? Can my reader see my home in their head?'], ['Organization', 'Do I start with the whole home and then go to one room? Do I join ideas with and, but, because, so?'], ['Vocabulary', 'Do I use different words for rooms and furniture? Do I say what the things are like?'], ['Grammar', 'Do I use there is for one thing and there are for two or more? After there’s a …, do I use it’s? Are in, on and at right?']]
};
Object.assign(QUIZ, {
  w1: { title: 'What does each sentence do?', say: 'Read Linh’s text again. Choose the job of the sentence.', items: [
    ['I’m from Ca Mau, but I rent a room in Can Tho.', 'It gives an opinion about Ca Mau.', 'It says where she lives now.', 'It describes the furniture.', 1],
    ['There isn’t much space, but it’s comfortable.', 'It shows one bad thing and one good thing.', 'It says how many rooms there are.', 'It gives the address.'],
    ['There’s a bed next to the window, and there’s a small table with a lamp on it.', 'It says who lives there.', 'It gives a reason.', 'It says what is in the room and where.', 2],
    ['There aren’t any chairs, so I study on my bed.', 'It gives a problem and what she does about it.', 'It says what she likes best.', 'It asks for help.'],
    ['My favourite place is the balcony because there’s a view of the river.', 'It describes a neighbour.', 'It gives an opinion and a reason.', 'It gives the time.', 1],
    ['My neighbours are friendly, and we often have dinner together.', 'It starts a text about food.', 'It says what is in the kitchen.', 'It ends with the people around her home.', 2]].map(([big, ...o]) => { const k = typeof o.at(-1) == 'number' ? o.pop() : 0; return { big, o, a: o[k], list: 1 }; }) },
  w2: { title: 'Put the words in order', say: 'Press the words to make a sentence, or type it.', items: [
    ['is my in there room fridge a', 'There is a fridge in my room.', 'In my room there is a fridge.'],
    ['any aren’t shelves there', 'There aren’t any shelves.'],
    ['next_to is bed the window my', 'My bed is next to the window.'],
    ['rent near we a school flat the', 'We rent a flat near the school.', 'Near the school we rent a flat.'],
    ['the of there’s river a view', 'There’s a view of the river.'],
    ['at_the_back house a there’s garden of the', 'There’s a garden at the back of the house.', 'At the back of the house there’s a garden.'],
    ['downstairs two are rooms there', 'There are two rooms downstairs.', 'Downstairs there are two rooms.'],
    ['on lamp table is the the', 'The lamp is on the table.']].map(([t, ...a]) => ({ tiles: t.split(' ').map(w => w.replace(/_/g, ' ')), a, long: 1, hint: 'Many of these sentences start with there. Then you need is, are or aren’t. The place often goes at the end.' })) },
  w3: { title: 'Join two ideas', say: 'Use but, because or so. In questions 6 to 8, write one sentence.', items: [
    ...[['The flat is small, _ it’s very comfortable.', 'but'], ['I like my room _ there’s a big window.', 'because'], ['There isn’t a table, _ I study in the library.', 'so'], ['There’s a kitchen, _ there isn’t a fridge.', 'but'], ['My brother is sleeping, _ please be quiet.', 'so']].map(([q, a]) => ({ q, a, o: ['but', 'because', 'so'] })),
    { note: 'Use <b>but</b>.', big: 'There’s a balcony. There isn’t a garden.', long: 1, a: ['There’s a balcony, but there isn’t a garden.'], hint: 'Write the two sentences with but between them.' },
    { note: 'Use <b>so</b>.', big: 'There aren’t any chairs. We sit on the floor.', long: 1, a: ['There aren’t any chairs, so we sit on the floor.'], hint: 'The result comes after so.' },
    { note: 'Use <b>because</b>.', big: 'I love the kitchen. It’s always warm.', long: 1, a: ['I love the kitchen because it’s always warm.', 'Because it’s always warm, I love the kitchen.'], hint: 'The reason comes after because.' }] },
  w4: { title: 'Correct Bao’s draft', say: 'Every sentence has a mistake. Which sentence is correct?', items: [
    [0, 'I live in a small house with my family.', 'i live in a small house with my Family.', 'I live a small house with my family.', 0],
    [1, 'My house there are four rooms.', 'There are four rooms in my house.', 'In my house have four rooms.', 1],
    [2, 'There is two bedroom upstairs.', 'There has two bedrooms upstairs.', 'There are two bedrooms upstairs.', 2],
    [3, 'My bed is next the to window.', 'My bed is next to the window.', 'My bed is next of the window.', 1],
    [4, 'There aren’t any chairs in my room.', 'There isn’t any chairs in my room.', 'There aren’t some chair in my room.', 0],
    [5, 'The living room is comfortable there’s a big sofa.', 'The living room is comfortable, because is a big sofa.', 'The living room is comfortable because there’s a big sofa.', 2],
    [6, 'I like the garden because quiet.', 'I like the garden because it’s quiet.', 'I like the garden because there’s quiet.', 1]].map(([d, ...o]) => { const k = o.pop(); return { note: 'Bao writes:', big: LESSON.write.draft[d], o, a: o[k], list: 1, hint: ['Look at the first letter.', 'Do not use have or has here. Which two words do you need?', 'Two bedrooms: is or are?', 'Next … the window: one small word is missing.', 'Which word do you use after aren’t?', 'Two sentences need a full stop or a linking word.', 'After because you need a person or a thing, and a verb.'][d] }; }) }
});
