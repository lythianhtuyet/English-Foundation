// The content of Lesson 13. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l13',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['menu', '/ˈmenjuː/', 'A1', 'Let’s look at the menu before we sit down.', 'thực đơn', 'Chúng ta hãy xem thực đơn trước khi ngồi.', 'n'],
    ['waiter', '/ˈweɪtə/', 'A1', 'Can you call the waiter, please?', 'người phục vụ bàn', 'Bạn gọi người phục vụ giúp tôi được không?', 'n'],
    ['order', '/ˈɔːdə/', 'A1', 'I’m hungry. Let’s order some soup.', 'gọi món', 'Tôi đói rồi. Chúng ta gọi súp đi.', 'v'],
    ['bill', '/bɪl/', 'A1', 'My father always pays the bill.', 'hóa đơn (tính tiền)', 'Ba tôi luôn trả tiền ăn.', 'n'],
    ['table', '/ˈteɪbl/', 'A1', 'Have you got a table for two?', 'bàn', 'Nhà hàng còn bàn cho hai người không?', 'n'],
    ['starter', '/ˈstɑːtə/', 'A2*', 'We had spring rolls as a starter.', 'món khai vị', 'Chúng tôi đã ăn chả giò làm món khai vị.', 'n'],
    ['dessert', '/dɪˈzɜːt/', 'A2', 'What would you like for dessert?', 'món tráng miệng', 'Bạn muốn ăn gì để tráng miệng?', 'n'],
    ['invite', '/ɪnˈvaɪt/', 'A2', 'I want to invite a friend to dinner.', 'mời', 'Tôi muốn mời một người bạn đi ăn tối.', 'v'],
    ['plate', '/pleɪt/', 'A2', 'She ate a big plate of noodles.', 'đĩa', 'Cô ấy đã ăn một đĩa mì lớn.', 'n'],
    ['main course', '/ˌmeɪn ˈkɔːs/', 'A2*', 'I’d like the fish for my main course.', 'món chính', 'Tôi muốn món cá làm món chính.', 'n'],
    ['service', '/ˈsɜːvɪs/', 'A2', 'The food is good, and the service is quick.', 'sự phục vụ', 'Đồ ăn ngon và phục vụ nhanh.', 'n'],
    ['tasty', '/ˈteɪsti/', 'A2*', 'This is the best place for a tasty dish.', 'ngon', 'Đây là chỗ tốt nhất để ăn một món ngon.', 'adj'],
    ['vegetarian', '/ˌvedʒəˈteəriən/', 'A2*', 'Have you got a vegetarian dish without eggs?', 'chay', 'Nhà hàng có món chay nào không có trứng không?', 'adj'],
    ['spicy', '/ˈspaɪsi/', 'B1', 'My little brother can’t eat spicy food.', 'cay', 'Em trai tôi không ăn được đồ cay.', 'adj'],
    ['reservation', '/ˌrezəˈveɪʃn/', 'B1', 'I’d like to make a reservation for eight o’clock.', 'sự đặt bàn, đặt chỗ', 'Tôi muốn đặt bàn lúc tám giờ.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'menu': ['look at the menu', 'xem thực đơn'],
    'waiter': ['call the waiter', 'gọi người phục vụ'],
    'order': ['order some soup', 'gọi món súp'],
    'bill': ['pay the bill', 'trả tiền ăn'],
    'table': ['a table for two', 'bàn cho hai người'],
    'starter': ['as a starter', 'làm món khai vị'],
    'dessert': ['for dessert', 'để tráng miệng'],
    'invite': ['invite a friend to dinner', 'mời bạn đi ăn tối'],
    'plate': ['a plate of noodles', 'một đĩa mì'],
    'main course': ['for my main course', 'cho món chính'],
    'service': ['the service is quick', 'phục vụ nhanh'],
    'tasty': ['a tasty dish', 'một món ngon'],
    'vegetarian': ['a vegetarian dish', 'một món chay'],
    'spicy': ['spicy food', 'đồ ăn cay'],
    'reservation': ['make a reservation', 'đặt bàn'] },
  // Easier words for a restaurant. They count as words of the lesson too.
  more: [
    ['restaurant', '/ˈrestrɒnt/', 'A1', 'There’s a new restaurant by the river.', 'nhà hàng', 'Có một nhà hàng mới bên bờ sông.', 'n'],
    ['knife', '/naɪf/', 'A2', 'Cut the meat with a knife.', 'dao', 'Hãy cắt thịt bằng dao.', 'n'],
    ['fork', '/fɔːk/', 'A2', 'Can I have a clean fork, please?', 'nĩa', 'Cho tôi một cái nĩa sạch được không?', 'n'],
    ['spoon', '/spuːn/', 'A2', 'We eat soup with a spoon.', 'muỗng, thìa', 'Chúng tôi ăn súp bằng muỗng.', 'n'],
    ['chopsticks', '/ˈtʃɒpstɪks/', 'A2*', 'Can you use chopsticks?', 'đũa', 'Bạn có biết dùng đũa không?', 'n pl'],
    ['glass', '/ɡlɑːs/', 'A1', 'Would you like a glass of water?', 'ly thủy tinh', 'Bạn có muốn một ly nước không?', 'n'],
    ['cup', '/kʌp/', 'A1', 'I have a cup of coffee every morning.', 'tách', 'Mỗi sáng tôi uống một tách cà phê.', 'n'],
    ['ice cream', '/ˌaɪs ˈkriːm/', 'A1', 'The children want some ice cream.', 'kem', 'Bọn trẻ muốn ăn kem.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { order: 'order(?:s|ed|ing)?', invite: 'invit(?:e|es|ed|ing)', spicy: 'spic(?:y|ier|iest)', tasty: 'tast(?:y|ier|iest)', 'main course': 'main courses?', vegetarian: 'vegetarians?', chopsticks: 'chopsticks', 'ice cream': 'ice creams?', knife: 'kni(?:fe|ves)' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Waiter', 'The waiter is the busiest person in the room.'], ['t2', 'Family', 'The family has got the biggest table.'], ['t3', 'Soup', 'The red soup is the spiciest dish on the menu.'], ['t4', 'Cake', 'The cake is the most expensive dessert.'], ['t5', 'Menu', 'The ice cream isn’t as expensive as the cake.'], ['t6', 'Best table', 'The best table is next to the window.'], ['t7', 'Cat', 'The cat is the happiest customer.'], ['t8', 'Bill', 'Would you like the bill? It’s on the small plate.']],
  pairs: [['wait', 'wet'], ['late', 'let'], ['main', 'men'], ['paper', 'pepper'], ['taste', 'test']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/eɪ/', w: 'plate', pose: 'eh', then: 'ih', air: 'mouth', voice: 1, v: '5FMPlqlFt9g', vs: 'A lesson on YouTube', how: ['Start with /e/. Your mouth is a little open.', 'Now move: your chin goes up, and your lips go wide, as in it.', 'It is one long sound that moves: plaaate. Say the t at the end.'] },
    { s: '/e/', w: 'menu', pose: 'eh', air: 'mouth', voice: 1, v: 'kaHwhl7IFAE', vs: 'A lesson on YouTube', how: ['Open your mouth a little.', 'Make a short sound: e. Your mouth does not move.', 'Say men-yoo. The first part is strong.'] },
    { s: '/sp/', w: 'spicy', pose: 'near', then: 'lips', air: 'mouth', voice: 0, how: ['Start with a long s: ssss.', 'Close your lips for /p/, and open them.', 'Do not put a vowel between the sounds. Say spicy, not “sờ-picy”.'] },
    { s: '/z/', w: 'dessert', pose: 'near', air: 'mouth', voice: 1, v: 'o1ZvmX80t7Q', how: ['The letters ss in dessert are /z/, not /s/.', 'Make the sound /s/ and use your voice: zzzz.', 'The second part is strong: de-SSERT.'] },
    { s: '/v/', w: 'invite', pose: 'bite', air: 'mouth', voice: 1, v: 'mO04G0v5a_c', how: ['Put your top teeth on your bottom lip.', 'Use your voice and let the air go out: vvvv.', 'Say in-VITE, and finish with /t/. It is the same sound in service.'] }],
  aloud: ['Would you like the menu?', 'The plate is very big.', 'The cake isn’t as good as the bread.', 'Let’s make a reservation for eight.', 'It’s the best table in the restaurant.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Would you like …?, the best, not as … as', lead: 'In a restaurant you offer, ask and compare. Use <b>Would you like …?</b> to be polite. In Lesson 10 you compared two things: <b>bigger than</b>. Now compare three or more things with <b>the biggest</b> or <b>the most expensive</b>. Use <b>not as … as</b> to say that two things are different.',
    // [form, when, example, clip]
    own: [['the + -est', 'short adjectives: cheap, small, quick', 'This is {the cheapest} dish on the menu.', 8], ['the + -st', 'short adjectives with -e: nice, large', 'They make {the nicest} cakes in town.', 9], ['double letter + -est', 'one vowel + one consonant: big, hot', 'We’d like {the biggest} pizza, please.', 10], ['-y → the + -iest', 'adjectives with -y: spicy, tasty, busy, easy', 'It’s {the spiciest} soup in the world.', 11], ['the most + adjective', 'long adjectives: expensive, popular, beautiful', 'Fish is {the most popular} main course.', 12], ['the best, the worst', 'good and bad change completely', 'My mother is {the best} cook in our family.', 13]],
    names: [['Would you like + noun?', 'offer a thing', '[Would you like] some tea?', 14], ['Would you like to + verb?', 'invite somebody to do something', '[Would you like to] have dinner with us?', 15], ['I’d like …', 'order or ask politely; it is short for I would like', '[I’d like] the chicken, please.', 20], ['not as + adjective + as', 'the first thing is less: small, cheap, good …', 'The starter is [not as big as] the main course.', 21], ['as + adjective + as', 'the two things are the same', 'This café is [as good as] a big restaurant.', 22], ['the … in, the … of', 'in + a place or a group · of + a number or a time', 'It’s the busiest day [of] the week.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Offer', '{Would} + you + {like} + noun / to + verb?', '{Would} you {like} a dessert?', 'g-5'],
      ['The number one', '… is + {the} + -est / {the most} + adjective + noun', 'This is {the oldest} restaurant [in] Can Tho.', 'g-7'],
      ['Question', 'What / Which / Who + is + {the} + -est …?', 'What’s {the tastiest} dish here?', 'g-6'],
      ['Two different things', '… isn’t / aren’t + {as} + adjective + {as} …', 'The soup isn’t {as} spicy {as} the curry.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Offer something politely', 'emma', '{Would you like} some more rice?', 'g-1', 'Use some, not any, when you offer something. Answer: Yes, please. / No, thank you.'],
      ['Invite somebody', 'daniel', '{Would you like to} try this cake?', 'g-2', 'Would you like …? asks about now or the future. Do you like …? asks about every day.'],
      ['Order food', 'linh', '{I’d like} the noodles, please.', 'g-3', 'I want the noodles is not polite in a restaurant.'],
      ['Say what is number one', 'minho', 'It’s {the most expensive} thing on the menu.', 'g-4', 'Always say the before the superlative.'],
      ['Ask for advice', 'trang', 'Which is {the best} dessert?', 'g-17', 'Waiters hear this question every day!'],
      ['Compare in a kind way', 'nam', 'The fish is{n’t as good as} the chicken.', 'g-18', 'It is softer than: The fish is worse.']],
    notes: [
      ['the or my?', 'Say the before a superlative, but not after my, your, his …: <b>the best</b> friend · <b>my best</b> friend'],
      ['-er or -est?', 'two things: This café is <b>cheaper</b>. · three or more: This is <b>the cheapest</b> café in the street.'],
      ['in or of?', '<b>in</b> the world, <b>in</b> my family, <b>in</b> Can Tho · <b>of</b> the year, <b>of</b> the week, <b>of</b> the three']],
    // [wrong, right, why]
    careful: [
      ['It’s the most cheap dish.', 'It’s the cheapest dish.', 'Cheap is a short adjective, so use -est.'],
      ['She’s best cook in the family.', 'She’s the best cook in the family.', 'Put the before a superlative.'],
      ['Would you like drink some tea?', 'Would you like to drink some tea?', 'Put to before a verb.'],
      ['Do you like a coffee now?', 'Would you like a coffee now?', 'Use would when you offer something.'],
      ['The soup isn’t as spicy than the curry.', 'The soup isn’t as spicy as the curry.', 'Use as two times. Than goes with -er and more.'],
      ['It’s the best restaurant of Can Tho.', 'It’s the best restaurant in Can Tho.', 'Use in before a place.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    would: ['Would you like …?', '<b>Would you like</b> some tea? · <b>Would you like to</b> sit here?'],
    id: ['I’d like …', '<b>I’d like</b> the fish, please.'],
    est: ['the + -est', '<b>the cheapest</b>, <b>the biggest</b>, <b>the spiciest</b>'],
    most: ['the most + long adjective', '<b>the most expensive</b> dish'],
    best: ['the best, the worst', 'good: <b>the best</b> · bad: <b>the worst</b>'],
    as: ['not as … as', 'The tea is<b>n’t as</b> hot <b>as</b> the coffee.'],
    inof: ['in or of', 'the best café <b>in</b> town · the best day <b>of</b> the year'] },
  items: [
    { t: 'pick', q: '_ you like some water?', o: ['Would', 'Do', 'Are'], a: 'Would', p: 'would' },
    { t: 'pick', q: 'Would you like _ dinner with us?', o: ['have', 'to have', 'having'], a: 'to have', p: 'would' },
    { t: 'pick', q: 'Would you like _ more soup?', o: ['any', 'a', 'some'], a: 'some', p: 'would' },
    { t: 'pick', q: 'I’d _ the chicken, please.', o: ['like', 'want to', 'liking'], a: 'like', p: 'id' },
    { t: 'pick', q: 'We’d like _ by the window.', o: ['sit', 'sitting', 'to sit'], a: 'to sit', p: 'id' },
    { t: 'pick', q: 'This is the _ dish on the menu. It’s only ten thousand.', o: ['cheapest', 'cheaper', 'most cheap'], a: 'cheapest', p: 'est' },
    { t: 'pick', q: 'Saturday is our _ day.', o: ['busyest', 'busiest', 'most busy'], a: 'busiest', p: 'est' },
    { t: 'pick', q: 'Who has got the _ plate?', o: ['bigest', 'bigger', 'biggest'], a: 'biggest', p: 'est' },
    { t: 'pick', q: 'It’s the _ restaurant in the city.', o: ['most expensive', 'expensivest', 'more expensive'], a: 'most expensive', p: 'most' },
    { t: 'pick', q: 'What’s _ popular dessert here?', o: ['most', 'the most', 'the more'], a: 'the most', p: 'most' },
    { t: 'pick', q: 'My grandmother makes the _ noodles in the world.', o: ['goodest', 'better', 'best'], a: 'best', p: 'best' },
    { t: 'pick', q: 'The food was cold, and the waiter was rude. It was the _ meal of my life!', o: ['baddest', 'worst', 'worse'], a: 'worst', p: 'best' },
    { t: 'pick', q: 'The cake isn’t _ sweet as the ice cream.', o: ['as', 'so much', 'than'], a: 'as', p: 'as' },
    { t: 'pick', q: 'My dish isn’t as spicy _ yours.', o: ['than', 'as', 'like'], a: 'as', p: 'as' },
    { t: 'pick', q: 'It’s the oldest café _ Can Tho.', o: ['of', 'at', 'in'], a: 'in', p: 'inof' },
    { t: 'judge', q: 'Would you like to see the menu?', p: 'would' },
    { t: 'judge', q: 'Do you like some dessert now?', fix: 'Would you like some dessert now?', p: 'would' },
    { t: 'judge', q: 'I’d like the soup, please.', p: 'id' },
    { t: 'judge', q: 'This is the most cheap café.', fix: 'This is the cheapest café.', p: 'est' },
    { t: 'judge', q: 'It’s the tastiest dish here.', p: 'est' },
    { t: 'judge', q: 'She’s most famous cook in town.', fix: 'She’s the most famous cook in town.', p: 'most' },
    { t: 'judge', q: 'He’s the best waiter in the restaurant.', p: 'best' },
    { t: 'judge', q: 'The tea isn’t as hot than the coffee.', fix: 'The tea isn’t as hot as the coffee.', p: 'as' },
    { t: 'judge', q: 'The plates aren’t as big as the bowls.', p: 'as' },
    { t: 'judge', q: 'Sunday is the best day in the week.', fix: 'Sunday is the best day of the week.', p: 'inof' },
    { t: 'judge', q: 'It’s the smallest restaurant in the world.', p: 'inof' },
    { t: 'order', a: 'Would|you|like|to|sit|outside|?', p: 'would' },
    { t: 'order', a: 'I’d|like|a|table|for|two|.', p: 'id' },
    { t: 'order', a: 'This|is|the|spiciest|dish|on|the|menu|.', p: 'est' },
    { t: 'order', a: 'What’s|the|most|popular|starter|?', p: 'most' },
    { t: 'order', a: 'The|fish|isn’t|as|good|as|the|chicken|.', p: 'as' },
    { t: 'order', a: 'It’s|the|busiest|day|of|the|week|.', p: 'inof' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['Would', 'w:W ʊ:UH|UW|AH|AO d:D|JH?'], ['you', 'j:Y? uː:UW|UH|AH'], ['like', 'ˈl:L aɪ:AY|AA|AH k:K?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['menu?', 'ˈm:M e:EH|AE|EY|AH n:N j:Y? uː:UW|UH|OW']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['plate', 'ˈp:P l:L eɪ:EY t:T|D?'], ['is', 'ɪ:IH|IY|AH z:Z|S'], ['very', 'ˈv:V e:EH|AE|EY|AH r:R i:IY|IH|EY'], ['big.', 'ˈb:B ɪ:IH|IY g:G|K?']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['cake', 'ˈk:K eɪ:EY k:K|G?'], ['isn’t', 'ɪ:IH|IY|AH z:Z ə:AH|IH? n:N t:T|D?'], ['as', 'ə:AH|AE|EH|IH z:Z|S'], ['good', 'ˈg:G ʊ:UH|UW|AH d:D?'], ['as', 'ə:AH|AE|EH|IH z:Z|S'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['bread.', 'ˈb:B r:R e:EH|AE|AH d:D|T?']],
    [['Let’s', 'l:L e:EH|AE|EY t:T? s:S'], ['make', 'ˈm:M eɪ:EY k:K|G?'], ['a', 'ə:AH|IH|EH|EY?'], ['reservation', 'r:R e:EH|AE|AH|EY z:Z ə:AH|ER|IH? ˈv:V eɪ:EY ʃ:SH ə:AH|IH? n:N'], ['for', 'f:F ə:AO|ER|AH|OW r:R?'], ['eight.', 'ˈeɪ:EY t:T|D?']],
    [['It’s', 'ɪ:IH|IY|AH t:T? s:S'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['best', 'ˈb:B e:EH|AE|AH s:S t:T?'], ['table', 'ˈt:T eɪ:EY b:B ə:AH|OW? l:L'], ['in', 'ɪ:IH|IY|AH n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['restaurant.', 'ˈr:R e:EH|AE|AH s:S t:T|CH? r:R ɒ:AA|AO|AH n:N t:T|D?']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['diet', '/ˈdaɪət/', 'the food that a person usually eats'], ['curry', '/ˈkʌri/', 'a hot dish from India'], ['surprise', '/səˈpraɪz/', 'something nice that a person does not know about'], ['together', '/təˈɡeðə/', 'with each other']],
  dialogue: [['Manager', 'Good morning, River House Restaurant. How can I help you?'], ['Trang', 'Hello. I’d like to make a reservation for Saturday evening, please. A table for eight, at seven o’clock.'], ['Manager', 'Saturday is our busiest day. Let me look. Would you like to sit inside or by the river?'], ['Trang', 'By the river, please. It’s my friend’s birthday, so I’d like the best table that you’ve got.'], ['Manager', 'Of course. Is anybody on a special diet?'], ['Trang', 'Yes, two of us are vegetarian. Is your food very spicy?'], ['Manager', 'The curry is our spiciest dish, but the others aren’t as hot as that. Would you like a birthday cake for dessert?'], ['Trang', 'Yes, please! The biggest one! But it’s a surprise, so don’t say anything to my friend. Her name’s Emma.'], ['Manager', 'Emma? Is she Australian?'], ['Trang', 'Yes, she is. Do you know her?'], ['Manager', 'Well, she called me an hour ago. She made a reservation for Saturday too, at seven o’clock, by the river.'], ['Trang', 'Oh no! Is she having dinner with somebody else?'], ['Manager', 'No. It’s a surprise for her friend’s birthday. The friend’s name is Trang.'], ['Trang', 'That’s me! My birthday’s on Sunday. So I invited her friends, and she invited mine!'], ['Manager', 'So what would you like me to do?'], ['Trang', 'Put the two tables together, please, and make two cakes. But don’t tell Emma that I know!']],
  times: [[0.05,0.3,0.85,1.12,1.47,2.3,2.5,2.62,2.77,3.07,3.19],[0.05,0.82,0.98,1.15,1.23,1.4,1.48,2.12,2.25,2.72,3.1,4.05,4.15,4.55,4.7,5.0,5.18,5.5,5.93],[0.05,0.6,0.7,0.92,1.4,2.08,2.25,2.4,3.1,3.2,3.3,3.52,3.7,3.95,4.65,4.78,5.0,5.15,5.53],[0.04,0.19,0.29,0.59,1.44,1.64,1.84,2.16,2.74,2.89,3.04,3.24,3.34,3.59,3.99,4.11,4.26,4.61],[0.05,0.22,1.05,1.25,1.8,1.9,2.02,2.5,2.87],[0.05,0.38,0.52,0.6,0.75,0.85,1.82,1.95,2.17,2.4,2.68,3.18],[0.05,0.2,0.57,0.68,0.88,1.6,2.25,2.38,2.52,2.9,3.1,3.3,3.58,3.72,4.55,4.68,4.78,4.97,5.1,5.6,5.92,6.05,6.53],[0.05,0.35,0.72,0.82,1.18,1.75,1.88,2.02,2.12,2.75,2.88,3.08,3.32,3.68,3.75,3.95,4.9,5.03,5.38,5.68],[0.05,0.7,0.82,1.0,1.72],[0.05,0.35,0.52,0.72,0.85,0.95,1.18,1.38],[0.05,0.5,0.62,0.9,1.02,1.23,1.58,2.38,2.48,2.65,2.72,3.45,3.62,4.2,4.7,4.9,5.25,5.82,6.02,6.18,6.45],[0.05,0.25,0.7,0.82,0.92,1.23,1.45,1.62,2.05,2.35],[0.05,0.65,0.78,0.85,1.48,1.58,1.7,2.1,3.1,3.25,3.65,4.03,4.25,4.67],[0.05,0.35,0.68,0.85,1.3,1.48,2.4,2.55,2.68,3.15,3.28,3.72,3.85,3.95,4.5,4.84],[0.05,0.28,0.45,0.57,0.7,0.98,1.12,1.27,1.51],[0.04,0.19,0.32,0.52,0.97,1.37,1.77,1.87,2.09,2.32,3.37,3.52,3.74,3.99,4.27,4.42,4.57,4.89]],
  items: [
    { q: 'Why does Trang call the restaurant?', o: ['To ask for a job', 'To change the time of a reservation', 'To plan a birthday dinner for a friend', 'To order some food for her family'], a: 2, why: '“It’s my friend’s birthday, so I’d like the best table that you’ve got.”' },
    { q: 'What do we learn about Trang’s group?', o: ['Two people don’t eat meat.', 'They all love spicy food.', 'They want to sit inside.', 'Some of them are children.'], a: 0, why: '“Two of us are vegetarian.”' },
    { q: 'How does the manager know about Emma?', o: ['She is his English teacher.', 'She eats there every Saturday.', 'She works in the restaurant.', 'She phoned him that morning.'], a: 3, why: '“She called me an hour ago.”' },
    { q: 'Why does Trang say “Oh no!”?', o: ['The restaurant is full on Saturday.', 'She thinks that Emma has another plan for that evening.', 'The cake is too expensive.', 'Emma doesn’t like the restaurant.'], a: 1, why: '“Is she having dinner with somebody else?”' },
    { q: 'What will probably happen on Saturday?', o: ['Emma will have dinner alone.', 'Trang will stay at home.', 'There will be one party for two birthdays.', 'The restaurant will be closed.'], a: 2, why: '“Put the two tables together, please, and make two cakes.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.57,1.15,1.27,1.45,1.6,1.7,2.1,2.54],[0.04,0.29,0.54,0.86,0.95,1.11,1.94,2.09,2.21,2.46,2.71,3.01,3.24,3.4],[0.05,0.38,0.8,1.05,1.15,1.45,1.81],[0.04,0.19,0.52,0.89,1.04,1.14,1.47,1.97,2.69,2.82,2.97,3.39,3.57,4.41],[0.05,0.38,0.5,0.68,0.9,1.2,1.75,2.24],[0.05,0.27,0.57,0.72,1.17,1.42,2.15,2.32,2.55,2.72,3.3,3.45,3.65,4.25,4.35,4.65,5.05,5.58],[0.05,0.9,1.02,1.27,1.4,1.88,2.35],[0.05,0.15,0.75,1.5,1.7,2.07,2.45,2.58],[0.05,0.88,1.02,1.23,1.38,1.82,1.92,2.02,2.45,2.8,3.18],[0.05,0.18,0.5,0.75,1.68,1.82,1.95,2.15,2.3,2.55,2.7,3.18],[0.05,0.38,0.57,0.68,0.78,1.43],[0.05,0.52,0.7,0.82,1.85,1.98,2.2,2.48,2.82,3.12,3.62,3.95,4.12,4.28,4.68,4.97,5.15,5.5,5.93]],
  dialogue: [['Linh', 'Excuse me. Can I see the menu, please?'], ['Man', 'There’s one here on the table. Would you like some help with it?'], ['Linh', 'Yes, please. What’s the best dish?'], ['Man', 'The fish soup is the most popular dish, but it’s also the spiciest.'], ['Linh', 'Oh. I don’t like very spicy food.'], ['Man', 'Then try the noodles with shrimp. They aren’t as spicy as the soup, and they’re really tasty.'], ['Linh', 'Great! And what’s the nicest dessert?'], ['Man', 'The banana cake. My wife loves it.'], ['Linh', 'Good. I’d like the noodles and the banana cake, please.'], ['Man', 'A very good choice! But you need to tell the waiter.'], ['Linh', 'Oh! Aren’t you the waiter?'], ['Man', 'No, I’m a customer. I have dinner here every day, because I’m the worst cook in Can Tho!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['How often do you eat out?', ['I eat out about … a week, because …', 'Not very often. I usually …']],
    ['What’s the best place to eat in your town?', ['In my opinion, the best place is …, because …', 'It’s … near …']],
    ['What’s the most popular dish there?', ['The most popular dish is …', 'Everybody orders …, but I …']],
    ['Would you like to work as a waiter? Why or why not?', ['Yes, I would, because …', 'No, I wouldn’t. A waiter has to …']],
    ['What’s the spiciest thing that you’ve eaten?', ['It was …, and I …', 'I can’t eat spicy food, so …']],
    ['Who usually pays the bill when you eat with friends?', ['We usually …', 'The oldest person …']],
    ['Which is more important, good food or good service?', ['In my opinion, …, because …', 'The service isn’t as important as …']],
    ['Are there any good vegetarian dishes in your area?', ['Yes, there are. For example, …', 'There are a few, such as …']],
    ['Who is the best cook in your family?', ['My … is the best cook. He / She makes …', 'I’m not as good as …']],
    ['Would you like to have your own restaurant?', ['Yes, I’d like to have …', 'No, because …']]],
  chat: { who: 'Mr Duy, the friendly manager of the River House Restaurant in Can Tho. The customer (the learner) has just sat down. It is a quiet evening. You are very proud of your food, but a few things go wrong in a funny way: the most popular dish has just finished, and the restaurant cat is sleeping on the best table.',
    lesson: 'Would you like …? Would you like to …? I’d like …; superlatives (the best, the spiciest, the most popular); not as … as; and words for eating out: menu, waiter, order, bill, table, starter, main course, dessert, plate, service, tasty, spicy, vegetarian, reservation, invite.',
    first: 'Good evening, and welcome to the River House! I’m Mr Duy, the manager. I’m sorry, but our cat is sleeping on the best table. Would you like to sit by the window? And how many people are you this evening?',
    hints: ['I’d like …, please.', 'What’s the best …?', 'Could I have …?'], words: ['starter', 'spicy', 'dessert', 'the bill'],
    goals: ['a table: how many people, and where', 'a starter', 'a main course, and spicy or not', 'something that the learner cannot or does not eat', 'a drink and a dessert', 'a polite problem with the food or the service', 'the bill', 'the learner asks Mr Duy which dish is the best or the most popular (invite them to ask it)'] },
  react: ['Mmm! That sounds tasty.', 'Really? Is it very spicy?', 'I’d like to go there too!', 'Oh no! What did the waiter say?', 'Would you like to go there with me?'],
  extra: [['mouth-watering', '/ˈmaʊθ ˌwɔːtərɪŋ/', 'B1*', 'The smell from the kitchen is mouth-watering.'], ['Keep the change.', '/ˌkiːp ðə ˈtʃeɪndʒ/', 'B1*', 'Here’s a hundred thousand. Keep the change!'], ['I highly recommend …', '/aɪ ˈhaɪli ˌrekəˈmend/', 'B1*', 'I highly recommend the grilled fish.']],
  model: 'My favourite place to eat is the Green Boat, a small restaurant by the river. It has the best noodles in Can Tho. The dishes are not only cheap but also very tasty. I usually order spring rolls as a starter and grilled fish for my main course. The desserts aren’t as good as the main courses, so I never have one. The service is quick, and everybody is friendly except the cat. It’s such a popular place that you need a reservation at the weekend. Overall, it’s the nicest restaurant in my area. Would you like to go there with me? You can sit next to the cat!'
};
LESSON.sample = ['Would you like to see the menu?', 'Yes, please. What’s the best dish?'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const VOWS = ['/eɪ/, as in plate', '/e/, as in menu'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['menu', 'bill', 'plate', 'table'], ['waiter', 'table', 'dessert', 'menu'], ['bill', 'menu', 'reservation', 'plate'], ['starter', 'main course', 'dessert', 'bill'], ['dessert', 'starter', 'spicy', 'menu'], ['plate', 'table', 'bill', 'waiter'], ['spicy', 'vegetarian', 'service', 'invite'], ['vegetarian', 'spicy', 'waiter', 'bill'], ['reservation', 'service', 'menu', 'starter'], ['main course', 'starter', 'table', 'dessert']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ a reservation', 'make', ['do', 'go', 'look', 'make']], ['a table _ two', 'for', ['for', 'of', 'to', 'with']], ['_ the bill', 'pay', ['invite', 'make', 'pay', 'wear']], ['a plate _ noodles', 'of', ['for', 'from', 'of', 'to']], ['look _ the menu', 'at', ['at', 'by', 'of', 'with']], ['What would you like _ dessert?', 'for', ['as', 'for', 'in', 'to']], ['invite a friend _ dinner', 'to', ['at', 'in', 'of', 'to']], ['I had soup _ a starter.', 'as', ['as', 'at', 'of', 'to']], ['_ the waiter', 'call', ['call', 'do', 'make', 'say']], ['The service is _.', 'quick', ['long', 'quick', 'small', 'tall']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Good evening. How many people are you?” “We’d like _, please. It’s only me and my wife.”', 'a table for two', 'table'], ['“I don’t eat meat or fish.” “No problem. We’ve got _ with mushrooms.”', 'a vegetarian dish', 'vegetarian'], ['“The restaurant is always full on Saturdays.” “Then let’s phone and _.”', 'make a reservation', 'reservation'], ['“This is on me!” “Really? You always _. Thank you!”', 'pay the bill', 'bill'], ['“What would you like _?” “Ice cream, please. I love sweet things.”', 'for dessert', 'dessert'], ['“Why is your face red?” “I’m not used to _. Water, please!”', 'spicy food', 'spicy'], ['“I don’t know what to eat.” “Let’s _. There are some nice pictures in it.”', 'look at the menu', 'menu'], ['“Are you cooking tonight?” “Yes, I want to _.”', 'invite a friend to dinner', 'invite'], ['“We haven’t got a spoon.” “I’ll _. He’s over there.”', 'call the waiter', 'waiter'], ['“Why do you like that café?” “Because _. I get my food in five minutes.”', 'the service is quick', 'service']].map(([q, a, w]) => ({ q, a, o: ['a table for two', 'a vegetarian dish', 'call the waiter', 'for dessert', 'invite a friend to dinner', 'look at the menu', 'make a reservation', 'pay the bill', 'spicy food', 'the service is quick'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Which vowel is in the strong part of the word? Say the word, then choose. After your answer you hear the word.', items: [['plate', 0], ['menu', 1], ['waiter', 0], ['table', 0], ['best', 1], ['reservation', 0], ['lemon', 1], ['tasty', 0], ['help', 1], ['great', 0]].map(([w, k]) => ({ big: w, o: VOWS, a: VOWS[k], after: 'x-' + w, hint: 'Does your mouth move while you say the vowel? Then it is /eɪ/. Does it stay still? Then it is /e/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear? Is the vowel long or short?', items: [['wait', 'wet', 1], ['late', 'let', 0], ['main', 'men', 0], ['paper', 'pepper', 1], ['taste', 'test', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['_ you like a glass of water?', 'Would', ['Are', 'Do', 'Would']], ['Would you like _ at the menu?', 'to look', ['look', 'looking', 'to look']], ['This is the _ dish in the restaurant.', 'cheapest', ['cheaper', 'cheapest', 'most cheap']], ['The fish is the _ thing on the menu.', 'most expensive', ['expensivest', 'more expensive', 'most expensive']], ['Mai is _ cook in our class.', 'the best', ['best', 'the best', 'the better']], ['The tea isn’t as hot _ the soup.', 'as', ['as', 'like', 'than']], ['It’s the busiest café _ Can Tho.', 'in', ['at', 'in', 'of']], ['Friday is the busiest day _ the week.', 'of', ['at', 'in', 'of']], ['I’d _ the chicken, please.', 'like', ['like', 'liking', 'want']], ['That was the _ meal of my life. Everything was cold!', 'worst', ['baddest', 'worse', 'worst']]].map(([q, a, o]) => ({ q, a, o, hint: 'Do you offer something? Do you compare two things, or say what is number one?' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['Would you like drink some tea?', ['Would you like to drink some tea?', 'Would you like some tea?'], 'A small word is missing before the verb.'], ['This is most popular dish.', ['This is the most popular dish.'], 'Which word comes before a superlative?'], ['It’s the most cheap café in town.', ['It’s the cheapest café in town.', 'It’s the cheapest cafe in town.'], 'Cheap is a short adjective.'], ['My soup isn’t as spicy than yours.', ['My soup isn’t as spicy as yours.', 'My soup is not as spicy as yours.'], 'Use the same word two times.'], ['She’s the goodest waiter in the restaurant.', ['She’s the best waiter in the restaurant.', 'She is the best waiter in the restaurant.'], 'Good changes completely.'], ['I would like order now, please.', ['I would like to order now, please.', 'I’d like to order now, please.'], 'What do we put between like and a verb?'], ['Sunday is the busyest day.', ['Sunday is the busiest day.'], 'Look at the letter y.'], ['It’s the biggest restaurant of Can Tho.', ['It’s the biggest restaurant in Can Tho.'], 'Can Tho is a place.'], ['The cake isn’t as sweet the ice cream.', ['The cake isn’t as sweet as the ice cream.', 'The cake is not as sweet as the ice cream.'], 'You need as two times.'], ['This is the more expensive coffee in the world.', ['This is the most expensive coffee in the world.'], 'More is for two things.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Write a new sentence with the same meaning. Use not as … as. Example: The soup is hotter than the tea. → The tea isn’t as hot as the soup.', items: [
    ['The fish is bigger than the shrimp.', 'The shrimp isn’t as big as the fish.'], ['The cake is sweeter than the fruit.', 'The fruit isn’t as sweet as the cake.'], ['The curry is spicier than the soup.', 'The soup isn’t as spicy as the curry.'], ['Our café is quieter than the market.', 'The market isn’t as quiet as our café.'], ['The restaurant is more expensive than the food stall.', 'The food stall isn’t as expensive as the restaurant.'], ['The noodles are tastier than the rice.', 'The rice isn’t as tasty as the noodles.'], ['Saturday is busier than Monday.', 'Monday isn’t as busy as Saturday.'], ['The main course is better than the starter.', 'The starter isn’t as good as the main course.'], ['My brother is hungrier than me.', 'I’m not as hungry as my brother.'], ['The old waiter is friendlier than the young waiter.', 'The young waiter isn’t as friendly as the old waiter.']].map(([big, a]) => ({ big, a: [a, a.replace('isn’t', 'is not').replace('I’m not', 'I am not'), a.replace(' isn’t', '’s not')].concat(/café/.test(a) ? [a.replace('café', 'cafe')] : []).filter((x, i, l) => l.indexOf(x) == i), long: 1, hint: 'Start with the second thing. The adjective loses its -er or more.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Read the information about three restaurants and complete the sentences. Write the superlative of the adjective, with the. Example: The Lotus is _ of the three. (new) → the newest', items: [
    ['The Lotus opened in 2024, the Star in 2015 and the Old Pot in 1985. The Old Pot is _ restaurant of the three. (old)', ['the oldest'], 'Old is a short adjective.'], ['The Lotus has 6 tables, the Star has 20, and the Old Pot has 12. The Star is _ restaurant. (big)', ['the biggest'], 'Double the last letter.'], ['With only 6 tables, the Lotus is _ one. (small)', ['the smallest'], 'Small is a short adjective.'], ['Dinner costs 400,000 dong at the Lotus, 150,000 at the Star and 60,000 at the Old Pot. The Lotus is _ place. (expensive)', ['the most expensive'], 'Expensive is a long adjective.'], ['The Old Pot is _ place. (cheap)', ['the cheapest'], 'Cheap is a short adjective.'],
    ['The food comes in 40 minutes at the Lotus, 10 at the Star and 15 at the Old Pot. The service at the Star is _. (quick)', ['the quickest'], 'Quick is a short adjective.'], ['One soup at the Old Pot has nine chillies in it. It’s _ dish in the city. (spicy)', ['the spiciest'], 'Change the y.'], ['The Lotus has flowers on every table and a garden. It’s _ of the three. (beautiful)', ['the most beautiful'], 'Beautiful is a long adjective.'], ['Every evening 200 people eat at the Old Pot. It’s _ restaurant in the street. (popular)', ['the most popular'], 'Popular has three parts.'], ['Visitors give the Star 3 points, the Lotus 4 and the Old Pot 5. So the Old Pot has _ food! (good)', ['the best'], 'Good changes completely.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A person who does not eat meat needs this kind of food.', 'vegetarian', ['spicy', 'starter', 'tasty', 'vegetarian']], ['The first, small part of a meal.', 'starter', ['dessert', 'main course', 'plate', 'starter']], ['You make this when you phone a restaurant and ask for a table.', 'reservation', ['bill', 'menu', 'reservation', 'service']], ['Ask somebody to come to your house or to a party.', 'invite', ['call', 'invite', 'order', 'pay']], ['The biggest part of a meal.', 'main course', ['dessert', 'main course', 'menu', 'starter']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['menu', 'waiter', 'plate', 'dessert', 'spicy'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['We finished our meal, and Dad paid the _.', 'bill'], ['The _ was terrible. We waited for an hour!', 'service'], ['Are you ready to _? Our soup is very good today.', 'order'], ['Mmm! This fish is really _. Can I have some more?', 'tasty'], ['Would you like a _ next to the window?', 'table']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… the bill', 'invite', ['pay', 'ask for', 'bring', 'invite'], 'bill'], ['a … dish', 'quickly', ['tasty', 'spicy', 'vegetarian', 'quickly'], 'tasty'], ['… the menu', 'eat', ['look at', 'read', 'eat', 'ask for'], 'menu'], ['… a reservation', 'do', ['make', 'have', 'change', 'do'], 'reservation'], ['a plate of …', 'water', ['noodles', 'water', 'rice', 'salad'], 'plate']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Linh in the restaurant. Write one word.', items: [['There’s a menu on the _.', 'table'], ['The most popular dish is the fish _.', 'soup'], ['The fish soup is also the _ dish.', 'spiciest'], ['Linh wants to eat the noodles with _.', 'shrimp', 'shrimps'], ['The noodles aren’t as spicy _ the soup.', 'as'], ['For dessert, Linh would like the _ cake.', 'banana'], ['The man’s _ loves the cake.', 'wife'], ['Linh needs to tell the _.', 'waiter']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Linh loves very spicy food.', 1], ['The noodles are tasty.', 0], ['The man works in the restaurant.', 1], ['The man eats there every evening.', 0], ['The man is a very good cook.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
