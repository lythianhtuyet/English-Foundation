// The content of Lesson 9. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l9',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['library', '/ˈlaɪbrəri/', 'A1', 'I often borrow books from the library.', 'thư viện', 'Tôi thường mượn sách ở thư viện.', 'n'],
    ['museum', '/mjuˈziːəm/', 'A1', 'We’re going to visit a museum with our class.', 'viện bảo tàng', 'Chúng tôi sắp đi tham quan bảo tàng với lớp.', 'n'],
    ['opposite', '/ˈɒpəzɪt/', 'A1', 'There’s a bus stop opposite the school.', 'đối diện', 'Có một trạm xe buýt đối diện trường học.', 'prep'],
    ['park', '/pɑːk/', 'A1', 'My parents go for a walk in the park every evening.', 'công viên', 'Ba mẹ tôi đi dạo trong công viên mỗi tối.', 'n'],
    ['bank', '/bæŋk/', 'A1', 'I need to get some money from the bank.', 'ngân hàng', 'Tôi cần rút ít tiền ở ngân hàng.', 'n'],
    ['building', '/ˈbɪldɪŋ/', 'A1', 'She works in a tall building near the river.', 'tòa nhà', 'Cô ấy làm việc trong một tòa nhà cao gần sông.', 'n'],
    ['bridge', '/brɪdʒ/', 'A2', 'Go over the bridge and turn right.', 'cây cầu', 'Đi qua cầu rồi rẽ phải.', 'n'],
    ['square', '/skweə/', 'A2', 'Let’s meet in the square at six.', 'quảng trường', 'Mình gặp nhau ở quảng trường lúc sáu giờ nhé.', 'n'],
    ['post office', '/ˈpəʊst ɒfɪs/', 'A1*', 'I’m going to the post office to send a letter.', 'bưu điện', 'Tôi đang đi tới bưu điện để gửi thư.', 'n'],
    ['corner', '/ˈkɔːnə/', 'A2', 'There’s a small café on the corner.', 'góc (đường)', 'Có một quán cà phê nhỏ ở góc đường.', 'n'],
    ['straight on', '/ˌstreɪt ˈɒn/', 'A2*', 'Go straight on for two hundred metres.', 'thẳng (về phía trước)', 'Đi thẳng thêm hai trăm mét.', 'adv'],
    ['traffic lights', '/ˈtræfɪk laɪts/', 'A2*', 'Always stop at the traffic lights when they’re red.', 'đèn giao thông', 'Luôn dừng ở đèn giao thông khi đèn đỏ.', 'n pl'],
    ['pavement', '/ˈpeɪvmənt/', 'B1*', 'Please walk on the pavement, not in the street.', 'vỉa hè', 'Hãy đi bộ trên vỉa hè, đừng đi dưới lòng đường.', 'n'],
    ['crossroads', '/ˈkrɒsrəʊdz/', 'B1*', 'Turn left at the crossroads.', 'ngã tư', 'Rẽ trái ở ngã tư.', 'n'],
    ['pedestrian', '/pəˈdestriən/', 'B1*', 'Motorbikes can’t go over a pedestrian bridge.', 'người đi bộ', 'Xe máy không được đi qua cầu đi bộ.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'library': ['borrow books from the library', 'mượn sách ở thư viện'],
    'museum': ['visit a museum', 'tham quan bảo tàng'],
    'opposite': ['opposite the school', 'đối diện trường học'],
    'park': ['go for a walk in the park', 'đi dạo trong công viên'],
    'bank': ['get money from the bank', 'rút tiền ở ngân hàng'],
    'building': ['a tall building', 'một tòa nhà cao'],
    'bridge': ['go over the bridge', 'đi qua cầu'],
    'square': ['meet in the square', 'gặp nhau ở quảng trường'],
    'post office': ['go to the post office', 'đi tới bưu điện'],
    'corner': ['on the corner', 'ở góc đường'],
    'straight on': ['go straight on', 'đi thẳng'],
    'traffic lights': ['stop at the traffic lights', 'dừng ở đèn giao thông'],
    'pavement': ['walk on the pavement', 'đi bộ trên vỉa hè'],
    'crossroads': ['turn left at the crossroads', 'rẽ trái ở ngã tư'],
    'pedestrian': ['a pedestrian bridge', 'cầu đi bộ'] },
  // Easier words for a town. They count as words of the lesson too.
  more: [
    ['street', '/striːt/', 'A1', 'There are a lot of shops in this street.', 'con đường (trong phố)', 'Có nhiều cửa hàng trên con đường này.', 'n'],
    ['market', '/ˈmɑːkɪt/', 'A1', 'My mother goes to the market every morning.', 'chợ', 'Mẹ tôi đi chợ mỗi sáng.', 'n'],
    ['hospital', '/ˈhɒspɪtl/', 'A1', 'Thu works in a big hospital.', 'bệnh viện', 'Thu làm việc trong một bệnh viện lớn.', 'n'],
    ['cinema', '/ˈsɪnəmə/', 'A1', 'We’re going to the cinema tonight.', 'rạp chiếu phim', 'Tối nay chúng tôi đi xem phim ở rạp.', 'n'],
    ['station', '/ˈsteɪʃn/', 'A1', 'Is there a bus station near here?', 'nhà ga, bến xe', 'Có bến xe nào gần đây không?', 'n'],
    ['supermarket', '/ˈsuːpəmɑːkɪt/', 'A1', 'The supermarket is open until ten.', 'siêu thị', 'Siêu thị mở cửa đến mười giờ.', 'n'],
    ['bus stop', '/ˈbʌs stɒp/', 'A1*', 'Wait for me at the bus stop.', 'trạm xe buýt', 'Chờ mình ở trạm xe buýt nhé.', 'n'],
    ['temple', '/ˈtempl/', 'A2*', 'There’s an old temple in our village.', 'ngôi chùa, ngôi đền', 'Có một ngôi chùa cổ ở làng tôi.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { library: 'librar(?:y|ies)', museum: 'museums?', park: 'parks?', bank: 'banks?', building: 'buildings?', bridge: 'bridges?', square: 'squares?', 'post office': 'post offices?', corner: 'corners?', pavement: 'pavements?', pedestrian: 'pedestrians?', street: 'streets?', market: 'markets?', hospital: 'hospitals?', cinema: 'cinemas?', station: 'stations?', supermarket: 'supermarkets?', 'bus stop': 'bus stops?', temple: 'temples?' },
  // The town map. [key, place, sentence]
  towns: [['t1', 'Library', 'It’s opposite the park.'], ['t2', 'Museum', 'It’s on the corner, next to the library.'], ['t3', 'Post office', 'It’s opposite the market.'], ['t4', 'Bank', 'It’s between the post office and the river.'], ['t5', 'Park', 'It’s next to the cinema.'], ['t6', 'Cinema', 'It’s opposite the museum.'], ['t7', 'Bus stop', 'It’s in front of the market.'], ['t8', 'Hospital', 'It’s on the other side of the river.']],
  pairs: [['pack', 'back'], ['pie', 'buy'], ['pear', 'bear'], ['cap', 'cab'], ['rope', 'robe']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/p/', w: 'park', pose: 'lips', then: 'rest', air: 'mouth', voice: 0, stop: 1, v: 'THbJJio-jdM', how: ['Close your lips and stop the air.', 'Open your lips fast. Let the air go: p! Do not use your voice.', 'Hold some paper in front of your mouth. It moves when you say park, but not when you say bark.'] },
    { s: '/b/', w: 'bank', pose: 'lips', then: 'rest', air: 'mouth', voice: 1, stop: 1, v: '7JOPv25Gqz0', how: ['Your lips are in the same place as for /p/. Close them.', 'Now use your voice and open your lips. There is only a little air.', 'At the end of a word (cab, job), close your lips and make the vowel a little longer.'] },
    { s: '/v/', w: 'pavement', pose: 'bite', air: 'mouth', voice: 1, v: 'mO04G0v5a_c', how: ['Put your top teeth on your bottom lip.', 'Push the air out and use your voice: vvvvv.', 'Say pave, then ment. Do not say “payment”.'] },
    { s: '/str/', w: 'straight', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Start with a long s: ssss.', 'Your tongue goes up and stops the air for /t/. Then go quickly to /r/.', 'Do not put a vowel between the sounds. Straight has one part, not three.'] },
    { s: '/kw/', w: 'square', pose: 'velar', then: 'back', air: 'mouth', voice: 0, stop: 1, how: ['Say s. Then lift the back of your tongue and stop the air: /k/.', 'Make your lips small and round for /w/.', 'Say it in one part: square. Do not say “se-quare”.'] }],
  aloud: ['Is there a bank near here?', 'The park is opposite the library.', 'Go past the post office.', 'Turn left at the traffic lights.', 'The bus stop is near the bridge.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'a or the; places and directions', lead: 'Use <b>a</b> or <b>the</b> before a place in town. Use words like <b>opposite</b> to say where it is, and words like <b>past</b> and <b>over</b> to say how to get there.',
    // [word, use, example, clip]
    own: [['a / an', 'one of many, or the first time', 'Is there {a} bank near here?', 8], ['the', 'we know which one', '{The} bank is next to the park.', 9], ['the', 'there is only one here', 'My house is near {the} river.', 10], ['the', 'places in town that people often go to', 'I’m going to {the} cinema.', 11], ['the', 'the end, the top, the left, the same', 'It’s at {the} end of the street.', 12], ['no the', 'home, work, school, bed', 'She’s going home.', 13]],
    names: [['opposite, next to, between', 'where a place is', 'The bank is [opposite] the park.', 14], ['on the corner', 'where two streets meet', 'There’s a café [on the corner].', 15], ['past', 'you see it, but you do not stop', 'Walk [past] the school.', 20], ['over / under', 'go up and across it / go below it', 'Go [over] the bridge.', 21], ['along / across', 'follow it / go from one side to the other', 'Walk [along] the river.', 22], ['through', 'go in on one side and out on the other', 'Walk [through] the park.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the words for places and directions
    patterns: [
      ['Say where it is', '{The} + place + is + [opposite / next to] + {the} + place', '{The} library is [opposite] {the} park.', 'g-5'],
      ['Ask the way', 'Excuse me, is there {a} … near here? / where’s {the} …?', 'Excuse me, where’s {the} post office?', 'g-7'],
      ['Tell the way', '[Go / Turn / Walk / Take] …', '[Turn left] at {the} traffic lights.', 'g-6'],
      ['Negative', '[Don’t] + verb', '[Don’t cross] {the} street here.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['First a, then the', 'trang', 'There’s {a} park in my town. {The} park is next to {the} river.', 'g-1', 'The first time, say a park. After that we know which park, so say the park.'],
      ['Say where a place is', 'linh', '{The} bank is [between] {the} library and {the} museum.', 'g-2', 'Between needs two places.'],
      ['Ask the way', 'minho', 'Excuse me, how do I get to {the} station?', 'g-3', 'Start with Excuse me. It is polite.'],
      ['Tell somebody the way', 'emma', 'Go [straight on] and [turn right] at {the} crossroads.', 'g-4', 'Start with the verb. You do not need you.'],
      ['Say how to move', 'daniel', 'Walk [through] {the} park and go [over] {the} bridge.', 'g-17', 'You can use two or three of these words in one sentence.'],
      ['Finish the directions', 'nam', '{The} market is at {the} end of {the} street, on {the} left.', 'g-18', 'Say on the left or on the right for a place.']],
    notes: [
      ['a or the?', 'Is there <b>a</b> bank near here? (any bank is fine) · Where’s <b>the</b> bank? (we both know which bank)'],
      ['go to the or go to?', 'go to <b>the</b> cinema, <b>the</b> bank, <b>the</b> post office, <b>the</b> market · go to work, go to school, go to bed · go <b>home</b> (no to, no the)'],
      ['Left and right', 'Turn <b>left</b>. (you move) · It’s <b>on the left</b>. (a place) · Take <b>the first street on the right</b>.']],
    // [wrong, right, why]
    careful: [
      ['Is there the bank near here?', 'Is there a bank near here?', 'You do not know which bank, so use a.'],
      ['I’m going to cinema.', 'I’m going to the cinema.', 'Say the cinema, the bank, the post office.'],
      ['I’m going to the home.', 'I’m going home.', 'Go home has no to and no the.'],
      ['The bank is opposite with the park.', 'The bank is opposite the park.', 'In Vietnamese you say “đối diện với”. In English, put the place after opposite.'],
      ['Turn to left.', 'Turn left.', 'You do not need to after turn.'],
      ['Go pass the school.', 'Go past the school.', 'Pass is a verb. After go or walk, use past.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    a: ['a or the', 'First time: <b>a</b> park. After that: <b>the</b> park. Only one: <b>the</b> river.'],
    town: ['the cinema, but home', 'go to <b>the</b> cinema, <b>the</b> bank · go to work, go to school, go <b>home</b>'],
    place: ['Where is it?', '<b>opposite</b> the park, <b>next to</b> the bank, <b>between</b> two shops, <b>on</b> the corner'],
    move: ['past, over, through', 'go <b>past</b> a shop, <b>over</b> a bridge, <b>through</b> a park, <b>along</b> a river'],
    dir: ['Directions', 'Start with the verb: <b>Go</b> straight on. <b>Turn</b> left. <b>Don’t</b> turn right.'],
    ask: ['Ask the way', 'Excuse me, <b>is there a</b> bank near here? <b>How do I get to</b> the station?'] },
  items: [
    { t: 'pick', q: 'Is there _ bank near here?', o: ['a', 'the', 'any'], a: 'a', p: 'a' },
    { t: 'pick', q: 'There’s a park here. _ park is very big.', o: ['A', 'The', 'An'], a: 'The', p: 'a' },
    { t: 'pick', q: 'Our house is next to _ river.', o: ['an', 'the', 'some'], a: 'the', p: 'a' },
    { t: 'pick', q: 'We’re going to _ cinema tonight.', o: ['the', 'an', 'at'], a: 'the', p: 'town' },
    { t: 'pick', q: 'It’s late. I’m going _.', o: ['to home', 'the home', 'home'], a: 'home', p: 'town' },
    { t: 'pick', q: 'The library is opposite _ museum.', o: ['the', 'of', 'with'], a: 'the', p: 'place' },
    { t: 'pick', q: 'The bank is _ the park and the school.', o: ['opposite', 'between', 'next'], a: 'between', p: 'place' },
    { t: 'pick', q: 'There’s a café _ the corner.', o: ['between', 'over', 'on'], a: 'on', p: 'place' },
    { t: 'pick', q: 'Go _ the bridge to the other side of the river.', o: ['over', 'under', 'between'], a: 'over', p: 'move' },
    { t: 'pick', q: 'Walk _ the bank, but don’t stop there.', o: ['pass', 'past', 'on'], a: 'past', p: 'move' },
    { t: 'pick', q: 'Go _ the park and out on the other side.', o: ['between', 'through', 'over'], a: 'through', p: 'move' },
    { t: 'pick', q: 'Turn _ at the traffic lights.', o: ['to left', 'left', 'the left'], a: 'left', p: 'dir' },
    { t: 'pick', q: '_ cross the street here. It’s dangerous.', o: ['Don’t', 'No', 'Not'], a: 'Don’t', p: 'dir' },
    { t: 'pick', q: 'Excuse me, how _ to the station?', o: ['I get', 'do I get', 'get I'], a: 'do I get', p: 'ask' },
    { t: 'pick', q: 'Excuse me, _ the post office?', o: ['where’s', 'is there', 'there’s'], a: 'where’s', p: 'ask' },
    { t: 'judge', q: 'My mother is going to bank.', fix: 'My mother is going to the bank.', p: 'town' },
    { t: 'judge', q: 'The market is at the end of the street.', p: 'a' },
    { t: 'judge', q: 'The park is opposite with the library.', fix: 'The park is opposite the library.', p: 'place' },
    { t: 'judge', q: 'Go straight on and turn right.', p: 'dir' },
    { t: 'judge', q: 'Go pass the hospital.', fix: 'Go past the hospital.', p: 'move' },
    { t: 'judge', q: 'My father goes to work by bus.', p: 'town' },
    { t: 'judge', q: 'Is there the museum in your town?', fix: 'Is there a museum in your town?', p: 'a' },
    { t: 'judge', q: 'We walk along the river every evening.', p: 'move' },
    { t: 'judge', q: 'The bank is next the cinema.', fix: 'The bank is next to the cinema.', p: 'place' },
    { t: 'judge', q: 'Excuse me, is there a bus stop near here?', p: 'ask' },
    { t: 'judge', q: 'You turn to right at the corner.', fix: 'Turn right at the corner.', p: 'dir' },
    { t: 'order', a: 'Turn|left|at|the|traffic|lights|.', p: 'dir' },
    { t: 'order', a: 'Is|there|a|library|near|here|?', p: 'ask' },
    { t: 'order', a: 'Go|over|the|bridge|and|turn|right|.', p: 'move' },
    { t: 'order', a: 'The|park|is|opposite|the|museum|.', p: 'place' },
    { t: 'order', a: 'How|do|I|get|to|the|market|?', p: 'ask' },
    { t: 'order', a: 'The|bank|is|at|the|end|of|the|street|.', p: 'a' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['Is', 'ɪ:IH|IY|AH z:Z'], ['there', 'ð:DH? eə:EH|EY|AE|IH|ER|AH r:R?'], ['a', 'ə:AH|EY|IH|ER?'], ['bank', 'ˈb:B æ:AE|EH|AH|AA|EY ŋ:NG|N k:K'], ['near', 'ˈn:N ɪə:IH|IY|EH|ER r:R?'], ['here?', 'ˈh:HH ɪə:IH|IY|EH|ER r:R?']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['park', 'ˈp:P ɑː:AA|AO|AH|AE k:K'], ['is', 'ɪ:IH|IY|AH z:Z'], ['opposite', 'ˈɒ:AA|AO|AH|OW p:P ə:AH|IH|ER? z:Z|S ɪ:IH|AH|IY t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['library.', 'ˈl:L aɪ:AY|AA|AH b:B r:R ə:EH|AH|ER? r:R? i:IY|IH']],
    [['Go', 'ˈɡ:G əʊ:OW|AH|AO'], ['past', 'ˈp:P ɑː:AE|AA|AH|AO s:S t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['post', 'ˈp:P əʊ:OW|AO|AH s:S t:T?'], ['office.', 'ɒ:AO|AA|AH|OW f:F ɪ:IH|AH|IY s:S']],
    [['Turn', 'ˈt:T ɜː:ER|AH n:N'], ['left', 'ˈl:L e:EH|AE|AH f:F t:T?'], ['at', 'ə:AE|AH|EH|IH? t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['traffic', 'ˈt:T|CH r:R æ:AE|EH|AH|AA f:F ɪ:IH|IY|AH k:K'], ['lights.', 'ˈl:L aɪ:AY|AA|AH t:T? s:S']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['bus', 'ˈb:B ʌ:AH|AA|AO s:S'], ['stop', 's:S t:T ɒ:AA|AO|AH|OW p:P'], ['is', 'ɪ:IH|IY|AH z:Z'], ['near', 'ˈn:N ɪə:IH|IY|EH|ER r:R?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['bridge.', 'ˈb:B r:R ɪ:IH|IY|AH dʒ:JH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['far', '/fɑː/', 'not near'], ['slow down', '/ˌsləʊ ˈdaʊn/', 'go more slowly'], ['narrow', '/ˈnærəʊ/', 'not wide'], ['wave', '/weɪv/', 'move your hand to say hello']],
  dialogue: [['Bao', 'Hello, is that Mrs Hanh? This is Bao. I’ve got a birthday cake for you, but I can’t find your house.'], ['Mrs Hanh', 'Oh, good! Where are you now?'], ['Bao', 'I’m in front of a big supermarket. There’s a cinema opposite.'], ['Mrs Hanh', 'Ah, that’s too far. Go back to the crossroads and turn right at the traffic lights.'], ['Bao', 'Right? But the map on my phone says turn left.'], ['Mrs Hanh', 'Don’t listen to your phone! It always sends people to the river. Every week I see a driver with wet shoes.'], ['Bao', 'OK, right at the traffic lights. Now I’m going past a bank and a post office.'], ['Mrs Hanh', 'Good. Go over the small bridge, and then slow down. There’s a school on the corner, and there are always children on the pavement at this time.'], ['Bao', 'Yes, I can see them. And after the school?'], ['Mrs Hanh', 'Take the first street on the left. It’s very narrow, so leave your motorbike next to the temple and walk.'], ['Bao', 'Walk? With a big cake?'], ['Mrs Hanh', 'It’s only fifty metres. My house is between a noodle shop and a house with a blue door.'], ['Bao', 'I’m standing in front of it now, but there isn’t anybody here.'], ['Mrs Hanh', 'Look up. I’m on the balcony. I’m waving at you!'], ['Bao', 'Oh, hello! Happy birthday, Mrs Hanh! Who’s the big cake for? Is there a party?'], ['Mrs Hanh', 'It isn’t my birthday. The cake is for my neighbour, Daniel. It’s a surprise, so please speak quietly. He’s standing behind you!']],
  times: [[0.05,0.65,0.8,1.02,1.35,2.17,2.38,2.58,3.48,3.62,3.78,3.88,4.35,4.65,4.78,4.97,5.1,5.2,5.48,5.78,5.98,6.3],[0.05,0.32,0.7,0.9,1.0,1.12,1.41],[0.05,0.2,0.35,0.57,0.64,0.8,1.18,2.25,2.5,2.7,3.18,3.59],[0.05,0.35,0.62,0.88,1.35,1.5,1.72,1.8,1.9,2.52,2.65,2.98,3.2,3.28,3.38,3.75,4.09],[0.05,0.78,0.9,1.05,1.32,1.45,1.7,2.08,2.35,2.68,2.99],[0.05,0.32,0.65,0.75,1.0,1.72,1.9,2.35,2.7,3.07,3.17,3.3,3.97,4.27,4.52,4.7,4.87,4.95,5.45,5.62,5.87,6.27],[0.05,0.85,1.1,1.18,1.3,1.72,2.55,2.88,3.08,3.42,3.78,3.9,4.22,4.32,4.45,4.8,5.13],[0.05,0.48,0.68,0.88,1.02,1.38,1.8,1.9,2.12,2.45,3.25,3.45,3.58,3.95,4.03,4.18,4.62,4.72,4.9,5.1,5.55,6.1,6.18,6.3,6.78,6.88,7.08,7.46],[0.05,0.45,0.57,0.8,0.98,1.48,1.6,1.95,2.1,2.44],[0.05,0.32,0.48,0.78,1.1,1.19,1.32,2.1,2.3,2.58,3.08,3.3,3.52,3.7,4.28,4.53,4.6,4.7,5.12,5.3,5.67],[0.05,0.7,0.82,0.95,1.23,1.49],[0.05,0.25,0.65,1.0,1.98,2.22,2.62,2.78,3.08,3.2,3.62,4.0,4.1,4.2,4.6,4.72,4.82,5.12,5.42],[0.05,0.25,0.7,0.88,1.1,1.23,1.35,1.9,2.02,2.15,2.52,3.15,3.47],[0.05,0.28,0.6,0.78,0.85,0.98,1.6,1.8,2.17,2.35,2.52],[0.05,0.38,1.18,1.48,1.95,2.28,2.92,3.15,3.25,3.5,3.85,4.28,4.42,4.62,4.75,5.21],[0.05,0.15,0.38,0.57,1.45,1.6,1.92,2.08,2.2,2.4,2.78,3.32,3.48,3.58,4.3,4.5,4.8,5.1,6.0,6.15,6.6,7.08,7.23]],
  items: [
    { q: 'Where is Bao when he calls Mrs Hanh?', o: ['Near a supermarket', 'At the crossroads', 'On a small bridge', 'Next to a temple'], a: 0, why: '“I’m in front of a big supermarket. There’s a cinema opposite.”' },
    { q: 'What is the problem with the map on the phone?', o: ['It is very slow.', 'It shows people the wrong way.', 'Bao cannot read it.', 'It does not show the river.'], a: 1, why: 'The map says left, but the right way is right. “It always sends people to the river.”' },
    { q: 'Why does Bao have to walk with the cake?', o: ['The bridge is closed.', 'There are children in the street.', 'His motorbike is broken.', 'The street is not wide enough.'], a: 3, why: '“It’s very narrow, so leave your motorbike next to the temple and walk.”' },
    { q: 'Why can’t Bao see Mrs Hanh at first?', o: ['She is in the noodle shop.', 'He is at the wrong house.', 'She is above him.', 'She is not at home.'], a: 2, why: '“Look up. I’m on the balcony.”' },
    { q: 'What do we understand at the end?', o: ['Mrs Hanh is angry with Bao.', 'Daniel probably knows about the cake now.', 'The cake is for the wrong person.', 'There isn’t a party.'], a: 1, why: 'Bao talks about the birthday, the big cake and a party, and Daniel is standing behind him.' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.62,1.1,1.25,1.48,1.55,2.08,2.3,2.65],[0.05,0.52,0.92,1.32,1.5,1.59,1.72,2.1,2.8,2.9,3.08,3.68],[0.05,0.42,0.66,0.98,1.12,1.3,1.62],[0.05,0.48,0.62,1.0,1.25,2.08,2.33,2.68,3.22,3.55,3.68,4.03,4.62,4.78,5.15,5.38,5.48,5.58,6.0,6.37],[0.05,0.3,0.38,0.48,0.85,1.48,2.17,2.3,2.59],[0.05,0.32,0.62,0.82,0.98,1.42,1.55,1.78,2.02,2.2,2.58,3.48,3.58,4.22,4.4,4.85,4.97,6.0,6.18,6.32,6.7,7.1,7.56],[0.05,0.38,0.48,0.8,1.3,1.62,1.78,1.92,2.3,2.4,2.6,2.7,3.5,3.72,3.85,4.12,4.48],[0.05,0.28,1.18,1.32,1.62,1.95,2.43],[0.05,0.25,0.57,0.78,0.98,1.1],[0.05,0.25,0.7,1.6,1.7,2.28,2.45,2.85,3.05,3.49],[0.05,0.62,0.82,1.0,1.1,1.23,1.52,1.65,1.75,2.0],[0.03,0.38,0.53,0.65,1.2,2.05,2.15,2.4,2.53,2.83,3.08,3.73,3.82,3.98,4.85,5.08,5.58]],
  dialogue: [['Lucy', 'Excuse me. Is there a museum near here?'], ['Mr Tan', 'Yes, there is. It’s in the main square. Are you walking?'], ['Lucy', 'Yes, I am. Is it far?'], ['Mr Tan', 'No, it’s about ten minutes. Go straight on, past the post office, and turn left at the traffic lights.'], ['Lucy', 'Left at the traffic lights. OK. And then?'], ['Mr Tan', 'Then walk through the park and go over the small bridge. The museum is opposite the library. It’s a tall yellow building.'], ['Lucy', 'Past the post office, left, through the park and over the bridge. Thank you very much!'], ['Mr Tan', 'You’re welcome. But there’s one problem.'], ['Lucy', 'Oh no! What is it?'], ['Mr Tan', 'It’s Monday today. The museum is closed on Monday.'], ['Lucy', 'Really? So why are you telling me the way?'], ['Mr Tan', 'Because it’s a beautiful walk! And there’s a very good café on the corner. It’s mine!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Where is your hometown? Is it big or small?', ['My hometown is … in …', 'It’s a … town near …']],
    ['What places are there in the centre of your town?', ['There’s a … and there are …', 'There isn’t a …, but there’s a …']],
    ['Is there a market near your home? Where is it?', ['Yes, there is. It’s opposite …', 'It’s on the corner of …']],
    ['How do you get from your home to the market?', ['Go straight on and turn …', 'Go past the …, then …']],
    ['Where do you like to meet your friends? Why there?', ['We usually meet in … because …', 'I like …, where we can …']],
    ['How often do you go to the library or a museum?', ['I go to the … once a …', 'I never go to …, but …']],
    ['Is your street quiet or noisy? Why?', ['My street is … because …', 'It’s noisy in the …, but …']],
    ['Is your town good for pedestrians?', ['Yes, because the pavements …', 'Not really. There are … on the pavement.']],
    ['A visitor has one day in your town. Where can they go?', ['They can visit … in the morning.', 'The best place is …, where …']],
    ['What does your town need: a new park, a bridge or a cinema? Why?', ['My town needs a … because …', 'There isn’t a …. That’s why …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. You come from Fremantle, a small old town by the sea in Australia, where there is a big market, an old prison that is now a museum, and a lot of cafés. In Can Tho you live near a market, you often go for a walk along the river in the evening, and you get lost very easily.',
    lesson: 'places in a town and directions, with a / the (Is there a bank near here? The bank is opposite the park.), opposite, next to, between, on the corner, and go past, over, through, along; Turn left, Go straight on.',
    first: 'Hi! It’s Emma. I’m standing in a street in Can Tho, and I’m lost again! I love walking in new towns. Tell me about your hometown. Where is it?',
    hints: ['My hometown is …', 'There’s a … opposite the …', 'Go straight on and turn …'], words: ['square', 'pavement', 'traffic lights', 'opposite'],
    goals: ['the learner’s hometown and where it is', 'two or three places in the town', 'where one of these places is, with a word such as opposite, next to or on the corner', 'how to get from the learner’s home to the market or another place', 'a place that the learner likes and the reason', 'if the town is good for pedestrians', 'something that the town needs, and why', 'the learner asks Emma the way to a place or a question about her hometown (invite them to ask it)'] },
  react: ['Oh, is it far from here?', 'And where do people meet?', 'Me too! I love walking there.', 'Really? There isn’t one in my town!', 'Is it noisy at night?'],
  extra: [['in the centre of', '/ɪn ðə ˈsentər əv/', 'A2*', 'The market is in the centre of the town.'], ['a five-minute walk from', '/ə ˌfaɪv mɪnɪt ˈwɔːk frəm/', 'B1*', 'My house is a five-minute walk from the river.'], ['be famous for', '/bi ˈfeɪməs fɔː/', 'A2*', 'Ca Mau is famous for its crabs.']],
  model: 'My hometown is Ca Mau, a small city in the south of Viet Nam. My house is a five-minute walk from the market. There’s a park opposite the market, and there’s a library near it as well. I often go to the park, where I meet my friends. The city is famous for its crabs, so there are both big restaurants and small food stalls. My street is noisy in the morning. That’s why I like it best in the evening.'
};
LESSON.sample = ['Excuse me, where’s the post office?', 'Go straight on. It’s opposite the bank.'];      // the two examples in the Start tab
// What you see and hear when you press a place on the map.
LESSON.spot = ([, n, s]) => `Where’s the ${n.toLowerCase()}? ${s}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/p/', '/b/'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['library', 'museum', 'post office', 'bank'], ['bridge', 'pavement', 'corner', 'park'], ['traffic lights', 'crossroads', 'square', 'pedestrian'], ['museum', 'library', 'bank', 'bridge'], ['park', 'square', 'pavement', 'building'], ['bank', 'museum', 'post office', 'library'], ['pavement', 'crossroads', 'bridge', 'corner'], ['opposite', 'straight on', 'corner', 'building'], ['post office', 'bank', 'museum', 'park'], ['crossroads', 'pavement', 'bridge', 'pedestrian']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which verb goes with these words? Choose the verb.', items: [['_ a book from the library', 'borrow'], ['_ a museum with your class', 'visit'], ['_ some money from the bank', 'get'], ['_ at the traffic lights', 'stop'], ['_ left at the crossroads', 'turn'], ['_ your friends in the square', 'meet'], ['_ straight on for five minutes', 'go'], ['_ on the pavement, not in the street', 'walk'], ['_ over the bridge', 'go'], ['_ right on the corner', 'turn']].map(([q, a]) => ({ q, a, o: ['borrow', 'get', 'go', 'meet', 'stop', 'turn', 'visit', 'walk'], hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“I haven’t got any money with me.” “We can _. It’s next door.”', 'get money from the bank', 'bank'], ['“Can I ride my motorbike here?” “No, this is _.”', 'a pedestrian bridge', 'pedestrian'], ['“I never buy books.” “Me neither. I _.”', 'borrow books from the library', 'library'], ['“It’s cool this evening.” “Let’s _.”', 'go for a walk in the park', 'park'], ['“Do I turn here?” “No, _ for a hundred metres.”', 'go straight on', 'straight on'], ['“I want to send this letter today.” “Then _ now. It closes at five.”', 'go to the post office', 'post office'], ['“The market is on the other side of the river.” “So we need to _.”', 'go over the bridge', 'bridge'], ['“Hey! The light is red!” “Sorry! I know I have to _.”', 'stop at the traffic lights', 'traffic lights'], ['“It’s raining. What can we do?” “We can _. There are some very old boats in it.”', 'visit a museum', 'museum'], ['“Which house is yours?” “The blue one _, where the two streets meet.”', 'on the corner', 'corner']].map(([q, a, w]) => ({ q, a, o: ['a pedestrian bridge', 'borrow books from the library', 'get money from the bank', 'go for a walk in the park', 'go over the bridge', 'go straight on', 'go to the post office', 'on the corner', 'stop at the traffic lights', 'visit a museum'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Which sound does the word have: /p/ or /b/? Say the word, then choose. After your answer you hear the word.', items: [['park', 0], ['bank', 1], ['library', 1], ['opposite', 0], ['bridge', 1], ['map', 0], ['pavement', 0], ['neighbour', 1], ['stop', 0], ['job', 1]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], ipa: 1, after: 'x-' + w, hint: 'Hold your hand in front of your mouth. With /p/ you feel the air. With /b/ you use your voice.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['pack', 'back', 0], ['pie', 'buy', 1], ['pear', 'bear', 0], ['cap', 'cab', 1], ['rope', 'robe', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['Excuse me, is there _ bus stop near here?', 'a', ['a', 'the', 'some']], ['There’s a museum in our town. _ museum is very old.', 'The', ['A', 'An', 'The']], ['The bank is _ the post office and the park.', 'between', ['opposite', 'between', 'next to']], ['Go _ the bridge. The hospital is on the other side.', 'over', ['over', 'on', 'between']], ['My sister is at _ now. She finishes at five.', 'work', ['the work', 'work', 'a work']], ['Turn right _ the crossroads.', 'at', ['on', 'to', 'at']], ['The cinema is _ the library.', 'opposite', ['opposite', 'opposite with', 'opposite of']], ['_ park here. The street is too narrow.', 'Don’t', ['Not', 'Don’t', 'No']], ['Walk _ the school. The market is after it.', 'past', ['pass', 'on', 'past']], ['The café is on _ left, next to the bank.', 'the', ['the', 'a', 'at']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it one of many, or do we know which one? Are you saying where a place is, or how to get there?' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['Is there the bank in this street?', ['Is there a bank in this street?'], 'You do not know which bank.'], ['We’re going to cinema tonight.', ['We’re going to the cinema tonight.'], 'One small word is missing before cinema.'], ['The park is opposite of the school.', ['The park is opposite the school.'], 'Do you need a word after opposite?'], ['Turn to left at the corner.', ['Turn left at the corner.', 'Turn left on the corner.'], 'Which word do you not need after turn?'], ['Go pass the post office.', ['Go past the post office.'], 'Pass is a verb. Which word goes after go?'], ['The bank is next the library.', ['The bank is next to the library.'], 'One small word is missing after next.'], ['It’s late. Let’s go to home.', ['It’s late. Let’s go home.'], 'Home is different from other places. Which word do you not need?'], ['Excuse me, where the station is?', ['Excuse me, where’s the station?', 'Excuse me, where is the station?'], 'Look at the order of the words in the question.'], ['Not cross the street here.', ['Don’t cross the street here.', 'Do not cross the street here.'], 'How do you start a negative direction?'], ['The museum is in the corner of the street.', ['The museum is on the corner of the street.'], 'In a room, say in the corner. In a street, which word do you need?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Make directions or questions. Write a or the where you need it. Example: turn left / at / traffic lights → Turn left at the traffic lights.', items: [
    ['turn right / at / crossroads', ['Turn right at the crossroads.']], ['go over / bridge', ['Go over the bridge.']], ['walk / through / park', ['Walk through the park.']], ['is there / bank / near here?', ['Is there a bank near here?']], ['library / be / opposite / museum', ['The library is opposite the museum.']], ['not / turn / left', ['Don’t turn left.', 'Do not turn left.']], ['go / past / post office', ['Go past the post office.']], ['how / I / get to / station?', ['How do I get to the station?', 'How can I get to the station?']], ['it / be / on / right', ['It’s on the right.', 'It is on the right.']], ['I / go / home / now', ['I’m going home now.', 'I am going home now.', 'I go home now.']]].map(([big, a]) => ({ big, a, long: 1, hint: 'Directions start with a verb. Questions start with is there, where or how. Then think: a or the?' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: I’m going to bank. → I’m going to the bank.', items: [
    ['There’s the good café near my school. Do you know it?', ['There’s a good café near my school. Do you know it?'], 'It is the first time you talk about this café.'], ['There’s a market here. A market opens at five.', ['There’s a market here. The market opens at five.'], 'Now we know which market.'], ['My father is going to the work.', ['My father is going to work.'], 'Work is like school and bed. Which word do you not need?'], ['You turn to right at the bank.', ['Turn right at the bank.', 'You turn right at the bank.'], 'Which word do you not need after turn?'], ['Walk pass the market.', ['Walk past the market.'], 'Pass is a verb. Which word goes after walk?'],
    ['Go over the bridge to the other side of river.', ['Go over the bridge to the other side of the river.'], 'One small word is missing at the end.'], ['Excuse me, how I get to the museum?', ['Excuse me, how do I get to the museum?', 'Excuse me, how can I get to the museum?'], 'A verb is missing in the question.'], ['The post office is at end of the street.', ['The post office is at the end of the street.'], 'Which word goes before end?'], ['The bank is on left.', ['The bank is on the left.'], 'Which word goes before left when it is a place?'], ['No turn left here. Go straight on.', ['Don’t turn left here. Go straight on.', 'Do not turn left here. Go straight on.'], 'How do you start a negative direction?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['You send letters and parcels from here.', 'post office', ['bank', 'post office', 'library', 'museum']], ['Red, yellow and green. They tell drivers when to stop.', 'traffic lights', ['traffic lights', 'crossroads', 'pavement', 'corner']], ['You can see old or interesting things in this building.', 'museum', ['bank', 'square', 'park', 'museum']], ['A person who is walking in a town.', 'pedestrian', ['building', 'pavement', 'pedestrian', 'corner']], ['A place where two streets cross.', 'crossroads', ['bridge', 'crossroads', 'square', 'pavement']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['library', 'bridge', 'square', 'corner', 'building'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['Children play football under the trees in the _.', 'park'], ['She works in a _. She counts money all day.', 'bank'], ['Our houses are _ each other, so I can see into her kitchen.', 'opposite'], ['There are motorbikes on the _, so people have to walk in the street.', 'pavement'], ['Don’t turn left or right. Go _ on.', 'straight']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: a[0] == 'straight' ? 'w-straight-on' : 'w-' + a[0] })),
    ...[['borrow … from the library', 'a building', ['a book', 'a magazine', 'a building', 'some books'], 'library'], ['a pedestrian …', 'letter', ['bridge', 'street', 'letter', 'crossing'], 'pedestrian'], ['go …', 'the museum', ['straight on', 'the museum', 'home', 'over the bridge'], 'straight on'], ['on the …', 'straight on', ['corner', 'pavement', 'left', 'straight on'], 'corner'], ['get money from …', 'the traffic lights', ['the traffic lights', 'the bank', 'your parents', 'your job'], 'bank']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Lucy and Mr Tan. Write one word.', items: [['The museum is in the main _.', 'square'], ['Lucy can walk there in about _ minutes.', 'ten', '10'], ['First, Lucy has to go past the post _.', 'office'], ['She has to turn _ at the traffic lights.', 'left'], ['Then she walks through the _.', 'park'], ['The museum is opposite the _.', 'library'], ['It’s a tall _ building.', 'yellow'], ['The museum is closed on _.', 'Monday']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Lucy is going to the museum by bus.', 1], ['Lucy says the directions again.', 0], ['The bridge is very big.', 1], ['Lucy can visit the museum today.', 1], ['Mr Tan has got a café.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
