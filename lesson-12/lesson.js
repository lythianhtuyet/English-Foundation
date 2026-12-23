// The content of Lesson 12. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l12',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['customer', '/ˈkʌstəmə/', 'A1', 'The baker knows all his regular customers.', 'khách hàng', 'Người thợ làm bánh biết hết khách quen của mình.', 'n'],
    ['price', '/praɪs/', 'A1', 'I like this shop because it has low prices.', 'giá', 'Tôi thích cửa hàng này vì giá thấp.', 'n'],
    ['cheap', '/tʃiːp/', 'A1', 'We ate in a cheap restaurant near the station.', 'rẻ', 'Chúng tôi đã ăn ở một quán ăn rẻ gần nhà ga.', 'adj'],
    ['expensive', '/ɪkˈspensɪv/', 'A1', 'That phone is too expensive for a student.', 'đắt, mắc', 'Cái điện thoại đó quá mắc đối với một sinh viên.', 'adj'],
    ['clothes', '/kləʊðz/', 'A1', 'She wears old clothes in the garden.', 'quần áo', 'Cô ấy mặc quần áo cũ khi làm vườn.', 'n pl'],
    ['change', '/tʃeɪndʒ/', 'A1', 'Here’s your change: five thousand dong.', 'tiền thối', 'Tiền thối của bạn đây: năm nghìn đồng.', 'n'],
    ['pay', '/peɪ/', 'A1', 'Where do I pay for these shoes?', 'trả tiền', 'Tôi trả tiền đôi giày này ở đâu?', 'v'],
    ['size', '/saɪz/', 'A2', 'What size are you, small or medium?', 'kích cỡ', 'Bạn mặc cỡ nào, nhỏ hay vừa?', 'n'],
    ['cash', '/kæʃ/', 'A2', 'You can only pay in cash at this market.', 'tiền mặt', 'Ở chợ này bạn chỉ có thể trả bằng tiền mặt.', 'n'],
    ['try on', '/ˌtraɪ ˈɒn/', 'A2*', 'Can I try on this jacket, please?', 'mặc thử', 'Cho tôi mặc thử cái áo khoác này được không?', 'v'],
    ['shop assistant', '/ˈʃɒp əˌsɪstənt/', 'A2*', 'Ask the shop assistant for a bigger size.', 'nhân viên bán hàng', 'Hãy hỏi nhân viên bán hàng cỡ lớn hơn.', 'n'],
    ['sale', '/seɪl/', 'A2', 'These dresses are in the sale this week.', 'đợt giảm giá', 'Những chiếc đầm này đang được giảm giá tuần này.', 'n'],
    ['receipt', '/rɪˈsiːt/', 'B1', 'Keep the receipt in your bag.', 'biên lai, hóa đơn', 'Hãy giữ biên lai trong túi của bạn.', 'n'],
    ['discount', '/ˈdɪskaʊnt/', 'B1', 'Students get a discount on books.', 'sự giảm giá', 'Sinh viên được giảm giá khi mua sách.', 'n'],
    ['exchange', '/ɪksˈtʃeɪndʒ/', 'B1', 'Can I exchange this shirt for a blue one?', 'đổi', 'Tôi có thể đổi cái áo này lấy cái màu xanh không?', 'v']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'customer': ['a regular customer', 'khách quen'],
    'price': ['low prices', 'giá thấp'],
    'cheap': ['a cheap restaurant', 'một quán ăn rẻ'],
    'expensive': ['too expensive', 'quá mắc'],
    'clothes': ['wear old clothes', 'mặc quần áo cũ'],
    'change': ['Here’s your change', 'Tiền thối của bạn đây'],
    'pay': ['pay for the shoes', 'trả tiền đôi giày'],
    'size': ['What size are you?', 'Bạn mặc cỡ nào?'],
    'cash': ['pay in cash', 'trả bằng tiền mặt'],
    'try on': ['try on a jacket', 'mặc thử áo khoác'],
    'shop assistant': ['ask the shop assistant', 'hỏi nhân viên bán hàng'],
    'sale': ['in the sale', 'đang được giảm giá'],
    'receipt': ['keep the receipt', 'giữ biên lai'],
    'discount': ['get a discount', 'được giảm giá'],
    'exchange': ['exchange a shirt', 'đổi một cái áo'] },
  // Easier words for shopping. They count as words of the lesson too.
  more: [
    ['shirt', '/ʃɜːt/', 'A1', 'He wears a white shirt to work.', 'áo sơ mi', 'Anh ấy mặc áo sơ mi trắng đi làm.', 'n'],
    ['dress', '/dres/', 'A1', 'My sister has got a new red dress.', 'áo đầm', 'Chị tôi có một chiếc đầm đỏ mới.', 'n'],
    ['shoes', '/ʃuːz/', 'A1', 'Take off your shoes at the door.', 'giày', 'Hãy cởi giày ở cửa.', 'n pl'],
    ['hat', '/hæt/', 'A1', 'You need a hat. It’s very sunny.', 'nón, mũ', 'Bạn cần một cái nón. Trời nắng lắm.', 'n'],
    ['jacket', '/ˈdʒækɪt/', 'A2', 'It’s cold in Da Lat, so take a jacket.', 'áo khoác', 'Ở Đà Lạt lạnh, nên hãy mang theo áo khoác.', 'n'],
    ['trousers', '/ˈtraʊzəz/', 'A2', 'These trousers are too long for me.', 'quần dài', 'Cái quần này quá dài đối với tôi.', 'n pl'],
    ['bag', '/bæɡ/', 'A1', 'My keys are in my bag.', 'túi, giỏ', 'Chìa khóa của tôi ở trong túi.', 'n'],
    ['money', '/ˈmʌni/', 'A1', 'I haven’t got any money today.', 'tiền', 'Hôm nay tôi không có tiền.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { cheap: 'cheap(?:er)?', expensive: 'expensive', clothes: 'clothes', change: 'change', pay: '(?:pays?|paid|paying)', cash: 'cash', 'try on': '(?:try|tries|tried|trying) on', 'shop assistant': 'shop assistants?', exchange: 'exchang(?:e|es|ed|ing)', shoes: 'shoes', trousers: 'trousers', money: 'money' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Shirts', 'There are a lot of shirts in this shop.'], ['t2', 'Dresses', 'There are only a few dresses.'], ['t3', 'Hats', 'How many hats are there? There are four.'], ['t4', 'Shoes', 'There aren’t many shoes in the sale.'], ['t5', 'Jacket', 'How much is the jacket? It’s nine hundred thousand dong.'], ['t6', 'Customer', 'The customer is trying on a hat.'], ['t7', 'Shop assistant', 'The shop assistant hasn’t got much time.'], ['t8', 'Cash', 'There’s a little cash next to the computer.']],
  pairs: [['price', 'prize'], ['size', 'sigh'], ['place', 'play'], ['cash', 'catch'], ['shoe', 'shoes']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/s/', w: 'price', pose: 'near', air: 'mouth', voice: 0, v: 'QtH3vRXmvvo', how: ['Put your tongue near the ridge behind your top teeth. Do not touch it.', 'Let the air go out: ssss.', 'Finish the word with this sound: price. Do not say “pry”.'] },
    { s: '/z/', w: 'size', pose: 'near', air: 'mouth', voice: 1, v: 'o1ZvmX80t7Q', how: ['Make the sound /s/.', 'Now use your voice. Your throat moves: zzzz.', 'Make the vowel a little longer before it: siiize.'] },
    { s: '/ʃ/', w: 'cash', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Make your lips round.', 'Pull your tongue back a little and let the air go out: shhh.', 'Keep the air going. Do not stop it, or cash is catch.'] },
    { s: '/dʒ/', w: 'change', pose: 'backstop', then: 'back', air: 'mouth', voice: 1, stop: 1, v: '0IeQmGdo7gQ', how: ['Put your tongue behind your top teeth and stop the air.', 'Open slowly and use your voice.', 'Keep this sound at the end of change. Do not say “chain”.'] },
    { s: '/ðz/', w: 'clothes', pose: 'teeth', then: 'near', air: 'mouth', voice: 1, how: ['Put the tip of your tongue between your teeth for /ð/ and use your voice.', 'Pull your tongue back quickly for /z/.', 'Many people say only /z/ here: close. That is fine too. Never say “clo-thes” in two parts.'] }],
  aloud: ['How much is this jacket?', 'I pay in cash.', 'These shoes are the wrong size.', 'There are a few shirts in the sale.', 'The price of the dress is too high.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Much, many, a lot of, a little, a few', lead: 'In Lesson 11 you used <b>some</b> and <b>any</b>. Now say more about the number. With words that you can count, use <b>many</b> and <b>a few</b>. With uncountable words, such as money, cash and time, use <b>much</b> and <b>a little</b>. <b>A lot of</b> goes with both.',
    // [form, when, example, clip]
    own: [['many + -s', 'a big number, in negative sentences and questions', 'There aren’t {many} customers today.', 8], ['much + uncountable', 'a big amount, in negative sentences and questions', 'I haven’t got {much} cash.', 9], ['a lot of', 'a big number or amount, in every kind of sentence', 'There are {a lot of} shops in my street.', 10], ['a few + -s', 'a small number: three or four', 'I need {a few} shirts for work.', 11], ['a little + uncountable', 'a small amount', 'I’ve got {a little} money.', 12], ['only a few, only a little', 'small, and we want more', 'There are {only a few} dresses in the sale.', 13]],
    names: [['How much is …?', 'the price of one thing', '[How much is] this jacket?', 14], ['How much are …?', 'the price of two things, or of shoes, trousers and clothes', '[How much are] these shoes?', 15], ['How much + uncountable', 'money, cash, time, water', '[How much money] have you got?', 20], ['How many + -s', 'things and people that you can count', '[How many customers] are there?', 21], ['Not much. Not many.', 'short answers; you can also say: a lot, a few, a little', 'How many bags have you got? [Not many].', 22], ['too much, too many', 'more than is good', 'You buy [too many] clothes.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive', '… + {a lot of / a few / a little} + noun', 'We’ve got {a lot of} regular customers.', 'g-5'],
      ['Negative', '… [n’t / not] + {much / many} + noun', 'There [aren’t] {many} shoes in the sale.', 'g-7'],
      ['Question', '[How] {much / many} + noun + verb?', '[How] {many} shirts do you need?', 'g-6'],
      ['Price', '[How] {much} + is / are + thing?', '[How] {much} are these trousers?', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Ask about a price', 'daniel', '[How] {much} is this blue shirt?', 'g-1', 'Use are for shoes, trousers and clothes: How much are these shoes?'],
      ['Ask about a number', 'linh', '[How] {many} bags have you got?', 'g-2', 'The noun after how many always has -s, or a special plural: people, children.'],
      ['Say that it is not enough', 'minho', 'I haven’t got {much} time.', 'g-3', 'Not much is softer than no: I’ve got no time.'],
      ['Say that it is a big number', 'trang', 'There are {a lot of} people at the night market.', 'g-4', 'In positive sentences, a lot of is more natural than much or many.'],
      ['Say that it is a small number', 'emma', 'I want to try on {a few} dresses.', 'g-17', 'A few is positive: three or four, and that is good.'],
      ['Ask for a small amount', 'nam', 'Can I have {a little} help, please?', 'g-18', 'Help is uncountable in English.']],
    notes: [
      ['Money or dong?', 'You cannot count money, but you can count dong, dollars and notes: how <b>much</b> money, how <b>many</b> dollars'],
      ['a lot or a lot of?', '<b>a lot of</b> before a noun: a lot of shoes · <b>a lot</b> at the end: I shop a lot.'],
      ['clothes', 'Clothes is always plural: <b>a lot of</b> clothes, <b>too many</b> clothes · for one thing, say its name: a shirt, a dress (not “a clothes”)']],
    // [wrong, right, why]
    careful: [
      ['How many money have you got?', 'How much money have you got?', 'Money is uncountable, so use much.'],
      ['How much shirts do you need?', 'How many shirts do you need?', 'You can count shirts, so use many.'],
      ['How much is these shoes?', 'How much are these shoes?', 'Shoes is plural. Look at the word after how much is or how much are.'],
      ['I’ve got a few money.', 'I’ve got a little money.', 'A few needs a noun with -s. Money has no plural.'],
      ['There are a lot shops here.', 'There are a lot of shops here.', 'Do not forget of before a noun.'],
      ['I haven’t got many cash.', 'I haven’t got much cash.', 'Cash is uncountable, like money.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    many: ['many + -s', 'not <b>many</b> shops · <b>how many</b> shirts'],
    much: ['much + uncountable', 'not <b>much</b> money · <b>how much</b> time'],
    lot: ['a lot of', '<b>a lot of</b> shoes, <b>a lot of</b> money: it goes with both'],
    few: ['a few + -s', '<b>a few</b> customers, <b>a few</b> bags'],
    little: ['a little + uncountable', '<b>a little</b> cash, <b>a little</b> water'],
    price: ['Ask about a price', 'How much <b>is</b> this dress? · How much <b>are</b> these trousers?'],
    too: ['too much, too many', '<b>too much</b> salt · <b>too many</b> clothes'] },
  items: [
    { t: 'pick', q: 'There aren’t _ customers this morning.', o: ['much', 'many', 'a little'], a: 'many', p: 'many' },
    { t: 'pick', q: 'How _ shirts have you got?', o: ['much', 'lot', 'many'], a: 'many', p: 'many' },
    { t: 'pick', q: 'I haven’t got _ time today.', o: ['much', 'many', 'a few'], a: 'much', p: 'much' },
    { t: 'pick', q: 'How _ money do you need?', o: ['many', 'much', 'few'], a: 'much', p: 'much' },
    { t: 'pick', q: 'She hasn’t got _ cash.', o: ['much', 'many', 'a lot'], a: 'much', p: 'much' },
    { t: 'pick', q: 'He’s got a lot _ shoes.', o: ['for', 'with', 'of'], a: 'of', p: 'lot' },
    { t: 'pick', q: 'There are _ people at the market.', o: ['a lot of', 'a lot', 'much'], a: 'a lot of', p: 'lot' },
    { t: 'pick', q: 'I need _ things from the shop: a pen, a bag and a hat.', o: ['a little', 'much', 'a few'], a: 'a few', p: 'few' },
    { t: 'pick', q: 'There are only _ dresses in my size.', o: ['a few', 'a little', 'much'], a: 'a few', p: 'few' },
    { t: 'pick', q: 'Can I have _ water, please?', o: ['a few', 'a little', 'many'], a: 'a little', p: 'little' },
    { t: 'pick', q: 'We’ve got _ time before the bus. Let’s look at the hats.', o: ['many', 'a few', 'a little'], a: 'a little', p: 'little' },
    { t: 'pick', q: 'How much _ this jacket?', o: ['are', 'is', 'have'], a: 'is', p: 'price' },
    { t: 'pick', q: 'How much _ those trousers?', o: ['is', 'do', 'are'], a: 'are', p: 'price' },
    { t: 'pick', q: 'There’s too _ salt in this soup.', o: ['much', 'many', 'lot'], a: 'much', p: 'too' },
    { t: 'pick', q: 'You’ve got too _ bags. Leave one at home.', o: ['much', 'many', 'few'], a: 'many', p: 'too' },
    { t: 'judge', q: 'How many customers are there?', p: 'many' },
    { t: 'judge', q: 'How many money have you got?', fix: 'How much money have you got?', p: 'much' },
    { t: 'judge', q: 'There are a lot shirts in the sale.', fix: 'There are a lot of shirts in the sale.', p: 'lot' },
    { t: 'judge', q: 'How much are these shoes?', p: 'price' },
    { t: 'judge', q: 'I’ve got a few cash.', fix: 'I’ve got a little cash.', p: 'little' },
    { t: 'judge', q: 'She tries on a few hats.', p: 'few' },
    { t: 'judge', q: 'There aren’t much bags here.', fix: 'There aren’t many bags here.', p: 'many' },
    { t: 'judge', q: 'How much is these trousers?', fix: 'How much are these trousers?', p: 'price' },
    { t: 'judge', q: 'He hasn’t got much money.', p: 'much' },
    { t: 'judge', q: 'I need a little shirts for school.', fix: 'I need a few shirts for school.', p: 'few' },
    { t: 'judge', q: 'My brother buys too many shoes.', p: 'too' },
    { t: 'order', a: 'How|much|is|the|red|dress|?', p: 'price' },
    { t: 'order', a: 'How|many|shirts|do|you|need|?', p: 'many' },
    { t: 'order', a: 'I|haven’t|got|much|cash|today|.', p: 'much' },
    { t: 'order', a: 'There|are|a|lot|of|cheap|shops|here|.', p: 'lot' },
    { t: 'order', a: 'She|wants|to|try|on|a|few|jackets|.', p: 'few' },
    { t: 'order', a: 'He|has|got|a|little|money|in|his|bag|.', p: 'little' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['How', 'h:HH aʊ:AW|AA|AO|OW'], ['much', 'ˈm:M ʌ:AH|AA|AO tʃ:CH|T|SH'], ['is', 'ɪ:IH|IY|AH z:Z'], ['this', 'ð:DH? ɪ:IH|IY|AH s:S'], ['jacket?', 'ˈdʒ:JH|CH æ:AE|EH|AH|AA k:K ɪ:IH|IY|AH|EH t:T|D?']],
    [['I', 'aɪ:AY|AA|AH'], ['pay', 'ˈp:P eɪ:EY|EH|IY'], ['in', 'ɪ:IH|IY|AH n:N'], ['cash.', 'ˈk:K æ:AE|EH|AH|AA ʃ:SH']],
    [['These', 'ð:DH? iː:IY|IH z:Z|S'], ['shoes', 'ˈʃ:SH uː:UW|UH|OW z:Z|S'], ['are', 'ɑː:AA|ER|AH|AO r:R?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['wrong', 'ˈr:R ɒ:AO|AA|AH|OW ŋ:NG|N'], ['size.', 'ˈs:S aɪ:AY|AA|AH z:Z|S']],
    [['There', 'ð:DH|D? eə:EH|EY|AE|IH|ER|AH r:R?'], ['are', 'ɑː:AA|ER|AH|AO? r:R?'], ['a', 'ə:AH|IH|EH|EY?'], ['few', 'ˈf:F j:Y? uː:UW|UH|OW'], ['shirts', 'ˈʃ:SH ɜː:ER|AH|UH|AO t:T|D? s:S|Z'], ['in', 'ɪ:IH|IY|AH n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['sale.', 'ˈs:S eɪ:EY|EH|IY l:L']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['price', 'ˈp:P r:R aɪ:AY|AA|AH s:S'], ['of', 'ə:AH|AA|AO|IH? v:V|F?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['dress', 'ˈd:D|JH r:R e:EH|AE|AH s:S'], ['is', 'ɪ:IH|IY|AH z:Z'], ['too', 't:T uː:UW|UH|OW'], ['high.', 'ˈh:HH aɪ:AY|AA|AH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['pair', '/peə/', 'two things that go together: a pair of shoes'], ['joke', '/dʒəʊk/', 'something that you say to make people laugh'], ['left', '/left/', 'the opposite of right'], ['get married', '/ˌɡet ˈmærid/', 'become husband and wife']],
  dialogue: [['Huy', 'Good morning, Star Shoes. This is Huy. How can I help you?'], ['Emma', 'Hello. I bought a pair of black shoes in your sale yesterday, and I’d like to exchange them, please.'], ['Huy', 'No problem. Have you got the receipt?'], ['Emma', 'Yes, it’s here in the box. I paid in cash.'], ['Huy', 'Great. So, what’s the matter? Are they too small? A lot of customers buy the wrong size in a sale.'], ['Emma', 'No, the size is fine. I tried on one shoe in the shop, and it was perfect.'], ['Huy', 'Only one shoe?'], ['Emma', 'Yes. There were a lot of people, and I didn’t have much time. At home I opened the box, and there were two left shoes in it!'], ['Huy', 'Two left shoes? Oh dear. Wait a minute. Are they size forty-one?'], ['Emma', 'Yes, they are. How do you know that?'], ['Huy', 'There’s a man here in the shop. He came in ten minutes ago, and he’s got two right shoes. I thought it was a joke!'], ['Emma', 'That’s wonderful! So he’s got my shoe, and I’ve got his. Can he wait a little? I’m free this evening.'], ['Huy', 'I’m sorry, but he hasn’t got much time. He’s looking at the clock, and his face is very red.'], ['Emma', 'Why? How much time has he got?'], ['Huy', 'About forty minutes. He’s getting married at eleven o’clock!'], ['Emma', 'Oh no! OK, tell him not to worry. I’m on my motorbike now!']],
  times: [[0.05,0.25,0.78,1.18,1.72,1.92,2.1,2.8,3.0,3.12,3.28,3.58,3.68],[0.05,1.02,1.15,1.35,1.45,1.72,1.82,2.15,2.48,2.55,2.78,3.08,3.7,3.82,4.0,4.18,4.32,4.82,5.05,5.43],[0.05,0.35,1.12,1.25,1.38,1.62,1.72,2.22],[0.05,0.45,0.62,0.85,0.92,1.05,1.6,1.75,2.0,2.17,2.56],[0.05,0.9,1.18,1.4,1.5,2.22,2.35,2.58,2.88,3.8,3.9,4.08,4.22,4.8,5.0,5.15,5.55,6.05,6.15,6.32,6.66],[0.05,0.38,0.52,0.92,1.1,1.82,1.98,2.28,2.45,2.72,2.92,3.01,3.18,3.5,3.6,3.68,3.88,4.45],[0.05,0.4,0.75,0.98],[0.05,0.52,0.65,0.8,0.88,1.05,1.15,1.62,1.75,1.9,2.17,2.4,2.68,3.55,3.68,4.1,4.25,4.6,4.7,5.12,5.22,5.32,5.5,5.72,6.0,6.32,6.48,6.6],[0.05,0.22,0.52,1.32,1.55,2.15,2.4,2.48,3.12,3.2,3.45,3.98,4.51],[0.05,0.4,0.65,0.95,1.1,1.23,1.32,1.55,1.85],[0.04,0.24,0.34,0.74,1.07,1.16,1.37,2.17,2.29,2.57,2.77,3.02,3.34,3.64,3.74,3.89,4.12,4.34,4.69,5.57,5.72,5.92,6.02,6.14,6.32,6.74],[0.05,0.35,0.95,1.08,1.27,1.45,1.7,1.98,2.1,2.3,2.55,3.28,3.42,3.55,3.78,3.85,4.25,4.47,4.7,4.92,5.29],[0.05,0.32,0.95,1.08,1.18,1.45,1.7,1.98,2.82,3.02,3.32,3.4,3.55,3.95,4.05,4.25,4.62,4.8,5.18,5.45],[0.05,0.4,0.62,0.9,1.18,1.3,1.42,1.77],[0.05,0.48,0.85,1.6,1.75,2.08,2.5,2.62,3.08,3.53],[0.05,0.25,0.7,1.2,1.4,1.52,1.72,1.85,2.42,2.58,2.68,2.88,3.45,3.75]],
  items: [
    { q: 'Why does Emma call the shop?', o: ['She wants to know the price of some shoes.', 'She wants to change her shoes for another pair.', 'She has lost her receipt.', 'She is looking for a job.'], a: 1, why: '“I’d like to exchange them, please.”' },
    { q: 'Why didn’t Emma see the problem in the shop?', o: ['She put on only one of the shoes.', 'The shop assistant was not polite.', 'The shop was dark.', 'The box was empty.'], a: 0, why: '“I tried on one shoe in the shop.” There were a lot of people, and she didn’t have much time.' },
    { q: 'How does Huy know the size of Emma’s shoes?', o: ['He remembers Emma from yesterday.', 'It is on the receipt.', 'All the shoes in the sale are size forty-one.', 'Another customer has got the other two shoes.'], a: 3, why: '“He’s got two right shoes.” The two pairs were mixed.' },
    { q: 'Why can’t the man wait until the evening?', o: ['The shop closes at eleven.', 'He is going to the hospital.', 'It is his wedding day.', 'He lives far from the shop.'], a: 2, why: '“He’s getting married at eleven o’clock!”' },
    { q: 'About what time is it now?', o: ['Twenty past ten', 'Eleven o’clock', 'Twenty to twelve', 'Six in the evening'], a: 0, why: 'He is getting married at eleven, and he has got about forty minutes.' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.65,1.27,1.42,1.6,1.9,2.0,2.22,2.55,2.92,3.38],[0.05,0.22,0.7,0.95,1.35,1.52,1.68],[0.05,0.6,0.78,1.48,1.72,1.95,2.62,2.85,3.15,3.3,3.39],[0.05,0.18,0.32,0.6,0.85,1.55,1.68,1.9,2.02,2.48,2.68,2.8],[0.05,0.2,0.35,0.44,0.65,1.02],[0.05,0.35,0.45,0.62,0.7,0.92,1.3,1.4,1.49,1.68,2.08,2.2,2.33,2.62,2.88,3.12,3.4,3.96],[0.05,0.15,0.4,0.6,0.9,1.42,1.75,1.85,2.05,2.92,3.1,3.28,3.62,4.0,4.56],[0.05,0.22,0.5,0.92,1.1,1.25,1.42,1.78,1.93],[0.05,0.12,0.25,0.45,0.75,1.25,1.52,1.6,1.72,2.02],[0.05,0.25,0.65,0.82,1.05,1.3,1.63],[0.05,0.82,1.02,1.32,1.65,1.82,1.92],[0.05,0.18,0.68,0.75,0.88,1.18,1.68,2.17,2.38,2.75,2.85,2.95,3.55,3.65,3.78,4.03,4.1,4.42,5.09]],
  dialogue: [['Daniel', 'Excuse me. Can I try on this blue shirt, please?'], ['Assistant', 'Of course. What size are you?'], ['Daniel', 'Medium, I think. Oh, it’s perfect! How much is it?'], ['Assistant', 'Let me look. That’s strange. There isn’t a price on it.'], ['Daniel', 'Is it in the sale?'], ['Assistant', 'Well, a lot of our shirts are in the sale, but we haven’t got many blue ones.'], ['Daniel', 'I haven’t got much cash, only a few notes. Is two hundred thousand OK?'], ['Assistant', 'I’m not sure. Where did you find it?'], ['Daniel', 'It was on that chair, next to the mirror.'], ['Assistant', 'Oh no! That isn’t our shirt.'], ['Daniel', 'Really? So whose shirt is it?'], ['Assistant', 'It belongs to the man behind you. He’s trying on a jacket, and he looks a little cold!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Do you like shopping? Why or why not?', ['Yes, I love it, because …', 'Not really. The shops are …']],
    ['Where do you usually buy your clothes?', ['I usually buy them at …, because …', 'I buy a lot of clothes …']],
    ['How many pairs of shoes have you got?', ['I’ve only got …', 'I’ve got a lot of shoes, such as …']],
    ['How much money do you spend on clothes in a month?', ['Not much. I spend about …', 'I spend a lot, especially …']],
    ['Do you try on clothes before you buy them?', ['Yes, always, because …', 'I don’t, because I buy clothes …']],
    ['Do you ask for a discount at the market? What do you say?', ['Yes, I say, “…”', 'No, I don’t, because …']],
    ['Is there a shop that you really like? Tell me about it.', ['There’s a … near …', 'It’s got a lot of …, and the prices are …']],
    ['Do you prefer to pay in cash or by phone? Why?', ['I prefer to pay …, because …', 'Cash is …, but …']],
    ['What do you do when something is the wrong size?', ['I go back to the shop and …', 'I give it to …']],
    ['Is it better to shop at a market or on the internet?', ['In my opinion, … is better, because …', 'The internet is …, but you can’t …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who lives in Can Tho. On Saturday you are going to a Vietnamese wedding for the first time. You have nothing nice to wear, you haven’t got much money, and you hate big shops. Your last dress was too small, and now your neighbour’s cat sleeps on it.',
    lesson: 'much, many, a lot of, a little, a few; How much is …? How much are …? How many …?; and words for shopping: customer, price, cheap, expensive, clothes, change, pay, size, cash, try on, shop assistant, sale, receipt, discount, exchange.',
    first: 'Hi! It’s Emma. I’m going to a wedding on Saturday, and I’ve got nothing to wear! I need a dress and some shoes, but I haven’t got much money. Where can I go shopping in your town?',
    hints: ['There are a lot of … near …', 'The prices are …, and you can …', 'You need about … dong.'], words: ['size', 'discount', 'expensive', 'try on'],
    goals: ['a shop or a market for Emma', 'what the prices are like there', 'how much money she needs', 'a colour or kind of clothes for a wedding', 'how to get a discount', 'what to do if the size is wrong', 'where the learner buys clothes', 'the learner asks Emma a question about the wedding or her clothes (invite them to ask it)'] },
  react: ['Really? That’s so cheap!', 'Oh no! That’s too expensive for me.', 'What size are you?', 'Did you get a discount?', 'Me too! I’ve got too many clothes.'],
  extra: [['It’s a bargain!', '/ɪts ə ˈbɑːɡɪn/', 'B1*', 'Only fifty thousand for this bag? It’s a bargain!'], ['be worth', '/bi ˈwɜːθ/', 'B1*', 'The shoes are expensive, but they’re worth it.'], ['spend money on', '/spend ˈmʌni ɒn/', 'A2*', 'I don’t spend much money on clothes.']],
  model: 'I’m a slow shopper, and I haven’t got much money. I usually buy my clothes at the market near my house. There are a lot of small shops there, and I’m a regular customer. The prices are so low that my friends come from other towns. Unfortunately, there are only a few things in my size. Some dresses are too long to wear, and the shoes are too big. I never exchange them. Instead, my aunt makes them smaller for me. I always try on five or six things, and I keep the receipt. My brother is different. He pays in two minutes, and then he waits for me outside with an ice cream.'
};
LESSON.sample = ['How much is this hat?', 'It’s only fifty thousand dong.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/s/, as in price', '/z/, as in size', '/ʃ/, as in cash'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['receipt', 'cash', 'size', 'sale'], ['customer', 'shop assistant', 'price', 'clothes'], ['cash', 'receipt', 'discount', 'size'], ['expensive', 'cheap', 'pay', 'sale'], ['try on', 'exchange', 'pay', 'sale'], ['size', 'price', 'change', 'customer'], ['exchange', 'try on', 'pay', 'discount'], ['clothes', 'cash', 'receipt', 'customer'], ['sale', 'size', 'change', 'expensive'], ['shop assistant', 'customer', 'discount', 'clothes']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['pay _ cash', 'in', ['at', 'for', 'in', 'on']], ['_ a discount', 'get', ['do', 'get', 'pay', 'wear']], ['a _ customer', 'regular', ['cheap', 'low', 'medium', 'regular']], ['pay _ the shoes', 'for', ['for', 'in', 'of', 'on']], ['_ the receipt', 'keep', ['keep', 'pay', 'try on', 'wear']], ['_ prices', 'low', ['low', 'regular', 'short', 'small']], ['these dresses are _ the sale', 'in', ['at', 'for', 'in', 'of']], ['_ old clothes', 'wear', ['keep on', 'pay', 'put', 'wear']], ['What _ are you? Medium.', 'size', ['change', 'price', 'sale', 'size']], ['exchange a shirt _ a blue one', 'for', ['by', 'for', 'of', 'to']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“That’s fifty thousand, please.” “Here’s a hundred.” “Thank you. _: fifty thousand.”', 'Here’s your change', 'change'], ['“I love this phone!” “Look at the price! It’s _ for us.”', 'too expensive', 'expensive'], ['“Is it a good fit?” “I don’t know. I want to _ first.”', 'try on a jacket', 'try on'], ['“How does the woman in the café know your name?” “I’m _. I go there every day.”', 'a regular customer', 'customer'], ['“Where can I find a bigger size?” “I don’t know. Let’s _.”', 'ask the shop assistant', 'shop assistant'], ['“This phone isn’t working after two days!” “Did you _? Take it back to the shop.”', 'keep the receipt', 'receipt'], ['“Can I use my phone to pay?” “Sorry, you can only _.”', 'pay in cash', 'cash'], ['“Why are these shoes so cheap today?” “They’re _. It finishes on Sunday.”', 'in the sale', 'sale'], ['“_” “Small. Sometimes medium.”', 'What size are you?', 'size'], ['“Do students pay the same price?” “No, they _. It’s ten per cent.”', 'get a discount', 'discount']].map(([q, a, w]) => ({ q, a, o: ['a regular customer', 'ask the shop assistant', 'get a discount', 'Here’s your change', 'in the sale', 'keep the receipt', 'pay in cash', 'too expensive', 'try on a jacket', 'What size are you?'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'What is the last sound of the word? Say the word, then choose. After your answer you hear the word.', items: [['price', 0], ['size', 1], ['cash', 2], ['shoes', 1], ['dress', 0], ['English', 2], ['trousers', 1], ['clothes', 1], ['fresh', 2], ['nice', 0]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], after: 'x-' + w, hint: 'Put your hand on your throat. Does it move? Then it is /z/. No? Are your lips round (/ʃ/) or not (/s/)?' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear? Listen to the end of the word.', items: [['price', 'prize', 0], ['size', 'sigh', 0], ['place', 'play', 1], ['cash', 'catch', 0], ['shoe', 'shoes', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['How _ is this bag?', 'much', ['many', 'much', 'few']], ['There aren’t _ shops in my village.', 'many', ['many', 'much', 'a little']], ['I’ve got _ money, so I can buy a drink.', 'a little', ['a few', 'a little', 'many']], ['How much _ those shoes?', 'are', ['are', 'do', 'is']], ['There are a lot _ customers today.', 'of', ['for', 'of', 'with']], ['We need _ shirts for the school play.', 'a few', ['a few', 'a little', 'much']], ['He hasn’t got _ time, so he shops on his phone.', 'much', ['many', 'a few', 'much']], ['How _ people work in this shop?', 'many', ['many', 'much', 'a lot']], ['My sister buys too _ clothes.', 'many', ['many', 'much', 'little']], ['“How much cash have you got?” “Not _.”', 'much', ['a few', 'many', 'much']]].map(([q, a, o]) => ({ q, a, o, hint: 'Look at the noun. Can you count it? Has it got -s?' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['How many money do you need?', ['How much money do you need?'], 'Money is uncountable.'], ['How much is these trousers?', ['How much are these trousers?'], 'Trousers is plural.'], ['There are a lot people in the shop.', ['There are a lot of people in the shop.'], 'A small word is missing before people.'], ['I haven’t got many cash.', ['I haven’t got much cash.', 'I have not got much cash.', 'I haven’t got a lot of cash.'], 'Cash is uncountable, like money.'], ['She has a little friends in Can Tho.', ['She has a few friends in Can Tho.'], 'Friends has -s.'], ['How many shirt have you got?', ['How many shirts have you got?'], 'Look at the noun after how many.'], ['There aren’t much shoes in my size.', ['There aren’t many shoes in my size.', 'There are not many shoes in my size.'], 'You can count shoes.'], ['Can I have a few water, please?', ['Can I have a little water, please?', 'Can I have some water, please?'], 'You cannot count water.'], ['You spend too many money.', ['You spend too much money.'], 'Is it too much or too many?'], ['Where can I try this hat?', ['Where can I try on this hat?', 'Where can I try this hat on?'], 'The verb for clothes has two words.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Read the answer. Write the question for the words in CAPITALS. Start with How much or How many. Example: The hat is FIFTY THOUSAND DONG. → How much is the hat?', items: [
    ['The bag is NINETY THOUSAND DONG.', ['How much is the bag?']], ['The shoes are FOUR HUNDRED THOUSAND DONG.', ['How much are the shoes?']], ['There are TWELVE customers.', ['How many customers are there?']], ['He’s got TWO jackets.', ['How many jackets has he got?', 'How many jackets does he have?']], ['She needs A LITTLE money.', ['How much money does she need?']], ['There are THREE shop assistants.', ['How many shop assistants are there?']], ['The dress is SIX HUNDRED THOUSAND DONG.', ['How much is the dress?']], ['They’ve got A LOT OF time.', ['How much time have they got?', 'How much time do they have?']], ['He buys FOUR shirts every year.', ['How many shirts does he buy every year?', 'How many shirts does he buy?']], ['The trousers are TWO HUNDRED THOUSAND DONG.', ['How much are the trousers?']]].map(([big, a]) => ({ big, a, long: 1, hint: 'Is it a price, something you can count, or something uncountable? Then look at the verb.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Complete the text about Kim’s shop. Write one word or two words: much, many, a lot of, a few, a little, is or are. Sometimes two answers are correct.', items: [
    ['Kim has a small clothes shop. There aren’t _ shops in her street, only two.', ['many', 'a lot of'], 'Negative, and shops has -s.'], ['On Mondays she’s bored, because she doesn’t have _ work.', ['much', 'a lot of'], 'Negative, and work is uncountable.'], ['But at the weekend she’s busy. She has _ customers, about eighty.', ['a lot of', 'lots of'], 'Positive, and eighty is a big number.'], ['Some people only come to talk. “How _ time have they got?” she thinks.', ['much'], 'Time is uncountable.'], ['Today a tall man wants some shoes. “How much _ these?” he asks.', ['are'], 'Shoes is plural.'],
    ['“Four hundred thousand. How _ pairs do you want?”', ['many'], 'Pairs has -s.'], ['“Only one! I’ve only got two feet, and I haven’t got _ money.”', ['much', 'a lot of'], 'Negative and uncountable.'], ['Kim smiles and gives him _ discount, five per cent.', ['a little', 'a small'], 'A small amount.'], ['After that she drinks _ tea and closes the shop.', ['a little', 'some'], 'Tea is uncountable.'], ['She counts the money. There are only _ notes, but she’s happy.', ['a few'], 'Notes has -s, and the number is small.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['This piece of paper shows what you bought and how much you paid.', 'receipt', ['cash', 'price', 'receipt', 'sale']], ['A person who works in a shop and helps people.', 'shop assistant', ['customer', 'discount', 'receipt', 'shop assistant']], ['You pay less than the normal price.', 'discount', ['change', 'discount', 'exchange', 'size']], ['Give something back to the shop and get another one.', 'exchange', ['change', 'exchange', 'pay', 'try on']], ['Put on clothes in a shop to see if they are right for you.', 'try on', ['exchange', 'pay', 'sale', 'try on']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['customer', 'price', 'clothes', 'size', 'expensive'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I gave her a hundred thousand, and she gave me twenty thousand _.', 'change'], ['Everything is half price in the summer _.', 'sale'], ['This T-shirt is very _. It’s only thirty thousand dong.', 'cheap'], ['My grandmother doesn’t use a bank. She keeps all her _ in a box.', 'cash'], ['Can I _ for this with my phone?', 'pay']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['pay …', 'on cash', ['in cash', 'for the bag', 'on cash', 'the price'], 'pay'], ['… a shirt', 'pay', ['try on', 'exchange', 'wear', 'pay'], 'try on'], ['a … price', 'cheap customer', ['low', 'high', 'cheap customer', 'good'], 'price'], ['… the receipt', 'wear', ['keep', 'lose', 'wear', 'show'], 'receipt'], ['a regular …', 'size', ['customer', 'visitor', 'size', 'reader'], 'customer']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Daniel and the shop assistant. Write one word.', items: [['Daniel wants to try on a _ shirt.', 'blue'], ['He thinks that his size is _.', 'medium'], ['There isn’t a _ on the shirt.', 'price'], ['A lot of the shirts are in the _.', 'sale'], ['Daniel hasn’t got much _.', 'cash'], ['He wants to pay two hundred _ dong.', 'thousand'], ['He found the shirt on a _.', 'chair'], ['The other man is trying on a _.', 'jacket']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['The shirt is too small for Daniel.', 1], ['The shop hasn’t got many blue shirts.', 0], ['Daniel found the shirt near the mirror.', 0], ['The shirt belongs to the shop assistant.', 1], ['The other man isn’t wearing a shirt now.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
