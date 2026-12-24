// The content of Lesson 16. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l16',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['holiday', '/ˈhɒlədeɪ/', 'A1', 'We go on holiday every summer.', 'kỳ nghỉ', 'Chúng tôi đi nghỉ mỗi mùa hè.', 'n'],
    ['hotel', '/həʊˈtel/', 'A1', 'They stayed at a hotel near the river.', 'khách sạn', 'Họ đã ở một khách sạn gần sông.', 'n'],
    ['beach', '/biːtʃ/', 'A1', 'The children played on the beach all day.', 'bãi biển', 'Bọn trẻ đã chơi trên bãi biển cả ngày.', 'n'],
    ['map', '/mæp/', 'A1', 'Let’s look at the map before we go.', 'bản đồ', 'Chúng ta xem bản đồ trước khi đi nhé.', 'n'],
    ['boat', '/bəʊt/', 'A1', 'You can only get to the island by boat.', 'thuyền', 'Bạn chỉ có thể đến hòn đảo bằng thuyền.', 'n'],
    ['tourist', '/ˈtʊərɪst/', 'A1', 'A group of tourists visited the floating market.', 'khách du lịch', 'Một nhóm khách du lịch đã tham quan chợ nổi.', 'n'],
    ['passport', '/ˈpɑːspɔːt/', 'A1', 'Please show your passport at the desk.', 'hộ chiếu', 'Vui lòng xuất trình hộ chiếu ở quầy.', 'n'],
    ['flight', '/flaɪt/', 'A1', 'I found a cheap flight to Da Nang.', 'chuyến bay', 'Tôi đã tìm được một chuyến bay giá rẻ đi Đà Nẵng.', 'n'],
    ['book', '/bʊk/', 'A1', 'Did you book a room for Saturday?', 'đặt trước', 'Bạn đã đặt phòng cho thứ Bảy chưa?', 'v'],
    ['suitcase', '/ˈsuːtkeɪs/', 'A2*', 'I always pack my suitcase the night before.', 'va li', 'Tôi luôn xếp va li vào tối hôm trước.', 'n'],
    ['luggage', '/ˈlʌɡɪdʒ/', 'A2*', 'A kind man carried our luggage upstairs.', 'hành lý', 'Một người đàn ông tốt bụng đã mang hành lý của chúng tôi lên lầu.', 'n'],
    ['sightseeing', '/ˈsaɪtsiːɪŋ/', 'A2*', 'On Sunday we went sightseeing in Hue.', 'việc tham quan', 'Hôm Chủ nhật chúng tôi đã đi tham quan ở Huế.', 'n'],
    ['coast', '/kəʊst/', 'A2', 'We drove along the coast to Ha Tien.', 'bờ biển, vùng ven biển', 'Chúng tôi đã lái xe dọc bờ biển đến Hà Tiên.', 'n'],
    ['accommodation', '/əˌkɒməˈdeɪʃn/', 'B1', 'It’s hard to find cheap accommodation in summer.', 'chỗ ở', 'Vào mùa hè khó tìm được chỗ ở giá rẻ.', 'n'],
    ['souvenir', '/ˌsuːvəˈnɪə/', 'B1*', 'She bought a souvenir for her grandmother.', 'quà lưu niệm', 'Cô ấy đã mua một món quà lưu niệm cho bà.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'holiday': ['go on holiday', 'đi nghỉ'],
    'hotel': ['stay at a hotel', 'ở khách sạn'],
    'beach': ['on the beach', 'trên bãi biển'],
    'map': ['look at the map', 'xem bản đồ'],
    'boat': ['by boat', 'bằng thuyền'],
    'tourist': ['a group of tourists', 'một nhóm khách du lịch'],
    'passport': ['show your passport', 'xuất trình hộ chiếu'],
    'flight': ['a cheap flight', 'một chuyến bay giá rẻ'],
    'book': ['book a room', 'đặt phòng'],
    'suitcase': ['pack your suitcase', 'xếp va li'],
    'luggage': ['carry the luggage', 'mang hành lý'],
    'sightseeing': ['go sightseeing', 'đi tham quan'],
    'coast': ['along the coast', 'dọc bờ biển'],
    'accommodation': ['cheap accommodation', 'chỗ ở giá rẻ'],
    'souvenir': ['buy a souvenir', 'mua quà lưu niệm'] },
  // Easier words for a holiday. They count as words of the lesson too.
  more: [
    ['airport', '/ˈeəpɔːt/', 'A1', 'The airport was full of people.', 'sân bay', 'Sân bay đã đông nghẹt người.', 'n'],
    ['sea', '/siː/', 'A1', 'The sea was warm and blue.', 'biển', 'Biển ấm và xanh.', 'n'],
    ['swim', '/swɪm/', 'A1', 'My little brother can’t swim.', 'bơi', 'Em trai tôi không biết bơi.', 'v'],
    ['key', '/kiː/', 'A1', 'Here’s the key to your room.', 'chìa khóa', 'Đây là chìa khóa phòng của bạn.', 'n'],
    ['postcard', '/ˈpəʊstkɑːd/', 'A1*', 'He sent me a postcard from London.', 'bưu thiếp', 'Anh ấy đã gửi cho tôi một tấm bưu thiếp từ Luân Đôn.', 'n'],
    ['sand', '/sænd/', 'A2', 'There’s sand in my shoes!', 'cát', 'Có cát trong giày của tôi!', 'n'],
    ['guide', '/ɡaɪd/', 'A2', 'The guide told us a funny story.', 'hướng dẫn viên', 'Hướng dẫn viên đã kể cho chúng tôi một câu chuyện vui.', 'n'],
    ['towel', '/ˈtaʊəl/', 'A2*', 'Don’t forget your towel.', 'khăn tắm', 'Đừng quên khăn tắm của bạn.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { book: 'book(?:ed|ing)? (?:a|the|two|your|my|our|her|his)', beach: 'beach(?:es)?', swim: '(?:swim|swims|swam|swimming)', holiday: 'holidays?', luggage: 'luggage', sightseeing: 'sightseeing', accommodation: 'accommodation' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Boat', 'The boat came back with six tourists.'], ['t2', 'Grandmother', 'The grandmother swam for an hour.'], ['t3', 'Father', 'The father slept in the sun.'], ['t4', 'Boy', 'The boy made a big house in the sand.'], ['t5', 'Girl', 'The girl ate three ice creams.'], ['t6', 'Dog', 'The dog found a shoe.'], ['t7', 'Monkey', 'The monkey took a hat.'], ['t8', 'Tourist', 'The tourist didn’t see the monkey.']],
  pairs: [['coast', 'cost'], ['note', 'not'], ['hope', 'hop'], ['own', 'on'], ['goat', 'got']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/əʊ/', w: 'boat', pose: 'uh', then: 'oo', air: 'mouth', voice: 1, v: 'r1BRCG0P9C8', vs: 'A lesson on YouTube', how: ['Start with a relaxed mouth, as in the first sound of about.', 'Now close your lips a little and make them round. Your mouth moves.', 'It is a long sound. Do not say a short Vietnamese “ô”.'] },
    { s: '/ɒ/', w: 'stop', pose: 'low', air: 'mouth', voice: 1, v: 'VB569GYZs1Y', vs: 'A lesson on YouTube', how: ['Open your mouth and put your tongue low.', 'Make your lips a little round.', 'It is short, and your mouth does not move: stop, hot, holiday.'] },
    { s: '/tʃ/', w: 'beach', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, stop: 1, v: 'PykxZ5kkrjs', how: ['Put your tongue behind your top teeth and stop the air.', 'Let the air go with round lips: ch! Do not use your voice.', 'Keep the last sound. Say beach, not “bee” or “bít”.'] },
    { s: '/st/', w: 'coast', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Say a long s: ssss.', 'Then your tongue goes up and stops the air for /t/.', 'Say the two sounds at the end: coast, lost, tourist.'] },
    { s: '/nt/', w: 'went', pose: 'nose', then: 'ridge', air: 'nose', voice: 1, how: ['Put your tongue behind your top teeth. The air goes through your nose: nnn.', 'Keep your tongue there and stop the air for /t/.', 'You need both sounds: went, didn’t, wasn’t.'] }],
  aloud: ['We stayed at a small hotel.', 'I lost my phone on the boat.', 'Did you go to the coast?', 'We didn’t stop at the shop.', 'It was cold, but the soup was hot.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Past simple: irregular verbs, didn’t and Did …?', lead: 'In Lesson 15 you used <b>-ed</b>. But many common verbs are irregular: <b>go → went</b>, not “goed”. Learn them by heart. For negatives and questions all these verbs are easy: use <b>didn’t</b> or <b>did</b> and the <b>base form</b>: went → <b>didn’t go</b> → <b>did</b> you <b>go</b>?',
    // [form, when, example, clip]
    own: [['go → went', 'come → came, run → ran', 'We {went} to Phu Quoc last year.', 8], ['see → saw', 'eat → ate, drink → drank', 'I {saw} a small blue crab.', 9], ['take → took', 'give → gave, get → got', 'She {took} a hundred photos.', 10], ['buy → bought', 'bring → brought, think → thought', 'Dad {bought} a very big hat.', 11], ['have → had', 'make → made, do → did', 'We {had} a room near the beach.', 12], ['lose → lost', 'find → found, leave → left', 'I {lost} my key in the sand.', 13]],
    names: [['didn’t + base form', 'the negative', 'We [didn’t go] by plane.', 14], ['Did … + base form?', 'the question', '[Did] you [swim] in the sea?', 15], ['short answers', 'did or didn’t, without the verb', '[Yes, we did]. / [No, we didn’t].', 20], ['Where did …?', 'question word + did', '[Where did] you [stay]?', 21], ['the same for everybody', 'I, she, they: no change', 'She [didn’t buy] a souvenir.', 22], ['be is different', 'was, were: no did', '[Was] the hotel nice? No, it [wasn’t].', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {past verb} + …', 'He {left} his passport at home.', 'g-5'],
      ['Negative (–)', 'subject + {didn’t + base form} + …', 'He {didn’t find} his passport.', 'g-7'],
      ['Question (?)', '{Did} + subject + {base form} + …?', '{Did} he {miss} the flight?', 'g-6'],
      ['With a question word', '[question word] + {did} + subject + {base form}?', '[What] {did} he {do} then?', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Say what you did', 'linh', 'I {swam} every morning and {ate} a lot of crab.', 'g-1', 'Two verbs, two past forms.'],
      ['Say what you didn’t do', 'minho', 'We {didn’t see} any fish.', 'g-2', 'After didn’t, use any for no fish at all.'],
      ['Ask about a holiday', 'emma', 'What {did} you {bring} me?', 'g-3', 'Did shows the past, so the second verb does not change.'],
      ['Tell a surprise', 'trang', 'I {thought} it was a cat, but it {was} a monkey.', 'g-4', 'Thought and bought have the same end: /ɔːt/.'],
      ['Ask when', 'nam', 'When {did} you {come} back?', 'g-17', 'Answer with a past time: I came back two days ago.'],
      ['Say no politely', 'daniel', 'I’m sorry, I {didn’t hear} you.', 'g-18', 'This is useful every day!']],
    notes: [
      ['Only one past', 'Did and didn’t are the past already: I <b>didn’t go</b>, not “didn’t went” · Did you <b>see</b>?, not “Did you saw?”'],
      ['do and did', 'Do can be the second verb too: What <b>did</b> you <b>do</b>? I <b>didn’t do</b> anything.'],
      ['go + -ing', '<b>go swimming</b>, <b>go shopping</b>, <b>go sightseeing</b> → We <b>went</b> sightseeing. No <i>to</i> here.']],
    // [wrong, right, why]
    careful: [
      ['We goed to the beach.', 'We went to the beach.', 'Go is irregular.'],
      ['I didn’t went to the museum.', 'I didn’t go to the museum.', 'Use the base form after didn’t.'],
      ['Did you saw the boat?', 'Did you see the boat?', 'Use the base form after did.'],
      ['Where you stayed?', 'Where did you stay?', 'A question needs did.'],
      ['I didn’t was tired.', 'I wasn’t tired.', 'Do not use did with was and were.'],
      ['We went to sightseeing.', 'We went sightseeing.', 'No to before sightseeing.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    irr: ['irregular verbs', 'go → <b>went</b>, see → <b>saw</b>, buy → <b>bought</b>'],
    neg: ['didn’t + base form', 'I <b>didn’t go</b>. · She <b>didn’t see</b> it.'],
    ask: ['Did … + base form?', '<b>Did</b> you <b>swim</b>? · <b>Did</b> he <b>come</b>?'],
    wh: ['Where did …?', '<b>Where did</b> you <b>stay</b>?'],
    be: ['was, were: no did', 'It <b>wasn’t</b> cold. · <b>Were</b> you tired?'],
    ing: ['go sightseeing', 'We <b>went sightseeing</b>. · They <b>went swimming</b>.'] },
  items: [
    { t: 'pick', q: 'Last year we _ to Da Nang.', o: ['went', 'goed', 'go'], a: 'went', p: 'irr' },
    { t: 'pick', q: 'She _ a souvenir for her mother.', o: ['buyed', 'bought', 'brought to'], a: 'bought', p: 'irr' },
    { t: 'pick', q: 'I _ a monkey on the roof!', o: ['seed', 'see yesterday', 'saw'], a: 'saw', p: 'irr' },
    { t: 'pick', q: 'They _ my passport under the bed.', o: ['found', 'finded', 'find'], a: 'found', p: 'irr' },
    { t: 'pick', q: 'We didn’t _ by plane.', o: ['went', 'go', 'going'], a: 'go', p: 'neg' },
    { t: 'pick', q: 'He _ any photos.', o: ['didn’t took', 'not took', 'didn’t take'], a: 'didn’t take', p: 'neg' },
    { t: 'pick', q: 'My parents _ the hotel. It was noisy.', o: ['didn’t like', 'weren’t like', 'didn’t liked'], a: 'didn’t like', p: 'neg' },
    { t: 'pick', q: '_ you swim in the sea?', o: ['Were', 'Did', 'Was'], a: 'Did', p: 'ask' },
    { t: 'pick', q: 'Did Linh _ her suitcase?', o: ['lost', 'loses', 'lose'], a: 'lose', p: 'ask' },
    { t: 'pick', q: 'Did they come by boat? No, they _.', o: ['didn’t', 'weren’t', 'didn’t came'], a: 'didn’t', p: 'ask' },
    { t: 'pick', q: 'Where _ on holiday?', o: ['you went', 'did you go', 'did you went'], a: 'did you go', p: 'wh' },
    { t: 'pick', q: 'What _ for breakfast?', o: ['did you have', 'you had', 'were you have'], a: 'did you have', p: 'wh' },
    { t: 'pick', q: 'The water _ cold.', o: ['didn’t be', 'didn’t was', 'wasn’t'], a: 'wasn’t', p: 'be' },
    { t: 'pick', q: '_ the tourists friendly?', o: ['Did', 'Were', 'Was'], a: 'Were', p: 'be' },
    { t: 'pick', q: 'On Sunday we went _.', o: ['sightseeing', 'to sightseeing', 'sightsee'], a: 'sightseeing', p: 'ing' },
    { t: 'judge', q: 'My uncle took us along the coast.', p: 'irr' },
    { t: 'judge', q: 'I haved a very small room.', fix: 'I had a very small room.', p: 'irr' },
    { t: 'judge', q: 'We didn’t found the beach.', fix: 'We didn’t find the beach.', p: 'neg' },
    { t: 'judge', q: 'She didn’t pack her towel.', p: 'neg' },
    { t: 'judge', q: 'Did you bought a map?', fix: 'Did you buy a map?', p: 'ask' },
    { t: 'judge', q: 'Did it rain yesterday?', p: 'ask' },
    { t: 'judge', q: 'When you came back?', fix: 'When did you come back?', p: 'wh' },
    { t: 'judge', q: 'How did you get to the island?', p: 'wh' },
    { t: 'judge', q: 'The rooms weren’t very clean.', p: 'be' },
    { t: 'judge', q: 'Did you were at the hotel?', fix: 'Were you at the hotel?', p: 'be' },
    { t: 'judge', q: 'They went swimming at five in the morning.', p: 'ing' },
    { t: 'order', a: 'A|monkey|took|my|hat|.', p: 'irr' },
    { t: 'order', a: 'We|didn’t|see|any|tourists|.', p: 'neg' },
    { t: 'order', a: 'Did|you|book|a|room|?', p: 'ask' },
    { t: 'order', a: 'What|did|you|do|on|Sunday|?', p: 'wh' },
    { t: 'order', a: 'Where|did|they|stay|in|Hue|?', p: 'wh' },
    { t: 'order', a: 'I|was|late|for|the|flight|.', p: 'be' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['We', 'w:W iː:IY|IH'], ['stayed', 'ˈs:S t:T|D eɪ:EY d:D|T?'], ['at', 'ə:AH|AE|EH t:T|D?'], ['a', 'ə:AH|EY|ER?'], ['small', 'ˈs:S m:M ɔː:AO|AA|OW l:L|W?'], ['hotel.', 'h:HH əʊ:OW|AH|AO ˈt:T e:EH l:L|W?']],
    [['I', 'aɪ:AY|AA'], ['lost', 'ˈl:L ɒ:AO|AA s:S t:T|D?'], ['my', 'm:M aɪ:AY|AA'], ['phone', 'ˈf:F əʊ:OW|AO|AH n:N'], ['on', 'ɒ:AO|AA|AH n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['boat.', 'ˈb:B əʊ:OW|AO|AH t:T|D?']],
    [['Did', 'd:D|JH ɪ:IH|IY d:D|JH?'], ['you', 'j:Y|JH? uː:UW|UH|AH|IH'], ['go', 'ˈɡ:G əʊ:OW|AO|AH'], ['to', 't:T|D ə:AH|UW|IH|UH?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['coast?', 'ˈk:K əʊ:OW|AO|AH s:S t:T|D?']],
    [['We', 'w:W iː:IY|IH'], ['didn’t', 'ˈd:D ɪ:IH|IY d:D|T? n:N t:T|D?'], ['stop', 'ˈs:S t:T|D ɒ:AO|AA p:P|B?'], ['at', 'ə:AH|AE|EH t:T|D?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['shop.', 'ˈʃ:SH ɒ:AO|AA p:P|B?']],
    [['It', 'ɪ:IH|IY t:T|D?'], ['was', 'w:W ə:AH|AA|AO z:Z|S'], ['cold,', 'ˈk:K əʊ:OW|AO|AH l:L|W? d:D|T?'], ['but', 'b:B ə:AH|AA t:T|D?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['soup', 'ˈs:S uː:UW|UH p:P|B?'], ['was', 'w:W ə:AH|AA|AO z:Z|S'], ['hot.', 'ˈh:HH ɒ:AO|AA t:T|D?']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['wake somebody up', '/ˌweɪk ˈʌp/', 'make somebody stop sleeping'], ['temple', '/ˈtempl/', 'a building where people pray'], ['karaoke', '/ˌkæriˈəʊki/', 'you sing, and the music comes from a machine'], ['sore back', '/ˌsɔː ˈbæk/', 'when your back hurts']],
  dialogue: [['Linh', 'Khoi! You look tired. Did you work last week?'], ['Khoi', 'No, I didn’t. I went on holiday to Da Nang with my grandmother.'], ['Linh', 'How nice! She’s eighty, isn’t she? So you had a quiet week.'], ['Khoi', 'Quiet? On the first morning she woke me up at half past four. “The sun is waiting!” she said.'], ['Linh', 'Did you go swimming?'], ['Khoi', 'She did. She swam for an hour. I held her towel and fell asleep on the beach.'], ['Linh', 'And then you went back to bed?'], ['Khoi', 'No! Then we went sightseeing. She climbed two hundred steps to a temple. I stopped after fifty and bought a cold drink.'], ['Linh', 'What did she do in the evenings?'], ['Khoi', 'On Monday she sang karaoke with a group of tourists from Korea. They didn’t speak Vietnamese, and she didn’t speak Korean, but they sang until midnight.'], ['Linh', 'She sounds wonderful! What did she bring back?'], ['Khoi', 'Sixteen souvenirs, two new friends and a very big hat. I brought back a sore back, because I carried all the luggage.'], ['Linh', 'Poor Khoi! So what are you doing this weekend?'], ['Khoi', 'I wanted to sleep. But Grandma called me an hour ago.'], ['Linh', 'What did she say?'], ['Khoi', 'She didn’t like our holiday photos. My eyes are closed in all of them! So she booked two more flights. We leave on Saturday.']],
  times: [[0.05,0.38,0.5,0.7,1.25,1.38,1.5,1.78,2.15,2.58],[0.05,0.55,0.72,1.62,1.75,1.92,2.12,2.62,2.75,3.02,3.38,3.52,3.72,4.24],[0.05,0.22,0.65,0.82,1.2,1.52,2.2,2.33,2.45,2.6,2.68,3.1,3.38],[0.05,1.12,1.21,1.38,1.72,2.1,2.22,2.45,2.58,2.72,2.88,3.22,3.62,4.32,4.5,4.78,4.95,5.68,5.85,6.14],[0.05,0.17,0.3,0.57,1.08],[0.05,0.25,0.98,1.2,1.6,1.74,1.88,2.62,2.75,2.98,3.12,3.52,3.65,3.88,4.35,4.44,4.6,4.97],[0.05,0.15,0.3,0.42,0.62,0.85,0.95,1.31],[0.05,0.8,1.0,1.12,1.45,2.45,2.58,3.02,3.22,3.62,4.05,4.2,4.32,5.28,5.42,5.75,6.12,6.55,6.68,6.9,7.08,7.62,7.93],[0.05,0.22,0.37,0.5,0.65,0.74,0.87,1.54],[0.05,0.22,0.68,0.85,1.2,1.82,1.95,2.05,2.3,2.48,3.02,3.25,4.25,4.38,4.65,5.03,6.18,6.3,6.42,6.7,7.05,7.9,8.02,8.28,8.68,9.07,9.52],[0.05,0.18,0.52,1.4,1.52,1.68,1.8,2.02,2.39],[0.05,0.62,1.55,1.75,2.0,2.45,2.55,2.62,2.98,3.22,4.15,4.3,4.6,4.88,5.03,5.3,5.65,5.9,6.08,6.52,6.75,6.88,7.26],[0.05,0.3,0.85,1.0,1.15,1.25,1.37,1.65,1.85,2.54],[0.05,0.18,0.5,0.7,1.5,1.65,2.22,2.5,2.62,2.8,3.18,3.54],[0.05,0.22,0.37,0.55,0.87],[0.05,0.18,0.45,0.78,1.0,1.52,2.6,2.82,3.15,3.3,3.85,4.03,4.2,4.35,4.97,5.12,5.25,5.6,5.82,6.1,7.02,7.18,7.4,7.65,8.13]],
  items: [
    { q: 'Why does Khoi look tired?', o: ['He worked too much.', 'He was ill in Da Nang.', 'His holiday was too busy for him.', 'He missed his flight.'], a: 2, why: 'His grandmother woke him up at half past four, and she did something new all day.' },
    { q: 'What did Khoi do while his grandmother swam?', o: ['He slept on the beach.', 'He swam too.', 'He bought a drink.', 'He took photos.'], a: 0, why: '“I held her towel and fell asleep on the beach.”' },
    { q: 'What is true about the tourists from Korea?', o: ['They taught her Korean.', 'They went home early.', 'They didn’t like karaoke.', 'They and Grandma didn’t speak the same language.'], a: 3, why: '“They didn’t speak Vietnamese, and she didn’t speak Korean, but they sang until midnight.”' },
    { q: 'Why has Khoi got a sore back?', o: ['He climbed two hundred steps.', 'He carried everything.', 'He slept in a bad bed.', 'He swam for an hour.'], a: 1, why: '“I carried all the luggage.”' },
    { q: 'Why did Grandma book two more flights?', o: ['She forgot some souvenirs.', 'She wants to see her new friends.', 'She wants better photos of Khoi.', 'The first flights were late.'], a: 2, why: '“She didn’t like our holiday photos. My eyes are closed in all of them!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.48,0.78,1.27,1.45,1.6,1.8,2.45,2.58,2.7,2.85,2.92,3.2,3.71],[0.05,0.32,0.5,0.78,0.92,1.3,1.6,1.72,1.85,2.17,2.26,2.48,2.77],[0.05,0.78,0.88,1.02,1.2,1.38,1.55,1.8,1.95,2.15,2.48],[0.05,0.45,0.62,1.5,1.65,1.95,2.05,2.48,2.62,2.88,3.02,3.36],[0.05,0.25,0.65,0.85,1.0,1.15,1.27,1.55],[0.05,0.2,0.48,0.9,1.1,1.45,1.55,2.48,2.6,2.9,3.0,3.28,3.65,3.78,4.12,4.25,4.8,5.1],[0.05,0.15,0.82,1.11],[0.04,0.14,0.29,0.44,0.89,0.98,1.22,1.54,1.84,2.02,2.46],[0.05,0.35,0.95,1.1,1.23,1.48,1.82,2.35],[0.05,0.45,0.6,0.95,1.1,1.45,2.2,2.33,2.88,3.1,3.8,3.9,4.03,4.38,4.5,4.88,5.1,5.42,5.8],[0.05,0.22,0.35,0.6,0.72,1.22,1.4,1.5,1.7,2.21],[0.05,0.78,0.9,1.12,1.25,1.38,2.12,2.35,2.72,3.18,3.26,3.42,4.4,4.68,4.82,5.08,5.2,5.48,5.72,6.12,6.21,6.42,6.74]],
  dialogue: [['Emma', 'Welcome back, Daniel! How was your holiday? Did you have a nice hotel?'], ['Daniel', 'Well, I booked a cheap room with a view of the sea.'], ['Emma', 'Lovely! And did you see the sea from your bed?'], ['Daniel', 'No, I didn’t. I opened the window and saw a wall.'], ['Emma', 'Oh no! So what did you do?'], ['Daniel', 'I went down and asked the manager. He came to my room and opened the bathroom door.'], ['Emma', 'The bathroom? Why?'], ['Daniel', 'There was a photo of the sea above the toilet!'], ['Emma', 'That’s terrible! Did you find another hotel?'], ['Daniel', 'No, I stayed for five nights. The breakfast was great, and the beach was only two minutes away.'], ['Emma', 'Did you tell the manager that you were angry?'], ['Daniel', 'No. I gave him a present: my best photo of the beach. Now the room has got two views of the sea!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Where did you go on your last holiday?', ['I went to … with …', 'I didn’t go away, but I …']],
    ['How did you get there?', ['We went by …', 'It took … hours.']],
    ['Where did you stay?', ['We stayed at …', 'I didn’t stay at a hotel. I …']],
    ['What did you do there?', ['During the day we …', 'We went sightseeing and saw …']],
    ['What did you eat?', ['I had …, and it was …', 'We ate a lot of …']],
    ['Did you buy any souvenirs?', ['Yes, I did. I bought …', 'No, I didn’t, because …']],
    ['What didn’t you like about the holiday?', ['I didn’t like …, because …', 'The … wasn’t very …']],
    ['What was the best moment?', ['The best moment was when …', 'While we …, suddenly …']],
    ['Do you prefer the beach or the city for a holiday? Why?', ['I prefer …, because …', 'The city isn’t as … as …']],
    ['What can a tourist do in your hometown?', ['They can go …', 'I went to … last year, and it was …']]],
  chat: { who: 'Nick, a 30-year-old tourist from Australia at the next table at breakfast in a small hotel in Can Tho. You arrived last night, you lost your map, and you ate three bowls of noodles this morning. You are friendly and curious, and you want to know what people from here did on their holidays, and what you can do in the Mekong Delta.',
    lesson: 'the past simple of irregular verbs (went, saw, ate, took, bought, had, came, found, lost); didn’t + base form; Did you …? and Where did you …?; while, during, suddenly, the next morning; and words for holidays: holiday, hotel, beach, map, boat, tourist, passport, flight, book a room, suitcase, luggage, sightseeing, coast, accommodation, souvenir.',
    first: 'Good morning! I’m Nick, from Australia. Did you try the noodles? I had three bowls! I came here last night, but I lost my map in the taxi. Are you on holiday too?',
    hints: ['Last year I went to …', 'I didn’t …, but …', 'Did you …?'], words: ['by boat', 'go sightseeing', 'souvenir', 'cheap accommodation'],
    goals: ['whether the learner is on holiday or lives here', 'the learner’s last holiday: where, when and with whom', 'how they got there and where they stayed', 'what they saw, ate and bought there', 'something that they didn’t like or a problem on the holiday', 'a surprise or a funny moment', 'what a tourist can do in the Mekong Delta, with a reason', 'the learner asks Nick a question with Did about his journey (invite them to ask it)'] },
  react: ['No! Did that really happen?', 'What did you do then?', 'That sounds like a great holiday.', 'I didn’t know that!', 'Did you take a photo?'],
  extra: [['off the beaten track', '/ˌɒf ðə ˌbiːtn ˈtræk/', 'B1*', 'We found a small beach off the beaten track.'], ['have the time of your life', '/hæv ðə ˌtaɪm əv jə ˈlaɪf/', 'B1*', 'It rained every day, but we had the time of our lives.'], ['I can’t wait to go back.', '/aɪ ˌkɑːnt weɪt tə ɡəʊ ˈbæk/', 'A2*', 'I can’t wait to go back to Phu Quoc.']],
  model: 'Two years ago I went to Phu Quoc with my parents. We stayed at a small hotel on the beach. During the day we swam and went sightseeing by boat. One afternoon, while my parents slept under a tree, I made a big house in the sand. Suddenly, the sea came and took it away. It took my father’s shoes too! We looked everywhere, but we didn’t find them. The next morning, I went for a walk, and there were the shoes, next to a crab. Dad was so happy that he bought the crab a souvenir: a very small hat. I didn’t want to go home. I can’t wait to go back!'
};
LESSON.sample = ['Where did you go last summer?', 'I went to Ha Tien with my family.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const VSET = ['/əʊ/, as in boat', '/ɒ/, as in stop'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['passport', 'map', 'ticket', 'souvenir'], ['beach', 'boat', 'hotel', 'coast'], ['hotel', 'flight', 'beach', 'map'], ['map', 'passport', 'suitcase', 'holiday'], ['boat', 'flight', 'hotel', 'tourist'], ['flight', 'boat', 'luggage', 'map'], ['suitcase', 'passport', 'souvenir', 'hotel'], ['tourist', 'driver', 'boat', 'coast'], ['souvenir', 'passport', 'beach', 'flight'], ['sightseeing', 'luggage', 'accommodation', 'passport']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['go _ holiday', 'on', ['at', 'in', 'on', 'to']], ['_ a room', 'book', ['book', 'buy', 'pack', 'show']], ['_ your passport', 'show', ['go', 'pay', 'show', 'stay']], ['_ your suitcase', 'pack', ['book', 'go', 'pack', 'wear']], ['go _', 'sightseeing', ['hotel', 'sightseeing', 'souvenir', 'tourist']], ['stay _ a hotel', 'at', ['at', 'by', 'on', 'to']], ['along the _', 'coast', ['coast', 'flight', 'luggage', 'map']], ['_ boat', 'by', ['at', 'by', 'in', 'with']], ['a group of _', 'tourists', ['coasts', 'flights', 'holidays', 'tourists']], ['_ a souvenir', 'buy', ['book', 'buy', 'go', 'stay']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“How did you get to the island?” “We went _. The sea was very quiet.”', 'by boat', 'boat'], ['“We haven’t got much money.” “Let’s look for _, such as a room with a family.”', 'cheap accommodation', 'accommodation'], ['“Where are we?” “I don’t know. Let’s _.”', 'look at the map', 'map'], ['“Your flight is at six in the morning!” “I know. I must _ tonight.”', 'pack my suitcase', 'suitcase'], ['“Did you _?” “Yes, a small wooden boat for my dad.”', 'buy a souvenir', 'souvenir'], ['“Was the museum busy?” “Yes. There was _ from Japan in front of us.”', 'a group of tourists', 'tourist'], ['“Good evening. Here’s my name.” “Thank you. Please _ too.”', 'show your passport', 'passport'], ['“Is the hotel full in July?” “Always. You need to _ in May.”', 'book a room', 'book'], ['“These bags are heavy!” “Wait. My brother can help us to _.”', 'carry the luggage', 'luggage'], ['“Did you drive through the mountains?” “No, we drove _. We saw the sea all the way.”', 'along the coast', 'coast']].map(([q, a, w]) => ({ q, a, o: ['a group of tourists', 'along the coast', 'book a room', 'buy a souvenir', 'by boat', 'carry the luggage', 'cheap accommodation', 'look at the map', 'pack my suitcase', 'show your passport'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Which vowel is in the strong part of the word? Say the word, then choose. After your answer you hear the word.', items: [['coast', 0], ['holiday', 1], ['postcard', 0], ['stop', 1], ['go', 0], ['lost', 1], ['boat', 0], ['got', 1], ['phone', 0], ['shopping', 1]].map(([w, k]) => ({ big: w, o: VSET, a: VSET[k], after: 'x-' + w, hint: 'Say it slowly. Does your mouth move from open to round? Then it is /əʊ/. Is it short, and does your mouth stay still? Then it is /ɒ/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['coast', 'cost', 0], ['note', 'not', 1], ['hope', 'hop', 0], ['own', 'on', 1], ['goat', 'got', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['We _ to Ha Tien last weekend.', 'went', ['go', 'goed', 'went']], ['They didn’t _ a taxi.', 'take', ['take', 'taked', 'took']], ['_ you see the sunset?', 'Did', ['Did', 'Was', 'Were']], ['I _ my passport on the plane!', 'left', ['leave', 'leaved', 'left']], ['Where did your parents _?', 'stay', ['stay', 'stayed', 'staying']], ['The hotel _ expensive, only two hundred thousand dong.', 'wasn’t', ['didn’t', 'wasn’t', 'weren’t']], ['“Did Emma swim?” “No, she _.”', 'didn’t', ['didn’t', 'didn’t swam', 'wasn’t']], ['What _ at the market?', 'did you buy', ['did you bought', 'did you buy', 'you bought']], ['We _ sightseeing on Monday.', 'went', ['did', 'made', 'went']], ['He _ any souvenirs, because he had no money.', 'didn’t buy', ['didn’t bought', 'didn’t buy', 'wasn’t buy']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is there did or didn’t? Then use the base form. Is there be? Then you do not need did.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['We goed to the coast.', ['We went to the coast.'], 'Go is irregular.'], ['I didn’t saw your message.', ['I didn’t see your message.'], 'Which form goes after didn’t?'], ['Did you went by boat?', ['Did you go by boat?'], 'Did is the past already.'], ['Where you stayed?', ['Where did you stay?'], 'The question needs one more word.'], ['She buyed a big hat.', ['She bought a big hat.'], 'Buy is irregular. It ends like thought.'], ['The beach didn’t was clean.', ['The beach wasn’t clean.', 'The beach was not clean.'], 'Do not use did with was.'], ['They went to sightseeing in Hue.', ['They went sightseeing in Hue.'], 'One small word is too much.'], ['We not found the hotel.', ['We didn’t find the hotel.', 'We did not find the hotel.'], 'Make the negative with didn’t.'], ['Did you be tired?', ['Were you tired?', 'Were you tired'], 'Ask with was or were.'], ['He taked a lot of photos.', ['He took a lot of photos.'], 'Take is irregular.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Daniel remembers his holiday, but everything is wrong! Correct him with two sentences. Example: He went by bus. (by plane) → He didn’t go by bus. He went by plane.', items: [
    ['He stayed at an expensive hotel. (at a cheap hotel)', 'stay at an expensive hotel', 'stayed at a cheap hotel'], ['He swam in a river. (in the sea)', 'swim in a river', 'swam in the sea'], ['He bought a blue hat. (a blue shirt)', 'buy a blue hat', 'bought a blue shirt'], ['He saw a big shark. (a small fish)', 'see a big shark', 'saw a small fish'], ['He ate crab every day. (noodles every day)', 'eat crab every day', 'ate noodles every day'], ['He took photos of the beach. (of his feet)', 'take photos of the beach', 'took photos of his feet'], ['He lost his passport. (his sunglasses)', 'lose his passport', 'lost his sunglasses'], ['He came home on Friday. (on Sunday)', 'come home on Friday', 'came home on Sunday'], ['He went sightseeing by boat. (by bicycle)', 'go sightseeing by boat', 'went sightseeing by bicycle'], ['He had a quiet room. (a noisy room)', 'have a quiet room', 'had a noisy room']].map(([big, n, y]) => ({ big, a: [`He didn’t ${n}. He ${y}.`, `He didn’t ${n}, he ${y}.`], long: 1, hint: 'First: He didn’t + base form. Then: He + past verb + the words in brackets.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Linh asks her grandfather about his first flight. Complete the conversation with the past simple: a question, a negative or a past verb. Example: “When _? (you / leave)” → did you leave', items: [
    ['“Grandpa, where _ on holiday? (you / go)”', ['did you go'], 'A question: did + you + base form.'], ['“I _ to Hanoi by plane. (go)”', ['went'], 'Go is irregular.'], ['“_ the flight? (you / like)”', ['Did you like'], 'A question: did + you + base form.'], ['“Yes! But I _ anything, because my eyes were closed. (not / see)”', ['didn’t see', 'did not see'], 'A negative: didn’t + base form.'], ['“What _ in Hanoi? (you / eat)”', ['did you eat'], 'A question: did + you + base form.'],
    ['“I _ noodle soup ten times in three days. (have)”', ['had'], 'Have is irregular.'], ['“_ any souvenirs? (you / buy)”', ['Did you buy'], 'A question: did + you + base form.'], ['“I bought a lamp for your mother, but I _ it in the taxi. (leave)”', ['left'], 'Leave is irregular.'], ['“Oh no! _ it back? (the driver / bring)”', ['Did the driver bring'], 'A question: did + the driver + base form.'], ['“No, but he _ me a photo. The lamp looks beautiful in his kitchen! (send)”', ['sent'], 'Send is irregular: change d to t.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A thing that you buy to remember a holiday.', 'souvenir', ['luggage', 'passport', 'souvenir', 'suitcase']], ['A place to stay: a hotel, a flat or a room with a family.', 'accommodation', ['accommodation', 'coast', 'flight', 'sightseeing']], ['The land next to the sea.', 'coast', ['boat', 'coast', 'hotel', 'map']], ['A person who visits a place for a holiday.', 'tourist', ['driver', 'passport', 'souvenir', 'tourist']], ['When you visit the interesting places in a city.', 'sightseeing', ['accommodation', 'flight', 'luggage', 'sightseeing']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['holiday', 'luggage', 'suitcase', 'flight', 'hotel'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['You can’t get on the plane without your _.', 'passport'], ['We were lost, because the _ was twenty years old.', 'map'], ['The _ stopped at three small islands.', 'boat'], ['She walked on the _ and looked for shells in the sand.', 'beach'], ['Let’s _ two rooms before the summer.', 'book']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… a hotel', 'pack', ['book', 'find', 'pack', 'stay at'], 'hotel'], ['a … flight', 'tall', ['cheap', 'late', 'long', 'tall'], 'flight'], ['go …', 'luggage', ['on holiday', 'luggage', 'sightseeing', 'by boat'], 'sightseeing'], ['… the luggage', 'wear', ['carry', 'find', 'lose', 'wear'], 'luggage'], ['… your passport', 'book', ['book', 'bring', 'lose', 'show'], 'passport']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Emma and Daniel. Write one word or one number.', items: [['Daniel booked a _ room.', 'cheap'], ['He opened the window and saw a _.', 'wall'], ['He went down and asked the _.', 'manager'], ['The manager opened the _ door.', 'bathroom'], ['There was a _ of the sea above the toilet.', 'photo', 'picture'], ['Daniel stayed for _ nights.', 'five', '5'], ['The beach was only two _ away.', 'minutes'], ['Daniel gave the manager a _.', 'present', 'photo']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Daniel saw the sea from his bed.', 1], ['He moved to another hotel.', 1], ['He liked the breakfast.', 0], ['He told the manager that he was angry.', 1], ['Now the room has got two photos of the sea.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
