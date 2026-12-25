/* Lesson 7: Review 1. The words of Lessons 1 to 6 are in words.js, the engine is exam.js.
   Every question has: q, o (four choices), a (index of the right one), why, ev (the words in the text that show it), k (kind of question), L (lesson to study again). */
const LESSON = {
  id: 'lesson-7', words: [], sounds: [],
  chat: { lesson: 'Review of family, people, daily routine, free time and housework (be, possessives, have got, present simple, present continuous).', goals: [], hints: [], words: [], name: '' }
};
const TEST = {
  title: 'Review 1: Topics 1 and 2', n: 7,
  lessons: { 1: 'Nice to meet you', 2: 'My family', 3: 'What are they like?', 4: 'My day', 5: 'Free time', 6: 'What are you doing?' },
  kinds: { main: 'Main idea', detail: 'Details', think: 'Reading between the lines', word: 'Meaning of a word', ref: 'What a word points to', place: 'Where a sentence goes' },

  /* ---------- quick review ---------- */
  grammar: [
    [1, 'The verb be', 'I am · he, she, it is · you, we, they are', ['I’m nineteen years old.', 'She isn’t married.', 'Where are you from?'], ['I have nineteen years old.', 'I’m nineteen years old.']],
    [2, 'My, his, her … and ’s', 'my, your, his, her, its, our, their · name + ’s', ['Mai is married. Her husband is a nurse.', 'Nam’s boat is new.', 'My parents’ home is near the river.'], ['brother Mai', 'Mai’s brother']],
    [3, 'Have got and adjectives', 'I, you, we, they have got · he, she, it has got · be + adjective', ['He’s got a grey beard.', 'We haven’t got a car.', 'She’s kind and hard-working.'], ['He has got shy.', 'He’s shy.']],
    [4, 'Present simple', 'I, you, we, they get up · he, she, it gets up · don’t / doesn’t + verb', ['She starts work at six.', 'He doesn’t have breakfast.', 'I always wake up early.'], ['She doesn’t gets up early.', 'She doesn’t get up early.']],
    [5, 'Questions with do and does', 'Do / Does + person + verb …? · like, love, enjoy + verb + -ing', ['Do you play chess?', 'How often does he go swimming?', 'They enjoy cooking.'], ['Where you live?', 'Where do you live?']],
    [6, 'Present continuous', 'am, is, are + verb + -ing, for now · present simple, for every day', ['I’m washing the dishes at the moment.', 'What is he doing?', 'She usually cooks, but today she’s reading.'], ['She cooking now.', 'She’s cooking now.']]
  ],
  // [question, choices, answer, why, lesson] or a listening item: [clip, choices, answer, why, lesson, 1]
  quick: [
    ['My sister ______ a student. She works in a shop.', ['isn’t', 'doesn’t', 'hasn’t'], 0, 'Student is a noun, so use be: isn’t.', 1],
    ['Emma is from Australia, but she lives in Vietnam. She lives ______.', ['single', 'abroad', 'foreign'], 1, 'Abroad means in another country.', 1],
    ['Listen. Which word do you hear?', ['why', 'wife'], 1, 'Wife ends with /f/.', 1, 'p-wife'],
    ['Khoa is married to Kim. Kim is ______ wife.', ['her', 'his', 'their'], 1, 'Khoa is a man: his.', 2],
    ['My mother’s brother is my ______.', ['nephew', 'cousin', 'uncle'], 2, 'The brother of your mother or father is your uncle.', 2],
    ['Listen. Which word do you hear?', ['three', 'tree'], 0, 'Three starts with /θ/. Put your tongue between your teeth.', 2, 'p-three'],
    ['My uncle ______ a long beard.', ['is got', 'has got', 'have got'], 1, 'My uncle = he: has got.', 3],
    ['She always tells the truth. She’s very ______.', ['honest', 'shy', 'slim'], 0, 'An honest person tells the truth.', 3],
    ['Listen. Which word do you hear?', ['fat', 'flat'], 1, 'Flat has two sounds at the start: /fl/.', 3, 'p-flat'],
    ['Phong ______ breakfast at home. He eats at school.', ['don’t have', 'doesn’t has', 'doesn’t have'], 2, 'He: doesn’t + verb with no -s.', 4],
    ['I ______ an alarm for five o’clock every night.', ['make', 'set', 'do'], 1, 'We say: set an alarm.', 4],
    ['Listen. Which word do you hear?', ['works', 'work'], 0, 'Works has /s/ at the end. She works.', 4, 'p-works'],
    ['How often ______ your brother go swimming?', ['do', 'is', 'does'], 2, 'Your brother = he: does.', 5],
    ['Trang enjoys ______ to music on the bus.', ['listen', 'listening', 'listens'], 1, 'After enjoy, use verb + -ing.', 5],
    ['Listen. Which word do you hear?', ['leave', 'live'], 0, 'Leave has the long sound /iː/.', 5, 'p-leave'],
    ['Be quiet, please. The baby ______.', ['sleeps', 'is sleeping', 'sleeping'], 1, 'It is happening now: is + verb + -ing.', 6],
    ['Can you take out the ______, please?', ['mess', 'floor', 'rubbish'], 2, 'We say: take out the rubbish.', 6],
    ['I usually ______ by bus, but today I’m walking.', ['go', 'going', 'am going'], 0, 'Usually: a routine, so use the present simple.', 6],
    ['Listen. Which word do you hear?', ['sheet', 'seat'], 1, 'Seat starts with /s/.', 6, 'p-seat'],
    ['Do you like football? Yes, I ______.', ['like', 'am', 'do'], 2, 'Do you …? Yes, I do.', 5]
  ],

  /* ---------- listening ---------- */
  L: {
    parts: [
      { name: 'Part 1', title: 'Short messages and announcements', say: 'You hear eight short messages or announcements. There is one question for each. You hear each one only once.', q: [0, 8],
        tip: ['Read the question before you listen. Underline the question word: who, what, why, what time.', 'You often hear two or three of the choices. Only one answers the question.', 'If you miss an answer, choose one and go on. In VSTEP you don’t lose points for a wrong answer.'] },
      { name: 'Part 2', title: 'Conversations', say: 'You hear two conversations. There are four questions for each. You hear each conversation only once.', q: [8, 16],
        tip: ['You have time before each conversation. Read the four questions. They follow the order of the conversation.', 'The words in the question are often different from the words you hear: aren’t the same age = one is eight and one is nine.', 'Listen for feelings too. People don’t always say exactly what they mean.'] },
      { name: 'Part 3', title: 'A talk', say: 'You hear a short talk by a student. There are five questions. You hear the talk only once.', q: [16, 21],
        tip: ['The first sentences usually tell you the topic. That is the answer to a question about the main idea.', 'Write numbers when you hear them: 15, 25, 60.', 'Listen for but, so and only. The important information often comes after them.'] }
    ],
    q: [
      { clip: 0, q: 'What does Min-ho want Khoi to do?', o: ['Cook some rice', 'Buy some eggs', 'Come to the market', 'Look in the kitchen'], a: 3, ev: 'Please look in the kitchen and call me.', why: 'They have rice and eggs. Min-ho needs to know about the fish sauce.', k: 'detail', L: 6 },
      { clip: 1, q: 'What do people write on the card?', o: ['Their name and age', 'Their name and country', 'Their country and address', 'Their name and phone number'], a: 1, ev: 'Please write your name and your country on a card, but don’t write your address.', why: 'The word but shows what people do not write.', k: 'detail', L: 1 },
      { clip: 2, q: 'What time does the bus leave?', o: ['At 5.30', 'At 5.45', 'At 6.15', 'At 6.30'], a: 0, ev: 'The film starts at a quarter past six, so our bus leaves at half past five.', why: 'A quarter past six is the time of the film, not of the bus.', k: 'detail', L: 4 },
      { clip: 3, q: 'What is Grandma doing at the moment?', o: ['Buying a new phone', 'Teaching Tin', 'Playing a game with a relative', 'Visiting Linh'], a: 2, ev: 'I’m playing chess with your uncle, and I’m winning.', why: 'Chess is a game, and an uncle is a relative.', k: 'think', L: 2 },
      { clip: 4, q: 'What is on the floor near the showers?', o: ['A red bag', 'Some clothes', 'A phone', 'A pair of glasses'], a: 3, ev: 'Somebody’s glasses are on the floor near the showers.', why: 'The glasses are small and red. The bags are not on the floor.', k: 'detail', L: 3 },
      { clip: 5, q: 'What do the students tell the class about?', o: ['Their partner’s day', 'Their own day', 'Their family', 'Their teacher’s day'], a: 0, ev: 'Then tell the class about your partner, not about you.', why: 'They ask about the daily routine of a partner, and then they tell the class.', k: 'detail', L: 4 },
      { clip: 6, q: 'What does Olivia ask Jack to do?', o: ['Use the washing machine', 'Come home early', 'Wash the dishes', 'Buy a washing machine'], a: 2, ev: 'And Jack, the dishes are yours today.', why: 'The dishes are yours means: it is your job today.', k: 'think', L: 6 },
      { clip: 7, q: 'What is the programme about today?', o: ['Music', 'Sleep', 'Breakfast', 'Jobs for students'], a: 1, ev: 'On this programme we usually talk about music, but today we’re talking about sleep.', why: 'Usually music, but today sleep.', k: 'main', L: 6 },

      { clip: 8, q: 'Who is the tall man with the beard?', o: ['Trang’s uncle', 'Trang’s father', 'Kim’s husband', 'Trang’s grandfather'], a: 0, ev: 'That’s my uncle.', why: 'He is her mother’s brother.', k: 'detail', L: 2 },
      { clip: 8, q: 'Why isn’t Khoa in the photo?', o: ['He is abroad.', 'He is shy.', 'He is taking the photo.', 'He isn’t married to Kim now.'], a: 2, ev: 'He’s behind the camera.', why: 'The person behind the camera takes the photo.', k: 'think', L: 2 },
      { clip: 8, q: 'What is true about the two boys?', o: ['They are twins.', 'They have got the same hair.', 'They are the same age.', 'They have got curly hair.'], a: 1, ev: 'They’ve got the same hair because my aunt cuts it.', why: 'Tai is eight and Phat is nine, so they are not twins.', k: 'detail', L: 3 },
      { clip: 8, q: 'Why is Daniel surprised at the end?', o: ['Trang has got glasses.', 'The family is very big.', 'The grandmother is angry.', 'Trang isn’t usually quiet.'], a: 3, ev: 'But you’re never quiet!', why: 'Trang looks quiet in the photo, but Daniel knows a different Trang.', k: 'think', L: 3 },

      { clip: 9, q: 'Why are the boys cleaning the house today?', o: ['They clean every Saturday.', 'Visitors are coming.', 'Linh wants to live there.', 'They can’t find their phones.'], a: 1, ev: 'But Min-ho’s parents arrive at four o’clock, and the house is a mess.', why: 'Min-ho’s parents are the visitors.', k: 'think', L: 6 },
      { clip: 9, q: 'What is Khoi really doing?', o: ['Washing the floor', 'Waiting at the bus station', 'Watching TV on the sofa', 'Cooking lunch'], a: 2, ev: 'I can hear the TV, Khoi.', why: 'He says that he is cleaning, but Linh hears the TV.', k: 'think', L: 6 },
      { clip: 9, q: 'What do Linh and Khoi usually do on Saturday morning?', o: ['Go swimming', 'Clean the house', 'Play football', 'Meet Min-ho’s parents'], a: 0, ev: 'We go swimming at ten every Saturday.', why: 'Every Saturday shows a routine.', k: 'detail', L: 5 },
      { clip: 9, q: 'What does Linh decide to do?', o: ['Go to the pool alone', 'Stay at home', 'Call Daniel', 'Help with the housework'], a: 3, ev: 'I’m coming to your house. Daniel needs some help.', why: 'She goes to the house to help Daniel.', k: 'think', L: 6 },

      { clip: 10, q: 'What is the talk mainly about?', o: ['Problems with phones', 'What students do in the evening', 'Jobs for university students', 'How to play chess'], a: 1, ev: 'what do you do in the evening?', why: 'Phones and chess are only examples in the talk.', k: 'main', L: 5 },
      { clip: 10, q: 'How many students use their phones first?', o: ['Fifteen', 'Twenty-five', 'Forty', 'Sixty'], a: 3, ev: 'Sixty students use their phones first.', why: 'Fifteen read or draw, twenty-five do sport or play music, and forty cook.', k: 'detail', L: 5 },
      { clip: 10, q: 'What does Vy say about the student with the guitar?', o: ['His neighbours don’t like his songs.', 'He teaches his neighbours.', 'He plays in a team.', 'He plays only at the weekend.'], a: 0, ev: 'His neighbours know all his songs, and they don’t enjoy them.', why: 'They hear him every night.', k: 'detail', L: 5 },
      { clip: 10, q: 'Why are many students happy about cooking dinner?', o: ['The food is cheap.', 'They want to be cooks.', 'They spend time with their family.', 'Somebody washes the dishes.'], a: 2, ev: 'They talk about the time together.', why: 'They don’t talk about the food.', k: 'think', L: 6 },
      { clip: 10, q: 'What does Vy ask the listeners to do?', o: ['Learn a new game', 'Go to bed early', 'Clean the kitchen every evening', 'Spend one evening a week with a person, not a phone'], a: 3, ev: 'Choose one evening a week.', why: 'She says: do something with a person, not with a screen.', k: 'main', L: 5 }
    ],
    // [title, lines: [speaker, text]]
    clips: [
      ['A message from Min-ho', [['Min-ho', 'Hi, Khoi. It’s Min-ho. I’m at the market and I’m doing the shopping. We’ve got rice and eggs at home, but have we got any fish sauce? Please look in the kitchen and call me. And Khoi, please don’t start cooking! We all remember your soup.']]],
      ['At the English Club', [['Emma', 'Good evening, everybody, and welcome to the English Club. We’ve got two new members this evening, from Japan and Thailand. Please write your name and your country on a card, but don’t write your address. The games start at seven. Thank you.']]],
      ['An announcement at a school', [['Man', 'Attention, please. This is for the students on the cinema trip. The film starts at a quarter past six, so our bus leaves at half past five. The driver never waits, so please be early.']]],
      ['A message from Grandma', [['Grandmother', 'Linh? This is Grandma. I’ve got a new phone, and your cousin Tin is a very good teacher. Please call me at the weekend, not now. I’m playing chess with your uncle, and I’m winning. He isn’t happy about it.']]],
      ['At the swimming pool', [['Assistant', 'Hello, swimmers. The pool closes in ten minutes. Please get dressed and take your bags with you. Somebody’s glasses are on the floor near the showers. They’re small and red. Are they yours? Please come to the front desk.']]],
      ['A teacher’s instructions', [['Emma', 'OK, everybody. Work with a partner. Ask your partner five questions about his or her daily routine. Don’t write long sentences. Write only the verbs and the times. Then tell the class about your partner, not about you.']]],
      ['A message from Olivia', [['Olivia', 'Jack, it’s Olivia. I’m at work and I’m very busy, so this is short. The washing machine is making that noise again. It’s dancing around the kitchen! Please don’t use it. And Jack, the dishes are yours today. I always wash them. You never do.']]],
      ['On the radio', [['Manager', 'Good morning, Can Tho! It’s six o’clock. On this programme we usually talk about music, but today we’re talking about sleep. Many students go to bed at one and wake up at six. Are you one of them? Call us now, or go back to bed!']]],
      ['Trang’s family photo', [
        ['Trang', 'Daniel, look at this. It’s a photo of my family at Tet.'],
        ['Daniel', 'Wow, that’s a big family! Who’s the tall man with the beard?'],
        ['Trang', 'That’s my uncle. He’s my mother’s brother. He looks angry, but he’s very funny.'],
        ['Daniel', 'And the woman with the curly hair? Is she his wife?'],
        ['Trang', 'No, she’s my cousin Kim. She’s married to Khoa. You can’t see Khoa. He’s behind the camera.'],
        ['Daniel', 'I see. And these two boys? Are they twins?'],
        ['Trang', 'No, they aren’t. Everybody asks that! Tai is eight and Phat is nine. They’ve got the same hair because my aunt cuts it.'],
        ['Daniel', 'Poor boys! And who’s this? The quiet girl next to the old lady.'],
        ['Trang', 'Daniel! That’s me!'],
        ['Daniel', 'You? But you’re never quiet!'],
        ['Trang', 'I’m sitting next to my grandmother. Nobody talks when Grandma talks.']]],
      ['A busy Saturday', [
        ['Linh', 'Hi, Khoi. Are you busy?'],
        ['Khoi', 'Very busy. I’m cleaning the house.'],
        ['Linh', 'You? You never clean the house!'],
        ['Khoi', 'I know. But Min-ho’s parents arrive at four o’clock, and the house is a mess.'],
        ['Linh', 'Is Min-ho helping you?'],
        ['Khoi', 'No, he’s doing the shopping. Daniel is washing the floor, and I’m telling him how to do it.'],
        ['Linh', 'So you aren’t cleaning. You’re sitting on the sofa.'],
        ['Khoi', 'How do you know that?'],
        ['Linh', 'I can hear the TV, Khoi.'],
        ['Khoi', 'OK, OK. And what are you doing?'],
        ['Linh', 'I’m waiting for you! We go swimming at ten every Saturday. It’s half past ten now.'],
        ['Khoi', 'Oh no! I’m so sorry, Linh. Please go without me.'],
        ['Linh', 'No, I’ve got a better idea. I’m coming to your house. Daniel needs some help. And Khoi?'],
        ['Khoi', 'Yes?'],
        ['Linh', 'Turn off the TV.']]],
      ['A student’s talk', [
        ['Vy', 'Hello, everybody. My name is Vy, and I’m a student at Can Tho University. Every year my class asks one hundred students the same question: what do you do in the evening? Here are the answers.'],
        ['Vy', 'Sixty students use their phones first. They watch films, play games or chat with friends. They always say, only ten minutes. Two hours later, they’re still on the sofa.'],
        ['Vy', 'Twenty-five students do sport or play music. One student plays the guitar on the roof every night. His neighbours know all his songs, and they don’t enjoy them.'],
        ['Vy', 'Only fifteen students read or draw. But here is something interesting. Forty students cook dinner with their family, and most of them are happy about it. They don’t talk about the food. They talk about the time together.'],
        ['Vy', 'So my idea is simple. Choose one evening a week. Put your phone in the kitchen, and do something with a person, not with a screen. My evening is Wednesday. My grandmother is teaching me chess. She’s seventy-four, and she always wins. Thank you.']]]
    ],
    say: { i1: 'Part one. You hear eight short messages or announcements. There is one question for each. You hear each one only once.', i2: 'Part two. You hear two conversations. There are four questions for each. Now read questions nine to twelve.', i2b: 'Now read questions thirteen to sixteen.', i3: 'Part three. You hear a talk by a student. Now read questions seventeen to twenty-one.', i4: 'This is the end of the listening test. You have two minutes to check your answers.' }
  },

  /* ---------- reading ---------- */
  R: {
    minutes: 30,
    tip: ['Read the first sentence of each paragraph first. What is the text about?', 'Then read the question. Find the paragraph, and read it slowly.', 'New word? Read the sentence before it and after it. You don’t need a dictionary.', 'You have about one and a half minutes for each question. Don’t stay too long on one.'],
    parts: [
      { name: 'Passage 1', scene: 'house', q: [0, 10], text: [
        'Mrs Sau is eighty-one years old. She lives in a wooden house near the river in Phong Dien. Her house is not big, but it is never empty and it is never quiet. Eleven people from four generations of one family live there. The youngest is Mrs Sau’s great-granddaughter, Bong. She is only six months old, but everybody in the street knows her voice.',
        'How do eleven people share one house? “We’ve got rules,” says Mrs Sau’s son, Mr Tam. He is a calm man with a grey beard. Everybody has a job. His wife cooks breakfast and lunch. Their two sons wash the dishes, and their daughter does the shopping. Mr Tam cleans the floor every evening. He does not enjoy it, but he never says so.',
        'There is only one bathroom, so mornings are difficult. The family has got a list on the bathroom door, and each person has five minutes. Mr Tam’s daughter, Nga, is a nurse and starts work at six, so her name is first. The last name on the list is Khang, her brother. He is a student, and his favourite activity is sleeping.',
        'Mrs Sau does not go to work now, but she has got a very important job at home. Every evening after dinner, all the phones go into a box, and she opens it again at nine. In that time, people talk, sing or play chess. “Some families have got a big house, but they don’t know their relatives,” she says. “We know everything about each other. Sometimes we know too much.”'] },
      { name: 'Passage 2', scene: 'park', q: [10, 20], text: [
        'It is five o’clock in the morning, and most of Can Tho is sleeping. In a park next to the river, forty people are dancing. The music is loud, the street lamps are still on, and a man in a yellow shirt is shouting numbers. His name is Vinh. He is fifty-nine, he drives a bus, and he does not look like a dance teacher. He is short and he is not slim, and he is wearing his work shoes.',
        'Vinh’s routine is always the same. His alarm rings at four. He gets dressed in the dark because his wife is sleeping, so he sometimes wears one black sock and one blue sock. He teaches from five to six, has a bowl of noodles with the group, and starts work at seven. [A] In the evening he goes to bed at nine, when his neighbours are having dinner. [B]',
        'The classes are free, because Vinh does not do it for money. “A bus driver sits for nine hours a day,” he says. “People get on, people get off, and nobody talks to me. They only see the back of my head. Here I move, and people laugh with me.” [C] Many of the dancers say the same thing. Some live alone. Others have got big families, but their children are always busy. For them, this hour is not only exercise. It is the time of day when somebody asks, “How are you?”',
        'Not everybody is happy about the group. Mr Phuc lives opposite the park, and he likes quiet mornings. He often opens his window and asks the dancers to turn the music down. [D] Vinh always says sorry, and he does it. But this month something is different. There is a new man at the back of the group. He never smiles, he does not know the steps, and he tells everybody that he is only there because he cannot sleep. It is Mr Phuc. Vinh does not say anything about it. He just plays a slow song for the new man.'] }
    ],
    q: [
      { q: 'What is the best title for this text?', o: ['A Big House for Sale', 'One House, Four Generations', 'A Day in the Life of a Nurse', 'How to Cook for Eleven People'], a: 1, p: 1, ev: 'Eleven people from four generations of one family live there.', why: 'All four paragraphs are about one family in one house. The other titles are about small details or are not in the text.', k: 'main', L: 2 },
      { q: 'In paragraph 1, what do we learn about the house?', o: ['It is very big.', 'It is in the centre of the city.', 'It is new.', 'It is full of people and noise.'], a: 3, p: 1, ev: 'it is never empty and it is never quiet', why: 'Never empty = full of people. Never quiet = noise.', k: 'think', L: 4 },
      { q: '“Everybody in the street knows her voice” means that Bong …', o: ['often cries loudly', 'sings very well', 'is friendly to everyone', 'talks a lot'], a: 0, p: 1, ev: 'She is only six months old, but everybody in the street knows her voice.', why: 'A baby of six months cannot talk or sing. She cries, and the neighbours hear her.', k: 'think', L: 2 },
      { q: 'What does the word “it” in “He does not enjoy it” mean?', o: ['cooking lunch', 'sharing a house', 'cleaning the floor', 'washing the dishes'], a: 2, p: 2, ev: 'Mr Tam cleans the floor every evening.', why: 'Look at the sentence before. It is about Mr Tam and the floor.', k: 'ref', L: 6 },
      { q: 'Who buys the food for the family?', o: ['Nga', 'Khang', 'Mr Tam’s wife', 'Mrs Sau'], a: 0, p: 2, ev: 'their daughter does the shopping', why: 'Paragraph 3 says that Mr Tam’s daughter is Nga.', k: 'think', L: 6 },
      { q: 'Which word is nearest in meaning to “calm” in paragraph 2?', o: ['very busy', 'quite old', 'not very kind', 'not easily angry'], a: 3, p: 2, ev: 'He is a calm man with a grey beard.', why: 'A calm person is relaxed when things are difficult.', k: 'word', L: 3 },
      { q: 'Why is Nga’s name first on the bathroom list?', o: ['She is the oldest.', 'She makes the list.', 'She starts work early.', 'She has long showers.'], a: 2, p: 3, ev: 'is a nurse and starts work at six, so her name is first', why: 'The word so shows the result: early work, first name.', k: 'detail', L: 4 },
      { q: 'What can we say about Khang?', o: ['He works with his sister.', 'He gets up late when he can.', 'He never uses the bathroom.', 'He is a teacher.'], a: 1, p: 3, ev: 'He is a student, and his favourite activity is sleeping.', why: 'His name is last on the list, and he loves sleeping.', k: 'think', L: 5 },
      { q: 'Which sentence about Mrs Sau is NOT true?', o: ['She goes to work every day.', 'She is over eighty.', 'She opens the box at nine o’clock.', 'She lives with her son.'], a: 0, p: 4, ev: 'Mrs Sau does not go to work now', why: 'With NOT, three sentences are true. Find the false one.', k: 'detail', L: 4 },
      { q: 'What does Mrs Sau mean by “Sometimes we know too much”?', o: ['The family reads a lot.', 'She does not like her relatives.', 'There are few secrets in the house.', 'The children are very clever.'], a: 2, p: 4, ev: 'We know everything about each other.', why: 'She is making a joke. When people always talk, it is difficult to have a secret.', k: 'think', L: 2 },

      { q: 'What is the text mainly about?', o: ['A bus driver and his morning dance group', 'The best parks in Can Tho', 'Problems with noise in big cities', 'A healthy breakfast'], a: 0, p: 1, ev: 'His name is Vinh.', why: 'Every paragraph is about Vinh and the group. Noise and noodles are only small parts.', k: 'main', L: 5 },
      { q: 'Vinh does not look like a dance teacher because of his …', o: ['loud voice', 'yellow shirt', 'body and shoes', 'black hair'], a: 2, p: 1, ev: 'He is short and he is not slim, and he is wearing his work shoes.', why: 'The writer describes him in the sentence after it.', k: 'detail', L: 3 },
      { q: 'Why does Vinh sometimes wear two different socks?', o: ['He wants people to laugh.', 'He does not turn on the light.', 'He is always late.', 'His wife gives them to him.'], a: 1, p: 2, ev: 'He gets dressed in the dark because his wife is sleeping', why: 'In the dark he cannot see the colours.', k: 'think', L: 4 },
      { q: 'Where is the best place for this sentence? “It is early, but his alarm rings again at four.”', o: ['[A]', '[B]', '[C]', '[D]'], a: 1, p: 2, ev: 'In the evening he goes to bed at nine, when his neighbours are having dinner.', why: 'It = nine o’clock in the evening. So the sentence comes after going to bed.', k: 'place', L: 4 },
      { q: 'Why does Vinh teach the class?', o: ['He needs money.', 'He wants to be famous.', 'His wife wants him to do it.', 'He likes to move and to be with people.'], a: 3, p: 3, ev: 'Here I move, and people laugh with me.', why: 'He sits all day, and nobody talks to him on the bus.', k: 'think', L: 5 },
      { q: 'What does the word “Others” in paragraph 3 mean?', o: ['other bus drivers', 'other children', 'other dancers', 'other neighbours'], a: 2, p: 3, ev: 'Many of the dancers say the same thing. Some live alone.', why: 'Many of the dancers … Some … Others … are all the same group.', k: 'ref', L: 2 },
      { q: 'What does paragraph 3 say about some dancers with big families?', o: ['They don’t like exercise.', 'They bring their children.', 'They dance at home.', 'They want somebody to talk to.'], a: 3, p: 3, ev: 'It is the time of day when somebody asks, “How are you?”', why: 'Their children are always busy, so the group is important for them.', k: 'think', L: 5 },
      { q: 'The phrase “turn the music down” in paragraph 4 means …', o: ['make it less loud', 'play it again', 'change the song', 'dance to it'], a: 0, p: 4, ev: 'he likes quiet mornings', why: 'Mr Phuc likes quiet mornings, so he wants less noise.', k: 'word', L: 5 },
      { q: 'What can we understand about Mr Phuc now?', o: ['He is the new teacher.', 'He sleeps very well.', 'He wants to stop the group.', 'He joins the group but does not want to say that he likes it.'], a: 3, p: 4, ev: 'he tells everybody that he is only there because he cannot sleep', why: 'He says that he cannot sleep, but he stays and dances.', k: 'think', L: 5 },
      { q: 'How does Vinh feel about Mr Phuc at the end?', o: ['angry', 'kind', 'shy', 'bored'], a: 1, p: 4, ev: 'He just plays a slow song for the new man.', why: 'He says nothing about the past, and he helps the new man with an easy song.', k: 'think', L: 3 }
    ]
  },

  /* ---------- writing ---------- */
  W: {
    minutes: 40,
    tasks: {
      t1: { name: 'Task 1: an email', time: 15, min: 60, max: 90, real: 'In VSTEP: 120 words or more, 20 minutes, one third of the points.', reader: 'Hannah, a new pen friend', title: 'an email to Hannah',
        say: 'You have a new pen friend in Wales. Read a part of her email. Write an email to answer her.',
        mail: ['Hi!', 'I’m Hannah, your new pen friend. I’m twenty and I’m a student in Cardiff. I’ve got two brothers and a very big dog. My house is never quiet!', 'What about you? Who is in your family, and what are they like? What do you usually do at the weekend? And what are you doing today? Tell me everything!', 'Best wishes,', 'Hannah'],
        points: ['who is in your family, and what one person is like', 'what you usually do at the weekend', 'what you are doing today or at the moment', 'one question for Hannah'],
        tip: ['Answer all three of her questions. Then ask one question.', 'Start with Hi Hannah, and end with Best wishes, and your name.', 'Family: be, have got. Weekend: present simple. Today: present continuous.'],
        model: ['Hi Hannah,', 'Thank you for your email. I’m Mai, I’m twenty, and I live in Can Tho.', 'There are five people in my family. My father is quiet, but my grandmother is funny. She plays chess with me and she always wins.', 'At the weekend I usually do the housework first, and then I go swimming with my cousin. On Sunday evening we cook dinner together.', 'Today I’m at home because it’s raining. My brother is sleeping, and I’m listening to music.', 'What’s your dog’s name?', 'Best wishes,', 'Mai'] },
      t2: { name: 'Task 2: an essay', time: 25, min: 80, max: 120, real: 'In VSTEP: 250 words or more, 40 minutes, two thirds of the points.', reader: 'your teacher', title: 'a short essay',
        say: 'Read the question and write a short essay with three small paragraphs.',
        ask: 'Some people like to spend their free time alone. Other people like to spend it with family or friends. Which do you like more? Give reasons and an example from your life.',
        points: ['your opinion: alone, or with other people', 'one or two reasons', 'an example from your life', 'a last sentence with your opinion again'],
        tip: ['Paragraph 1: say your opinion. Paragraph 2: two reasons. Paragraph 3: an example and a last sentence.', 'Join your ideas: because, but, also, for example, so.', 'Leave two minutes at the end. Check every verb: he, she, it + -s.'],
        model: ['Some people relax alone, but I like to spend my free time with other people.', 'I have two reasons. First, I’m a student and I study alone every day, so I don’t want to be alone in the evening too. Second, I’m a shy person. When I do an activity with friends, talking is easy because we have the same hobby.', 'For example, I go to a chess club every Friday. We play, drink tea and laugh a lot. My friend Tam never wins, but he always comes back. I enjoy a quiet hour with a book sometimes, but my favourite evenings are with my friends.'] }
    }
  },

  /* ---------- speaking: ten cards ---------- */
  S: {
    parts: [
      { name: 'Part 1', title: 'Social interaction', real: 'In VSTEP: about 3 minutes, 3 to 6 questions on two topics.', say: 'The examiner asks short questions about you. Answer in two or three sentences.', c: [0, 6], prep: 0, tip: ['Don’t say only yes or no. Add a reason or an example.', 'Listen to the question word and the verb. How often do you …? Answer: I usually ….'] },
      { name: 'Part 2', title: 'Solution discussion', real: 'In VSTEP: about 4 minutes. You have 1 minute to prepare.', say: 'You get one situation and three ideas. Choose the best idea, and say why the other two are not so good.', c: [6, 7], prep: 60, tip: ['First say your choice. Then give two reasons.', 'Then say one problem with each of the other two ideas.', 'Useful: I think the best idea is … because …. The problem with … is that ….'] },
      { name: 'Part 3', title: 'Topic development', real: 'In VSTEP: about 5 minutes. You have 1 minute to prepare.', say: 'You get a topic and three ideas. You can also use your own ideas. Talk for about one minute. Then answer two questions.', c: [7, 10], prep: 60, tip: ['Use the ideas on the card in order. Give one reason or one example for each.', 'Useful: First, … Second, … For example, … So I think ….'] }
    ],
    // [question, starters, card (optional), model]
    cards: [
      ['How many people are there in your family? Tell me about them.', ['There are … people in my family.', 'My mother is a …, and she’s very ….'], 0, 'There are four people in my family: my parents, my brother and me. My mother is a nurse, and she’s very calm. My brother is only ten, and he’s never calm.'],
      ['Who do you talk to most in your family? Why?', ['I usually talk to my … because ….', 'He’s / She’s … and ….'], 0, 'I usually talk to my aunt because she’s honest and funny. She lives near us, so I often have dinner at her house.'],
      ['What does your best friend look like?', ['My best friend is ….', 'He’s got … / She’s got ….'], 0, 'My best friend is Linh. She’s quite short, and she’s got long black hair and big brown eyes. She’s always smiling.'],
      ['What do you usually do in the evening?', ['In the evening I usually ….', 'Then I …, but I never ….'], 0, 'In the evening I usually cook dinner with my mother. Then I do my homework and listen to music. I go to bed at eleven, but my father goes to bed at nine.'],
      ['How often do you go out with your friends? Where do you go?', ['I go out with my friends … a week.', 'We usually go to … because ….'], 0, 'I go out with my friends once or twice a week. We usually go to a café near the river because it’s quiet and it isn’t expensive.'],
      ['What is your favourite hobby? Why do you like it?', ['My favourite hobby is … -ing.', 'I enjoy it because ….'], 0, 'My favourite hobby is swimming. I enjoy it because I sit in class all day, and in the pool I relax. I also like it because nobody can call me there.'],
      ['Read the situation. Which idea is the best? Why?', ['I think the best idea is … because ….', 'The problem with … is that ….', 'So I choose ….'], { kind: 'choice', scene: 'mess', title: 'You share a house with two friends. The house is always a mess, and nobody is happy about it.', ideas: ['make a list with jobs for each person', 'clean the house together every Saturday', 'pay somebody to clean the house'] }, 'I think the best idea is to clean the house together every Saturday. First, the work is quick when three people do it. Second, it’s more fun, because we can listen to music and have lunch together after that. The problem with a list is that my friends never read it. And I don’t want to pay somebody, because we’re students and we haven’t got much money. So I choose Saturday.'],
      ['Talk about this topic: A good daily routine is important for students.', ['I think a good routine is important because ….', 'First, … Second, … For example, ….', 'So I think ….'], { kind: 'map', title: 'A good daily routine is important for students', ideas: ['sleep well', 'have time to study', 'have time for hobbies', 'your own ideas'] }, 'I think a good daily routine is very important for students. First, students need sleep. When I go to bed at eleven every day, I wake up early and I’m not tired. Second, a routine gives you time to study. For example, I always do my homework from seven to nine, so I never do it at midnight. Third, you’ve got time for hobbies. My cousin has a good routine, and he plays the guitar every evening. My phone is a problem, so I put it in the kitchen. So I think a routine doesn’t make life boring. It gives you more free time.'],
      ['Do you think a daily routine is boring? Why?', ['I don’t think it’s boring because ….', 'Sometimes it’s …, but ….'], 0, 'Sometimes it’s boring, but I like it. In the morning I don’t think. I get up, have a shower and have noodles. My head is still sleeping, but my routine works.'],
      ['Is your weekend different from your weekdays? How?', ['Yes, it is. On weekdays I …, but at the weekend I ….', 'I never … at the weekend.'], 0, 'Yes, it is. On weekdays I get up at half past five, but at the weekend I wake up at nine. I never set an alarm on Sunday. I help my parents in the morning, and I relax in the afternoon.']
    ],
    say: { s1: 'Part one. Let’s talk about your family and your free time.', s2: 'Part two. You share a house with two friends. The house is always a mess, and nobody is happy about it. There are three ideas: make a list with jobs for each person, clean the house together every Saturday, or pay somebody to clean the house. Which idea is the best? Why?', s3: 'Part three. Talk about this topic: a good daily routine is important for students.' }
  }
};
LESSON.ask = TEST.S.cards.map(c => [c[0], c[1]]);
