/* Lesson 14: Review 2. The words of Lessons 8 to 13 are in words.js, the engine is exam.js.
   Every question has: q, o (four choices), a (index of the right one), why, ev (the words in the text that show it), k (kind of question), L (lesson to study again). */
const LESSON = {
  id: 'lesson-14', words: [], sounds: [],
  chat: { lesson: 'Review of home, town, city and countryside, food, shopping and eating out (there is/are, a/the, comparatives, countable and uncountable nouns, much/many/a few/a little, superlatives, would like).', goals: [], hints: [], words: [], name: '' }
};
const TEST = {
  title: 'Review 2: Topics 3 and 4', n: 14, review: 2, next: 'Topic 5',
  compare: 'The reading and writing texts are a little longer than in Lesson 7, but they are still shorter and easier than in the real test.',
  advice: 'Look at your Lesson 7 results first. Which skill was the most difficult? Do that part of this test very carefully. Then do the whole test again in practice mode. You often learn more from the second time.',
  lessons: { 8: 'My home', 9: 'My town', 10: 'City or countryside?', 11: 'Food and drink', 12: 'At the shops', 13: 'Eating out' },
  links: { 8: '4bdena1AhNcfKBZJQ98PWv', 9: '6VkfFhJQ7N2XbrnttmUwKn', 10: 'MTyXg1WsF8o1nHL5sqYSxb', 11: '7DoRBm9gJVv2SFnjk6WCvr', 12: '2PqmgVS8mFzA2LerqJrkas', 13: '5FGQkfRVAXifqJdBC6LwfF' },
  level: 'A2, after twelve lessons',
  points: '8 there is and there are, in, on, at; 9 a or the, places and directions; 10 comparatives; 11 countable and uncountable nouns with a, an, some, any; 12 much, many, a lot of, a few, a little; 13 superlatives, not as … as, would like',
  kinds: { main: 'Main idea', detail: 'Details', think: 'Reading between the lines', word: 'Meaning of a word', ref: 'What a word points to', place: 'Where a sentence goes' },

  /* ---------- quick review ---------- */
  grammar: [
    [8, 'There is, there are; in, on, at', 'there is + one thing · there are + two or more · in a room, on the wall, at the door', ['There’s a big cupboard in the kitchen.', 'There aren’t any chairs on the balcony.', 'Is there a man at the door?'], ['In my room have a bed.', 'There’s a bed in my room.']],
    [9, 'A or the; places and directions', 'a, an: one of many · the: we know which one · opposite, next to, past, over, along', ['Is there a bank near here?', 'The bank is opposite the post office.', 'Go over the bridge and turn left at the crossroads.'], ['Go to straight on.', 'Go straight on.']],
    [10, 'Comparatives', 'short adjective + -er · more + long adjective · good → better, bad → worse · than', ['The village is quieter than the city.', 'The city is more convenient.', 'The air here is much better.'], ['My street is more noisy than yours.', 'My street is noisier than yours.']],
    [11, 'A, an, some, any', 'one egg, two eggs · some rice, no -s · some in positive sentences · any in negative sentences and questions', ['I’d like an onion and some rice.', 'We haven’t got any bread.', 'Is there any juice in the fridge?'], ['I eat a bread for breakfast.', 'I eat some bread for breakfast.']],
    [12, 'Much, many, a few, a little', 'many, a few + things that you can count · much, a little + cash, time, water · a lot of + both', ['How much is this jacket?', 'There aren’t many customers today.', 'I’ve only got a little cash.'], ['I haven’t got many money.', 'I haven’t got much money.']],
    [13, 'The best, not as … as, would like', 'the + -est · the most + long adjective · not as + adjective + as · Would you like + noun / to + verb', ['This is the cheapest dish on the menu.', 'The soup isn’t as spicy as the curry.', 'Would you like to order a dessert?'], ['It’s the most big restaurant here.', 'It’s the biggest restaurant here.']]
  ],
  // [question, choices, answer, why, lesson] or a listening item with a sound clip at the end
  quick: [
    ['______ two bedrooms and a small balcony in our flat.', ['There is', 'There are', 'It has'], 1, 'Two bedrooms: there are.', 8],
    ['The people who live in the house next to yours are your ______.', ['customers', 'waiters', 'neighbours'], 2, 'Next-door neighbours live next to you.', 8],
    ['Listen. Which word do you hear?', ['cheap', 'jeep'], 1, 'Jeep starts with /dʒ/. Use your voice.', 8, 'p-jeep'],
    ['Somebody is ______ the door. Can you open it?', ['at', 'on', 'in'], 0, 'At a point: at the door, at the window.', 8],
    ['Excuse me, is there ______ post office near here?', ['the', 'some', 'a'], 2, 'You don’t know which one: a post office.', 9],
    ['The bank is on one side of the street, and the café is on the other side. The café is ______ the bank.', ['opposite', 'past', 'behind'], 0, 'Opposite means on the other side, face to face.', 9],
    ['Listen. Which word do you hear?', ['pear', 'bear'], 0, 'Pear starts with /p/. A little air comes out.', 9, 'p-pear'],
    ['A village is ______ than a big city.', ['peacefuler', 'the most peaceful', 'more peaceful'], 2, 'Peaceful is a long adjective: more peaceful than.', 10],
    ['The traffic here is bad, but in the centre it’s ______.', ['badder', 'worse', 'more bad'], 1, 'Bad changes completely: worse.', 10],
    ['Listen. Which word do you hear?', ['clean', 'cleaner'], 1, 'Cleaner has the small sound /ə/ at the end.', 10, 'p-cleaner'],
    ['There’s some rice, but there isn’t ______ bread.', ['any', 'some', 'a'], 0, 'Negative sentence: any.', 11],
    ['A ______ tells you how to cook a dish.', ['receipt', 'menu', 'recipe'], 2, 'You follow a recipe in the kitchen. You get a receipt in a shop.', 11],
    ['Listen. Which word do you hear?', ['pen', 'pan'], 1, 'Pan has /æ/. Open your mouth more.', 11, 'p-pan'],
    ['How ______ cash have you got?', ['much', 'many', 'few'], 0, 'You can’t count cash: how much.', 12],
    ['This shirt is too small. Can I ______ it, please?', ['pay', 'exchange', 'discount'], 1, 'Exchange a shirt: give it back and take another one.', 12],
    ['Listen. Which word do you hear?', ['price', 'prize'], 0, 'Price ends with /s/, with no voice.', 12, 'p-price'],
    ['I need ______ minutes. I’m trying on these trousers.', ['a little', 'much', 'a few'], 2, 'You can count minutes: a few minutes.', 12],
    ['The noodles aren’t as ______ as the curry.', ['spicier', 'spicy', 'the spiciest'], 1, 'Not as + adjective + as. The adjective doesn’t change.', 13],
    ['Would you like ______ a reservation?', ['to make', 'make', 'making'], 0, 'Would you like to + verb.', 13],
    ['Listen. Which word do you hear?', ['late', 'let'], 0, 'Late has the long sound /eɪ/.', 13, 'p-late']
  ],

  /* ---------- listening ---------- */
  L: {
    who: { Man: 'Speaker', Guide: 'Guide', Radio: 'Radio', Cook: 'Cook', Assistant: 'Shop assistant', Pizza: 'Pizza shop' }, pics: { 8: 'hotel', 9: 'bill', 10: 'shop' },
    parts: [
      { name: 'Part 1', title: 'Short messages and announcements', say: 'You hear eight short messages or announcements. There is one question for each. You hear each one only once.', q: [0, 8],
        tip: ['Read the question and the four choices before you listen. How are the choices different?', 'You often hear words from the wrong choices too. Listen to the whole message before you choose.', 'Small words are important: not, only, but, before, until.'] },
      { name: 'Part 2', title: 'Conversations', say: 'You hear two conversations. There are four questions for each. You hear each conversation only once.', q: [8, 16],
        tip: ['Read the four questions first. They follow the order of the conversation.', 'When two places or things are compared, write two short lists while you listen.', 'The answer often uses other words: it’s the most expensive = it costs more.'] },
      { name: 'Part 3', title: 'A talk', say: 'You hear a short talk by a student. There are five questions. You hear the talk only once.', q: [16, 21],
        tip: ['Listen for First, Second and But the most important thing. They show the parts of the talk.', 'Write numbers when you hear them, and one word next to each number.', 'The end of a talk often has the speaker’s idea or advice.'] }
    ],
    q: [
      { clip: 0, q: 'Where is the plant now?', o: ['On the balcony', 'In the bathroom', 'In the kitchen', 'In the living room'], a: 2, ev: 'So now it’s in the kitchen, next to the fridge.', why: 'The plant is too big for the balcony and the bathroom. Trang is in the living room.', k: 'detail', L: 8 },
      { clip: 1, q: 'Where do the visitors go first?', o: ['To the museum', 'To the post office', 'To the market', 'To the crossroads'], a: 0, ev: 'First, we walk along the river to the museum.', why: 'They start at the post office. The first place that they walk to is the museum.', k: 'detail', L: 9 },
      { clip: 2, q: 'What is Khoi’s problem?', o: ['He can’t find a bank.', 'The post office is closed.', 'He is at the wrong party.', 'He doesn’t know which bank is the right one.'], a: 3, ev: 'But there are three banks in this street!', why: 'The message says: turn left at the bank. With three banks, he doesn’t know where to turn.', k: 'think', L: 9 },
      { clip: 3, q: 'What does the speaker say about the rooms at the farm?', o: ['They all have a TV.', 'They cost less from Monday to Friday.', 'They are free for children.', 'They are bigger than hotel rooms.'], a: 1, ev: 'The rooms are cheaper on weekdays than at the weekend', why: 'Weekdays are Monday to Friday. Cheaper means that they cost less.', k: 'think', L: 10 },
      { clip: 4, q: 'What is NOT in the soup?', o: ['Onion', 'Salt', 'Tomatoes', 'Sugar'], a: 1, ev: 'But don’t use any salt', why: 'There is a lot of salt in the fish sauce, so the cook doesn’t use more.', k: 'detail', L: 11 },
      { clip: 5, q: 'What can customers do with shoes from the sale?', o: ['Get their money back', 'Buy them tomorrow at the same price', 'Get a jacket at half price too', 'Change them for another pair'], a: 3, ev: 'You can exchange your shoes, but we don’t give your money back.', why: 'Exchange means change one thing for another. The sale is only today and only for shoes.', k: 'detail', L: 12 },
      { clip: 6, q: 'Why can’t the driver give Mr Nam the pizza?', o: ['Nobody can hear the bell.', 'He is at the wrong house.', 'The pizza isn’t ready.', 'It is too big for the door.'], a: 0, ev: 'He can hear your party, but you can’t hear the bell.', why: 'The party is very loud, so nobody opens the door.', k: 'think', L: 13 },
      { clip: 7, q: 'What does Olivia want Jack to do?', o: ['Cook some eggs', 'Write a new list', 'Go and buy some milk', 'Buy a few onions'], a: 2, ev: 'So please go back to the shop', why: 'They have eggs and onions, but there isn’t any milk.', k: 'main', L: 11 },

      { clip: 8, q: 'What is true about the Riverside Hotel?', o: ['It is a very old building.', 'It is opposite the museum.', 'It costs more than the Garden House.', 'It has only ten rooms.'], a: 2, ev: 'But it’s the most expensive hotel on my list.', why: 'The other three things are true about the Garden House.', k: 'think', L: 13 },
      { clip: 8, q: 'Why is the Garden House difficult for Daniel’s father?', o: ['He has to go up a lot of stairs.', 'He doesn’t like museums.', 'He would like a swimming pool.', 'Breakfast is too early.'], a: 0, ev: 'There isn’t a lift, and the only free room is on the fourth floor.', why: 'His father has got a bad leg, and the room is on the fourth floor.', k: 'think', L: 8 },
      { clip: 8, q: 'What do we learn about Daniel’s mother?', o: ['She has got a cat.', 'She wakes up very easily.', 'She likes night markets.', 'She gets up late.'], a: 1, ev: 'My mother wakes up when a cat walks past.', why: 'A cat makes almost no noise, but it wakes her up.', k: 'think', L: 10 },
      { clip: 8, q: 'What is the problem with Trang’s idea?', o: ['Her flat is noisier than the hotels.', 'She hasn’t got a spare bedroom.', 'Her chairs aren’t comfortable.', 'Her flat is high up, and there isn’t a lift.'], a: 3, ev: 'But you live on the fifth floor, and there isn’t a lift!', why: 'It is the same problem as at the Garden House, and one floor worse.', k: 'detail', L: 8 },

      { clip: 9, q: 'Why does Jack order the chicken and not number 27?', o: ['Number 27 is too spicy.', 'Number 27 is for six people.', 'He isn’t very hungry.', 'The waiter hasn’t got any number 27 today.'], a: 1, ev: 'It’s a whole fish for six people.', why: 'Jack still wants it, but Olivia stops him.', k: 'think', L: 13 },
      { clip: 9, q: 'Why doesn’t Olivia want to order a dessert at first?', o: ['She doesn’t like sweet things.', 'She is on a diet.', 'She has got a cake at home.', 'She wants to save money.'], a: 3, ev: 'We need our money for a new fridge.', why: 'A dessert costs money, and they want to buy a fridge.', k: 'think', L: 12 },
      { clip: 9, q: 'Why are the desserts free tonight?', o: ['It is Jack’s birthday.', 'The service is slow.', 'It is the restaurant’s birthday.', 'They are the smallest desserts.'], a: 2, ev: 'The restaurant is ten years old today.', why: 'Ten years old today = a birthday. It is not a person’s birthday.', k: 'detail', L: 13 },
      { clip: 9, q: 'Why does Olivia ask for two spoons?', o: ['She knows that Jack wants to try her cake.', 'Her spoon isn’t clean.', 'The cake is for the waiter too.', 'She wants to eat faster.'], a: 0, ev: 'Because I know you, Jack.', why: 'Jack loves food. She is sure that he wants some of her cake too.', k: 'think', L: 13 },

      { clip: 10, q: 'What is the talk mainly about?', o: ['Why people still like a small shop', 'How to open a supermarket', 'How to cook with onions', 'The cheapest food in Can Tho'], a: 0, ev: 'So why have we got ninety customers a day?', why: 'All the parts of the talk answer this question. Onions and prices are only details.', k: 'main', L: 12 },
      { clip: 10, q: 'How many customers a day has the small shop got?', o: ['Ten', 'Forty', 'Eighty-two', 'Ninety'], a: 3, ev: 'So why have we got ninety customers a day?', why: 'Ten is the number of eggs, forty is the age of the shop, and eighty-two is Mrs Lan’s age.', k: 'detail', L: 12 },
      { clip: 10, q: 'What can you do in Long’s shop but not in the supermarket?', o: ['Get lower prices', 'Buy only one egg', 'Sit in a cool room', 'Pay by phone'], a: 1, ev: 'We sell one egg.', why: 'The supermarket sells ten eggs in a box. It is also cheaper and cooler.', k: 'detail', L: 12 },
      { clip: 10, q: 'Why does Mrs Lan really come to the shop?', o: ['She cooks for a big family.', 'She hasn’t got a fridge.', 'She likes to talk to people.', 'She works in the shop.'], a: 2, ev: 'She needs somebody to talk to.', why: 'She lives alone. She doesn’t need so many onions.', k: 'think', L: 9 },
      { clip: 10, q: 'What does Long ask the listeners to do?', o: ['Never go to a supermarket', 'Buy more onions', 'Pay in cash', 'Buy small things at a shop near home'], a: 3, ev: 'But when you need something small, walk to the shop on your corner', why: 'He says: supermarket for the big things, corner shop for the small things.', k: 'main', L: 12 }
    ],
    // [title, lines: [speaker, text]]
    clips: [
      ['A message from Trang', [['Trang', 'Hi, Daniel. It’s Trang. Thank you for the plant! It’s beautiful, but it’s bigger than my balcony. I can’t put it in the bathroom, because then I can’t close the door. So now it’s in the kitchen, next to the fridge. I’m in the living room, because there isn’t any space for me in the kitchen.']]],
      ['A walk around the town', [['Guide', 'Good morning, everybody, and welcome to our town walk. We start here, in front of the post office. First, we walk along the river to the museum. Then we go over the bridge to the old market. Please be careful at the crossroads. The traffic lights there never work on Mondays.']]],
      ['A message from Khoi', [['Khoi', 'Hi, Emma. It’s Khoi. I’m coming to your party, but I’m lost. Your message says, turn left at the bank. But there are three banks in this street! I’m standing in front of the one next to the post office. Please call me soon. I’ve got some ice cream in my bag, and now it’s soup.']]],
      ['On the radio', [['Radio', 'Are you tired of the noisy city? Come to Green River Farm, only forty minutes from Can Tho. The rooms are cheaper on weekdays than at the weekend, and breakfast is always free. There isn’t any TV or internet here. Children love it after one day. Their parents need two.']]],
      ['A cooking programme', [['Cook', 'Today we’re making fish soup for four people. You need a fresh fish, two tomatoes, an onion and a little sugar. But don’t use any salt, because there’s a lot of salt in the fish sauce. And please don’t answer your phone now. This soup needs only ten minutes, and it never waits for you.']]],
      ['An announcement in a shop', [['Assistant', 'Attention, customers. All our shoes are half price today, but only until six o’clock. Jackets and dresses aren’t in the sale. Please keep your receipt. You can exchange your shoes, but we don’t give your money back. So please try on both shoes, not only one!']]],
      ['A message about a pizza', [['Pizza', 'Good evening, Mr Nam. This is Pizza Town. Your pizza is ready, and our driver is standing at your door. He can hear your party, but you can’t hear the bell. It’s the biggest pizza on our menu, and he’d really like to put it down. Please open the door. He says that he likes the song.']]],
      ['A message from Olivia', [['Olivia', 'Jack, it’s Olivia. I’m looking in the fridge, and I can’t believe it. There are twelve eggs and nine onions, but there isn’t any milk. The list says, one onion and a lot of milk. So please go back to the shop. And Jack, don’t buy any more onions, not even in a sale.']]],
      ['A hotel for Mum and Dad', [
        ['Trang', 'What are you looking at, Daniel?'],
        ['Daniel', 'Hotels. My parents are visiting me in May. There are two good hotels, and I can’t choose.'],
        ['Trang', 'What are they like?'],
        ['Daniel', 'The Riverside is modern, and there’s a swimming pool on the roof. But it’s the most expensive hotel on my list.'],
        ['Trang', 'And the other one?'],
        ['Daniel', 'The Garden House. It’s an old building opposite the museum. It’s got only ten rooms, it’s cheaper, and breakfast is free.'],
        ['Trang', 'That sounds perfect!'],
        ['Daniel', 'It isn’t. There isn’t a lift, and the only free room is on the fourth floor. My father has got a bad leg.'],
        ['Trang', 'Then choose the Riverside.'],
        ['Daniel', 'It’s next to the night market. My mother wakes up when a cat walks past.'],
        ['Trang', 'I’ve got a better idea. There’s a spare bedroom in my flat. It’s quieter than a hotel, and it’s free.'],
        ['Daniel', 'Trang, you’re so kind! But you live on the fifth floor, and there isn’t a lift!'],
        ['Trang', 'Oh, that’s true. But I’ve got four orange chairs. We can put one on every floor for your father!']]],
      ['Number twenty-seven', [
        ['Waiter', 'Good evening. Are you ready to order?'],
        ['Olivia', 'Yes, please. I’d like the vegetable soup and some rice.'],
        ['Jack', 'And I’d like number twenty-seven, please.'],
        ['Waiter', 'Number twenty-seven is the biggest dish on our menu, sir. It’s a whole fish for six people.'],
        ['Jack', 'Great! I’m very hungry.'],
        ['Olivia', 'Jack! He’d like the chicken, please.'],
        ['Jack', 'OK, the chicken. It isn’t as big as a fish, but I can have two desserts.'],
        ['Olivia', 'No desserts, thank you. We need our money for a new fridge.'],
        ['Waiter', 'But the desserts are free tonight. The restaurant is ten years old today.'],
        ['Jack', 'Free? What have you got?'],
        ['Waiter', 'There’s some ice cream, and there’s banana cake. The cake is the best in Can Tho.'],
        ['Jack', 'Ice cream for me, please!'],
        ['Olivia', 'And I’d like the cake, please, with two spoons.'],
        ['Jack', 'Why two spoons?'],
        ['Olivia', 'Because I know you, Jack.']]],
      ['A student’s talk', [
        ['Long', 'Hello, everybody. My name is Long, and I’m talking about the smallest supermarket in Can Tho. It’s my parents’ shop. It’s on the corner of our street, it’s forty years old, and it’s smaller than this classroom.'],
        ['Long', 'Opposite our shop there’s a real supermarket. It’s bigger, it’s cheaper, and it’s much cooler. In April some people go there only for the cold air. So why have we got ninety customers a day?'],
        ['Long', 'First, we’re quicker. You’re cooking, and you haven’t got any sugar. You can run to our shop and be back before your soup is ready. Second, you can buy a little of everything. The supermarket sells ten eggs in a box. We sell one egg.'],
        ['Long', 'But the most important thing isn’t on the shelves. Mrs Lan is eighty-two, and she lives alone next to the bank. Every day she buys one onion. On some days she comes three times and buys three onions. She doesn’t need so many onions. She needs somebody to talk to.'],
        ['Long', 'So here’s my idea. Go to the supermarket for the big things. But when you need something small, walk to the shop on your corner, put your phone away, and say hello. And if you need an onion, ask Mrs Lan. She’s got a lot of them. Thank you.']]]
    ],
    say: { i1: 'Part one. You hear eight short messages or announcements. There is one question for each. You hear each one only once.', i2: 'Part two. You hear two conversations. There are four questions for each. Now read questions nine to twelve.', i2b: 'Now read questions thirteen to sixteen.', i3: 'Part three. You hear a talk by a student. Now read questions seventeen to twenty-one.', i4: 'This is the end of the listening test. You have two minutes to check your answers.' }
  },

  /* ---------- reading ---------- */
  R: {
    minutes: 30,
    tip: ['Look at the picture and read the first sentence of each paragraph first.', 'Then read the question. Find the paragraph, and read it slowly.', 'New word? Read the sentence before it and after it. You don’t need a dictionary.', 'Take about 13 minutes for Passage 1 and 17 minutes for Passage 2. Passage 2 is longer.'],
    parts: [
      { name: 'Passage 1', scene: 'library', q: [0, 10], text: [
        'There is no library in the small villages near Phung Hiep, so the library comes by boat. It is an old blue boat with a wooden roof, and it belongs to Mr Lam. He is sixty-three. There are about two thousand books on his boat, a few plastic chairs, and a fat grey cat with the name Page. There is not much space for Mr Lam. He sleeps between the history books and the recipes.',
        'Mr Lam visits seven villages, one for each day of the week. On Monday he stops near a temple, and on Tuesday he stops opposite a school. People hear his bell and come to the bank with their old books. Everything is free, but there is one rule. When you bring back a book, you tell Mr Lam one thing that you like about it. “Some people talk for one minute,” he says, “and some people stay for lunch.”',
        'Which book is the most popular? It is not a love story. It is a big recipe book from France, and there are always five or six families on the list for it. They cannot find many of the ingredients here, but they love the pictures. “I look at the photo of the chicken, and then I eat my rice,” says one farmer. “It is tastier that way.” The book is not very clean now. There is some fish sauce on page twenty, and there is a little soup on almost every page after that.',
        'Mr Lam’s daughter lives in a comfortable flat in the city, and there is a spare bedroom in it. She thinks that life on a boat is too hard for him. Every year she asks him the same question, and every year he says, “Next year.” Then he shows her his list. There are forty names on it, and most of them are children. “Your flat is bigger than my boat,” he tells her, “but nobody is waiting for me there with wet feet and a big smile.”'] },
      { name: 'Passage 2', scene: 'bread', q: [10, 20], text: [
        'There are three places to buy bread in one short street in Vinh Long. They open at six, they all sell sandwiches with egg or meat, and they are all busy. Mr Phu’s shop is the biggest and the most modern, with cold air and loud music. Miss Cam’s shop is opposite the bank. It is not as big as his, but her sandwiches are cheaper, and the service is quicker. Between the two shops there is a small wooden table under a red umbrella. Every morning Mrs Tu sells bread there. She is seventy-six, and she has got only one basket.',
        'One Monday there is a new sign in Mr Phu’s window. It says: “The best bread in the country.” His customers take photos of it. Miss Cam stands on the pavement and looks at it for a long time. The next day she has got a sign too, and it is bigger than his. It says: “The best bread in the world.” [A] Now everybody is talking about bread. People who usually have rice for breakfast come and try both shops. [B] Mr Phu gives them a discount. Miss Cam gives them a free egg. [C]',
        'And what about Mrs Tu? She watches the two shops and says nothing. On Wednesday morning she puts a small piece of paper on her umbrella. There are no pictures on it, and a few of the letters are not very straight. It says: “The best bread in this street.” People stop, read it, look at the two big signs, and start to laugh. [D] Then they buy a sandwich from her. By seven o’clock her basket is empty, and she is drinking her tea.',
        'Perhaps you think that these three people do not like each other. But come back at nine in the evening, when the shops are closed and the street is quiet. There are three chairs next to the red umbrella. Mr Phu brings some cold meat, Miss Cam brings a few tomatoes, and Mrs Tu makes the sandwiches. They eat, they count the money from the day, and they laugh a lot. Then Mr Phu takes the table inside, and Miss Cam closes the umbrella. “Good night, Mum,” they say.',
        'Mrs Tu smiles and opens her bag. There are two new signs in it for next week. The signs are always her idea. “My children make good bread,” she says, “but they are too polite. Nobody talks about polite people.”'] }
    ],
    q: [
      { q: 'What is the best title for this text?', o: ['How to Cook French Food', 'A Library on the Water', 'A New School for Seven Villages', 'The Most Expensive Books in Vietnam'], a: 1, p: 1, ev: 'so the library comes by boat', why: 'Every paragraph is about Mr Lam’s boat with books. The recipe book is only one part.', k: 'main', L: 9 },
      { q: 'Which sentence about the boat is NOT true?', o: ['There is an animal on it.', 'People can sit on it.', 'Mr Lam sleeps on it.', 'It is new and modern.'], a: 3, p: 1, ev: 'It is an old blue boat with a wooden roof', why: 'With NOT, three sentences are true. There is a cat, there are chairs, and he sleeps between the books.', k: 'detail', L: 8 },
      { q: 'How often does Mr Lam visit each village?', o: ['once a week', 'every day', 'twice a week', 'once a year'], a: 0, p: 2, ev: 'one for each day of the week', why: 'Seven villages and seven days: each village has its day.', k: 'think', L: 9 },
      { q: 'What does the word “bank” mean in paragraph 2?', o: ['a building with money', 'a big shop', 'the land next to the river', 'a place for buses'], a: 2, p: 2, ev: 'People hear his bell and come to the bank with their old books.', why: 'Mr Lam is on the river, and people come to the boat. One word can have two meanings.', k: 'word', L: 9 },
      { q: 'What do people have to do when they bring back a book?', o: ['say something good about it', 'pay a little money', 'cook lunch for Mr Lam', 'write in it'], a: 0, p: 2, ev: 'you tell Mr Lam one thing that you like about it', why: 'This is the one rule. Everything is free.', k: 'detail', L: 9 },
      { q: 'What does “some people stay for lunch” show?', o: ['Mr Lam is a good cook.', 'Some people talk to him for a very long time.', 'There is a restaurant on the boat.', 'Some people are always hungry.'], a: 1, p: 2, ev: 'Some people talk for one minute', why: 'He compares: one minute, or until lunch. It is about time, not about food.', k: 'think', L: 11 },
      { q: 'What does the word “it” in “on the list for it” mean?', o: ['the love story', 'the family', 'the boat', 'the French recipe book'], a: 3, p: 3, ev: 'It is a big recipe book from France', why: 'Look at the start of the same sentence.', k: 'ref', L: 11 },
      { q: 'Why do people like the most popular book?', o: ['They can buy all the ingredients.', 'It is the cleanest book.', 'They enjoy looking at the photos.', 'They are learning French.'], a: 2, p: 3, ev: 'but they love the pictures', why: 'They can’t find many of the ingredients, so they don’t use it to cook the dishes.', k: 'detail', L: 11 },
      { q: 'What would Mr Lam’s daughter like him to do?', o: ['buy a bigger boat', 'find more books', 'give her his list', 'live with her'], a: 3, p: 4, ev: 'She thinks that life on a boat is too hard for him.', why: 'She has got a spare bedroom, and she asks him every year.', k: 'think', L: 8 },
      { q: 'Why does Mr Lam stay on his boat?', o: ['The flat is too small.', 'The children are happy to see him.', 'He does not like his daughter.', 'He has not got any money.'], a: 1, p: 4, ev: 'nobody is waiting for me there with wet feet and a big smile', why: 'He says that the flat is bigger. The children who wait for him are more important.', k: 'think', L: 10 },

      { q: 'What is the text mainly about?', o: ['the history of bread in Vietnam', 'a problem between a shop and a bank', 'three bread sellers and their signs', 'how to paint a good sign'], a: 2, p: 1, ev: 'There are three places to buy bread in one short street in Vinh Long.', why: 'All the paragraphs are about these three sellers, and the signs tell the story.', k: 'main', L: 12 },
      { q: 'What is better at Miss Cam’s shop than at Mr Phu’s shop?', o: ['the prices and the service', 'the size and the music', 'the meat and the eggs', 'the chairs and the tables'], a: 0, p: 1, ev: 'her sandwiches are cheaper, and the service is quicker', why: 'Cheaper is about prices, and quicker is about the service.', k: 'detail', L: 10 },
      { q: 'Where does Mrs Tu sell her bread?', o: ['in front of the post office', 'in Mr Phu’s shop', 'inside the bank', 'on the street, with no building'], a: 3, p: 1, ev: 'Between the two shops there is a small wooden table under a red umbrella.', why: 'She has got only a table, an umbrella and a basket.', k: 'detail', L: 8 },
      { q: 'Where is the best place for this sentence? “She puts it above her door, so everybody can see it.”', o: ['[A]', '[B]', '[C]', '[D]'], a: 0, p: 2, ev: 'The next day she has got a sign too, and it is bigger than his.', why: 'She = Miss Cam, and it = her sign. At [C], “it” is an egg. At [D], “she” is Mrs Tu, and she hasn’t got a door.', k: 'place', L: 9 },
      { q: 'What does the word “both” in paragraph 2 mean?', o: ['rice and bread', 'Miss Cam’s shop and the bank', 'Mr Phu’s shop and Miss Cam’s shop', 'the two signs'], a: 2, p: 2, ev: 'People who usually have rice for breakfast come and try both shops.', why: 'The paragraph is about two shops with two signs.', k: 'ref', L: 12 },
      { q: 'Why do people laugh when they read Mrs Tu’s sign?', o: ['It has got a funny picture.', 'It says that her bread is very bad.', 'It is the biggest sign in the street.', 'It says that she is better than the two big shops.'], a: 3, p: 3, ev: 'It says: “The best bread in this street.”', why: 'The best in the country and the best in the world are in this street too. So her small sign beats them.', k: 'think', L: 13 },
      { q: 'In paragraph 3, “her basket is empty” means that …', o: ['she has got a new basket', 'there is no more bread to sell', 'the bread is not fresh', 'the basket is very light and cheap'], a: 1, p: 3, ev: 'Then they buy a sandwich from her.', why: 'Empty means with nothing in it. She has no more bread, so she can drink her tea.', k: 'word', L: 11 },
      { q: 'What do we learn in paragraph 4 about the three sellers?', o: ['They are a mother and her two children.', 'They are not friends.', 'They want to close their shops.', 'They never eat bread.'], a: 0, p: 4, ev: '“Good night, Mum,” they say.', why: 'Mr Phu and Miss Cam call Mrs Tu “Mum”.', k: 'think', L: 13 },
      { q: 'Why does the family make the signs?', o: ['They want to be polite.', 'They are angry with each other.', 'They do not want to work in the evening.', 'They want people to talk about their bread.'], a: 3, p: 5, ev: 'Nobody talks about polite people.', why: 'When people talk about the signs, more customers come.', k: 'think', L: 12 },
      { q: 'Which word describes Mrs Tu best?', o: ['shy', 'clever', 'lazy', 'sad'], a: 1, p: 5, ev: 'The signs are always her idea.', why: 'She looks like the smallest seller, but she has the best ideas.', k: 'think', L: 13 }
    ]
  },

  /* ---------- writing ---------- */
  W: {
    minutes: 40, missing: 'one question for Leo',
    tasks: {
      t1: { name: 'Task 1: an email', time: 15, min: 80, max: 120, real: 'In VSTEP: 120 words or more, 20 minutes, one third of the points.', reader: 'Leo, a friend from Canada', title: 'an email to Leo', hint: 'Hi Leo, …',
        say: 'Your friend Leo in Canada is coming to your town. Read a part of his email. Write an email to answer him.',
        mail: ['Hi!', 'Great news! I’m coming to Vietnam in July, and I’d like to spend two days in your town.', 'What is your town like? Is it bigger or quieter than other places near it? What is there near your home? And I’m always hungry, so here is the most important question: where is the best place to eat, and what is good there? I can’t eat very spicy food.', 'See you soon!', 'Leo'],
        points: ['what your town or village is like', 'what there is near your home', 'the best place to eat, and one good dish there', 'one question for Leo'],
        tip: ['Answer all his questions. Then ask one question about his visit.', 'Your town: comparatives. Near your home: there is, there are. Food: the best, the most, some.', 'Remember: Leo can’t eat very spicy food. Choose the right dish for him.'],
        checks: [['A greeting, such as Hi Leo,', /^\s*(hi|hello|dear)\b/i], ['Near your home: there is or there are', /\bthere('s| is| are| isn't| aren't)\b/i], ['Your town: a comparative, such as quieter than', /\b(more|less) \w+|\b\w+er than\b|\b(better|worse|bigger|smaller|quieter|noisier|cheaper|cleaner|busier|older|safer|nicer)\b/i], ['Food: the best or the most …', /\bthe (best|most \w+|\w+est)\b/i], ['A place word: near, next to, opposite, on the corner …', /\b(near|next to|opposite|between|behind|in front of|on the corner|past|along|over)\b/i], ['One question for Leo', /\?/], ['An ending, such as See you soon,', /\b(best wishes|write soon|see you|love|all the best|bye|take care)\b/i]],
        model: ['Hi Leo,', 'That’s great news! I live in Cai Rang, near Can Tho. It’s smaller and quieter than the city, but the market is always busy.', 'There’s a park opposite my home, and there are a few cafés along the river. There isn’t a museum, but there’s a very old temple next to the bridge.', 'The best place to eat is Mrs Hai’s restaurant on the corner. I’d like you to try the fish soup, because it isn’t as spicy as the noodles. There’s some pineapple in it, and it’s delicious.', 'Would you like to go to the market by boat? It starts at five in the morning!', 'See you soon,', 'Mai'] },
      t2: { name: 'Task 2: an essay', time: 25, min: 100, max: 140, real: 'In VSTEP: 250 words or more, 40 minutes, two thirds of the points.', reader: 'your teacher', title: 'a short essay', hint: 'Write three small paragraphs.',
        say: 'Read the question and write a short essay with three small paragraphs.',
        ask: 'Some people buy their food at a market. Other people go to a supermarket. Which is better? Give reasons and an example from your life.',
        points: ['your opinion: a market or a supermarket', 'two reasons that compare the two places', 'one good thing about the other place', 'an example from your life, and a last sentence with your opinion'],
        tip: ['Paragraph 1: say your opinion. Paragraph 2: two reasons with comparatives. Paragraph 3: the other side, an example and a last sentence.', 'Compare: cheaper than, more convenient than, not as fresh as.', 'Join your ideas: because, for example, On the other hand, That’s why. Check the last two minutes: -s, than, a or the.'],
        checks: [['Your opinion: In my opinion, I think, I prefer …', /\b(in my opinion|i (really )?(think|prefer|like|believe))\b/i], ['Two comparatives, such as fresher than, more convenient', s => (s.match(/\b(more|less) \w+|\b(better|worse|bigger|smaller|cheaper|fresher|cleaner|quicker|faster|friendlier|easier|cooler|safer|nicer|noisier|quieter|tastier|busier|older|closer|nearer|lower|higher)\b|\bas \w+ as\b/gi) || []).length >= 2], ['A reason with because', /\bbecause\b/i], ['An example', /\b(for example|such as)\b/i], ['The other side: but, However, On the other hand, while', /\b(but|however|on the other hand|while)\b/i], ['Three paragraphs', s => s.trim().split(/\n+/).filter(p => p.trim()).length >= 3]],
        model: ['Many people in my city go to a supermarket now, but in my opinion a market is better for food.', 'I have two reasons. First, the food at the market is fresher. The farmers bring their vegetables early in the morning, and the fish is still moving. Second, it’s cheaper, and you can buy only a little. For example, I often buy two tomatoes and one onion, because I live alone.', 'On the other hand, a supermarket is cleaner and more convenient when it rains. My brother goes there because he works until eight in the evening. But at the market the sellers know my name, and Mrs Hoa always gives me some free herbs. No supermarket does that! That’s why I go to the market.'] }
    }
  },

  /* ---------- speaking: ten cards ---------- */
  S: {
    parts: [
      { name: 'Part 1', title: 'Social interaction', real: 'In VSTEP: about 3 minutes, 3 to 6 questions on two topics.', say: 'The examiner asks short questions about you. Answer in two or three sentences.', c: [0, 6], prep: 0, tip: ['Answer the question first. Then add a reason, an example or a comparison.', 'Use the words of the question to start: What is there near your home? There’s a … near my home.'] },
      { name: 'Part 2', title: 'Solution discussion', real: 'In VSTEP: about 4 minutes. You have 1 minute to prepare.', say: 'You get one situation and three ideas. Choose the best idea, and say why the other two are not so good.', c: [6, 7], prep: 60, tip: ['First say your choice. Then give two reasons.', 'Compare it with the other two ideas: cheaper than, more relaxing than, not as easy as.', 'Useful: In my opinion, the best idea is … because …. On the other hand, ….'] },
      { name: 'Part 3', title: 'Topic development', real: 'In VSTEP: about 5 minutes. You have 1 minute to prepare.', say: 'You get a topic and three ideas. You can also use your own ideas. Talk for about one minute. Then answer two questions.', c: [7, 10], prep: 60, tip: ['Use the ideas on the card in order. Give one reason or one example for each.', 'Say something about the other side too: On the other hand, the city is ….'] }
    ],
    // [question, starters, card (optional), model]
    cards: [
      ['Where do you live? What is your home like?', ['I live in a … in ….', 'There’s a … and there are ….'], 0, 'I live in a small flat in Ninh Kieu with my sister. There are two bedrooms and a balcony, but there isn’t much furniture. My sister says it’s modern. I say it’s empty.'],
      ['What is there near your home? Tell me about two places.', ['There’s a … opposite ….', 'It’s next to … / on the corner of ….'], 0, 'There’s a park opposite my home, and people exercise there in the evening. There’s also a bakery on the corner. It’s the most dangerous place in my street, because I can’t walk past it.'],
      ['Is your street quieter or noisier than the centre of the city?', ['My street is … than ….', 'It isn’t as … as …, because ….'], 0, 'My street is quieter than the centre, because there aren’t many cars. It isn’t as convenient, because the shops are far away. But I sleep very well.'],
      ['What do you usually have for breakfast? What is in it?', ['I usually have a bowl of ….', 'There’s some … and there are some … in it.'], 0, 'I usually have a bowl of noodles with some meat, some vegetables and an egg. I don’t put any chilli in it in the morning. My stomach is still sleeping.'],
      ['Do you prefer shopping for clothes at a market or in a shop? Why?', ['I prefer … because ….', 'It’s … than …, and ….'], 0, 'I prefer a shop, because I can try on the clothes and keep the receipt. A market is cheaper, but I’m not good at asking for a discount. I always pay the first price.'],
      ['What is the best place to eat near your home?', ['The best place is ….', 'The most popular dish there is ….'], 0, 'The best place is a small restaurant next to the bridge. The most popular dish there is fried fish with rice. It isn’t as cheap as street food, but the service is quick and friendly.'],
      ['Read the situation. Which idea is the best? Why?', ['In my opinion, the best idea is … because ….', 'It’s … than ….', 'On the other hand, ….'], { kind: 'choice', scene: 'party', title: 'It is your friend’s birthday on Saturday. There are eight people in your group, and you haven’t got much money.', ideas: ['have dinner at a good restaurant', 'cook dinner together at your home', 'have a picnic in a park by the river'] }, 'In my opinion, the best idea is to cook dinner together at my home. First, it’s much cheaper than a restaurant. We need some meat, a lot of vegetables and a cake, and eight people can pay for that. Second, it’s more fun, because everybody has a job. On the other hand, the restaurant has the best food, but it’s too expensive for students. A picnic is cheap as well, but it often rains, and wet cake isn’t very nice. So I’d like to cook at home. We only need more chairs.'],
      ['Talk about this topic: The countryside is a good place to live.', ['I think the countryside is … because ….', 'First, … Second, … For example, ….', 'On the other hand, ….'], { kind: 'map', title: 'The countryside is a good place to live', ideas: ['cleaner air', 'cheaper homes', 'friendlier neighbours', 'your own ideas'] }, 'I think the countryside is a good place to live. First, the air is cleaner than in the city, because there aren’t many cars or motorbikes. Second, homes are cheaper. For example, my uncle has got a house with a big garden in Vinh Long, and it costs less than a small flat in the city. Third, the neighbours are friendlier. They know everybody, and they often bring us fruit from their gardens. On the other hand, life there isn’t as convenient. There aren’t many shops, and the hospital is far away. But my uncle says that his chickens are the best neighbours in the world, so he’s staying there.'],
      ['Would you like to live in a different town? Where?', ['Yes, I’d like to live in … because ….', 'No, I wouldn’t, because ….'], 0, 'Yes, I’d like to live in Da Lat for a year, because it’s cooler and there are flowers everywhere. But Can Tho is more convenient for me, and the food is better here.'],
      ['What is the biggest problem in your town? What can people do about it?', ['The biggest problem is ….', 'People can …, and ….'], 0, 'The biggest problem is the traffic. The roads near the school are the most crowded, and the air is polluted. People can walk or go by bus more often. My home is ten minutes from the school, so I haven’t got an excuse.']
    ],
    say: { s1: 'Part one. Let’s talk about your home and your food.', s2: 'Part two. It is your friend’s birthday on Saturday. There are eight people in your group, and you haven’t got much money. There are three ideas: have dinner at a good restaurant, cook dinner together at your home, or have a picnic in a park by the river. Which idea is the best? Why?', s3: 'Part three. Talk about this topic: the countryside is a good place to live.' }
  }
};
LESSON.ask = TEST.S.cards.map(c => [c[0], c[1]]);
