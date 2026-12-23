// The content of Lesson 4. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l4',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['wake up', '/ˌweɪk ˈʌp/', 'A1*', 'On Sunday I wake up late.', 'thức giấc, tỉnh dậy', 'Chủ nhật tôi thức dậy trễ.', 'v'],
    ['alarm', '/əˈlɑːm/', 'B1', 'I set an alarm for five o’clock.', 'chuông báo thức', 'Tôi đặt báo thức lúc 5 giờ.', 'n'],
    ['shower', '/ˈʃaʊə/', 'A1', 'She has a shower before breakfast.', 'việc tắm vòi sen', 'Cô ấy tắm trước khi ăn sáng.', 'n'],
    ['get dressed', '/ˌɡet ˈdrest/', 'A1*', 'The children get dressed for school.', 'mặc quần áo', 'Bọn trẻ mặc đồ đi học.', 'v'],
    ['breakfast', '/ˈbrekfəst/', 'A1', 'We have noodles for breakfast.', 'bữa sáng', 'Chúng tôi ăn mì vào bữa sáng.', 'n'],
    ['lunch', '/lʌntʃ/', 'A1', 'I have lunch with my friends.', 'bữa trưa', 'Tôi ăn trưa với bạn bè.', 'n'],
    ['dinner', '/ˈdɪnə/', 'A1', 'My mother cooks dinner at six.', 'bữa tối', 'Mẹ tôi nấu bữa tối lúc 6 giờ.', 'n'],
    ['evening', '/ˈiːvnɪŋ/', 'A1', 'We watch TV in the evening.', 'buổi tối', 'Chúng tôi xem ti vi vào buổi tối.', 'n'],
    ['weekend', '/ˌwiːkˈend/', 'A1', 'I don’t work at the weekend.', 'cuối tuần', 'Tôi không làm việc vào cuối tuần.', 'n'],
    ['early', '/ˈɜːli/', 'A1', 'The market starts early.', 'sớm', 'Chợ họp sớm.', 'adv'],
    ['finish', '/ˈfɪnɪʃ/', 'A1', 'My mother finishes work at five.', 'kết thúc, xong', 'Mẹ tôi tan làm lúc 5 giờ.', 'v'],
    ['usually', '/ˈjuːʒuəli/', 'A1', 'He usually goes to school by bus.', 'thường, thường thường', 'Anh ấy thường đi học bằng xe buýt.', 'adv'],
    ['always', '/ˈɔːlweɪz/', 'A1', 'She always has coffee in the morning.', 'luôn luôn', 'Cô ấy luôn uống cà phê vào buổi sáng.', 'adv'],
    ['routine', '/ruːˈtiːn/', 'A1', 'My morning routine is the same every day.', 'nề nếp, việc làm quen thuộc mỗi ngày', 'Nề nếp buổi sáng của tôi ngày nào cũng giống nhau.', 'n'],
    ['daily', '/ˈdeɪli/', 'A2', 'Rice is part of our daily life.', 'hằng ngày', 'Cơm là một phần trong cuộc sống hằng ngày của chúng tôi.', 'adj']],
  // One common phrase for each word: [phrase, Vietnamese]. The clip is sound/c-<word>.mp3.
  phrases: {
    'wake up': ['wake up late', 'thức dậy trễ'],
    'alarm': ['set an alarm', 'đặt báo thức'],
    'shower': ['have a shower', 'tắm vòi sen'],
    'get dressed': ['get dressed for school', 'mặc đồ đi học'],
    'breakfast': ['have noodles for breakfast', 'ăn mì vào bữa sáng'],
    'lunch': ['have lunch with friends', 'ăn trưa với bạn bè'],
    'dinner': ['cook dinner', 'nấu bữa tối'],
    'evening': ['in the evening', 'vào buổi tối'],
    'weekend': ['at the weekend', 'vào cuối tuần'],
    'early': ['start early', 'bắt đầu sớm'],
    'finish': ['finish work', 'tan làm'],
    'usually': ['usually go by bus', 'thường đi bằng xe buýt'],
    'always': ['always have coffee', 'luôn uống cà phê'],
    'routine': ['a morning routine', 'nề nếp buổi sáng'],
    'daily': ['daily life', 'cuộc sống hằng ngày'] },
  // Easier words for the day. They count as words of the lesson too.
  more: [
    ['morning', '/ˈmɔːnɪŋ/', 'A1', 'It’s cool in the morning.', 'buổi sáng', 'Buổi sáng trời mát.', 'n'],
    ['afternoon', '/ˌɑːftəˈnuːn/', 'A1', 'It’s hot in the afternoon.', 'buổi chiều', 'Buổi chiều trời nóng.', 'n'],
    ['night', '/naɪt/', 'A1', 'The street is quiet at night.', 'ban đêm', 'Ban đêm đường phố yên tĩnh.', 'n'],
    ['get up', '/ˌɡet ˈʌp/', 'A1*', 'I get up at six.', 'ra khỏi giường, ngủ dậy', 'Tôi ngủ dậy lúc 6 giờ.', 'v'],
    ['go to bed', '/ˌɡəʊ tə ˈbed/', 'A1*', 'My grandparents go to bed at nine.', 'đi ngủ', 'Ông bà tôi đi ngủ lúc 9 giờ.', 'v'],
    ['start', '/stɑːt/', 'A1', 'My lessons start at seven.', 'bắt đầu', 'Các tiết học của tôi bắt đầu lúc 7 giờ.', 'v'],
    ['work', '/wɜːk/', 'A1', 'My parents work in a hospital.', 'làm việc', 'Cha mẹ tôi làm việc ở bệnh viện.', 'v'],
    ['never', '/ˈnevə/', 'A1', 'I never have lunch at home.', 'không bao giờ', 'Tôi không bao giờ ăn trưa ở nhà.', 'adv']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { 'wake up': '(?:wakes?|woke|waking) up', 'get up': '(?:gets?|got|getting) up', 'get dressed': '(?:gets?|got|getting) dressed', 'go to bed': '(?:go|goes|went) to bed', finish: 'finish(?:es|ed|ing)?', start: 'start(?:s|ed|ing)?', work: 'work(?:s|ed)?' },
  // Linh’s day, the big picture. [key, time, sentence, clock]
  towns: [['t1', 'half past five', 'Linh wakes up.', '5.30'], ['t2', 'a quarter to six', 'She has a shower and gets dressed.', '5.45'], ['t3', 'a quarter past six', 'She has breakfast.', '6.15'], ['t4', 'seven o’clock', 'Her lessons start.', '7.00'], ['t5', 'ten to twelve', 'She has lunch with Min-ho.', '11.50'], ['t6', 'twenty past four', 'She works in a café.', '4.20'], ['t7', 'twenty to seven', 'She has dinner at home.', '6.40'], ['t8', 'ten o’clock', 'She goes to bed.', '10.00']],
  pairs: [['eat', 'eats'], ['work', 'works'], ['ice', 'eyes'], ['price', 'prize'], ['wash', 'watch']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/s/', w: 'gets', pose: 'near', air: 'mouth', voice: 0, v: 'QtH3vRXmvvo', how: ['Put the tip of your tongue near the place behind your top teeth. Do not touch it.', 'Push the air out: sssss. Do not use your voice.', 'In gets, the tongue stops the air for /t/, then the air goes out for /s/.'] },
    { s: '/z/', w: 'goes', pose: 'near', air: 'mouth', voice: 1, v: 'o1ZvmX80t7Q', how: ['Your tongue is in the same place as for /s/.', 'Now use your voice: zzzzz. Put your hand on your neck. You can feel it.', 'We say goes with /z/, not with /s/.'] },
    { s: '/ɪz/', w: 'finishes', pose: 'rest', then: 'near', air: 'mouth', voice: 1, how: ['Say a short, relaxed /ɪ/.', 'Lift your tongue near your top teeth and use your voice: /z/.', 'This ending is one more syllable: fin-ish has two, fin-ish-es has three.'] },
    { s: '/ks/', w: 'wakes', pose: 'velar', then: 'near', air: 'mouth', voice: 0, stop: 1, how: ['Lift the back of your tongue and stop the air: /k/.', 'Let the air go into a clear /s/.', 'Say both sounds: wakes. Do not say “way” or “wake”.'] },
    { s: '/ʃ/', w: 'finish', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Pull your tongue back a little. Make your lips round.', 'Push the air out: shhhh. Do not use your voice.', 'Keep the sound to the end of the word: finish.'] },
    { s: '/tʃ/', w: 'lunch', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, stop: 1, how: ['Put your tongue behind your top teeth and stop the air.', 'Make your lips round. Let the air go: ch!', 'Do not finish the word at /n/. Say lunch, not “lun”.'] }],
  aloud: ['She wakes up early and gets dressed.', 'My father finishes work at six in the evening.', 'He goes to school and has lunch there.', 'My sister usually has breakfast at home.', 'She never works at the weekend.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Present simple: positive and negative', lead: 'Use the <b>present simple</b> for your routine: things you do every day or every week. With <b>he, she, it</b>, the verb takes <b>-s</b>.',
    // [subject, type, example, clip]
    own: [['I, you, we, they', 'Positive', 'I {get up} early.', 8], ['he, she, it', 'Positive', 'She {gets up} early.', 9], ['I, you, we, they', 'Negative', 'We {don’t get up} early.', 10], ['he, she, it', 'Negative', 'He {doesn’t get up} early.', 11]],
    names: [['Most verbs', 'verb + {-s}', 'she {starts}, he {works}', 12], ['After -sh, -ch, -ss, -x, -o', 'verb + {-es}', 'she {finishes}, he {goes}', 13], ['After a consonant + y', 'y → {-ies}', 'he {studies}, the baby {cries}', 14], ['have', '{has}', 'she {has} a shower, it {has} two doors', 15]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the words for how often and when
    patterns: [
      ['Positive', 'subject + {verb / verb + s} …', 'My brother {starts} work at eight.', 'g-5'],
      ['Negative', 'subject + {don’t / doesn’t} + {verb} …', 'Trang {doesn’t have} breakfast at home.', 'g-6'],
      ['How often', 'subject + [always / usually / never] + {verb} …', 'We [usually] {have} dinner at seven.', 'g-7'],
      ['When', '… + [at + time / in + part of the day / on + day]', 'I {finish} [at five], and I {study} [in the evening].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Your routine', 'linh', 'I {wake up} at half past five.', 'g-1', 'You do this every day, so use the present simple.'],
      ['Another person’s routine', 'minho', 'Min-ho {gets up} at six. He {has} noodles for breakfast.', 'g-2', 'He, she, it: the verb takes -s.'],
      ['Facts about work and life', 'emma', 'Emma {teaches} English. She {lives} in Can Tho.', 'g-3', 'It is true now and for a long time.'],
      ['How often', 'trang', 'I [always] {study} in the evening. I’m [never] late.', 'g-4', 'Always, usually and never go before the verb, but after am, is, are.'],
      ['Things you don’t do', 'daniel', 'I {don’t like} early mornings. My sister {doesn’t like} late nights.', 'g-17', 'After don’t and doesn’t, the verb has no -s.'],
      ['Timetables', 'nam', 'The market {starts} at five and {finishes} at nine.', 'g-18', 'Two verbs, one subject: both verbs take -s.']],
    notes: [
      ['Tell the time', '5.00 <b>five o’clock</b> · 5.10 <b>ten past five</b> · 5.15 <b>a quarter past five</b> · 5.30 <b>half past five</b> · 5.45 <b>a quarter to six</b> · 5.50 <b>ten to six</b>'],
      ['at, in, on', '<b>at</b> six o’clock, <b>at</b> night, <b>at</b> the weekend · <b>in</b> the morning, <b>in</b> the afternoon, <b>in</b> the evening · <b>on</b> Monday'],
      ['be or another verb', '<b>I’m not</b> late (be). <b>I don’t</b> get up late (another verb). Do not use both: not I am get up.']],
    // [wrong, right, why]
    careful: [
      ['She get up early.', 'She gets up early.', 'he, she, it: verb + -s.'],
      ['He don’t work here.', 'He doesn’t work here.', 'he, she, it: doesn’t.'],
      ['She doesn’t goes to bed late.', 'She doesn’t go to bed late.', 'No -s after doesn’t.'],
      ['I am get up at six.', 'I get up at six.', 'No am, is or are before the verb.'],
      ['I no have breakfast.', 'I don’t have breakfast.', 'Use don’t, not no.'],
      ['I have lunch in twelve o’clock.', 'I have lunch at twelve o’clock.', 'Use at with a time.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Yen', 'Nam', 'Phong'], points: {
    s: ['The -s with he, she, it', 'I, you, we, they → <b>get</b>. He, she, it and one person → <b>gets</b>.'],
    es: ['The spelling of the ending', 'After -sh, -ch, -ss, -x and -o: <b>-es</b> (finishes, goes). Consonant + y: <b>-ies</b> (studies). have → <b>has</b>.'],
    neg: ['don’t or doesn’t', 'I, you, we, they → <b>don’t</b>. He, she, it and one person → <b>doesn’t</b>.'],
    base: ['The verb after don’t and doesn’t', 'No -s after doesn’t: She doesn’t <b>get</b> up early.'],
    be: ['No am, is, are before the verb', 'Say <b>I get up</b>, not I am get up. Use <b>I don’t</b>, not I’m not or I no.'],
    adv: ['The place of always, usually, never', 'Before the verb: I <b>always</b> have lunch. After be: I’m <b>never</b> late.'],
    time: ['at, in, on', '<b>at</b> six o’clock, <b>at</b> the weekend, <b>in</b> the morning, <b>on</b> Monday.'] },
  items: [
    { t: 'pick', q: 'Linh _ up at half past five.', o: ['wake', 'wakes', 'waking'], a: 'wakes', p: 's' },
    { t: 'pick', q: 'My parents _ early.', o: ['get up', 'gets up', 'are get up'], a: 'get up', p: 's' },
    { t: 'pick', q: 'Yen _ mangoes near Cao Lanh.', o: ['sell', 'sells', 'is sell'], a: 'sells', p: 's' },
    { t: 'pick', q: 'My father _ work at five.', o: ['finish', 'finishs', 'finishes'], a: 'finishes', p: 'es' },
    { t: 'pick', q: 'Trang _ English in the evening.', o: ['studies', 'studys', 'study'], a: 'studies', p: 'es' },
    { t: 'pick', q: 'She _ a shower before breakfast.', o: ['have', 'haves', 'has'], a: 'has', p: 'es' },
    { t: 'pick', q: 'I _ like coffee.', o: ['don’t', 'doesn’t', 'am not'], a: 'don’t', p: 'neg' },
    { t: 'pick', q: 'Emma _ work on Sunday.', o: ['don’t', 'doesn’t', 'isn’t'], a: 'doesn’t', p: 'neg' },
    { t: 'pick', q: 'Nam and Mai _ have lunch at home.', o: ['doesn’t', 'aren’t', 'don’t'], a: 'don’t', p: 'neg' },
    { t: 'pick', q: 'He doesn’t _ to school by bus.', o: ['go', 'goes', 'going'], a: 'go', p: 'base' },
    { t: 'pick', q: 'Phong doesn’t _ breakfast.', o: ['has', 'have', 'having'], a: 'have', p: 'base' },
    { t: 'pick', q: 'I _ up at six every day.', o: ['am get', 'get', 'gets'], a: 'get', p: 'be' },
    { t: 'pick', q: 'We have dinner _ seven o’clock.', o: ['in', 'on', 'at'], a: 'at', p: 'time' },
    { t: 'pick', q: 'I work in a café _ the afternoon.', o: ['in', 'on', 'at'], a: 'in', p: 'time' },
    { t: 'pick', q: 'We don’t have class _ Sunday.', o: ['in', 'on', 'at'], a: 'on', p: 'time' },
    { t: 'judge', q: 'My brother get up late.', fix: 'My brother gets up late.', p: 's' },
    { t: 'judge', q: 'The market starts at five.', p: 's' },
    { t: 'judge', q: 'Min-ho watchs TV after dinner.', fix: 'Min-ho watches TV after dinner.', p: 'es' },
    { t: 'judge', q: 'She goes to bed at ten.', p: 'es' },
    { t: 'judge', q: 'Daniel don’t like early mornings.', fix: 'Daniel doesn’t like early mornings.', p: 'neg' },
    { t: 'judge', q: 'They don’t work at night.', p: 'neg' },
    { t: 'judge', q: 'My sister doesn’t likes noodles.', fix: 'My sister doesn’t like noodles.', p: 'base' },
    { t: 'judge', q: 'I am have lunch at school.', fix: 'I have lunch at school.', p: 'be' },
    { t: 'judge', q: 'I no drink coffee.', fix: 'I don’t drink coffee.', p: 'be' },
    { t: 'judge', q: 'She has always a shower in the evening.', fix: 'She always has a shower in the evening.', p: 'adv' },
    { t: 'judge', q: 'My lessons start in seven o’clock.', fix: 'My lessons start at seven o’clock.', p: 'time' },
    { t: 'order', a: 'She|doesn’t|work|at|the|weekend|.', p: 'neg' },
    { t: 'order', a: 'Linh|usually|goes|to|bed|early|.', p: 'adv' },
    { t: 'order', a: 'I|don’t|have|breakfast|at|home|.', p: 'neg' },
    { t: 'order', a: 'My|brother|finishes|work|at|six|.', p: 'es' },
    { t: 'order', a: 'We|always|have|dinner|in|the|evening|.', p: 'adv' },
    { t: 'order', a: 'He|is|never|late|on|Monday|.', p: 'adv' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['She', 'ʃ:SH iː:IY|IH'], ['wakes', 'ˈw:W eɪ:EY k:K s:S'], ['up', 'ʌ:AH|AA p:P'], ['early', 'ˈɜː:ER|AH|AO l:L i:IY|IH'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['gets', 'ɡ:G e:EH|AE t:T? s:S'], ['dressed.', 'ˈd:D|JH r:R e:EH|AE s:S t:T']],
    [['My', 'm:M aɪ:AY'], ['father', 'ˈf:F ɑː:AA|AE|AH|AO ð:DH ə:AH|IH|EH|AE|ER|AA|UH?'], ['finishes', 'ˈf:F ɪ:IH|IY n:N ɪ:IH|AH|IY|EH ʃ:SH ɪ:IH|AH|IY|EH z:Z'], ['work', 'ˈw:W ɜː:ER|AH|AO k:K'], ['at', 'ə:AE|AH|EH|IH t:T'], ['six', 'ˈs:S ɪ:IH|IY k:K s:S'], ['in', 'ɪ:IH|AH|IY n:N'], ['the', 'ð:DH ə:AH|IY|IH?'], ['evening.', 'ˈiː:IY|IH? v:V n:N ɪ:IH|IY|AH ŋ:NG']],
    [['He', 'h:HH? iː:IY|IH'], ['goes', 'ˈɡ:G əʊ:OW|AO|AH z:Z'], ['to', 't:T ə:AH|UW|UH|IH?'], ['school', 'ˈs:S k:K uː:UW|UH l:L'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['has', 'h:HH? æ:AE|EH|AH z:Z'], ['lunch', 'ˈl:L ʌ:AH|AA|AE n:N tʃ:CH'], ['there.', 'ð:DH eə:EH|AE|EY|ER|IH?']],
    [['My', 'm:M aɪ:AY'], ['sister', 'ˈs:S ɪ:IH|IY s:S t:T ə:AH|IH|EH|AE|ER|AA|UH?'], ['usually', 'ˈj:Y uː:UW|UH ʒ:ZH|JH|SH|Z u:UW|AH|UH|W? ə:AH|UH|IH? l:L i:IY|IH'], ['has', 'h:HH? æ:AE|EH|AH z:Z'], ['breakfast', 'ˈb:B r:R e:EH|AE k:K f:F ə:AH|IH|EH|AE s:S t:T'], ['at', 'ə:AE|AH|EH|IH t:T'], ['home.', 'ˈh:HH əʊ:OW|AO|AH m:M']],
    [['She', 'ʃ:SH iː:IY|IH'], ['never', 'ˈn:N e:EH|AE v:V ə:AH|IH|EH|AE|ER|AA|UH?'], ['works', 'ˈw:W ɜː:ER|AH|AO k:K s:S'], ['at', 'ə:AE|AH|EH|IH t:T'], ['the', 'ð:DH ə:AH|IY|IH?'], ['weekend.', 'ˌw:W iː:IY|IH k:K ˈe:EH|AE n:N d:D']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['loud', '/laʊd/', 'with a lot of sound'], ['noisy', '/ˈnɔɪzi/', 'not quiet'], ['midnight', '/ˈmɪdnaɪt/', 'twelve o’clock at night'], ['break', '/breɪk/', 'a short time when you stop work']],
  dialogue: [['Min-ho', 'Hello, Thu! Thank you for your time. My homework is about daily routines.'], ['Thu', 'No problem, Min-ho. But my routine is a little strange! I’m a nurse, and this month I work at night.'], ['Min-ho', 'At night? So when does your day start?'], ['Thu', 'I wake up at four o’clock in the afternoon. My alarm is very loud, because the street is noisy then.'], ['Min-ho', 'Four in the afternoon! And do you have breakfast?'], ['Thu', 'Well, my family has dinner at half past six. We usually have rice and fish. So their dinner is my breakfast!'], ['Min-ho', 'That’s funny! And how do you go to work?'], ['Thu', 'I leave home at a quarter past seven. I don’t take the bus, because it’s slow. I go by motorbike. My work starts at eight o’clock.'], ['Min-ho', 'Do you have a break?'], ['Thu', 'Yes, at midnight. We drink tea and talk for half an hour. But I never sleep at work!'], ['Min-ho', 'And when do you finish?'], ['Thu', 'At six in the morning. Other people start their day, and I go home. I have a shower, and I give water to my flowers. Then I go to bed at half past seven.'], ['Min-ho', 'What about the weekend?'], ['Thu', 'I don’t work at the weekend, so I sleep at night and get up early. I always go to the market with my mother. I love the mornings!'], ['Min-ho', 'Thank you, Thu. Sleep well!']],
  times: [[0.05,0.6,1.15,1.42,1.55,1.68,1.88,2.7,2.9,3.35,3.45,3.8,4.15,4.85],[0.05,0.28,0.68,1.18,1.32,1.52,2.08,2.17,2.25,2.58,3.48,3.62,3.72,4.15,4.25,4.45,4.75,4.9,5.18,5.32,5.86],[0.05,0.2,0.88,1.08,1.25,1.42,1.62,1.9,2.32],[0.05,0.2,0.42,0.6,0.78,1.05,1.4,1.5,1.65,2.65,2.85,3.28,3.42,3.7,4.12,4.45,4.6,4.95,5.12,5.6,6.05],[0.05,0.4,0.5,0.65,1.7,1.8,1.92,2.02,2.25,2.88],[0.05,0.25,0.45,0.87,1.07,1.37,1.47,1.77,2.15,2.65,2.77,3.17,3.42,3.85,4.05,4.72,4.87,5.1,5.42,5.57,5.77,6.36],[0.05,0.35,1.05,1.17,1.35,1.47,1.6,1.82,1.97,2.37],[0.05,0.2,0.42,0.7,0.78,0.9,1.25,1.65,2.3,2.42,2.62,2.92,3.02,3.32,3.7,3.92,4.45,4.6,4.8,5.08,6.2,6.4,6.68,7.08,7.25,7.52,8.0],[0.04,0.16,0.26,0.41,0.54,0.99],[0.05,0.4,0.52,1.12,1.25,1.55,1.85,2.0,2.33,2.45,2.72,2.85,3.25,3.4,3.55,3.88,4.18,4.32,4.63],[0.05,0.18,0.32,0.45,0.62,1.12],[0.05,0.22,0.5,0.59,0.72,1.5,1.75,2.12,2.48,2.68,3.0,3.12,3.28,3.5,4.18,4.32,4.47,4.65,5.1,5.22,5.38,5.62,5.98,6.05,6.28,7.1,7.32,7.48,7.68,7.78,7.98,8.07,8.38,8.78,9.11],[0.04,0.17,0.44,0.59,1.28],[0.05,0.18,0.38,0.57,0.65,0.75,1.35,1.5,1.7,1.98,2.12,2.48,2.6,2.75,2.98,3.78,3.92,4.35,4.58,4.65,4.78,5.18,5.35,5.55,6.15,6.32,6.58,6.7,7.28],[0.05,0.32,0.52,1.15,1.45,1.8]],
  items: [
    { q: 'What does Thu have for her “breakfast”?', o: ['Tea at midnight', 'Rice and fish with her family', 'Bread from the market', 'Nothing'], a: 1, why: '“My family has dinner at half past six … So their dinner is my breakfast!”' },
    { q: 'How does Thu go to work?', o: ['By bus', 'On foot', 'By motorbike', 'By boat'], a: 2, why: '“I don’t take the bus … I go by motorbike.”' },
    { q: 'What time does Thu start work?', o: ['At half past six', 'At a quarter past seven', 'At half past seven', 'At eight o’clock'], a: 3, why: 'She leaves home at a quarter past seven. “My work starts at eight o’clock.”' },
    { q: 'What does Thu do before she goes to bed?', o: ['She has a shower.', 'She has dinner.', 'She goes to the market.', 'She drinks tea.'], a: 0, why: '“I have a shower, and I give water to my flowers. Then I go to bed.” She drinks tea in her break.' },
    { q: 'What is different at the weekend?', o: ['Thu works in the morning.', 'Thu sleeps in the afternoon.', 'Thu gets up early.', 'Thu stays at home all day.'], a: 2, why: '“I don’t work at the weekend, so I sleep at night and get up early.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.42,1.0,1.18,1.3,1.55,1.65,2.0,2.4,2.85,3.62,3.75,3.88,4.0,4.12,4.4,4.98],[0.05,0.18,0.32,0.4,0.68,0.95,1.78,1.9,2.1,2.25,2.42,2.78,2.88,3.0,3.2,3.28,3.38,3.7,3.82,4.12,4.5,4.86],[0.05,0.35,0.78,1.05,1.12,1.25,2.05,2.4,2.85,3.16],[0.05,0.45,0.6,0.72,1.02,1.2,1.72,2.42,2.55,2.75,2.88,3.18,3.25,3.38,3.85,4.88,5.0,5.32,5.7,5.76,5.88,6.22,6.35,6.8],[0.05,0.18,0.3,0.42,0.52,0.75,1.34],[0.05,0.18,0.45,0.8,1.1,1.18,1.3,2.15,2.28,2.65,2.88,3.32,3.45,3.96],[0.05,0.17,0.3,0.42,0.57,0.92,1.23],[0.05,0.18,0.42,0.82,0.95,1.1,1.32,1.4,1.55,1.82,2.58,2.7,2.85,2.92,3.1,3.68,3.8,4.12,4.28,4.53,4.8,5.85,5.98,6.28,6.38,6.68,7.05,7.48,7.58,7.78,7.88,8.05,8.53],[0.05,0.18,0.28,0.45,1.13],[0.05,0.15,0.35,0.6,0.69,0.82,1.9,2.02,2.25,2.5,2.67,3.02]],
  dialogue: [['Daniel', 'Hi, Ha! Tell me about the Can Tho Photo Club. What do you do on Saturdays?'], ['Ha', 'We have a very long day! We wake up at four, and we meet at the river at half past four.'], ['Daniel', 'Half past four in the morning? That’s really early!'], ['Ha', 'Yes, but the light is beautiful then. We take a boat to the floating market. The boat starts at a quarter to five.'], ['Daniel', 'And when do you have breakfast?'], ['Ha', 'At half past six, on the boat. We usually have noodles and coffee.'], ['Daniel', 'What do you do after that?'], ['Ha', 'At nine o’clock we go back to our club room. We look at our photos and choose the ten best pictures. We finish at half past eleven, and then we have lunch.'], ['Daniel', 'And in the afternoon?'], ['Ha', 'We don’t work in the afternoon. I go home and sleep!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What time do you usually wake up?', ['I usually wake up at …', 'My alarm starts at …, but I get up at …']],
    ['Do you like early mornings?', ['Yes, I do. I like … because …', 'No, I don’t. I always …']],
    ['What do you have for breakfast?', ['I usually have … and …', 'I don’t have breakfast at home. I have … at …']],
    ['When do your lessons or your work start and finish?', ['My lessons start at … and finish at …', 'I start work at …, and I finish at …']],
    ['Where do you have lunch?', ['I usually have lunch at … with …', 'I never have lunch at … because …']],
    ['What do you do in the afternoon?', ['In the afternoon I …', 'I don’t …. I usually …']],
    ['What does your family do in the evening?', ['My mother … and my father …', 'We always have dinner at …. Then …']],
    ['What time do you go to bed?', ['I usually go to bed at …', 'I always … before I go to bed.']],
    ['What is different at the weekend?', ['At the weekend I don’t …', 'I get up at …, and then I …']],
    ['What is the best part of your day?', ['My favourite time is … because …', 'I like the … because it’s …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. You wake up at five and walk by the river, you have coffee and fruit for breakfast, your lessons start at half past seven, your husband is a nurse and sometimes works at night, your daughter is seven and never wants to go to bed, and at the weekend your family goes to the floating market.',
    lesson: 'daily routines and telling the time, with the present simple (positive and negative) and always, usually, never.',
    first: 'Hi! It’s Emma. I’m always awake at five in the morning! What time do you usually wake up?',
    hints: ['I usually wake up at …', 'My alarm starts at …', 'I get up at …, but at the weekend …'], words: ['wake up', 'usually', 'early', 'alarm'],
    goals: ['what time the learner wakes up and if he or she likes early mornings', 'what the learner does first in the morning: shower, get dressed, breakfast', 'when the learner’s lessons or work start and finish', 'where and with whom the learner has lunch or dinner', 'what the learner does in the evening', 'one thing the learner never does on a school day or work day (I don’t … / I never …)', 'what is different at the weekend', 'the learner asks Emma one question about her day or her family’s routine (invite them to ask it)'] },
  react: ['And you? What time do you get up?', 'Really? That’s very early!', 'Me too!', 'I don’t. I usually …', 'That’s a long day!'],
  extra: [['first', '/fɜːst/', 'A1', 'First I have a shower.'], ['then', '/ðen/', 'A1', 'Then I get dressed.'], ['after that', '/ˌɑːftə ˈðæt/', 'A1*', 'After that, I have breakfast.']],
  model: 'I’m a student in Can Tho. I wake up at half past five. First I have a shower and get dressed. Then I have breakfast. My lessons start at seven. I usually have lunch with Min-ho. After that, I work in a café. I don’t work in the evening. I have dinner at home, and I always go to bed at ten. My favourite time is the evening because it’s quiet.'
};
LESSON.sample = ['What time do you wake up?', 'I usually wake up at six.'];      // the two examples in the Start tab
// What you see and hear when you press a part of the big picture.
LESSON.spot = ([, n, s]) => `It’s ${n}. ${s}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/s/', '/z/', '/ɪz/'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['wake up', 'get dressed', 'dinner', 'weekend'], ['breakfast', 'evening', 'shower', 'alarm'], ['shower', 'lunch', 'finish', 'weekend'], ['evening', 'breakfast', 'get dressed', 'lunch'], ['weekend', 'alarm', 'wake up', 'shower'], ['get dressed', 'wake up', 'lunch', 'finish'], ['lunch', 'alarm', 'evening', 'weekend'], ['dinner', 'breakfast', 'alarm', 'shower'], ['alarm', 'dinner', 'evening', 'get dressed'], ['finish', 'wake up', 'breakfast', 'evening']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with it? In 1 to 8, choose have, get or go. In 9 to 15, choose in, on or at.', items: [...[['_ a shower', 'have'], ['_ dressed', 'get'], ['_ to bed', 'go'], ['_ breakfast', 'have'], ['_ up early', 'get'], ['_ lunch with friends', 'have'], ['_ swimming', 'go'], ['_ dinner at six', 'have']].map(([q, a]) => ({ q, a, o: ['have', 'get', 'go'], hint: 'Look at the word cards again. Say the words together.' })),
    ...[['_ the evening', 'in'], ['_ the weekend', 'at'], ['_ half past six', 'at'], ['_ the morning', 'in'], ['_ Monday', 'on'], ['_ night', 'at'], ['_ the afternoon', 'in']].map(([q, a]) => ({ q, a, o: ['in', 'on', 'at'], hint: 'A time: at. A day: on. A part of the day: in, but we say at night and at the weekend.' }))] },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“I never get up on time.” “Then _ on your phone.”', 'set an alarm', 'alarm'], ['“Are you hungry?” “Yes! Let’s _. We’ve got fish and rice.”', 'cook dinner', 'dinner'], ['“It’s so hot today!” “Go and _. The water is cool.”', 'have a shower', 'shower'], ['“What time do you _?” “At five. Then I take the bus home.”', 'finish work', 'finish'], ['“Do you go to the office on Saturday and Sunday?” “No, I never work _.”', 'at the weekend', 'weekend'], ['“Why do you get up at three?” “I sell fish, and the markets _.”', 'start early', 'early'], ['“When do you study: in the morning or _?” “After dinner.”', 'in the evening', 'evening'], ['“Where are the boys’ white shirts?” “Here. They can _ now.”', 'get dressed for school', 'get-dressed'], ['“Do you eat at home at twelve o’clock?” “No, I _ in a café.”', 'have lunch with friends', 'lunch'], ['“Why do you love Can Tho?” “I love the river, the food and the _ there.”', 'daily life', 'daily']].map(([q, a, w]) => ({ q, a, o: ['at the weekend', 'cook dinner', 'daily life', 'finish work', 'get dressed for school', 'have a shower', 'have lunch with friends', 'in the evening', 'set an alarm', 'start early'], after: 'c-' + w })) },
  e3: { title: 'Exercise 3', say: 'How do we say the ending: /s/, /z/ or /ɪz/? Say the word, then choose. After your answer you hear the word.', items: [['gets', 0], ['goes', 1], ['finishes', 2], ['wakes', 0], ['watches', 2], ['plays', 1], ['starts', 0], ['lives', 1], ['teaches', 2], ['works', 0]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], ipa: 1, after: 'x-' + w, hint: 'Take away the ending. Is the last sound /p/, /t/, /k/ or /f/? Then it is /s/. Is it /ʃ/, /tʃ/, /s/ or /z/? Then it is /ɪz/. All other words have /z/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['eat', 'eats', 1], ['work', 'works', 0], ['ice', 'eyes', 1], ['price', 'prize', 0], ['wash', 'watch', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct form of the verb.', items: [['My mother _ breakfast at six.', 'has', ['have', 'has', 'haves']], ['I _ a shower in the evening.', 'have', ['have', 'has', 'am have']], ['The lesson _ at eleven.', 'finishes', ['finish', 'finishs', 'finishes']], ['They _ work on Sunday.', 'don’t', ['don’t', 'doesn’t', 'aren’t']], ['Min-ho _ live in Busan now.', 'doesn’t', ['don’t', 'doesn’t', 'isn’t']], ['My father _ to work at half past six.', 'goes', ['go', 'gos', 'goes']], ['She doesn’t _ up early.', 'get', ['get', 'gets', 'getting']], ['Daniel _ Vietnamese every day.', 'studies', ['study', 'studys', 'studies']], ['We always _ lunch at school.', 'have', ['have', 'has', 'are have']], ['The market _ at five in the morning.', 'starts', ['start', 'starts', 'startes']]].map(([q, a, o]) => ({ q, a, o, hint: 'Who is it? He, she, it and one person: verb + -s, or doesn’t + verb. I, you, we, they: verb, or don’t + verb.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['She get up at six.', 'She gets up at six.', 'She: does the verb need an ending?'], ['He don’t work at the weekend.', 'He doesn’t work at the weekend.', 'He: don’t or doesn’t?'], ['My brother doesn’t likes noodles.', 'My brother doesn’t like noodles.', 'Does the verb take -s after doesn’t?'], ['I am go to school at seven.', 'I go to school at seven.', 'Do you need am?'], ['My mother haves a shower in the evening.', 'My mother has a shower in the evening.', 'What is the form of have with she?'], ['The film finishs at nine.', 'The film finishes at nine.', 'Check the spelling after -sh.'], ['We have dinner in seven o’clock.', 'We have dinner at seven o’clock.', 'Which small word goes before a time?'], ['They goes to bed late.', 'They go to bed late.', 'They: does the verb take -s?'], ['I have always lunch at home.', 'I always have lunch at home.', 'Where does always go?'], ['Nam not drink coffee.', 'Nam doesn’t drink coffee.', 'Which word comes before not?']].map(([big, a, hint]) => ({ big, a: [a], long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Write a sentence in the present simple. Example: Linh / have / lunch / with Min-ho → Linh has lunch with Min-ho.', items: [
    ['my father / get up / early', 'My father gets up early.'], ['I / not / have / breakfast', 'I don’t have breakfast.'], ['Trang / study / in the evening', 'Trang studies in the evening.'], ['we / have / dinner / at seven', 'We have dinner at seven.'], ['my sister / not / like / mornings', 'My sister doesn’t like mornings.'], ['the market / start / at five', 'The market starts at five.'], ['my parents / not / work / on Sunday', 'My parents don’t work on Sunday.'], ['he / usually / go to bed / at ten', 'He usually goes to bed at ten.'], ['Emma / teach / English', 'Emma teaches English.'], ['they / never / have / lunch / at home', 'They never have lunch at home.']].map(([big, a]) => ({ big, a: [a], long: 1, hint: 'Who is it? One person: verb + -s, or doesn’t + verb. Check the spelling: -s, -es or -ies.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: She have lunch at home. → She has lunch at home.', items: [
    ['My sister wake up at six.', 'My sister wakes up at six.', 'One person: does the verb need an ending?'], ['He doesn’t has a car.', 'He doesn’t have a car.', 'Which form comes after doesn’t?'], ['We doesn’t work at night.', 'We don’t work at night.', 'We: don’t or doesn’t?'], ['She go to school by bus.', 'She goes to school by bus.', 'Which ending does go take?'], ['I no like coffee.', 'I don’t like coffee.', 'Use don’t, not no.'],
    ['My uncle watchs TV every evening.', 'My uncle watches TV every evening.', 'Check the spelling after -ch.'], ['Lunch is in half past eleven.', 'Lunch is at half past eleven.', 'Which small word goes before a time?'], ['They gets dressed before breakfast.', 'They get dressed before breakfast.', 'They: does the verb take -s?'], ['I’m usually have noodles for breakfast.', 'I usually have noodles for breakfast.', 'Do you need am?'], ['Linh goes usually to bed at ten.', 'Linh usually goes to bed at ten.', 'Where does usually go?']].map(([big, a, hint]) => ({ big, a: [a], long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['The first meal of the day.', 'breakfast', ['breakfast', 'dinner', 'evening', 'shower']], ['Saturday and Sunday.', 'weekend', ['evening', 'weekend', 'routine', 'always']], ['It makes a sound, and you wake up.', 'alarm', ['shower', 'early', 'alarm', 'lunch']], ['The things you do every day, in the same order.', 'routine', ['weekend', 'finish', 'dinner', 'routine']], ['It happens every day.', 'daily', ['early', 'daily', 'usually', 'evening']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['usually', 'wake up', 'evening', 'shower', 'get dressed'].map(w => ({ note: `Listen and read the sounds. Write the ${w.includes(' ') ? 'two words' : 'word'}.`, big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['We have _ at half past six in the evening.', 'dinner'], ['I have _ at school at twelve o’clock.', 'lunch'], ['It’s four in the morning. That’s very _!', 'early'], ['She _ has tea. She never has coffee.', 'always'], ['My lessons start at seven and _ at eleven.', 'finish']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['have …', 'to bed', ['a shower', 'breakfast', 'to bed', 'lunch'], 'shower'], ['at …', 'the evening', ['the weekend', 'the evening', 'night', 'six o’clock'], 'weekend'], ['finish …', 'dressed', ['work', 'school', 'dinner', 'dressed'], 'finish'], ['a … routine', 'usually', ['morning', 'daily', 'new', 'usually'], 'routine'], ['set …', 'a shower', ['an alarm', 'a time', 'a shower', 'the table'], 'alarm']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Daniel and Ha. Write one word or a number.', items: [['The photo club has a long day on _.', 'Saturdays', 'Saturday'], ['They wake up at _ in the morning.', 'four', '4', 'four o’clock'], ['They meet at the _ at half past four.', 'river'], ['The boat starts at a quarter to _.', 'five', '5'], ['They have breakfast on the _.', 'boat'], ['They usually have noodles and _.', 'coffee'], ['They choose the _ best pictures.', 'ten', '10'], ['They finish at half past _.', 'eleven', '11']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['They take a bus to the market.', 1], ['Ha likes the light early in the morning.', 0], ['They have breakfast at a quarter to five.', 1], ['They look at their photos in the club room.', 0], ['They work in the afternoon.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
