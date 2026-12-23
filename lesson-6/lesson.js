// The content of Lesson 6. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l6',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['cook', '/kʊk/', 'A1', 'My father is cooking rice.', 'nấu ăn', 'Ba tôi đang nấu cơm.', 'v'],
    ['wash', '/wɒʃ/', 'A1', 'She’s washing her hands.', 'rửa, giặt', 'Cô ấy đang rửa tay.', 'v'],
    ['clean', '/kliːn/', 'A1', 'We clean the house on Sunday.', 'lau dọn, làm sạch', 'Chúng tôi lau dọn nhà vào Chủ nhật.', 'v'],
    ['busy', '/ˈbɪzi/', 'A1', 'I’m having a busy morning.', 'bận rộn', 'Sáng nay tôi rất bận rộn.', 'adj'],
    ['homework', '/ˈhəʊmwɜːk/', 'A1', 'I do my homework in the evening.', 'bài tập về nhà', 'Tôi làm bài tập về nhà vào buổi tối.', 'n'],
    ['shopping', '/ˈʃɒpɪŋ/', 'A1', 'He does the shopping at the market.', 'việc mua sắm', 'Anh ấy đi mua đồ ở chợ.', 'n'],
    ['dishes', '/ˈdɪʃɪz/', 'A1', 'Who’s washing the dishes?', 'chén đĩa', 'Ai đang rửa chén vậy?', 'n pl'],
    ['floor', '/flɔː/', 'A1', 'Can you sweep the floor, please?', 'sàn nhà', 'Bạn quét nhà giúp mình được không?', 'n'],
    ['share', '/ʃeə/', 'A1', 'We share a room.', 'chia sẻ, dùng chung', 'Chúng tôi ở chung một phòng.', 'v'],
    ['housework', '/ˈhaʊswɜːk/', 'A2*', 'My brother does a lot of housework.', 'việc nhà', 'Anh trai tôi làm nhiều việc nhà.', 'n'],
    ['tidy', '/ˈtaɪdi/', 'A2', 'I’m tidying my desk.', 'dọn dẹp, sắp xếp gọn gàng', 'Tôi đang dọn bàn học của mình.', 'v'],
    ['at the moment', '/ət ðə ˈməʊmənt/', 'A2*', 'I’m busy at the moment.', 'lúc này, ngay bây giờ', 'Lúc này tôi đang bận.', 'adv'],
    ['rubbish', '/ˈrʌbɪʃ/', 'A2', 'He’s taking out the rubbish.', 'rác', 'Anh ấy đang đem rác đi đổ.', 'n'],
    ['washing machine', '/ˈwɒʃɪŋ məʃiːn/', 'A2*', 'Can I use the washing machine?', 'máy giặt', 'Tôi dùng máy giặt được không?', 'n'],
    ['mess', '/mes/', 'B1', 'The children are making a mess.', 'sự bừa bộn', 'Bọn trẻ đang bày bừa.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The clip is sound/c-<word>.mp3.
  phrases: {
    'cook': ['cook rice', 'nấu cơm'],
    'wash': ['wash your hands', 'rửa tay'],
    'clean': ['clean the house', 'lau dọn nhà'],
    'busy': ['a busy morning', 'một buổi sáng bận rộn'],
    'homework': ['do your homework', 'làm bài tập về nhà'],
    'shopping': ['do the shopping', 'đi mua đồ'],
    'dishes': ['wash the dishes', 'rửa chén'],
    'floor': ['sweep the floor', 'quét nhà'],
    'share': ['share a room', 'ở chung phòng'],
    'housework': ['a lot of housework', 'nhiều việc nhà'],
    'tidy': ['tidy your desk', 'dọn bàn học'],
    'at the moment': ['busy at the moment', 'đang bận lúc này'],
    'rubbish': ['take out the rubbish', 'đem rác đi đổ'],
    'washing machine': ['use the washing machine', 'dùng máy giặt'],
    'mess': ['make a mess', 'bày bừa'] },
  // Easier words for the home. They count as words of the lesson too.
  more: [
    ['kitchen', '/ˈkɪtʃɪn/', 'A1', 'They’re eating in the kitchen.', 'nhà bếp', 'Họ đang ăn trong bếp.', 'n'],
    ['clothes', '/kləʊðz/', 'A1', 'My clothes are on the bed.', 'quần áo', 'Quần áo của tôi ở trên giường.', 'n pl'],
    ['garden', '/ˈɡɑːdn/', 'A1', 'The children are playing in the garden.', 'khu vườn', 'Bọn trẻ đang chơi trong vườn.', 'n'],
    ['help', '/help/', 'A1', 'I’m helping my mother.', 'giúp đỡ', 'Tôi đang giúp mẹ.', 'v'],
    ['sleep', '/sliːp/', 'A1', 'The baby is sleeping.', 'ngủ', 'Em bé đang ngủ.', 'v'],
    ['wait', '/weɪt/', 'A1', 'We’re waiting for the bus.', 'chờ, đợi', 'Chúng tôi đang đợi xe buýt.', 'v'],
    ['carry', '/ˈkæri/', 'A1', 'He’s carrying a big box.', 'mang, khiêng', 'Anh ấy đang khiêng một cái hộp lớn.', 'v'],
    ['now', '/naʊ/', 'A1', 'It’s raining now.', 'bây giờ', 'Bây giờ trời đang mưa.', 'adv']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { cook: 'cook(?:s|ed|ing)?', wash: 'wash(?:es|ed|ing)?', clean: 'clean(?:s|ed|ing)?', dishes: 'dish(?:es)?', floor: 'floors?', share: 'shar(?:es?|ed|ing)', tidy: 'tid(?:y|ies|ied|ying)', mess: 'mess', clothes: 'clothes', help: 'help(?:s|ed|ing)?', sleep: 'sleep(?:s|ing)?|slept', wait: 'wait(?:s|ed|ing)?', carry: 'carr(?:y|ies|ied|ying)', now: 'now', busy: 'busy', garden: 'gardens?' },
  // Seven o'clock in the evening, the big picture. [key, name, sentence]
  towns: [['t1', 'Linh', 'She’s doing her homework.'], ['t2', 'Min-ho', 'He’s washing the dishes.'], ['t3', 'Trang', 'She’s cleaning the floor.'], ['t4', 'Daniel', 'He’s cooking dinner.'], ['t5', 'Emma', 'She’s shopping at the night market.'], ['t6', 'Phong', 'He’s taking out the rubbish.'], ['t7', 'Thu', 'She’s sleeping. She works at night.'], ['t8', 'Khoi', 'He’s waiting for the washing machine.']],
  pairs: [['she', 'see'], ['sheet', 'seat'], ['shell', 'sell'], ['shine', 'sign'], ['short', 'sort']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/ʃ/', w: 'wash', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Pull your tongue back a little. Make your lips round.', 'Push the air out: shhhh. Do not use your voice.', 'Keep the sound to the end of the word: wash. Do not say “wos”.'] },
    { s: '/s/', w: 'mess', pose: 'near', air: 'mouth', voice: 0, v: 'QtH3vRXmvvo', how: ['Put the tip of your tongue near the place behind your top teeth. Do not touch it.', 'Smile a little and push the air out: sssss.', 'Your lips are not round. Do not use your voice.'] },
    { s: '/z/', w: 'busy', pose: 'near', air: 'mouth', voice: 1, v: 'o1ZvmX80t7Q', how: ['Your tongue is in the same place as for /s/.', 'Now use your voice: zzzzz. Put your hand on your neck. You can feel it.', 'The letter s in busy is /z/, not /s/.'] },
    { s: '/tʃ/', w: 'kitchen', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, stop: 1, how: ['Put your tongue behind your top teeth and stop the air.', 'Make your lips round. Let the air go: ch!', 'Stop the air first. If you do not stop it, you say /ʃ/.'] },
    { s: '/k/', w: 'cook', pose: 'velar', then: 'rest', air: 'mouth', voice: 0, stop: 1, how: ['Lift the back of your tongue and stop the air.', 'At the start of cook, let the air go with a strong push.', 'At the end of cook, stop the air again. Do not lose this sound.'] }],
  aloud: ['She’s washing the dishes.', 'We’re sharing the housework today.', 'What are you doing at the moment?', 'I’m cooking dinner in the kitchen.', 'He’s cleaning up this mess.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Present continuous and present simple', lead: 'Use <b>am, is, are + verb + -ing</b> for things that are happening now. Use the <b>present simple</b> for things that happen every day or every week.',
    // [subject, type, example, clip]
    own: [['I', 'Positive', 'I{’m cooking}.', 8], ['he, she, it', 'Positive', 'She{’s cooking}.', 9], ['you, we, they', 'Positive', 'They{’re cooking}.', 10], ['he, she, it', 'Negative', 'He {isn’t cooking}.', 11], ['you, we, they', 'Negative', 'We {aren’t cooking}.', 20], ['I', 'Negative', 'I{’m not cooking}.', 21]],
    names: [['Most verbs', 'clean → [cleaning]', 'She’s [cleaning] the floor.', 12], ['Verbs with -e', 'share → [sharing]', 'They’re [sharing] the work.', 13], ['One short vowel + one consonant', 'run → [running]', 'He’s [running] for the bus.', 14], ['Verbs with -y', 'tidy → [tidying]', 'I’m [tidying] my room.', 15]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the words for when
    patterns: [
      ['Now', 'subject + {am / is / are} + {verb + -ing}', 'My mother {is cooking} [at the moment].', 'g-5'],
      ['Yes/No question', '{Am / Is / Are} + subject + {verb + -ing} …?', '{Are} you {doing} your homework?', 'g-6'],
      ['What, where, who …', 'question word + {am / is / are} + subject + {verb + -ing} …?', 'What {is} he {doing}?', 'g-7'],
      ['Every day', 'subject + {verb / verb + -s}', 'My mother {cooks} [every day].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Happening now', 'minho', 'I can’t talk. I{’m washing} the dishes.', 'g-1', 'Use now, right now, at the moment.'],
      ['Happening this week', 'linh', 'I{’m reading} a good book [this week].', 'g-2', 'You are not reading at this minute, but the book is not finished.'],
      ['Every day, every week', 'emma', 'I [usually] {teach} in the morning.', 'g-3', 'For routines, use the present simple. Use always, usually, often, every day.'],
      ['Today is different', 'trang', 'She [usually] {walks}, but [today] she{’s taking} the bus.', 'g-4', 'Usually + present simple, today + present continuous.'],
      ['Likes, needs and facts', 'daniel', 'I {like} this soup. I {want} more!', 'g-17', 'Like, love, want, need and know have no -ing here, also when you talk about now.'],
      ['On the phone', 'nam', 'Where are you? What {are} you {doing}?', 'g-18', 'People often ask this first on the phone.']],
    notes: [
      ['Which one?', '<b>now</b>, <b>at the moment</b>, <b>today</b>, <b>Look!</b>, <b>Listen!</b> → I’m cooking. · <b>always</b>, <b>usually</b>, <b>every day</b>, <b>on Sunday</b> → I cook.'],
      ['Short answers', 'Are you cooking? <b>Yes, I am.</b> / <b>No, I’m not.</b> · Is she sleeping? <b>Yes, she is.</b> / <b>No, she isn’t.</b> Do not say Yes, I’m or Yes, she’s.'],
      ['do or make', '<b>do</b> the housework, <b>do</b> my homework, <b>do</b> the shopping, <b>do</b> the dishes · <b>make</b> dinner, <b>make</b> the bed, <b>make</b> a mess']],
    // [wrong, right, why]
    careful: [
      ['She cooking dinner.', 'She’s cooking dinner.', 'You need am, is or are.'],
      ['They are clean the house.', 'They are cleaning the house.', 'You need verb + -ing after are.'],
      ['He is shareing a room.', 'He is sharing a room.', 'Take the -e away, then add -ing.'],
      ['What you are doing?', 'What are you doing?', 'In a question, are goes before you.'],
      ['I’m wanting some water.', 'I want some water.', 'No -ing with want, like, need and know.'],
      ['I’m usually getting up at six.', 'I usually get up at six.', 'A routine: present simple.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Thu', 'Khoi', 'Phong'], points: {
    be: ['am, is, are', 'You need <b>am, is or are</b> before verb + -ing: She <b>is</b> cooking.'],
    ing: ['verb + -ing', 'After am, is and are, use <b>verb + -ing</b>: They are <b>cleaning</b>.'],
    sp: ['The spelling of -ing', 'share → <b>sharing</b>, run → <b>running</b>, clean → <b>cleaning</b>, tidy → <b>tidying</b>.'],
    neg: ['Negative sentences', 'I’m <b>not</b> cooking. He <b>isn’t</b> cooking. We <b>aren’t</b> cooking.'],
    q: ['Questions and short answers', '<b>Are you</b> cooking? Yes, I <b>am</b>. What <b>is she</b> doing?'],
    now: ['Now or every day', 'now, at the moment → I’m <b>cooking</b>. usually, every day → I <b>cook</b>.'],
    st: ['like, want, need, know', 'No -ing with these verbs: I <b>want</b> some water.'] },
  items: [
    { t: 'pick', q: 'I _ washing the dishes.', o: ['am', 'is', 'are'], a: 'am', p: 'be' },
    { t: 'pick', q: 'My parents _ sleeping.', o: ['is', 'are', 'do'], a: 'are', p: 'be' },
    { t: 'pick', q: 'Linh _ doing her homework.', o: ['does', 'are', 'is'], a: 'is', p: 'be' },
    { t: 'pick', q: 'We’re _ the kitchen.', o: ['clean', 'cleaning', 'cleans'], a: 'cleaning', p: 'ing' },
    { t: 'pick', q: 'He’s _ out the rubbish.', o: ['taking', 'takes', 'take'], a: 'taking', p: 'ing' },
    { t: 'pick', q: 'They are _ a taxi.', o: ['shareing', 'sharing', 'sharring'], a: 'sharing', p: 'sp' },
    { t: 'pick', q: 'The dog is _ in the garden.', o: ['running', 'runing', 'runs'], a: 'running', p: 'sp' },
    { t: 'pick', q: 'It _ raining now. Let’s go!', o: ['doesn’t', 'aren’t', 'isn’t'], a: 'isn’t', p: 'neg' },
    { t: 'pick', q: 'I’m _ cooking today.', o: ['don’t', 'not', 'no'], a: 'not', p: 'neg' },
    { t: 'pick', q: '_ you waiting for the bus?', o: ['Do', 'Is', 'Are'], a: 'Are', p: 'q' },
    { t: 'pick', q: 'Is she working? Yes, she _.', o: ['is', 'does', 'works'], a: 'is', p: 'q' },
    { t: 'pick', q: 'What _ your brother doing?', o: ['does', 'is', 'are'], a: 'is', p: 'q' },
    { t: 'pick', q: 'Look! The baby _.', o: ['sleeps', 'sleep', 'is sleeping'], a: 'is sleeping', p: 'now' },
    { t: 'pick', q: 'She _ the floor every Sunday.', o: ['washes', 'is washing', 'wash'], a: 'washes', p: 'now' },
    { t: 'pick', q: 'I _ some help, please.', o: ['am needing', 'need', 'needing'], a: 'need', p: 'st' },
    { t: 'judge', q: 'My mother cooking lunch.', fix: 'My mother is cooking lunch.', p: 'be' },
    { t: 'judge', q: 'The children are playing.', p: 'be' },
    { t: 'judge', q: 'They are wait for you.', fix: 'They are waiting for you.', p: 'ing' },
    { t: 'judge', q: 'I’m tidying my room.', p: 'sp' },
    { t: 'judge', q: 'We don’t cooking now.', fix: 'We aren’t cooking now.', p: 'neg' },
    { t: 'judge', q: 'What you are doing?', fix: 'What are you doing?', p: 'q' },
    { t: 'judge', q: 'Is Khoi helping you?', p: 'q' },
    { t: 'judge', q: 'I clean the floor at the moment.', fix: 'I’m cleaning the floor at the moment.', p: 'now' },
    { t: 'judge', q: 'He usually cooks on Monday.', p: 'now' },
    { t: 'judge', q: 'She is wanting a new phone.', fix: 'She wants a new phone.', p: 'st' },
    { t: 'judge', q: 'I’m knowing the answer.', fix: 'I know the answer.', p: 'st' },
    { t: 'order', a: 'She|is|washing|her|clothes|.', p: 'ing' },
    { t: 'order', a: 'What|are|you|doing|now|?', p: 'q' },
    { t: 'order', a: 'We|are|not|working|today|.', p: 'neg' },
    { t: 'order', a: 'Is|your|sister|doing|the|shopping|?', p: 'q' },
    { t: 'order', a: 'I|usually|do|my|homework|here|.', p: 'now' },
    { t: 'order', a: 'He|is|sleeping|at|the|moment|.', p: 'now' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['She’s', 'ʃ:SH iː:IY|IH z:Z'], ['washing', 'ˈw:W ɒ:AA|AO|AH ʃ:SH ɪ:IH|IY|AH ŋ:NG'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['dishes.', 'ˈd:D ɪ:IH|IY ʃ:SH ɪ:IH|AH|IY|EH z:Z']],
    [['We’re', 'w:W ɪə:IH|IY|ER|EH r:R?'], ['sharing', 'ˈʃ:SH eə:EH|EY|AE|IH r:R ɪ:IH|IY|AH ŋ:NG'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['housework', 'ˈh:HH aʊ:AW s:S w:W ɜː:ER|AO|AH k:K'], ['today.', 't:T ə:AH|UW|UH|IH? ˈd:D eɪ:EY|EH']],
    [['What', 'w:W ɒ:AA|AO|AH t:T?'], ['are', 'ə:AA|ER|AH|AE?'], ['you', 'j:Y? uː:UW|UH|AH|IH'], ['doing', 'ˈd:D uː:UW|UH ɪ:IH|IY|AH ŋ:NG'], ['at', 'ə:AE|AH|EH|IH t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['moment?', 'ˈm:M əʊ:OW|AO|AH m:M ə:AH|EH|IH n:N t:T?']],
    [['I’m', 'aɪ:AY|AA m:M'], ['cooking', 'ˈk:K ʊ:UH|UW|AH k:K ɪ:IH|IY|AH ŋ:NG'], ['dinner', 'ˈd:D ɪ:IH|IY n:N ə:AH|ER|EH|AA'], ['in', 'ɪ:IH|AH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['kitchen.', 'ˈk:K ɪ:IH|IY tʃ:CH ɪ:IH|AH|EH|IY? n:N']],
    [['He’s', 'h:HH? iː:IY|IH z:Z'], ['cleaning', 'ˈk:K l:L iː:IY|IH n:N ɪ:IH|IY|AH ŋ:NG'], ['up', 'ʌ:AH|AA|AE p:P'], ['this', 'ð:DH? ɪ:IH|IY|AH s:S'], ['mess.', 'ˈm:M e:EH|AE s:S']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['noisy', '/ˈnɔɪzi/', 'with a lot of noise; not quiet'], ['get ready', '/ˌɡet ˈredi/', 'do the things you need to do before something starts'], ['curtain', '/ˈkɜːtn/', 'a piece of cloth in front of a window'], ['gate', '/ɡeɪt/', 'a door in the wall of a garden']],
  dialogue: [['Daniel', 'Hi, Trang! Where are you? It’s very noisy there!'], ['Trang', 'Sorry, Daniel! I’m at my parents’ house in Sa Dec. Tet is next week, and we’re all getting ready.'], ['Daniel', 'What’s that noise? Is somebody singing?'], ['Trang', 'No, that’s our old washing machine! My mother is washing all the curtains today.'], ['Daniel', 'Wow! And is your father helping her?'], ['Trang', 'No, he’s outside. He usually works in the garden in the morning, but today he’s painting the gate.'], ['Daniel', 'And you? Are you working too?'], ['Trang', 'Of course! I’m making rice cakes with my aunt. Look at my hands!'], ['Daniel', 'They look good. The cakes, not your hands! Is your brother there too?'], ['Trang', 'Not yet. He’s flying home from Japan at the moment. His plane arrives at six, and his daughters are waiting at the airport now.'], ['Daniel', 'That’s nice. And your grandfather? Is he resting?'], ['Trang', 'My grandfather? Never! He’s cleaning the old family photos. He does that every year, and nobody can help him.'], ['Daniel', 'You’re all so busy. I’m sitting in my room, and I’m eating noodles from a cup.'], ['Trang', 'Alone? That’s so sad! The bus to Sa Dec takes only an hour. Come and have dinner with us!'], ['Daniel', 'Really? Thank you! What can I bring?'], ['Trang', 'Only your two hands. There are a lot of dishes, and you’re washing them!']],
  times: [[0.05,0.4,0.98,1.3,1.42,1.98,2.17,2.5,2.98,3.19],[0.05,0.4,0.98,1.15,1.25,1.45,1.8,2.1,2.25,2.45,3.42,3.72,3.88,4.2,4.5,4.6,4.75,4.95,5.25,5.57],[0.05,0.3,0.55,1.35,1.5,2.02,2.36],[0.05,0.25,0.45,0.6,0.85,1.18,2.17,2.35,2.6,2.72,3.1,3.28,3.38,3.82,4.18],[0.05,0.78,0.88,1.0,1.23,1.6,2.02,2.14],[0.05,0.35,0.52,1.72,1.85,2.22,2.5,2.58,2.7,3.08,3.15,3.28,3.65,3.8,4.18,4.38,4.78,4.88,5.34],[0.05,0.28,0.92,1.05,1.18,1.7,1.97],[0.05,0.18,0.72,0.82,1.15,1.45,1.78,1.9,2.12,3.0,3.15,3.22,3.45,3.88],[0.05,0.17,0.42,0.92,1.07,1.5,1.7,1.9,2.75,2.87,3.1,3.42,3.7,4.01],[0.05,0.28,1.08,1.27,1.68,1.95,2.08,2.45,2.52,2.62,3.58,3.78,4.1,4.5,4.68,5.05,5.15,5.32,5.72,5.82,6.2,6.28,6.42,6.85,7.14],[0.05,0.35,1.15,1.25,1.48,2.48,2.58,2.7,3.16],[0.05,0.22,1.3,1.78,1.98,2.3,2.4,2.68,3.08,4.18,4.28,4.5,4.7,5.0,5.3,5.42,5.8,5.92,6.18,6.31],[0.05,0.22,0.48,0.78,1.68,1.92,2.3,2.42,2.68,3.18,3.3,3.52,3.92,4.38,4.55,4.68,4.94],[0.05,0.57,0.82,1.08,1.88,1.98,2.2,2.33,2.58,2.88,3.18,3.45,3.55,4.05,4.25,4.35,4.55,4.8,4.92,5.14],[0.05,0.7,1.0,1.4,1.55,1.68,1.85,2.16],[0.05,0.38,0.6,0.82,1.78,1.94,2.08,2.15,2.33,2.42,2.9,3.0,3.15,3.5,3.64]],
  items: [
    { q: 'What is the noise in Trang’s house?', o: ['Somebody is singing.', 'The children are playing.', 'The washing machine is working.', 'Her aunt is cooking.'], a: 2, why: '“That’s our old washing machine! My mother is washing all the curtains today.”' },
    { q: 'What is different about her father’s morning today?', o: ['He’s painting the gate.', 'He’s working in the garden.', 'He’s washing the curtains.', 'He’s making rice cakes.'], a: 0, why: '“He usually works in the garden in the morning, but today he’s painting the gate.”' },
    { q: 'Where is Trang’s brother now?', o: ['In Sa Dec', 'At home in Japan', 'At the airport with his daughters', 'On a plane'], a: 3, why: '“He’s flying home from Japan at the moment.”' },
    { q: 'What does Trang say about her grandfather?', o: ['He’s resting in his room.', 'He cleans the photos every year.', 'He needs some help.', 'He’s waiting for dinner.'], a: 1, why: '“He’s cleaning the old family photos. He does that every year, and nobody can help him.”' },
    { q: 'What does Daniel have to do after dinner?', o: ['Wash the dishes', 'Buy some noodles', 'Drive Trang home', 'Clean the kitchen floor'], a: 0, why: '“There are a lot of dishes, and you’re washing them!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.35,0.85,1.05,1.72,1.85,1.92,2.05,2.39],[0.05,0.28,0.68,0.78,1.65,1.8,1.92,2.25,2.7],[0.05,0.28,0.78,1.48,1.6,1.88,2.15,2.38,3.02],[0.05,0.22,0.98,1.12,1.35,1.85,2.02,2.12,2.3,2.62,2.79,2.92,3.45,3.55,3.68,4.6,4.82,5.22,5.53],[0.05,0.25,0.57,0.75,1.15,1.58,1.89],[0.05,0.48,0.72,1.35,1.6,1.98,2.15,2.9,3.08,3.38,3.52,3.9,4.1,4.25,4.72],[0.05,0.15,0.38,0.75,1.27],[0.05,0.9,1.08,1.58,1.82,1.98,2.58,2.72,2.98,3.22,3.62,4.1],[0.05,0.3,0.72,0.92,1.18,1.42,1.72,1.8,1.9,2.33,3.18,3.3,3.42,3.65,3.9,4.18,4.32,4.58,4.7,4.96],[0.05,0.52,0.7,0.85,1.62,1.78,1.9,2.12,2.25,2.76],[0.05,0.48,0.62,0.75,0.98,1.3,1.4,2.04]],
  dialogue: [['Linh', 'Hi, Min-ho! It’s Linh. What are you doing?'], ['Min-ho', 'I’m cleaning the kitchen. It’s a big mess!'], ['Linh', 'On Saturday morning? You never clean on Saturday!'], ['Min-ho', 'I know. But my parents are on the bus from the airport at the moment. They’re coming here!'], ['Linh', 'Oh no! Is Daniel helping you?'], ['Min-ho', 'Yes, he is. He’s washing the floor. And Khoi is taking out the rubbish.'], ['Linh', 'And who’s cooking lunch?'], ['Min-ho', 'Nobody! We usually share the cooking, but we’re all busy today.'], ['Linh', 'Don’t worry. I’m doing my shopping at the market now. I can buy some fish and cook for you.'], ['Min-ho', 'Linh, you’re the best! Can you come at eleven?'], ['Linh', 'Sure. But I’m not washing the dishes!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What are you doing at the moment?', ['At the moment I’m …', 'I’m sitting … and I’m …']],
    ['What are your family doing now?', ['I think my mother is …', 'My father is …, and my sister is …']],
    ['What do you usually do on Sunday morning?', ['I usually … on Sunday morning.', 'I always …, and then I …']],
    ['Who does the housework in your home?', ['We share the housework. I …, and my …', 'My … usually …']],
    ['Which housework do you like? Which don’t you like?', ['I like …ing because …', 'I don’t like …ing because …']],
    ['How often do you cook?', ['I cook … a week.', 'I never cook, but my …']],
    ['Is your room tidy or is it a mess? Describe it.', ['My room is … There are … on the floor.', 'It’s usually …, but today …']],
    ['What are you studying at the moment?', ['I’m studying … at the moment.', 'This month I’m …']],
    ['Are you usually busy in the evening? Why?', ['Yes, I am, because …', 'Not really. I usually …']],
    ['Look out of the window. What are people doing?', ['A man is …', 'Two people are …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. It is Sunday morning at your house. You are drinking coffee and tidying the kitchen, your husband is sleeping because he worked last night, your daughter is seven and is drawing on the floor, the washing machine is very noisy, and your family usually shares the housework on Sunday.',
    lesson: 'daily life and housework, with the present continuous for now (I’m cooking, She’s sleeping) and the present simple for routines (I usually cook).',
    first: 'Hi! It’s Emma. I’m tidying my kitchen, and it’s a big mess! What are you doing at the moment?',
    hints: ['At the moment I’m …', 'I usually …, but today I’m …', 'My mother is …'], words: ['busy', 'housework', 'share', 'mess'],
    goals: ['what the learner is doing at the moment and where he or she is', 'what one or two other people near the learner are doing now', 'what the learner usually does at this time of the day', 'who does the housework in the learner’s home', 'which housework the learner likes or doesn’t like, and why', 'if the learner’s room is tidy or a mess', 'something different today: usually …, but today …', 'the learner asks Emma one question with Are you …? or What is … doing? (invite them to ask it)'] },
  react: ['Oh, are you busy?', 'And what is your family doing?', 'Me too! I do that every Sunday.', 'Really? I never do that!', 'Can I help you?'],
  extra: [['right now', '/ˌraɪt ˈnaʊ/', 'A1*', 'I’m cooking right now.'], ['take out', '/ˌteɪk ˈaʊt/', 'A2*', 'He’s taking out the rubbish.'], ['look after', '/ˌlʊk ˈɑːftə/', 'A2*', 'She’s looking after her brother.']],
  model: 'I usually have lessons on Monday, but today is a holiday, so I’m at home in Ca Mau. It’s eight o’clock, and everybody is busy. My mother is cooking breakfast, and my father is cleaning his boat. My brother usually sleeps until nine, but today he’s washing the dishes! And me? I’m tidying my room because it’s a mess. We always share the housework, so we have time to relax together.'
};
LESSON.sample = ['What are you doing at the moment?', 'I’m cleaning my room, and I’m listening to music.'];      // the two examples in the Start tab
// What you see and hear when you press a part of the big picture.
LESSON.spot = ([, n, s]) => `What’s ${n} doing? ${s}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/ʃ/', '/s/'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['cook', 'wash', 'share', 'floor'], ['wash', 'cook', 'homework', 'tidy'], ['homework', 'housework', 'shopping', 'dishes'], ['shopping', 'rubbish', 'homework', 'floor'], ['dishes', 'floor', 'mess', 'homework'], ['share', 'cook', 'busy', 'clean'], ['rubbish', 'dishes', 'washing machine', 'shopping'], ['washing machine', 'floor', 'rubbish', 'dishes'], ['mess', 'share', 'shopping', 'cook'], ['busy', 'share', 'floor', 'wash']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Which verb goes with it? Choose do, make, take out or wash.', items: [['_ my homework', 'do'], ['_ dinner', 'make'], ['_ the rubbish', 'take out'], ['_ the shopping', 'do'], ['_ my hands', 'wash'], ['_ a mess', 'make'], ['_ the housework', 'do'], ['_ my hair', 'wash'], ['_ the bed', 'make'], ['_ an English exercise', 'do']].map(([q, a]) => ({ q, a, o: ['do', 'make', 'take out', 'wash'], hint: 'Work and lessons: do. Something new, such as food or a mess: make. With water: wash.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Can I help you?” “Yes. Can you _? We need fish and eggs.”', 'do the shopping', 'shopping'], ['“The bag in the kitchen is full.” “OK, I can _.”', 'take out the rubbish', 'rubbish'], ['“My shirt is dirty.” “You can _. It’s next to the bathroom.”', 'use the washing machine', 'washing-machine'], ['“The baby is eating alone.” “Oh no! Babies always _ with food.”', 'make a mess', 'mess'], ['“I want to play a game!” “First _. Your English test is tomorrow.”', 'do your homework', 'homework'], ['“Dinner is ready!” “First you need to _, boys. Look at your fingers!”', 'wash your hands', 'wash'], ['“We’ve got no clean plates!” “Sorry! I can _ now.”', 'wash the dishes', 'dishes'], ['“I can’t find my pen.” “Then _! There are papers everywhere.”', 'tidy your desk', 'tidy'], ['“Have you got your own bedroom?” “No, my sister and I _.”', 'share a room', 'share'], ['“Can we talk?” “Sorry, not now. I’m _.”', 'busy at the moment', 'at-the-moment']].map(([q, a, w]) => ({ q, a, o: ['busy at the moment', 'do the shopping', 'do your homework', 'make a mess', 'share a room', 'take out the rubbish', 'tidy your desk', 'use the washing machine', 'wash the dishes', 'wash your hands'], after: 'c-' + w })) },
  e3: { title: 'Exercise 3', say: 'Which sound does the word have: /ʃ/ or /s/? Say the word, then choose. After your answer you hear the word.', items: [['wash', 0], ['mess', 1], ['share', 0], ['house', 1], ['shop', 0], ['sleep', 1], ['fish', 0], ['this', 1], ['machine', 0], ['sing', 1]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], ipa: 1, after: 'x-' + w, hint: 'The letters sh are always /ʃ/ in these words. In machine, the letters ch are /ʃ/ too.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['she', 'see', 0], ['sheet', 'seat', 1], ['shell', 'sell', 0], ['shine', 'sign', 1], ['short', 'sort', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct form.', items: [['Be quiet! The baby _.', 'is sleeping', ['sleeps', 'is sleeping', 'sleeping']], ['My mother _ dinner every evening.', 'makes', ['makes', 'is making', 'make']], ['Look! They _ our car.', 'are washing', ['wash', 'washing', 'are washing']], ['I _ my homework at the moment.', 'am doing', ['do', 'am doing', 'does']], ['He usually _ the shopping on Saturday.', 'does', ['is doing', 'do', 'does']], ['We _ now. We’re having lunch.', 'aren’t working', ['don’t work', 'aren’t working', 'not working']], ['_ she cleaning her room now?', 'Is', ['Does', 'Is', 'Are']], ['“Are you waiting for me?” “Yes, I _.”', 'am', ['do', 'wait', 'am']], ['This soup is great! I _ it.', 'love', ['love', 'am loving', 'loving']], ['She usually walks, but today she _ the bus.', 'is taking', ['takes', 'taking', 'is taking']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it happening now, or is it a routine? Look for now, at the moment, Look!, usually and every.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['She cooking dinner now.', ['She’s cooking dinner now.'], 'Which small word is missing?'], ['They are clean the floor.', ['They are cleaning the floor.'], 'Which form comes after are?'], ['What you are doing?', ['What are you doing?'], 'Look at the order of the words.'], ['I’m not wash the dishes.', ['I’m not washing the dishes.'], 'Which form comes after I’m not?'], ['He is shareing a room with Khoi.', ['He is sharing a room with Khoi.'], 'Check the spelling: share + -ing.'], ['My brother is do his homework.', ['My brother is doing his homework.'], 'Which form comes after is?'], ['We tidying the kitchen at the moment.', ['We’re tidying the kitchen at the moment.'], 'Which small word is missing?'], ['I’m usually cooking on Sunday.', ['I usually cook on Sunday.'], 'Is this now or a routine?'], ['I’m needing some help.', ['I need some help.'], 'Can need have -ing?'], ['Is she sleeping? Yes, she sleeping.', ['Is she sleeping? Yes, she is.'], 'Which word do you need in a short answer?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Write a sentence or a question about now. Use the present continuous. Example: Linh / do / her homework → Linh is doing her homework.', items: [
    ['my father / cook / lunch', 'My father is cooking lunch.'], ['I / wash / my hair', 'I’m washing my hair.'], ['they / share / a taxi', 'They’re sharing a taxi.'], ['we / not / work / today', 'We aren’t working today.'], ['Trang / run / for the bus', 'Trang is running for the bus.'], ['he / not / listen / to me', 'He isn’t listening to me.'], ['you / do / the shopping?', 'Are you doing the shopping?'], ['what / your sister / do?', 'What is your sister doing?'], ['the children / play / in the garden', 'The children are playing in the garden.'], ['where / they / go?', 'Where are they going?']].map(([big, a]) => ({ big, a: [a], long: 1, hint: 'Use am, is or are and the verb with -ing. In a question, am, is or are goes before the person.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: He sleeping now. → He’s sleeping now.', items: [
    ['Linh are washing her clothes.', ['Linh is washing her clothes.'], 'One person: is or are?'], ['It raining now.', ['It’s raining now.'], 'Which small word is missing?'], ['My friends is waiting outside.', ['My friends are waiting outside.'], 'More than one person: is or are?'], ['He’s runing in the park.', ['He’s running in the park.'], 'Check the spelling: run + -ing.'], ['Do you listening to me?', ['Are you listening to me?'], 'Do or are?'],
    ['She doesn’t cooking today.', ['She isn’t cooking today.'], 'Doesn’t or isn’t?'], ['Where he is going?', ['Where is he going?'], 'Look at the order of the words.'], ['I’m liking this song.', ['I like this song.'], 'Can like have -ing?'], ['Emma is teaching every morning.', ['Emma teaches every morning.'], 'Is this now or a routine?'], ['Look! The cat sleeps on your bed.', ['Look! The cat is sleeping on your bed.'], 'Is this now or a routine?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A machine that washes your clothes.', 'washing machine', ['kitchen', 'washing machine', 'rubbish', 'floor']], ['Exercises that you do at home for school.', 'homework', ['housework', 'shopping', 'homework', 'mess']], ['Cooking, washing and cleaning at home.', 'housework', ['homework', 'housework', 'shopping', 'dishes']], ['Things you don’t want. You put them in a bag and take them out.', 'rubbish', ['dishes', 'floor', 'homework', 'rubbish']], ['You walk on it in a room.', 'floor', ['floor', 'mess', 'dishes', 'share']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['busy', 'at the moment', 'wash', 'tidy', 'dishes'].map(w => ({ note: `Listen and read the sounds. Write the ${w.includes(' ') ? 'three words' : 'word'}.`, big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I love food, but I can’t _ it.', 'cook'], ['Please _ the table with this cloth. It’s dirty.', 'clean'], ['Look at these clothes and papers! What a _!', 'mess'], ['She does the _ at a big market near her home.', 'shopping'], ['Friends _ their food and their stories.', 'share']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['do …', 'a mess', ['the shopping', 'your homework', 'a mess', 'the housework'], 'mess'], ['make …', 'the dishes', ['dinner', 'the bed', 'a mess', 'the dishes'], 'dishes'], ['wash …', 'the rubbish', ['your hands', 'the rubbish', 'the car', 'your hair'], 'rubbish'], ['tidy …', 'your hands', ['your desk', 'your room', 'the kitchen', 'your hands'], 'tidy'], ['a busy …', 'homework', ['morning', 'street', 'homework', 'day'], 'busy']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Linh and Min-ho. Write one word.', items: [['Min-ho is cleaning the _.', 'kitchen'], ['His _ are on the bus from the airport.', 'parents'], ['Daniel is washing the _.', 'floor'], ['Khoi is taking out the _.', 'rubbish'], ['The three friends usually _ the cooking.', 'share'], ['Linh is at the _ now.', 'market'], ['She can buy some _ for lunch.', 'fish'], ['Linh can come at _.', 'eleven', '11']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Min-ho cleans the kitchen every Saturday.', 1], ['Daniel is helping Min-ho.', 0], ['Khoi is cooking lunch.', 1], ['Linh can cook for them.', 0], ['Linh wants to wash the dishes.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
