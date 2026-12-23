// The content of Lesson 11. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l11',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['vegetable', '/ˈvedʒtəbl/', 'A1', 'My grandparents grow vegetables behind their house.', 'rau, củ', 'Ông bà tôi trồng rau phía sau nhà.', 'n'],
    ['fruit', '/fruːt/', 'A1', 'I eat a piece of fruit after lunch.', 'trái cây', 'Tôi ăn một miếng trái cây sau bữa trưa.', 'n'],
    ['chicken', '/ˈtʃɪkɪn/', 'A1', 'There’s some fried chicken on the table.', 'thịt gà', 'Có một ít gà rán trên bàn.', 'n'],
    ['bread', '/bred/', 'A1', 'He buys a loaf of bread every morning.', 'bánh mì', 'Anh ấy mua một ổ bánh mì mỗi sáng.', 'n'],
    ['rice', '/raɪs/', 'A1', 'She has a bowl of rice with fish.', 'cơm, gạo', 'Cô ấy ăn một chén cơm với cá.', 'n'],
    ['onion', '/ˈʌnjən/', 'A1', 'I always cry when I cut an onion.', 'củ hành', 'Tôi luôn chảy nước mắt khi cắt hành.', 'n'],
    ['juice', '/dʒuːs/', 'A1', 'Can I have a glass of orange juice?', 'nước ép', 'Cho tôi một ly nước cam được không?', 'n'],
    ['delicious', '/dɪˈlɪʃəs/', 'A1', 'Your soup smells delicious.', 'ngon', 'Món canh của bạn thơm ngon quá.', 'adj'],
    ['egg', '/eɡ/', 'A1', 'Nam has a fried egg for breakfast.', 'trứng', 'Nam ăn một quả trứng chiên vào bữa sáng.', 'n'],
    ['apple', '/ˈæpl/', 'A1', 'There’s a green apple in my bag.', 'quả táo', 'Có một quả táo xanh trong cặp của tôi.', 'n'],
    ['salad', '/ˈsæləd/', 'A1', 'Let’s make a salad with tomatoes and eggs.', 'món rau trộn, xà lách trộn', 'Mình làm món rau trộn với cà chua và trứng đi.', 'n'],
    ['meat', '/miːt/', 'A1', 'Cook the meat for twenty minutes.', 'thịt', 'Nấu thịt trong hai mươi phút.', 'n'],
    ['fresh', '/freʃ/', 'A2', 'We buy fresh fish at the market.', 'tươi', 'Chúng tôi mua cá tươi ở chợ.', 'adj'],
    ['recipe', '/ˈresəpi/', 'A2', 'I can’t cook, but I can follow a recipe.', 'công thức nấu ăn', 'Tôi không biết nấu ăn, nhưng tôi có thể làm theo công thức.', 'n'],
    ['ingredient', '/ɪnˈɡriːdiənt/', 'B1', 'Coconut is the main ingredient in this cake.', 'nguyên liệu', 'Dừa là nguyên liệu chính của món bánh này.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'vegetable': ['grow vegetables', 'trồng rau'],
    'fruit': ['a piece of fruit', 'một miếng trái cây'],
    'chicken': ['fried chicken', 'gà rán'],
    'bread': ['a loaf of bread', 'một ổ bánh mì'],
    'rice': ['a bowl of rice', 'một chén cơm'],
    'onion': ['cut an onion', 'cắt củ hành'],
    'juice': ['a glass of orange juice', 'một ly nước cam'],
    'delicious': ['smell delicious', 'thơm ngon'],
    'egg': ['a fried egg', 'một quả trứng chiên'],
    'apple': ['a green apple', 'một quả táo xanh'],
    'salad': ['make a salad', 'làm món rau trộn'],
    'meat': ['cook the meat', 'nấu thịt'],
    'fresh': ['fresh fish', 'cá tươi'],
    'recipe': ['follow a recipe', 'làm theo công thức nấu ăn'],
    'ingredient': ['the main ingredient', 'nguyên liệu chính'] },
  // Easier words for the kitchen. They count as words of the lesson too.
  more: [
    ['water', '/ˈwɔːtə/', 'A1', 'Drink some water. It’s hot today.', 'nước', 'Uống chút nước đi. Hôm nay nóng lắm.', 'n'],
    ['milk', '/mɪlk/', 'A1', 'The baby wants some milk.', 'sữa', 'Em bé muốn uống sữa.', 'n'],
    ['fish', '/fɪʃ/', 'A1', 'My father is cooking fish for dinner.', 'cá', 'Ba tôi đang nấu cá cho bữa tối.', 'n'],
    ['soup', '/suːp/', 'A2', 'This soup is too hot.', 'canh, súp', 'Món canh này nóng quá.', 'n'],
    ['noodles', '/ˈnuːdlz/', 'A2*', 'We often have noodles for breakfast.', 'mì, bún, phở', 'Chúng tôi thường ăn mì vào bữa sáng.', 'n pl'],
    ['salt', '/sɔːlt/', 'A2', 'There’s no salt in the soup.', 'muối', 'Trong canh không có muối.', 'n'],
    ['sugar', '/ˈʃʊɡə/', 'A2', 'Do you take sugar in your coffee?', 'đường', 'Bạn có bỏ đường vào cà phê không?', 'n'],
    ['bowl', '/bəʊl/', 'A2', 'Put the eggs in a big bowl.', 'cái tô, cái chén', 'Cho trứng vào một cái tô lớn.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { fruit: 'fruits?', rice: 'rice', bread: 'bread', meat: 'meat', delicious: 'delicious', fresh: 'fresh(?:er)?', fish: 'fish', milk: 'milk', salt: 'salt', sugar: 'sugar', noodles: 'noodles?', water: 'water' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Fruit', 'There’s some fruit in the basket.'], ['t2', 'Eggs', 'There are six eggs in the box.'], ['t3', 'Rice', 'There’s a big bag of rice under the table.'], ['t4', 'Bread', 'There’s some bread, but there isn’t any butter.'], ['t5', 'Soup', 'There’s some soup in the pot. It smells delicious!'], ['t6', 'Fish', 'There are two fresh fish on the plate.'], ['t7', 'Onions', 'There are some onions next to the knife.'], ['t8', 'Milk', 'There isn’t any milk. The bottle is empty.']],
  pairs: [['pen', 'pan'], ['men', 'man'], ['bed', 'bad'], ['said', 'sad'], ['X', 'axe']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/e/', w: 'egg', pose: 'eh', air: 'mouth', voice: 1, v: 'kaHwhl7IFAE', vs: 'A lesson on YouTube', how: ['Open your mouth a little.', 'Put your tongue in the middle, not high and not low.', 'Make a short sound: e, egg. Say the g at the end.'] },
    { s: '/æ/', w: 'apple', pose: 'ash', air: 'mouth', voice: 1, how: ['Open your mouth wide. Your chin goes down.', 'Keep your tongue low and at the front.', 'Make a short sound: a, apple. It is between Vietnamese “e” and “a”.'] },
    { s: '/br/', w: 'bread', pose: 'lips', then: 'curl', air: 'mouth', voice: 1, stop: 1, how: ['Close your lips and stop the air for /b/.', 'Open them and go quickly to /r/. The tip of your tongue touches nothing.', 'Do not put a vowel between the sounds. Say bread, not “bơ-red”.'] },
    { s: '/dʒ/', w: 'juice', pose: 'backstop', then: 'back', air: 'mouth', voice: 1, stop: 1, v: '0IeQmGdo7gQ', how: ['Put your tongue behind your top teeth and stop the air.', 'Open slowly and use your voice.', 'Do not forget the s at the end: juice.'] },
    { s: '/ʃ/', w: 'fresh', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Make your lips round.', 'Pull your tongue back a little and let the air go out: shhh.', 'Keep this sound at the end of fresh and fish. Do not say “fess”.'] }],
  aloud: ['There’s an apple in my bag.', 'I have eggs and bread for breakfast.', 'The salad is fresh and delicious.', 'Have we got any vegetables?', 'I’ve got some rice and some meat.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Countable and uncountable nouns: a, an, some, any', lead: 'You can count some things: one egg, two eggs. These nouns are <b>countable</b>. You cannot count other things: rice, water, bread. These nouns are <b>uncountable</b>, and they have no plural. Use <b>a</b> or <b>an</b> for one thing, and <b>some</b> or <b>any</b> when you do not say how many or how much.',
    // [form, when, example, clip]
    own: [['a, an + noun', 'one thing that you can count', 'There’s {an egg} in the bowl.', 8], ['noun + -s', 'two or more things that you can count', 'We need {two onions}.', 9], ['no a, no -s', 'things that you cannot count: rice, bread, meat, juice', '{Rice} is cheap here.', 10], ['some', 'with -s words and uncountable words, in positive sentences', 'I’ve got {some} eggs and {some} bread.', 11], ['any', 'with the same words, in negative sentences and questions', 'There isn’t {any} juice.', 12], ['two meanings', 'a chicken = an animal; some chicken = meat', 'There’s {some chicken} in the salad.', 13]],
    names: [['a bowl of', 'rice, soup, noodles', 'Can I have [a bowl of] soup?', 14], ['a glass of, a bottle of', 'water, milk, juice', 'There’s [a bottle of] milk in the fridge.', 15], ['a piece of', 'bread, meat, fruit, cake', 'She eats [a piece of] bread at six.', 20], ['a kilo of, a bag of', 'rice, sugar, onions', 'We need [a kilo of] rice.', 21], ['a box of', 'eggs, noodles', 'I’ve got [a box of] eggs.', 22], ['two bowls of', 'the container has the -s', 'Can we have [two bowls of] rice, please?', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['One thing', 'There’s + {a / an} + noun', 'There’s {an} apple in my bag.', 'g-5'],
      ['More than one, or uncountable', '[There are / There’s] + {some} + noun', '[There are] {some} onions, and [there’s] {some} meat.', 'g-7'],
      ['Negative', '… [isn’t / aren’t / haven’t got] + {any} + noun', 'We [haven’t got] {any} sugar.', 'g-6'],
      ['Question', '[Is there / Are there / Have you got] + {any} + noun?', '[Are there] {any} vegetables in the soup?', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Say what you have', 'trang', 'I’ve got {some} rice and {an} egg for lunch.', 'g-1', 'Some rice: we do not say how much. An egg: only one.'],
      ['Say what is missing', 'linh', 'There isn’t {any} bread, and there aren’t {any} apples.', 'g-2', 'Isn’t goes with uncountable words. Aren’t goes with words with -s.'],
      ['Ask about food', 'minho', 'Have you got {any} orange juice?', 'g-3', 'We usually use any in a question.'],
      ['Offer something', 'emma', 'Would you like {some} salad?', 'g-4', 'Use some, not any, when you want the other person to say yes.'],
      ['Ask for something', 'daniel', 'Can I have {some} water, please?', 'g-17', 'Use some when you ask for something politely.'],
      ['Talk about food in general', 'nam', 'I like {vegetables}, but I don’t eat {meat}.', 'g-18', 'No some, no any and no the: you mean all vegetables and all meat.']],
    notes: [
      ['a or an?', '<b>a</b> before a consonant sound: a bowl, a recipe · <b>an</b> before a vowel sound: <b>an</b> apple, <b>an</b> egg, <b>an</b> onion, <b>an</b> ingredient'],
      ['Uncountable in English', 'bread, rice, fruit, meat, food, money, homework, information · <b>some</b> bread (not “a bread” or “breads”)'],
      ['some in a question', '<b>Would you like some</b> …? and <b>Can I have some</b> …? · in other questions: <b>any</b>']],
    // [wrong, right, why]
    careful: [
      ['I eat a bread for breakfast.', 'I eat some bread for breakfast.', 'Bread is uncountable. You can also say a piece of bread or a loaf of bread.'],
      ['There are some rices in the bowl.', 'There’s some rice in the bowl.', 'Rice has no plural. Use there’s, not there are.'],
      ['We haven’t got some eggs.', 'We haven’t got any eggs.', 'Use any after a negative verb.'],
      ['I need two egg.', 'I need two eggs.', 'After two, three or some, a countable noun needs -s. Vietnamese nouns do not change.'],
      ['Can I have a apple?', 'Can I have an apple?', 'Use an before a, e, i, o, u sounds.'],
      ['I’d like two bowl of soups.', 'I’d like two bowls of soup.', 'Put -s on the bowl, not on the soup.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    an: ['a or an', '<b>a</b> bowl, <b>a</b> recipe · <b>an</b> apple, <b>an</b> egg, <b>an</b> onion'],
    pl: ['-s for more than one', 'one egg → two egg<b>s</b> · some onion<b>s</b>'],
    un: ['Uncountable: no a, no -s', 'rice, bread, meat, juice, water, fruit: <b>some</b> bread, not “a bread”'],
    some: ['some', 'positive: There’s <b>some</b> rice. There are <b>some</b> eggs.'],
    any: ['any', 'negative: There isn’t <b>any</b> milk. · question: Are there <b>any</b> apples?'],
    offer: ['some in offers', 'Would you like <b>some</b> soup? Can I have <b>some</b> water?'],
    of: ['a bowl of …', 'a bowl <b>of</b> rice · two bowl<b>s of</b> rice · a piece <b>of</b> bread'] },
  items: [
    { t: 'pick', q: 'There’s _ onion on the table.', o: ['a', 'an', 'some'], a: 'an', p: 'an' },
    { t: 'pick', q: 'I’ve got _ recipe from my grandmother.', o: ['a', 'an', 'any'], a: 'a', p: 'an' },
    { t: 'pick', q: 'She eats _ apple every day.', o: ['a', 'an', 'some'], a: 'an', p: 'an' },
    { t: 'pick', q: 'We need three _ for the cake.', o: ['egg', 'eggs', 'an egg'], a: 'eggs', p: 'pl' },
    { t: 'pick', q: 'There are some fresh _ in the salad.', o: ['vegetable', 'a vegetable', 'vegetables'], a: 'vegetables', p: 'pl' },
    { t: 'pick', q: 'I have _ for breakfast.', o: ['a bread', 'bread', 'breads'], a: 'bread', p: 'un' },
    { t: 'pick', q: 'There _ some rice in the pot.', o: ['are', 'is', 'have'], a: 'is', p: 'un' },
    { t: 'pick', q: 'My brother doesn’t eat _.', o: ['meat', 'a meat', 'meats'], a: 'meat', p: 'un' },
    { t: 'pick', q: 'I’ve got _ juice in my bag.', o: ['any', 'a', 'some'], a: 'some', p: 'some' },
    { t: 'pick', q: 'There are _ apples in the kitchen.', o: ['an', 'some', 'any'], a: 'some', p: 'some' },
    { t: 'pick', q: 'There isn’t _ milk in the fridge.', o: ['some', 'a', 'any'], a: 'any', p: 'any' },
    { t: 'pick', q: 'Are there _ eggs in this cake?', o: ['any', 'an', 'much'], a: 'any', p: 'any' },
    { t: 'pick', q: 'We haven’t got _ onions.', o: ['some', 'any', 'an'], a: 'any', p: 'any' },
    { t: 'pick', q: 'Would you like _ tea?', o: ['some', 'a', 'an'], a: 'some', p: 'offer' },
    { t: 'pick', q: 'Can I have a bowl _ noodles, please?', o: ['with', 'of', 'for'], a: 'of', p: 'of' },
    { t: 'judge', q: 'There’s some meat in the soup.', p: 'some' },
    { t: 'judge', q: 'I want a rice.', fix: 'I want some rice.', p: 'un' },
    { t: 'judge', q: 'There aren’t some apples.', fix: 'There aren’t any apples.', p: 'any' },
    { t: 'judge', q: 'Can I have some water, please?', p: 'offer' },
    { t: 'judge', q: 'He has two egg for breakfast.', fix: 'He has two eggs for breakfast.', p: 'pl' },
    { t: 'judge', q: 'This is an easy recipe.', p: 'an' },
    { t: 'judge', q: 'The breads are very good here.', fix: 'The bread is very good here.', p: 'un' },
    { t: 'judge', q: 'Two bowls of soup, please.', p: 'of' },
    { t: 'judge', q: 'I need a ingredient for the cake.', fix: 'I need an ingredient for the cake.', p: 'an' },
    { t: 'judge', q: 'Is there any sugar in this juice?', p: 'any' },
    { t: 'judge', q: 'She’s eating a piece bread.', fix: 'She’s eating a piece of bread.', p: 'of' },
    { t: 'order', a: 'There|isn’t|any|bread|in|the|kitchen|.', p: 'any' },
    { t: 'order', a: 'Are|there|any|vegetables|in|the|soup|?', p: 'any' },
    { t: 'order', a: 'I|have|got|some|eggs|and|an|onion|.', p: 'some' },
    { t: 'order', a: 'Would|you|like|some|orange|juice|?', p: 'offer' },
    { t: 'order', a: 'Can|I|have|two|bowls|of|rice|?', p: 'of' },
    { t: 'order', a: 'We|need|an|onion|and|three|eggs|.', p: 'pl' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['There’s', 'ð:DH|D? eə:EH|EY|AE|IH|ER|AH z:Z|S'], ['an', 'ə:AH|AE|EH|IH n:N'], ['apple', 'ˈæ:AE|EH|AH|AA p:P ə:AH|UH|IH|AO? l:L'], ['in', 'ɪ:IH|IY|AH n:N'], ['my', 'm:M aɪ:AY|AA|AH'], ['bag.', 'ˈb:B æ:AE|EH|AH|AA|EY g:G|K?']],
    [['I', 'aɪ:AY|AA|AH'], ['have', 'h:HH æ:AE|EH|AH v:V|F'], ['eggs', 'ˈe:EH|AE|EY|IH g:G|K z:Z|S'], ['and', 'ə:AH|AE|EH|IH n:N d:D?'], ['bread', 'ˈb:B r:R e:EH|AE|AH d:D|T?'], ['for', 'f:F ə:AO|ER|AH|OW r:R?'], ['breakfast.', 'ˈb:B r:R e:EH|AE|AH k:K|G? f:F ə:AH|IH|EH|AE s:S t:T?']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['salad', 'ˈs:S æ:AE|EH|AH|AA l:L ə:AH|IH|EH|AE d:D|T?'], ['is', 'ɪ:IH|IY|AH z:Z'], ['fresh', 'ˈf:F r:R e:EH|AE|AH ʃ:SH'], ['and', 'ə:AH|AE|EH|IH n:N d:D?'], ['delicious.', 'd:D ɪ:IH|IY|AH ˈl:L ɪ:IH|IY|AH ʃ:SH ə:AH|IH|EH s:S']],
    [['Have', 'h:HH æ:AE|EH|AH v:V|F'], ['we', 'w:W i:IY|IH'], ['got', 'ˈg:G ɒ:AA|AO|AH|OW t:T?'], ['any', 'ˈe:EH|AE|AH|IH n:N i:IY|IH'], ['vegetables?', 'ˈv:V|W e:EH|AE|AH dʒ:JH|CH t:T|D? ə:AH|IH|EH? b:B ə:AH|UH|IH|AO? l:L z:Z|S']],
    [['I’ve', 'aɪ:AY|AA|AH v:V|F?'], ['got', 'ˈg:G ɒ:AA|AO|AH|OW t:T?'], ['some', 's:S ə:AH|AA|IH|EH m:M'], ['rice', 'ˈr:R aɪ:AY|AA|AH s:S'], ['and', 'ə:AH|AE|EH|IH n:N d:D?'], ['some', 's:S ə:AH|AA|IH|EH m:M'], ['meat.', 'ˈm:M iː:IY|IH t:T|D']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['toast', '/təʊst/', 'bread that you make hot and brown'], ['empty', '/ˈempti/', 'with nothing in it'], ['strange', '/streɪndʒ/', 'not normal'], ['forget', '/fəˈɡet/', 'not remember']],
  dialogue: [['Daniel', 'Khoi, are you at home? It’s Min-ho’s birthday tomorrow, and I want to make a cake for him.'], ['Khoi', 'You? The last time you cooked, I had smoke in my bedroom.'], ['Daniel', 'That was toast! This is different. I’ve got a recipe from my grandmother. You put everything in a big bowl, and it’s ready in an hour. Can you look in the kitchen and tell me what we’ve got?'], ['Khoi', 'OK, but I’m not washing the plates this time. I’m opening the fridge now. What’s the first ingredient?'], ['Daniel', 'Four eggs.'], ['Khoi', 'There’s one egg.'], ['Daniel', 'Only one? There was a whole box on Monday! Is there any milk?'], ['Khoi', 'No, there isn’t. There’s a bottle, but it’s empty.'], ['Daniel', 'That’s strange. And sugar?'], ['Khoi', 'I can see some salt, but there isn’t any sugar. There aren’t any apples either.'], ['Daniel', 'No apples? But it’s an apple cake! I bought six yesterday. Did you eat them?'], ['Khoi', 'No, I don’t even like apples. Wait a minute. There’s something behind the bag of rice, in a big white box.'], ['Daniel', 'What is it? Is it the sugar?'], ['Khoi', 'No, it’s a cake. It’s an apple cake, and it smells delicious! There’s a message on the box too.'], ['Daniel', 'A message? What does it say?'], ['Khoi', 'It says, “Don’t touch this! It’s my birthday tomorrow, and you two always forget. Min-ho.”'], ['Daniel', 'Oh dear. OK, close the box. I’m going to the shops now.'], ['Khoi', 'For some eggs and sugar?'], ['Daniel', 'No. For a present!']],
  times: [[0.05,0.55,0.68,0.8,0.95,1.8,2.0,2.62,3.12,3.82,3.95,4.05,4.2,4.28,4.45,4.6,4.92,5.08,5.22],[0.05,0.78,0.9,1.23,1.52,1.7,2.15,2.25,2.48,2.88,2.98,3.2,3.61],[0.05,0.25,0.45,1.23,1.42,1.62,2.5,2.68,2.85,2.98,3.55,3.72,3.92,4.97,5.1,5.35,5.88,5.95,6.1,6.48,7.08,7.18,7.42,7.78,7.88,8.0,8.93,9.05,9.18,9.32,9.41,9.57,10.05,10.2,10.42,10.58,10.75,11.02,11.33],[0.05,0.88,1.02,1.18,1.42,1.78,1.92,2.3,2.5,3.3,3.5,3.98,4.18,4.58,5.35,5.62,5.82,6.22,6.89],[0.05,0.4,0.75],[0.05,0.32,0.6,0.85],[0.05,0.45,1.2,1.29,1.4,1.52,1.9,2.28,2.45,3.3,3.45,3.62,3.9,4.23],[0.05,0.45,0.72,1.48,1.7,1.85,2.3,2.42,2.65,3.03],[0.05,0.32,1.27,1.52,1.84],[0.05,0.18,0.38,0.6,0.9,1.45,1.58,1.72,1.95,2.28,3.05,3.2,3.4,3.68,4.12,4.45],[0.05,0.3,1.2,1.32,1.42,1.58,1.92,2.52,2.65,2.98,3.3,4.2,4.32,4.5,4.72,4.88],[0.05,0.35,0.42,0.6,0.82,1.12,1.98,2.3,2.4,3.12,3.38,3.8,4.2,4.32,4.62,4.8,5.32,5.42,5.58,5.98,6.35,6.73],[0.05,0.25,0.42,0.92,1.08,1.2,1.4,1.74],[0.05,0.42,0.6,0.75,1.5,1.65,1.78,2.12,2.52,2.62,2.85,3.42,4.55,4.75,4.88,5.38,5.46,5.62,6.05,6.31],[0.05,0.18,1.05,1.18,1.3,1.45,1.71],[0.05,0.22,0.7,1.05,1.38,2.05,2.25,2.45,2.9,3.5,3.62,3.82,4.08,4.5,5.48,6.16],[0.05,0.32,1.0,1.55,1.82,1.98,2.78,2.95,3.12,3.2,3.38,3.75,4.0],[0.05,0.18,0.42,0.78,1.02,1.35],[0.05,0.6,0.69,0.8,1.19]],
  items: [
    { q: 'What does Khoi think about Daniel’s cooking?', o: ['He enjoys it.', 'He is a little worried about it.', 'He wants to learn from him.', 'He thinks that it is expensive.'], a: 1, why: '“You? The last time you cooked, I had smoke in my bedroom.”' },
    { q: 'What does Khoi find in the fridge at first?', o: ['One egg and an empty bottle', 'A box of eggs and some milk', 'Six apples', 'Some sugar'], a: 0, why: '“There’s one egg.” “There’s a bottle, but it’s empty.”' },
    { q: 'Why is Daniel surprised that there are no apples?', o: ['Khoi loves apples.', 'He ate them yesterday.', 'Apples are cheap this month.', 'He bought some the day before.'], a: 3, why: '“I bought six yesterday.”' },
    { q: 'Where did the eggs, milk, sugar and apples go?', o: ['Khoi used them for dinner.', 'Daniel forgot to buy them.', 'Min-ho put them in a cake.', 'They are in the bag of rice.'], a: 2, why: 'There is an apple cake in the box, and the message on it is from Min-ho.' },
    { q: 'What do we understand from Min-ho’s message?', o: ['He doesn’t like cake.', 'His friends didn’t remember his birthday in the past.', 'He wants more sugar in the cake.', 'He is having a party at a restaurant.'], a: 1, why: '“It’s my birthday tomorrow, and you two always forget.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.48,0.55,0.7,1.0,1.45,2.05,2.15,2.28,2.85],[0.05,0.7,0.82,1.05,1.23,1.45,2.5,2.78,2.9,3.12,3.38,3.81],[0.05,0.2,0.3,0.62,1.68,1.88,2.08,2.4,2.65,2.98,3.08,3.18,3.58,3.72,4.01],[0.05,0.25,0.78,1.82,1.95,2.08,2.28,2.4,2.6,2.98],[0.05,0.35,0.52,0.75,0.85,0.98,1.08,1.3,1.45,1.75,2.95,3.08,3.2,3.38,3.58,4.02],[0.05,0.72,0.9,1.05,1.27,1.52,2.4,2.55,2.72,2.98,3.3,3.78],[0.05,0.4,0.62,0.85,1.25,1.62,1.75,1.9,2.17,2.4,2.72,3.23],[0.05,0.48,0.68,1.58,1.82,2.0,2.38,2.62,2.85,3.65,3.8,4.18,4.95,5.3,5.79],[0.05,0.45,0.88,1.1,1.3,1.68,2.2,2.45,2.72,3.09],[0.05,0.32,1.25,1.45,1.75,1.9,2.1,2.72,3.0,3.15,3.71],[0.04,0.29,0.49,0.57,0.89,1.27,1.54,1.64,1.94,2.59,2.77,2.99,3.47,3.8],[0.05,0.18,0.92,1.35,1.45,1.58,2.45,2.62,2.85,3.15,3.48,3.65,3.88]],
  dialogue: [['Linh', 'Welcome to the food festival, Min-ho! Are you hungry?'], ['Min-ho', 'Very! I didn’t have any breakfast. What’s in that big pan?'], ['Linh', 'It’s a rice pancake. There’s some meat, some shrimp and an onion in it.'], ['Min-ho', 'It smells delicious! Do you eat it with bread?'], ['Linh', 'No, we eat it with a lot of fresh vegetables. And you use your hands!'], ['Min-ho', 'Great! Can I have two, please? Is there any fruit juice?'], ['Linh', 'Yes, there’s some orange juice, but there isn’t any apple juice.'], ['Min-ho', 'Orange is fine. Look, that woman’s got some eggs. I love eggs! Four, please!'], ['Linh', 'Four? Min-ho, those aren’t chicken eggs. They’re duck eggs.'], ['Min-ho', 'That’s OK. An egg is an egg. What’s the difference?'], ['Linh', 'Well, there’s a very small duck in every egg. They’re my favourite food!'], ['Min-ho', 'A duck? Linh, are you hungry? I’ve got four eggs for you!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What do you usually have for breakfast?', ['I usually have …', 'I have a bowl of … with …']],
    ['What fruit do you like? Is there any fruit that you don’t like?', ['I like …, especially …', 'I don’t like … or …']],
    ['Do you eat a lot of vegetables? Where do you buy them?', ['Yes, I eat some … every day.', 'We buy … at …, because they’re …']],
    ['What’s in your fridge at home now?', ['There’s some …, and there are some …', 'There isn’t any …']],
    ['Can you cook? What can you make?', ['Yes, I can make …, for example, …', 'I can’t cook …, but I can …']],
    ['What’s your favourite dish? What are the ingredients?', ['My favourite dish is …', 'There’s some … and … in it.']],
    ['What do you drink when it’s very hot?', ['I drink a glass of …', 'I like cold drinks, such as …']],
    ['What food is your town or province famous for?', ['… is famous for …', 'Visitors love our food, especially …']],
    ['Do you prefer to eat at home or in the street? Why?', ['I prefer to eat … because …', 'Street food is …, but food at home is …']],
    ['Is there anything that you never eat? Why?', ['I never eat …, because …', 'I don’t eat … or …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who lives in Can Tho near a market. Tonight three friends are coming to your home for dinner, and you want to cook a dish from the Mekong Delta for the first time. You can cook only toast and salad. In your kitchen there are two onions, some rice, an egg and a very old apple. One of your friends does not eat meat.',
    lesson: 'countable and uncountable food words with a, an, some and any: There’s some rice. There aren’t any eggs. Is there any fish in it? Would you like some juice? a bowl of, a glass of, a piece of; and words for food: vegetable, chicken, bread, onion, delicious, fresh, recipe, ingredient.',
    first: 'Hi! It’s Emma. I need your help! Three friends are coming for dinner tonight, and I want to cook some food from the Mekong Delta. But I can only make toast! What dish can I cook?',
    hints: ['You can make …. It’s easy and …', 'You need some … and an …', 'There isn’t any … in it.'], words: ['ingredient', 'recipe', 'fresh', 'vegetable'],
    goals: ['one dish that Emma can cook tonight', 'two or three ingredients with a, an or some', 'something that is not in the dish, with any', 'where Emma can buy fresh food', 'what to give the friend who doesn’t eat meat', 'a drink for the evening, with a glass of or a bottle of', 'what the learner eats at home in the evening', 'the learner asks Emma a question about her kitchen or her friends (invite them to ask it)'] },
  react: ['That sounds delicious!', 'Really? I don’t like that at all.', 'Is there any meat in it?', 'Can you give me the recipe?', 'Me too! I eat that every week.'],
  extra: [['It’s made with', '/ɪts ˈmeɪd wɪð/', 'A2*', 'It’s made with rice, coconut and a little sugar.'], ['full of', '/ˈfʊl əv/', 'A2*', 'The soup is full of fresh vegetables.'], ['My mouth waters', '/maɪ ˈmaʊθ ˌwɔːtəz/', 'B1*', 'My mouth waters when I smell my mother’s fried fish.']],
  model: 'My favourite dish is my grandmother’s fish soup. It’s easy to make, and the ingredients are cheap. There’s some fresh fish, some rice, an onion and a lot of vegetables, such as tomatoes and beans. There isn’t any meat in it. We usually have it for dinner, especially when it rains. I don’t put any salt or sugar in my soup, but my brother adds everything, for example, chilli, lemon and even noodles! When the soup is ready, the kitchen smells delicious. Then nobody in my family uses a phone or talks for ten minutes.'
};
LESSON.sample = ['Have you got any fruit?', 'Yes, I’ve got an apple and some mangoes.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/e/, as in egg', '/æ/, as in apple'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['vegetable', 'fruit', 'meat', 'bread'], ['onion', 'apple', 'egg', 'salad'], ['bread', 'rice', 'chicken', 'juice'], ['juice', 'onion', 'rice', 'meat'], ['recipe', 'ingredient', 'salad', 'fresh'], ['chicken', 'egg', 'vegetable', 'fruit'], ['salad', 'bread', 'recipe', 'apple'], ['delicious', 'fresh', 'recipe', 'onion'], ['meat', 'fruit', 'bread', 'rice'], ['ingredient', 'delicious', 'juice', 'chicken']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['a _ of rice', 'bowl', ['bottle', 'bowl', 'glass', 'loaf']], ['a glass of orange _', 'juice', ['bread', 'juice', 'meat', 'salad']], ['_ a recipe', 'follow', ['eat', 'follow', 'go', 'grow']], ['a _ of bread', 'loaf', ['bottle', 'glass', 'kilo', 'loaf']], ['the main _', 'ingredient', ['delicious', 'fresh', 'ingredient', 'water']], ['_ vegetables in the garden', 'grow', ['drink', 'follow', 'grow', 'smell']], ['a _ egg', 'fried', ['cut', 'fried', 'made', 'main']], ['_ delicious', 'smell', ['cook', 'cut', 'eat', 'smell']], ['a _ of fruit', 'piece', ['bottle', 'glass', 'loaf', 'piece']], ['_ a salad', 'make', ['do', 'grow', 'make', 'smell']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Why are you crying?” “I’m not sad. I _.”', 'cut an onion', 'onion'], ['“Can you cook?” “Not really, but I can _.”', 'follow a recipe', 'recipe'], ['“What would you like to drink?” “_, please.”', 'A glass of orange juice', 'juice'], ['“Do your parents buy a lot of food?” “No, they _ and keep ducks.”', 'grow vegetables', 'vegetable'], ['“What’s in this cake?” “Banana is _. There’s some coconut too.”', 'the main ingredient', 'ingredient'], ['“Mum, there’s nothing for breakfast!” “Go to the baker’s and get _.”', 'a loaf of bread', 'bread'], ['“What are you cooking? The flowers in the garden don’t _ like this!”', 'smell delicious', 'delicious'], ['“Is this from the supermarket?” “No, it’s _. My uncle caught it this morning.”', 'fresh fish', 'fresh'], ['“I’m hungry, but I don’t want a big meal.” “Have _. We’ve got mangoes and bananas.”', 'a piece of fruit', 'fruit'], ['“It’s too hot to cook.” “OK, let’s _. We’ve got tomatoes and eggs.”', 'make a salad', 'salad']].map(([q, a, w]) => ({ q, a, o: ['a loaf of bread', 'a piece of fruit', 'A glass of orange juice', 'cut an onion', 'follow a recipe', 'fresh fish', 'grow vegetables', 'make a salad', 'smell delicious', 'the main ingredient'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Which vowel is in the strong part of the word? Say the word, then choose. After your answer you hear the word.', items: [['bread', 0], ['salad', 1], ['fresh', 0], ['carrot', 1], ['recipe', 0], ['pan', 1], ['vegetable', 0], ['breakfast', 0], ['snack', 1], ['jam', 1]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], after: 'x-' + w, hint: 'Say the word slowly. Is your mouth a little open (/e/) or wide open (/æ/)?' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['pen', 'pan', 1], ['men', 'man', 0], ['bed', 'bad', 1], ['said', 'sad', 0], ['X', 'axe', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['There’s _ egg in the fridge.', 'an', ['a', 'an', 'some']], ['We’ve got _ rice, but no meat.', 'some', ['a', 'any', 'some']], ['There aren’t _ onions in this soup.', 'any', ['an', 'any', 'some']], ['I usually have _ for breakfast.', 'bread', ['a bread', 'bread', 'breads']], ['There _ some juice on the table.', 'is', ['are', 'has', 'is']], ['Are there _ vegetables in the salad?', 'any', ['a', 'any', 'an']], ['Would you like _ noodles?', 'some', ['a', 'any', 'some']], ['She puts two _ in her cake.', 'apples', ['an apple', 'apple', 'apples']], ['Can I have a glass _ water, please?', 'of', ['for', 'of', 'with']], ['My sister doesn’t like _.', 'meat', ['a meat', 'meat', 'some meat']]].map(([q, a, o]) => ({ q, a, o, hint: 'Can you count it? Is the sentence positive or negative, or is it a question?' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['I’d like a orange juice, please.', ['I’d like an orange juice, please.', 'I’d like some orange juice, please.', 'I would like an orange juice, please.'], 'Orange starts with a vowel sound.'], ['There are some rice in the bowl.', ['There is some rice in the bowl.', 'There’s some rice in the bowl.'], 'Rice is uncountable. Look at the verb.'], ['We haven’t got some milk.', ['We haven’t got any milk.', 'We have not got any milk.'], 'The sentence is negative.'], ['He eats two egg every morning.', ['He eats two eggs every morning.'], 'More than one egg.'], ['I bought a bread at the market.', ['I bought some bread at the market.', 'I bought a loaf of bread at the market.', 'I bought bread at the market.', 'I bought a piece of bread at the market.'], 'Bread is uncountable.'], ['Is there some sugar in this coffee?', ['Is there any sugar in this coffee?'], 'You are asking, not offering.'], ['Can I have two bowl of rice?', ['Can I have two bowls of rice?'], 'Where does the -s go?'], ['Fruits is good for you.', ['Fruit is good for you.'], 'Fruit is uncountable here. Look at the verb is.'], ['There isn’t any onions in the kitchen.', ['There aren’t any onions in the kitchen.', 'There are not any onions in the kitchen.', 'There isn’t any onion in the kitchen.'], 'Onions is plural. Look at the verb.'], ['Would you like any soup?', ['Would you like some soup?'], 'This is an offer.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Change the sentence. (–) = make it negative. (?) = make a question. Example: There’s some juice. (–) → There isn’t any juice.', items: [
    ['There’s some milk. (–)', ['There isn’t any milk.', 'There is not any milk.', 'There’s not any milk.']], ['There are some eggs. (–)', ['There aren’t any eggs.', 'There are not any eggs.']], ['There’s some meat in the soup. (?)', ['Is there any meat in the soup?']], ['There are some apples in the bag. (?)', ['Are there any apples in the bag?']], ['We’ve got some onions. (–)', ['We haven’t got any onions.', 'We have not got any onions.', 'We don’t have any onions.']], ['You’ve got some water. (?)', ['Have you got any water?', 'Do you have any water?']], ['She eats some fruit in the evening. (–)', ['She doesn’t eat any fruit in the evening.', 'She does not eat any fruit in the evening.']], ['There’s an apple in the salad. (–)', ['There isn’t an apple in the salad.', 'There is not an apple in the salad.', 'There’s not an apple in the salad.', 'There isn’t any apple in the salad.']], ['They’ve got some fresh fish. (?)', ['Have they got any fresh fish?', 'Do they have any fresh fish?']], ['I need some sugar. (–)', ['I don’t need any sugar.', 'I do not need any sugar.']]].map(([big, a]) => ({ big, a, long: 1, hint: 'Change some to any. Look at the verb: is, are, have got or another verb?' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Look at Khoi’s notes about his kitchen. Write a sentence with there and a, an, some or any. ✓ = yes, ✗ = no, ? = ask. Examples: rice ✓ → There’s some rice. · eggs ✗ → There aren’t any eggs. · milk ? → Is there any milk?', items: [
    ['bread ✓', ['There’s some bread.', 'There is some bread.'], 'Can you count bread?'], ['onions ✓', ['There are some onions.'], 'Onions is plural.'], ['meat ✗', ['There isn’t any meat.', 'There is not any meat.', 'There’s not any meat.'], 'Uncountable and negative.'], ['vegetables ✗', ['There aren’t any vegetables.', 'There are not any vegetables.'], 'Plural and negative.'], ['juice ?', ['Is there any juice?'], 'Uncountable. Start with the verb.'],
    ['apples ?', ['Are there any apples?'], 'Plural. Start with the verb.'], ['one egg ✓', ['There’s an egg.', 'There is an egg.', 'There’s one egg.', 'There is one egg.'], 'Only one: a or an?'], ['sugar ✗', ['There isn’t any sugar.', 'There is not any sugar.', 'There’s not any sugar.'], 'Uncountable and negative.'], ['noodles ?', ['Are there any noodles?'], 'Noodles is plural.'], ['one bottle of water ✓', ['There’s a bottle of water.', 'There is a bottle of water.', 'There’s one bottle of water.', 'There is one bottle of water.'], 'Count the bottle.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['It tells you how to cook something.', 'recipe', ['ingredient', 'meat', 'recipe', 'salad']], ['One of the things that you need to make a dish.', 'ingredient', ['bread', 'delicious', 'ingredient', 'recipe']], ['Not old. It comes from the farm or the river today.', 'fresh', ['delicious', 'fresh', 'fruit', 'juice']], ['With a very good taste or smell.', 'delicious', ['delicious', 'fresh', 'ingredient', 'onion']], ['A cold dish of vegetables. You don’t need to cook it.', 'salad', ['bread', 'chicken', 'meat', 'salad']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['vegetable', 'onion', 'juice', 'bread', 'chicken'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['Mangoes and bananas are my favourite _.', 'fruit', 'fruits'], ['In Vietnam people eat _ at lunch and at dinner.', 'rice'], ['She doesn’t eat _, but she eats fish and eggs.', 'meat'], ['A chicken gives us an _ every morning.', 'egg'], ['This red _ is from a cold country.', 'apple']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['a loaf of …', 'juice', ['bread', 'white bread', 'juice', 'fresh bread'], 'bread'], ['a bowl of …', 'an apple', ['rice', 'an apple', 'soup', 'noodles'], 'rice'], ['… a recipe', 'grow', ['follow', 'write', 'grow', 'read'], 'recipe'], ['fresh …', 'recipe', ['fish', 'vegetables', 'recipe', 'fruit'], 'fresh'], ['… vegetables', 'drink', ['grow', 'cut', 'buy', 'drink'], 'vegetable']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Linh and Min-ho. Write one word.', items: [['Min-ho didn’t have any _ today.', 'breakfast'], ['There’s some meat, some shrimp and an _ in the pancake.', 'onion'], ['You eat it with a lot of fresh _.', 'vegetables'], ['You don’t use a spoon. You use your _.', 'hands'], ['Min-ho wants _ pancakes.', 'two', '2'], ['There isn’t any _ juice.', 'apple'], ['The woman is selling _ eggs.', 'duck'], ['Min-ho buys _ eggs.', 'four', '4']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['People eat this pancake with bread.', 1], ['Min-ho drinks orange juice.', 0], ['Min-ho knows about the eggs before he buys them.', 1], ['Linh really likes this kind of egg.', 0], ['At the end Min-ho wants to eat all the eggs.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
