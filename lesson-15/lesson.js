// The content of Lesson 15. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l15',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['journey', '/ˈdʒɜːni/', 'A1', 'It was a long journey, and we were tired.', 'chuyến đi', 'Đó là một chuyến đi dài, và chúng tôi đã mệt.', 'n'],
    ['ticket', '/ˈtɪkɪt/', 'A1', 'You can buy a ticket on your phone.', 'vé', 'Bạn có thể mua vé trên điện thoại.', 'n'],
    ['station', '/ˈsteɪʃn/', 'A1', 'Let’s meet at the station at six.', 'nhà ga, bến', 'Chúng ta gặp nhau ở nhà ga lúc sáu giờ nhé.', 'n'],
    ['arrive', '/əˈraɪv/', 'A1', 'What time do we arrive in Can Tho?', 'đến nơi', 'Mấy giờ chúng ta đến Cần Thơ?', 'v'],
    ['miss', '/mɪs/', 'A1', 'Hurry up, or we’ll miss the bus!', 'lỡ, trễ (chuyến)', 'Nhanh lên, không thì chúng ta lỡ chuyến xe buýt!', 'v'],
    ['traffic', '/ˈtræfɪk/', 'A1', 'There’s a lot of traffic on the bridge today.', 'xe cộ, giao thông', 'Hôm nay có nhiều xe cộ trên cầu.', 'n'],
    ['bus stop', '/ˈbʌs stɒp/', 'A1*', 'Three people were waiting at the bus stop.', 'trạm xe buýt', 'Ba người đang chờ ở trạm xe buýt.', 'n'],
    ['train', '/treɪn/', 'A1', 'I like to travel by train.', 'tàu hỏa', 'Tôi thích đi bằng tàu hỏa.', 'n'],
    ['driver', '/ˈdraɪvə/', 'A1', 'My uncle is a careful driver.', 'tài xế, người lái xe', 'Chú tôi là một người lái xe cẩn thận.', 'n'],
    ['platform', '/ˈplætfɔːm/', 'A2', 'The train to Hanoi leaves from platform two.', 'sân ga', 'Tàu đi Hà Nội khởi hành từ sân ga số hai.', 'n'],
    ['passenger', '/ˈpæsɪndʒə/', 'A2', 'He was the only passenger on the bus.', 'hành khách', 'Ông ấy là hành khách duy nhất trên xe buýt.', 'n'],
    ['motorbike', '/ˈməʊtəbaɪk/', 'A2*', 'Can your grandmother ride a motorbike?', 'xe máy', 'Bà của bạn có biết chạy xe máy không?', 'n'],
    ['cross', '/krɒs/', 'A2', 'Look left and right before you cross the road.', 'băng qua', 'Hãy nhìn trái và phải trước khi băng qua đường.', 'v'],
    ['location', '/ləʊˈkeɪʃn/', 'B1', 'The café is in a good location near the market.', 'vị trí, địa điểm', 'Quán cà phê ở một vị trí tốt gần chợ.', 'n'],
    ['destination', '/ˌdestɪˈneɪʃn/', 'B1', 'Our final destination is Phu Quoc.', 'điểm đến', 'Điểm đến cuối cùng của chúng tôi là Phú Quốc.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'journey': ['a long journey', 'một chuyến đi dài'],
    'ticket': ['buy a ticket', 'mua vé'],
    'station': ['at the station', 'ở nhà ga'],
    'arrive': ['arrive in Can Tho', 'đến Cần Thơ'],
    'miss': ['miss the bus', 'lỡ chuyến xe buýt'],
    'traffic': ['a lot of traffic', 'nhiều xe cộ'],
    'bus stop': ['at the bus stop', 'ở trạm xe buýt'],
    'train': ['travel by train', 'đi bằng tàu hỏa'],
    'driver': ['a careful driver', 'người lái xe cẩn thận'],
    'platform': ['from platform two', 'từ sân ga số hai'],
    'passenger': ['the only passenger', 'hành khách duy nhất'],
    'motorbike': ['ride a motorbike', 'chạy xe máy'],
    'cross': ['cross the road', 'băng qua đường'],
    'location': ['in a good location', 'ở một vị trí tốt'],
    'destination': ['our final destination', 'điểm đến cuối cùng của chúng tôi'] },
  // Easier words for travelling. They count as words of the lesson too.
  more: [
    ['bus', '/bʌs/', 'A1', 'The bus to Soc Trang is blue.', 'xe buýt', 'Xe buýt đi Sóc Trăng màu xanh dương.', 'n'],
    ['taxi', '/ˈtæksi/', 'A1', 'It’s raining. Let’s take a taxi.', 'xe taxi', 'Trời đang mưa. Chúng ta đi taxi đi.', 'n'],
    ['plane', '/pleɪn/', 'A1', 'The plane leaves at nine.', 'máy bay', 'Máy bay cất cánh lúc chín giờ.', 'n'],
    ['bicycle', '/ˈbaɪsɪkl/', 'A1', 'She goes to school by bicycle.', 'xe đạp', 'Cô ấy đi học bằng xe đạp.', 'n'],
    ['road', '/rəʊd/', 'A1', 'This road goes to the river.', 'con đường', 'Con đường này đi ra sông.', 'n'],
    ['seat', '/siːt/', 'A2', 'Is this seat free?', 'chỗ ngồi', 'Chỗ này có ai ngồi chưa?', 'n'],
    ['petrol', '/ˈpetrəl/', 'A2', 'We need some petrol for the motorbike.', 'xăng', 'Chúng tôi cần ít xăng cho xe máy.', 'n'],
    ['helmet', '/ˈhelmɪt/', 'A2*', 'Always wear a helmet on a motorbike.', 'mũ bảo hiểm', 'Hãy luôn đội mũ bảo hiểm khi đi xe máy.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { arrive: 'arriv(?:e|es|ed|ing)', miss: 'miss(?:es|ed|ing)?', cross: 'cross(?:es|ed|ing)?', bus: 'bus(?:es)?', 'bus stop': 'bus stops?', 'traffic': 'traffic', bicycle: 'bicycles?' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Clock', 'It was ten past seven in the morning.'], ['t2', 'Bus', 'The bus to Ca Mau was ten minutes late.'], ['t3', 'Driver', 'The driver waited next to the bus.'], ['t4', 'Tickets', 'Three passengers wanted tickets.'], ['t5', 'Motorbike', 'There were two ducks on the motorbike.'], ['t6', 'Old man', 'The old man listened to music.'], ['t7', 'Dog', 'The dog looked at a sandwich.'], ['t8', 'Family', 'The parents were tired, but their son wasn’t.']],
  pairs: [['wait', 'waited'], ['miss', 'missed'], ['arrive', 'arrived'], ['cross', 'crossed'], ['need', 'needed']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/t/', w: 'missed', pose: 'ridge', then: 'near', air: 'mouth', voice: 0, stop: 1, v: '0T1QYByMxrs', how: ['We say missed as one part: /mɪst/. Do not say “miss-ed”.', 'After /s/, put your tongue behind your top teeth and stop the air for /t/.', 'Do not use your voice. It is the same after /p/, /k/, /ʃ/ and /tʃ/: stopped, looked, washed.'] },
    { s: '/d/', w: 'arrived', pose: 'ridge', then: 'near', air: 'mouth', voice: 1, stop: 1, v: 'qA5ZYC89oso', how: ['We say arrived with two parts: /əˈraɪvd/. The e is silent.', 'Use your voice for /v/, and keep it for /d/.', 'Put your tongue behind your top teeth and stop. It is the same in called and travelled.'] },
    { s: '/ɪd/', w: 'waited', pose: 'ih', then: 'ridge', air: 'mouth', voice: 1, v: 's2hkA3d6wiI', vs: 'A lesson on YouTube', how: ['The verb ends with /t/ or /d/: wait, need, want.', 'Add a new short part: wait-id.', 'Clap: wait = one, waited = two.'] },
    { s: '/st/', w: 'station', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Start with a long s: ssss.', 'Your tongue goes up and stops the air for /t/.', 'Do not put a vowel first. Say station, not “e-station” or “sờ-tation”.'] },
    { s: '/tr/', w: 'train', pose: 'ridge', then: 'curl', air: 'mouth', voice: 0, how: ['Put your tongue behind your top teeth and stop the air for /t/.', 'Let the air go, and move the tip of your tongue back for /r/.', 'Say the two sounds quickly: train, traffic, travel.'] }],
  aloud: ['We waited for two hours.', 'The bus arrived late.', 'I missed the last train.', 'She walked across the road.', 'They were tired but happy.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'was, were and the past simple', lead: 'Your last journey is finished, so talk about it in the past. The past of <b>be</b> is <b>was</b> or <b>were</b>. For most other verbs add <b>-ed</b>: <b>wait → waited</b>. These are regular verbs. Verbs such as <b>go → went</b> are irregular: you will learn them in Lesson 16.',
    // [form, when, example, clip]
    own: [['was', 'I, he, she, it', 'The driver {was} very friendly.', 8], ['were', 'you, we, they', 'We {were} at the station at six.', 9], ['wasn’t', 'was + not', 'The bus {wasn’t} full.', 10], ['weren’t', 'were + not', 'The tickets {weren’t} expensive.', 11], ['Was …? / Were …?', 'questions: change the order', '{Were you} late for class?', 12], ['There was / were', 'one thing / two or more things', '{There were} a lot of people on the platform.', 13]],
    names: [['verb + -ed', 'most verbs: wait, miss, cross', 'I [waited] for the bus.', 14], ['verb + -d', 'verbs with -e: arrive, live', 'We [arrived] at noon.', 15], ['-y → -ied', 'consonant + y: hurry, try. But: play → played', 'She [hurried] to the station.', 20], ['double letter + -ed', 'one vowel + one consonant: stop, plan', 'The train [stopped] in Hue.', 21], ['the same for everybody', 'no -s for he, she, it', 'He [walked] home last night.', 22], ['past times', 'yesterday, last week, two days ago, in 2020', 'We [visited] Ha Tien [three weeks ago].', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['be (+)', 'subject + {was / were} + …', 'The road {was} very quiet.', 'g-5'],
      ['be (–)', 'subject + {wasn’t / weren’t} + …', 'My seat {wasn’t} next to the window.', 'g-7'],
      ['be (?)', '{Was / Were} + subject + …?', '{Was} the journey long?', 'g-6'],
      ['Other verbs (+)', 'subject + {verb + -ed} + … + [past time]', 'I {travelled} by train [last summer].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['A finished action', 'emma', 'I {missed} the bus yesterday.', 'g-1', 'The time is finished: yesterday, last Friday, an hour ago.'],
      ['Actions in a story', 'daniel', 'We {arrived}, {parked} the motorbike and {looked} for a café.', 'g-2', 'First one action, then the next one. All the verbs are in the past.'],
      ['Feelings in the past', 'linh', 'I {was} tired, but I {wasn’t} hungry.', 'g-3', 'Use was or were before an adjective.'],
      ['Where people were', 'minho', 'My parents {were} on platform two.', 'g-4', 'Use was or were with a place.'],
      ['A habit in the past', 'trang', 'When I {was} ten, I {walked} to school every day.', 'g-17', 'Every day is fine with the past too, if the time is finished.'],
      ['Ask about a journey', 'nam', '{Were} there any seats on the bus?', 'g-18', 'Short answers: Yes, there were. / No, there weren’t.']],
    notes: [
      ['ago or last?', '<b>two days ago</b>, <b>a week ago</b> (a time + ago) · <b>last night</b>, <b>last week</b> (without <i>the</i>)'],
      ['arrive in or arrive at?', '<b>arrive in</b> + city or country: arrive in Hue · <b>arrive at</b> + a smaller place: arrive at the station · <b>arrive home</b> (no word)'],
      ['How many parts?', '-ed is a new part only after <b>t</b> and <b>d</b>: <b>wait-ed</b>, <b>need-ed</b>. In <b>missed</b> and <b>arrived</b> it is only a sound at the end.']],
    // [wrong, right, why]
    careful: [
      ['Yesterday I wait for an hour.', 'Yesterday I waited for an hour.', 'The time is past, so the verb is past too.'],
      ['We was late.', 'We were late.', 'Use were with we, you and they.'],
      ['I was missed the bus.', 'I missed the bus.', 'Do not use was before a verb with -ed here.'],
      ['The bus stoped.', 'The bus stopped.', 'Double the p.'],
      ['He arrived to the station.', 'He arrived at the station.', 'We do not say arrive to.'],
      ['I visited Hue before two years.', 'I visited Hue two years ago.', 'Say the time first, then ago.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    was: ['was or were', 'I, he, she, it <b>was</b> · you, we, they <b>were</b>'],
    neg: ['wasn’t, weren’t', 'It <b>wasn’t</b> late. · They <b>weren’t</b> late.'],
    ask: ['Was …? Were …?', '<b>Were you</b> at home? · <b>Was it</b> far?'],
    ed: ['verb + -ed', 'wait → <b>waited</b>, arrive → <b>arrived</b>'],
    spell: ['stopped, hurried', 'stop → <b>stopped</b> · hurry → <b>hurried</b>'],
    time: ['past times', '<b>last</b> week · a week <b>ago</b> · yesterday'],
    prep: ['arrive in, arrive at', 'arrive <b>in</b> Hue · arrive <b>at</b> the station'] },
  items: [
    { t: 'pick', q: 'I _ at the bus stop at seven.', o: ['was', 'were', 'am'], a: 'was', p: 'was' },
    { t: 'pick', q: 'The passengers _ very tired.', o: ['was', 'were', 'is'], a: 'were', p: 'was' },
    { t: 'pick', q: 'There _ two empty seats on the bus.', o: ['were', 'was', 'had'], a: 'were', p: 'was' },
    { t: 'pick', q: 'The ticket _ expensive. It was only ten thousand dong.', o: ['weren’t', 'wasn’t', 'was'], a: 'wasn’t', p: 'neg' },
    { t: 'pick', q: 'We _ at home last night. We were at the cinema.', o: ['wasn’t', 'were', 'weren’t'], a: 'weren’t', p: 'neg' },
    { t: 'pick', q: '_ you on the last train?', o: ['Were', 'Was', 'Are you'], a: 'Were', p: 'ask' },
    { t: 'pick', q: '_ the driver angry?', o: ['Were', 'Did', 'Was'], a: 'Was', p: 'ask' },
    { t: 'pick', q: 'Yesterday I _ for the bus for an hour.', o: ['wait', 'waited', 'was waited'], a: 'waited', p: 'ed' },
    { t: 'pick', q: 'She _ in Hue two days ago.', o: ['arrived', 'arrives', 'arriveed'], a: 'arrived', p: 'ed' },
    { t: 'pick', q: 'The bus _ next to the market.', o: ['stoped', 'stopt', 'stopped'], a: 'stopped', p: 'spell' },
    { t: 'pick', q: 'We _ to the platform, but the train was not there.', o: ['hurryed', 'hurried', 'hurrid'], a: 'hurried', p: 'spell' },
    { t: 'pick', q: 'I visited my aunt _ week.', o: ['ago', 'yesterday', 'last'], a: 'last', p: 'time' },
    { t: 'pick', q: 'They travelled to Hanoi two months _.', o: ['ago', 'last', 'before'], a: 'ago', p: 'time' },
    { t: 'pick', q: 'We arrived _ the station at five.', o: ['to', 'at', 'in'], a: 'at', p: 'prep' },
    { t: 'pick', q: 'What time did you arrive _ Vietnam?', o: ['in', 'to', 'at'], a: 'in', p: 'prep' },
    { t: 'judge', q: 'My brother was the only passenger.', p: 'was' },
    { t: 'judge', q: 'You was late again!', fix: 'You were late again!', p: 'was' },
    { t: 'judge', q: 'The shops weren’t open.', p: 'neg' },
    { t: 'judge', q: 'Were the tickets cheap?', p: 'ask' },
    { t: 'judge', q: 'I was walked to school yesterday.', fix: 'I walked to school yesterday.', p: 'ed' },
    { t: 'judge', q: 'He missed the train this morning.', p: 'ed' },
    { t: 'judge', q: 'We planed the journey together.', fix: 'We planned the journey together.', p: 'spell' },
    { t: 'judge', q: 'The children played on the platform.', p: 'spell' },
    { t: 'judge', q: 'I crossed the bridge before ten minutes.', fix: 'I crossed the bridge ten minutes ago.', p: 'time' },
    { t: 'judge', q: 'She arrived home at midnight.', p: 'prep' },
    { t: 'judge', q: 'They arrived to Can Tho last night.', fix: 'They arrived in Can Tho last night.', p: 'prep' },
    { t: 'order', a: 'We|were|on|the|wrong|bus|.', p: 'was' },
    { t: 'order', a: 'There|weren’t|any|seats|on|the|train|.', p: 'neg' },
    { t: 'order', a: 'Was|the|journey|very|long|?', p: 'ask' },
    { t: 'order', a: 'I|missed|the|last|bus|yesterday|.', p: 'ed' },
    { t: 'order', a: 'We|visited|Hue|two|years|ago|.', p: 'time' },
    { t: 'order', a: 'The|train|arrived|at|the|station|.', p: 'prep' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['We', 'w:W iː:IY|IH'], ['waited', 'ˈw:W eɪ:EY t:T|D ɪ:IH|AH|IY d:D|T?'], ['for', 'f:F ə:AO|ER|AH|OW r:R?'], ['two', 'ˈt:T uː:UW|UH'], ['hours.', 'ˈaʊ:AW ə:ER|AH|R? z:Z|S']],
    [['The', 'ð:DH? ə:AH|IY|IH?'], ['bus', 'ˈb:B ʌ:AH|AA s:S'], ['arrived', 'ə:AH|ER? ˈr:R aɪ:AY v:V d:D|T?'], ['late.', 'ˈl:L eɪ:EY t:T|D?']],
    [['I', 'aɪ:AY|AA'], ['missed', 'ˈm:M ɪ:IH|IY s:S t:T|D?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['last', 'ˈl:L ɑː:AA|AE|AO s:S t:T?'], ['train.', 'ˈt:T|CH r:R eɪ:EY n:N']],
    [['She', 'ʃ:SH i:IY|IH'], ['walked', 'ˈw:W ɔː:AO|AA|OW k:K t:T|D?'], ['across', 'ə:AH|ER? ˈk:K r:R ɒ:AO|AA s:S'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['road.', 'ˈr:R əʊ:OW|AO|AH d:D|T?']],
    [['They', 'ð:DH|D eɪ:EY|EH'], ['were', 'w:W ə:ER|AH|EH r:R?'], ['tired', 'ˈt:T aɪ:AY ə:ER|AH|R? d:D|T?'], ['but', 'b:B ə:AH|AA t:T|D?'], ['happy.', 'ˈh:HH æ:AE|EH|AA p:P i:IY|IH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['lost property office', '/ˌlɒst ˈprɒpəti ˌɒfɪs/', 'a place that keeps things that people lose'], ['pyjamas', '/pəˈdʒɑːməz/', 'clothes for bed'], ['clown', '/klaʊn/', 'a funny person at a party, with a red nose'], ['wig', '/wɪɡ/', 'hair that is not your own']],
  dialogue: [['Officer', 'Good morning, Green Bus Company, lost property office. How can I help you?'], ['Linh', 'Hello. I travelled from Can Tho to Ho Chi Minh City on your bus yesterday, and I picked up the wrong suitcase.'], ['Officer', 'I see. What time was the bus?'], ['Linh', 'It was the two o’clock bus, but there was a lot of traffic, so we arrived at half past seven. It was dark, and I was in a hurry.'], ['Officer', 'And what was in your suitcase?'], ['Linh', 'My pyjamas, some clothes and three English books. It was small and black.'], ['Officer', 'And the other one?'], ['Linh', 'It’s small and black too. But when I opened it, there was an orange wig inside. There were also some very big shoes, a red nose and a rubber chicken!'], ['Officer', 'Ah! A man called us at nine o’clock this morning. He’s a clown.'], ['Linh', 'A clown! That explains the shoes.'], ['Officer', 'He was at a birthday party, and there were thirty children in the room. He opened his suitcase and pulled out … your pyjamas.'], ['Linh', 'Oh no! My pyjamas have got little ducks on them!'], ['Officer', 'He was very worried, but he put them on. The children laughed for ten minutes. It was his best party this year.'], ['Linh', 'Well, that’s good. So where can we meet?'], ['Officer', 'He can be at the bus station at four. He’s got only one question.'], ['Linh', 'What is it?'], ['Officer', 'How much do you want for the pyjamas?']],
  times: [[0.04,0.32,0.89,1.29,1.59,2.14,2.44,2.89,3.69,3.92,4.04,4.19,4.49,4.61],[0.05,1.05,1.18,1.58,1.75,2.0,2.3,2.42,2.68,2.95,3.15,3.42,3.52,3.65,3.88,4.62,4.75,4.92,5.18,5.3,5.4,5.72,6.41],[0.05,0.25,0.85,1.05,1.38,1.5,1.65,1.98],[0.05,0.15,0.27,0.42,0.65,1.0,1.35,1.5,1.6,1.72,1.82,2.02,2.12,2.68,2.82,2.95,3.38,3.48,3.72,4.12,5.1,5.2,5.4,5.82,5.95,6.05,6.2,6.28,6.35,6.65],[0.05,0.18,0.35,0.52,0.65,0.92,1.45],[0.05,0.22,0.88,1.08,1.52,1.68,1.9,2.28,3.15,3.25,3.42,3.85,3.98,4.43],[0.05,0.15,0.3,0.55,0.75],[0.05,0.28,0.7,0.82,1.12,1.92,2.05,2.2,2.35,2.75,2.88,2.99,3.12,3.28,3.7,3.92,5.03,5.12,5.28,5.65,5.85,6.12,6.4,6.82,6.92,7.15,7.58,7.68,7.75,8.02,8.43],[0.05,0.68,0.78,1.12,1.4,1.6,1.78,2.1,2.45,2.65,3.45,3.62,3.78,4.25],[0.05,0.18,0.9,1.08,1.6,1.78,2.21],[0.04,0.14,0.26,0.34,0.49,1.04,1.76,1.86,1.98,2.21,2.66,3.19,3.28,3.44,4.34,4.46,4.84,5.06,5.69,5.84,6.14,6.41,6.46,6.66,7.36],[0.05,0.25,0.75,0.92,1.48,1.6,1.78,2.1,2.42,2.6,2.9],[0.05,0.15,0.3,0.68,1.18,1.3,1.42,1.65,1.85,2.65,2.75,3.25,3.65,3.85,4.12,4.92,5.0,5.1,5.3,5.65,6.08,6.3,6.56],[0.05,0.32,0.6,1.27,1.42,1.6,1.7,1.82,2.12],[0.05,0.18,0.32,0.48,0.55,0.7,0.95,1.42,1.65,2.45,2.6,2.75,3.05,3.32,3.89],[0.05,0.28,0.48,0.78],[0.05,0.28,0.5,0.62,0.75,1.0,1.1,1.23,1.93]],
  items: [
    { q: 'Why does Linh call the bus company?', o: ['She wants to buy a ticket.', 'She has got another person’s suitcase.', 'She missed her bus.', 'She wants to work there.'], a: 1, why: '“I picked up the wrong suitcase.”' },
    { q: 'Why did Linh make the mistake?', o: ['It was dark, and the suitcases looked the same.', 'The driver gave her the suitcase.', 'She was asleep.', 'There was only one suitcase on the bus.'], a: 0, why: '“It was dark, and I was in a hurry.” Both suitcases were small and black.' },
    { q: 'What was the clown’s problem?', o: ['He arrived at the party too late.', 'The children were afraid of him.', 'His shoes were too small.', 'He had the wrong things for his work.'], a: 3, why: 'He opened his suitcase, and Linh’s pyjamas were in it.' },
    { q: 'How was the party?', o: ['It was boring.', 'It finished after ten minutes.', 'The children loved it.', 'Nobody was there.'], a: 2, why: '“The children laughed for ten minutes. It was his best party this year.”' },
    { q: 'What does the clown want to do?', o: ['Buy Linh’s pyjamas', 'Invite Linh to a party', 'Keep the English books', 'Travel to Can Tho with Linh'], a: 0, why: '“How much do you want for the pyjamas?”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.62,0.78,0.95,1.25,2.0,2.3,2.45,2.58,2.98],[0.05,0.28,0.6,1.08,1.9,2.05,2.38,2.48,2.62,2.85,3.2,3.32,3.58,3.71,3.88,4.24],[0.05,0.57,0.78,0.95,1.02,1.2,1.3,1.8],[0.05,0.68,0.82,0.98,1.45,1.78,2.6,2.78,3.22,3.48,4.08,4.18,4.35,4.6,5.05,5.23],[0.05,0.3,1.12,1.23,1.45,1.72],[0.05,0.45,0.68,1.45,1.56,1.7,1.8,2.02,2.2,2.68,3.58,3.75,4.38,4.47,4.58,5.15,5.72,5.88,6.38,6.72],[0.05,0.2,0.38,0.84],[0.05,0.22,0.57,0.7,0.9,1.72,1.95,2.12,2.42,2.52,2.8,3.15,3.42,3.52,4.15,4.25,4.45,4.78,5.29],[0.05,0.18,0.32,0.43,0.55,1.06],[0.05,0.15,0.4,0.52,0.85,1.6,1.78,2.15,2.4,2.95,3.08,3.15,3.27,3.45,3.85,3.97,4.12,4.45,4.85],[0.05,0.25,1.02,1.18,1.35,1.48,1.6,1.82,2.1,2.27],[0.05,0.18,0.5,0.62,0.92,1.45,1.6,1.75,2.0,2.28,2.78,2.9,3.02,3.38,3.82,4.03,4.22]],
  dialogue: [['Trang', 'Min-ho! You’re two hours late! Lunch was at twelve.'], ['Min-ho', 'I’m so sorry, Trang. I waited at the bus stop for more than an hour.'], ['Trang', 'Really? Was there a lot of traffic?'], ['Min-ho', 'Yes, but the buses weren’t late. I counted eight buses, and they all passed me!'], ['Trang', 'That’s strange. Were they full?'], ['Min-ho', 'No, they weren’t. There were a lot of empty seats. I waved, and the drivers smiled and waved too.'], ['Trang', 'So what happened?'], ['Min-ho', 'At first I was angry. Then I asked an old man next to me. He was very nice.'], ['Trang', 'And what was the problem?'], ['Min-ho', 'It wasn’t a bus stop! The sign was blue, but it was a sign for a car park.'], ['Trang', 'Oh, Min-ho! So why was the old man there?'], ['Min-ho', 'He wanted to help me, but I looked so happy that he just waited with me!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['How do you usually travel to school or work?', ['I usually go by …, because …', 'It takes about … minutes.']],
    ['Where was your last journey?', ['My last journey was to …', 'I travelled to … last …']],
    ['How long was the journey?', ['It was about … hours.', 'It wasn’t very long, but …']],
    ['Who was with you?', ['I was with …', 'I was alone, but …']],
    ['What was the weather like?', ['It was … and …', 'At first it was …, but later …']],
    ['Were there any problems on the way?', ['Yes, there were. There was a lot of …', 'No, there weren’t. Everything was …']],
    ['What’s the best way to travel in your town? Why?', ['In my opinion, … is the best way, because …', 'The bus isn’t as … as …']],
    ['When were you last late? What happened?', ['I was late last …, because I missed …', 'I hurried to …, but …']],
    ['Would you like to travel by train? Why or why not?', ['Yes, I would, because …', 'No, because …']],
    ['How was travelling different when your grandparents were young?', ['There weren’t any …', 'People walked … or …']]],
  chat: { who: 'Mrs Kieu, a 60-year-old woman in the next seat on the bus from Can Tho to Ho Chi Minh City. The journey takes about four hours. You sold fruit in a market for thirty years, and you have a big bag of food on your knees. You love to hear about other people’s journeys. You are travelling by bus for the first time in ten years, and you worry about missing your stop.',
    lesson: 'was, were, wasn’t, weren’t; the past simple of regular verbs with -ed (waited, arrived, missed, travelled, visited, stopped); ago, last, yesterday; and words for travelling: journey, ticket, station, arrive, miss, traffic, bus stop, train, driver, platform, passenger, motorbike, cross, location, destination.',
    first: 'Hello! I’m Mrs Kieu. Is this seat free? Oh, good. I was at the station at six, because I was so afraid that the bus was early! Are you going to Ho Chi Minh City too?',
    hints: ['Yes, I’m going to …', 'My last journey was …', 'Were you …?'], words: ['ticket', 'traffic', 'miss the bus', 'destination'],
    goals: ['where the learner is travelling and why', 'the learner’s last journey: where, when and how', 'the weather or the traffic on that journey', 'a small problem on the way', 'a time when the learner missed something or was late', 'how the learner travelled to school as a child', 'the best way to travel in Vietnam, with a reason', 'the learner asks Mrs Kieu a question with Was or Were about her life (invite them to ask it)'] },
  react: ['Oh no! What happened then?', 'Really? Were you angry?', 'How long was the journey?', 'That was lucky!', 'I missed a train once too.'],
  extra: [['be stuck in traffic', '/bi ˌstʌk ɪn ˈtræfɪk/', 'B1*', 'We were stuck in traffic for an hour.'], ['set off', '/ˌset ˈɒf/', 'B1*', 'We set off at five in the morning.'], ['Better late than never.', '/ˌbetə ˌleɪt ðən ˈnevə/', 'B1*', 'You’re two days late! Well, better late than never.']],
  model: 'Last summer I travelled to Da Lat with my friend Thao. At first everything was perfect. Our seats on the night bus were next to the window, and the driver was careful. Three hours later we stopped in a small town, and all the passengers walked to a café. As soon as I tried the soup, I was happy. I ordered two bowls! Then I looked out of the window. Our bus wasn’t there! We hurried to the road and shouted, but it was too late. Finally, a kind truck driver helped us. We arrived in Da Lat at noon, and our suitcases were at the station. It was a terrible journey, but the soup was fantastic!'
};
LESSON.sample = ['How was your journey?', 'It was long, but the driver was very funny.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const ENDS = ['/t/, as in missed', '/d/, as in arrived', '/ɪd/, as in waited'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['journey', 'ticket', 'driver', 'traffic'], ['ticket', 'platform', 'journey', 'station'], ['station', 'bus stop', 'motorbike', 'passenger'], ['miss', 'arrive', 'cross', 'train'], ['traffic', 'platform', 'ticket', 'destination'], ['bus stop', 'station', 'train', 'passenger'], ['driver', 'journey', 'platform', 'ticket'], ['platform', 'bus stop', 'traffic', 'motorbike'], ['cross', 'miss', 'arrive', 'driver'], ['destination', 'ticket', 'traffic', 'passenger']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ a ticket', 'buy', ['buy', 'cross', 'do', 'ride']], ['travel _ train', 'by', ['at', 'by', 'in', 'with']], ['_ a motorbike', 'ride', ['cross', 'do', 'play', 'ride']], ['_ the road', 'cross', ['arrive', 'cross', 'miss', 'wait']], ['arrive _ Can Tho', 'in', ['at', 'in', 'on', 'to']], ['a lot of _', 'traffic', ['journey', 'station', 'ticket', 'traffic']], ['_ the bus stop', 'at', ['at', 'by', 'in', 'to']], ['our final _', 'destination', ['destination', 'driver', 'miss', 'traffic']], ['the train _ platform two', 'from', ['by', 'from', 'of', 'with']], ['_ the bus because you got up late', 'miss', ['arrive', 'cross', 'lose', 'miss']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Hurry up! It’s ten to seven.” “Don’t worry. We won’t _. It’s always late.”', 'miss the bus', 'miss'], ['“Do you like flying?” “No, I’m afraid of planes. I always _.”', 'travel by train', 'train'], ['“How was the trip to Hanoi?” “It was _: thirty-five hours!”', 'a long journey', 'journey'], ['“Where does our train leave from?” “_. It’s over there.”', 'From platform two', 'platform'], ['“Do I need money for the bus?” “Yes, you need to _ from the driver.”', 'buy a ticket', 'ticket'], ['“Can I _ here?” “No, wait. There are too many cars.”', 'cross the road', 'cross'], ['“Is your hotel nice?” “Yes, and it’s _, next to the beach.”', 'in a good location', 'location'], ['“You’re wet! Where were you?” “_. There isn’t a roof there.”', 'At the bus stop', 'bus stop'], ['“Is your sister old enough to _?” “Not yet. She’s only fifteen.”', 'ride a motorbike', 'motorbike'], ['“Were there many people on the last bus?” “No, I was _.”', 'the only passenger', 'passenger']].map(([q, a, w]) => ({ q, a, o: ['a long journey', 'At the bus stop', 'buy a ticket', 'cross the road', 'From platform two', 'in a good location', 'miss the bus', 'ride a motorbike', 'the only passenger', 'travel by train'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'How do we say -ed in this word? Say the word, then choose. After your answer you hear the word.', items: [['missed', 0], ['waited', 2], ['arrived', 1], ['crossed', 0], ['wanted', 2], ['travelled', 1], ['stopped', 0], ['visited', 2], ['called', 1], ['looked', 0]].map(([w, k]) => ({ big: w, o: ENDS, a: ENDS[k], after: 'x-' + w, hint: 'Say the verb without -ed. Does it end with the sound /t/ or /d/? Then say /ɪd/. Does it end with a sound without voice, such as /s/, /p/ or /k/? Then say /t/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Is the verb in the present or in the past? Choose the word that you hear.', items: [['wait', 'waited', 1], ['miss', 'missed', 1], ['arrive', 'arrived', 0], ['cross', 'crossed', 1], ['need', 'needed', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['My parents _ at the station at five.', 'were', ['was', 'were', 'are']], ['The journey _ long, only twenty minutes.', 'wasn’t', ['wasn’t', 'weren’t', 'was']], ['_ there a lot of traffic this morning?', 'Was', ['Did', 'Was', 'Were']], ['Yesterday we _ for the ferry.', 'waited', ['wait', 'waited', 'were wait']], ['The driver _ at a red light.', 'stopped', ['stoped', 'stopped', 'was stop']], ['I _ to the platform, but the doors were closed.', 'hurried', ['hurried', 'hurryed', 'hurry']], ['She crossed the road two minutes _.', 'ago', ['ago', 'before', 'last']], ['We arrived _ the bus stop at the same time.', 'at', ['at', 'in', 'to']], ['There _ three passengers on the last bus.', 'were', ['had', 'was', 'were']], ['I travelled by plane for the first time _ summer.', 'last', ['ago', 'last', 'the last']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it be or another verb? One person or more? Look for the time words too.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['We was on the wrong bus.', ['We were on the wrong bus.'], 'Which form goes with we?'], ['Yesterday I miss the train.', ['Yesterday I missed the train.', 'I missed the train yesterday.'], 'Yesterday is a past time.'], ['The bus stoped near my house.', ['The bus stopped near my house.'], 'One vowel + one consonant.'], ['He arrived to the station at six.', ['He arrived at the station at six.'], 'Which small word goes after arrive?'], ['I was waited for an hour.', ['I waited for an hour.'], 'You have two past verbs. You need only one.'], ['There was twenty people on the platform.', ['There were twenty people on the platform.'], 'Twenty is more than one.'], ['They visited Hue before three weeks.', ['They visited Hue three weeks ago.'], 'Use ago after the time.'], ['The tickets wasn’t cheap.', ['The tickets weren’t cheap.', 'The tickets were not cheap.'], 'Tickets is plural.'], ['She hurryed across the road.', ['She hurried across the road.'], 'What happens to the letter y?'], ['You were late this morning?', ['Were you late this morning?'], 'Change the order for a question.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Every day is the same, but yesterday was special. Write the sentence about yesterday. Example: Every day the bus is late. (early) → Yesterday the bus was early.', items: [
    ['Every day I walk to school. (to the river)', 'Yesterday I walked to the river.'], ['Every day we are tired. (happy)', 'Yesterday we were happy.'], ['Every day the driver stops at the market. (at my house)', 'Yesterday the driver stopped at my house.'], ['Every day my father cooks rice. (a big fish)', 'Yesterday my father cooked a big fish.'], ['Every day there is one duck in the garden. (nine ducks)', 'Yesterday there were nine ducks in the garden.'], ['Every day Emma arrives at eight. (at noon)', 'Yesterday Emma arrived at noon.'], ['Every day the road is busy. (empty)', 'Yesterday the road was empty.'], ['Every day they play football. (chess)', 'Yesterday they played chess.'], ['Every day I carry a small bag. (a very big box)', 'Yesterday I carried a very big box.'], ['Every day the passengers look at their phones. (at a monkey)', 'Yesterday the passengers looked at a monkey.']].map(([big, a]) => ({ big, a: [a, a.replace(/^Yesterday (\w)(.*)\.$/, (_, x, y) => (x == 'I' && y[0] == ' ' ? x : x.toUpperCase()) + y + ' yesterday.').replace(/^emma/, 'Emma')], long: 1, hint: 'Start with Yesterday. Put the verb in the past, and use the words in brackets.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Read the story about Phong and complete it. Write the past simple of the verb. Example: Last Sunday Phong _ his grandmother. (visit) → visited', items: [
    ['Last Sunday Phong _ to visit his grandmother in Long Xuyen. (want)', ['wanted'], 'The verb ends with t.'], ['He _ at the bus stop at seven o’clock. (be)', ['was'], 'He is one person.'], ['He _ to music and closed his eyes. (listen)', ['listened'], 'Most verbs: + -ed.'], ['The bus arrived, _ and drove away again. (stop)', ['stopped'], 'Double the last letter.'], ['When Phong _ his eyes, there was only a small dog at the bus stop. (open)', ['opened'], 'The strong part is o-, so do not double the n.'],
    ['Phong and the dog _ very sad. (be)', ['were'], 'Phong and the dog are two.'], ['So he _ his friend Lam. (phone)', ['phoned'], 'The verb ends with -e.'], ['They _ to Long Xuyen on Lam’s motorbike. (travel)', ['travelled', 'traveled'], 'Double the last letter in British English.'], ['Lam _ some big boxes too, so there wasn’t much space. (carry)', ['carried'], 'Change the y.'], ['They _ at Grandma’s house at noon. “You’re early!” she said. “Lunch is tomorrow!” (arrive)', ['arrived'], 'The verb ends with -e.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['The place where you want to arrive at the end of a journey.', 'destination', ['destination', 'platform', 'station', 'traffic']], ['A person who travels in a bus, train or plane, but does not drive it.', 'passenger', ['driver', 'motorbike', 'passenger', 'ticket']], ['The place next to the train where people wait.', 'platform', ['bus stop', 'journey', 'location', 'platform']], ['Go from one side of the road or river to the other.', 'cross', ['arrive', 'cross', 'miss', 'ride']], ['The place in the street where you wait for a bus.', 'bus stop', ['bus stop', 'location', 'platform', 'traffic']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['journey', 'station', 'arrive', 'driver', 'location'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I can’t find my _, and the bus is leaving!', 'ticket'], ['In the evening there’s always a lot of _ on this road.', 'traffic'], ['If we don’t go now, we’ll _ the last bus.', 'miss'], ['My dad’s _ is old, but it never needs much petrol.', 'motorbike'], ['Excuse me, does this _ go to Hanoi?', 'train']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… at the station', 'miss', ['arrive', 'wait', 'miss', 'meet'], 'station'], ['a … journey', 'tall', ['long', 'short', 'tall', 'difficult'], 'journey'], ['… the bus', 'arrive', ['miss', 'wait for', 'take', 'arrive'], 'miss'], ['wait at …', 'the traffic', ['the bus stop', 'the traffic', 'the station', 'the door'], 'bus stop'], ['a … ticket', 'careful', ['bus', 'train', 'careful', 'cheap'], 'ticket']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Min-ho and Trang. Write one word or one number.', items: [['Lunch was at _.', 'twelve', '12'], ['Min-ho is two _ late.', 'hours'], ['He waited for more than an _.', 'hour'], ['He counted _ buses.', 'eight', '8'], ['There were a lot of empty _ on the buses.', 'seats'], ['The drivers smiled and _.', 'waved'], ['At first Min-ho was _.', 'angry'], ['It was a sign for a car _.', 'park']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Min-ho arrived early for lunch.', 1], ['The buses were late.', 1], ['The sign was blue.', 0], ['The old man wanted to take the bus too.', 1], ['The old man was kind.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
