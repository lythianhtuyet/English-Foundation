// The content of Lesson 18. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l18',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['subject', '/ˈsʌbdʒɪkt/', 'A1', 'My favourite subject is history.', 'môn học', 'Môn học yêu thích của tôi là lịch sử.', 'n'],
    ['exam', '/ɪɡˈzæm/', 'A1', 'We have to take an exam in June.', 'kỳ thi', 'Chúng tôi phải dự một kỳ thi vào tháng Sáu.', 'n'],
    ['rule', '/ruːl/', 'A1', 'What happens if you break a rule?', 'nội quy', 'Chuyện gì xảy ra nếu bạn vi phạm nội quy?', 'n'],
    ['teacher', '/ˈtiːtʃə/', 'A1', 'She’s a strict teacher, but she’s fair.', 'giáo viên', 'Cô ấy là một giáo viên nghiêm khắc nhưng công bằng.', 'n'],
    ['lesson', '/ˈlesn/', 'A1', 'I was ill, so I had to miss a lesson.', 'tiết học', 'Tôi bị ốm nên phải nghỉ một tiết học.', 'n'],
    ['break', '/breɪk/', 'A1', 'We play football during the break.', 'giờ ra chơi', 'Chúng tôi chơi bóng đá trong giờ ra chơi.', 'n'],
    ['wear', '/weə/', 'A1', 'You have to wear trainers for PE.', 'mặc, mang', 'Bạn phải mang giày thể thao cho môn thể dục.', 'v'],
    ['timetable', '/ˈtaɪmteɪbl/', 'A2*', 'Check the timetable. Maths is at eight.', 'thời khóa biểu', 'Hãy xem thời khóa biểu. Môn toán lúc tám giờ.', 'n'],
    ['uniform', '/ˈjuːnɪfɔːm/', 'A2', 'Our school uniform is blue and white.', 'đồng phục', 'Đồng phục trường chúng tôi màu xanh và trắng.', 'n'],
    ['mark', '/mɑːk/', 'A2', 'I got a good mark for my drawing.', 'điểm', 'Tôi được điểm tốt cho bức vẽ của mình.', 'n'],
    ['pass', '/pɑːs/', 'A2', 'She studied hard to pass the exam.', 'thi đậu', 'Cô ấy đã học chăm chỉ để thi đậu.', 'v'],
    ['fail', '/feɪl/', 'A2', 'If you fail a test, you can take it again.', 'thi rớt', 'Nếu bạn rớt một bài kiểm tra, bạn có thể làm lại.', 'v'],
    ['classmate', '/ˈklɑːsmeɪt/', 'A2*', 'A new classmate sat next to me today.', 'bạn cùng lớp', 'Hôm nay một bạn cùng lớp mới đã ngồi cạnh tôi.', 'n'],
    ['behave', '/bɪˈheɪv/', 'A2', 'The children behave well when Dad is here.', 'cư xử', 'Bọn trẻ cư xử ngoan khi có bố ở đây.', 'v'],
    ['grade', '/ɡreɪd/', 'B1', 'Your final grade is on the website.', 'điểm xếp loại', 'Điểm tổng kết của bạn có trên trang web.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'subject': ['my favourite subject', 'môn học yêu thích của tôi'],
    'exam': ['take an exam', 'dự thi'],
    'rule': ['break a rule', 'vi phạm nội quy'],
    'teacher': ['a strict teacher', 'một giáo viên nghiêm khắc'],
    'lesson': ['miss a lesson', 'nghỉ một tiết học'],
    'break': ['during the break', 'trong giờ ra chơi'],
    'wear': ['wear trainers', 'mang giày thể thao'],
    'timetable': ['check the timetable', 'xem thời khóa biểu'],
    'uniform': ['a school uniform', 'đồng phục học sinh'],
    'mark': ['get a good mark', 'được điểm tốt'],
    'pass': ['pass the exam', 'thi đậu'],
    'fail': ['fail a test', 'rớt bài kiểm tra'],
    'classmate': ['a new classmate', 'một bạn cùng lớp mới'],
    'behave': ['behave well', 'cư xử ngoan'],
    'grade': ['your final grade', 'điểm tổng kết của bạn'] },
  // Easier words for school. They count as words of the lesson too.
  more: [
    ['maths', '/mæθs/', 'A2', 'Maths is easy for my sister.', 'môn toán', 'Môn toán dễ đối với em gái tôi.', 'n'],
    ['science', '/ˈsaɪəns/', 'A1', 'We made a small volcano in science.', 'môn khoa học', 'Chúng tôi đã làm một núi lửa nhỏ trong giờ khoa học.', 'n'],
    ['history', '/ˈhɪstri/', 'A1', 'In history we learn about old kings.', 'môn lịch sử', 'Trong giờ lịch sử, chúng tôi học về các vị vua ngày xưa.', 'n'],
    ['geography', '/dʒiˈɒɡrəfi/', 'A1', 'You need a map for geography.', 'môn địa lý', 'Bạn cần bản đồ cho môn địa lý.', 'n'],
    ['art', '/ɑːt/', 'A1', 'I painted a purple duck in art.', 'môn mỹ thuật', 'Tôi đã vẽ một con vịt màu tím trong giờ mỹ thuật.', 'n'],
    ['PE', '/ˌpiː ˈiː/', 'A1*', 'PE is our last lesson on Friday.', 'môn thể dục', 'Thể dục là tiết cuối của chúng tôi vào thứ Sáu.', 'n'],
    ['homework', '/ˈhəʊmwɜːk/', 'A1', 'I do my homework after dinner.', 'bài tập về nhà', 'Tôi làm bài tập về nhà sau bữa tối.', 'n'],
    ['headteacher', '/ˌhedˈtiːtʃə/', 'A2*', 'The headteacher knows all our names.', 'hiệu trưởng', 'Hiệu trưởng biết tên của tất cả chúng tôi.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { subject: 'subjects?', exam: 'exams?', rule: 'rules?', teacher: 'teachers?', lesson: 'lessons?', break: 'breaks?', wear: 'wear(?:s|ing)?|wore', uniform: 'uniforms?', mark: 'marks?', pass: 'pass(?:es|ed|ing)?', fail: 'fail(?:s|ed|ing)?', classmate: 'classmates?', behave: 'behav(?:e|es|ed|ing)', grade: 'grades?' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Gate', 'You must be here before seven.'], ['t2', 'Bikes', 'You mustn’t ride your bike in the school.'], ['t3', 'Library', 'You have to be quiet here.'], ['t4', 'Classroom', 'You must put up your hand to speak.'], ['t5', 'Canteen', 'You don’t have to pay for the water.'], ['t6', 'Football field', 'You have to wear trainers here.'], ['t7', 'Pond', 'You mustn’t give bread to the fish.'], ['t8', 'Tree', 'You don’t have to stand. You can sit here.']],
  pairs: [['thirty', 'thirteen'], ['forty', 'fourteen'], ['fifty', 'fifteen'], ['eighty', 'eighteen'], ['desert', 'dessert']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/ə/', w: 'lesson', pose: 'uh', air: 'mouth', voice: 1, how: ['Relax your mouth, your tongue and your lips.', 'Make a very short, quiet sound. Sometimes it almost disappears.', 'Say LEsson, TEAcher. The first part is strong, and the second part is weak.'] },
    { s: '/æ/', w: 'exam', pose: 'ash', air: 'mouth', voice: 1, how: ['Open your mouth wide. Your tongue is low.', 'Make the sound long, because this part is strong.', 'Say eXAM. The first part is short and quiet.'] },
    { s: '/eɪ/', w: 'behave', pose: 'eh', then: 'ee', air: 'mouth', voice: 1, how: ['Start with /e/, as in ten.', 'Move up to /ɪ/. This sound has two parts.', 'Say beHAVE. Go up on the second part and finish with /v/.'] },
    { s: '/iː/', w: 'teacher', pose: 'ee', air: 'mouth', voice: 1, how: ['Smile a little. The front of your tongue is high.', 'Make a long sound: eee.', 'Say TEAcher. Then the end is short and weak: /tʃə/.'] },
    { s: '/dʒ/', w: 'subject', pose: 'backstop', then: 'back', air: 'mouth', voice: 1, stop: 1, how: ['Put your tongue behind your top teeth and stop the air.', 'Open slowly and use your voice.', 'Say SUBject. The second part is quick: /dʒɪkt/.'] }],
  aloud: ['My favourite subject is art.', 'We have to wear a uniform.', 'You mustn’t talk in the exam.', 'Our teacher is very strict.', 'I forgot my homework again.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Must, mustn’t, have to and don’t have to', lead: 'Use <b>must</b> or <b>have to</b> when something is necessary: there is no choice. Be careful with the negatives, because they are very different: you <b>mustn’t</b> do it = it is not OK, <b>don’t</b> do it! You <b>don’t have to</b> do it = you can choose.',
    // [form, when, example, clip]
    own: [['must + verb', 'necessary; the same for every person', 'You {must be} quiet in the library.', 8], ['mustn’t + verb', 'not OK: don’t do it', 'You {mustn’t run} here.', 9], ['I, you, we, they: have to + verb', 'necessary, often a rule', 'We {have to be} here at seven.', 10], ['he, she, it: has to + verb', 'the same, with has', 'She {has to get up} at five.', 11], ['don’t have to, doesn’t have to', 'not necessary: you can choose', 'I {don’t have to work} today.', 12], ['Do …, Does … have to …?', 'the question', '{Do} we {have to wear} a tie?', 13]],
    names: [['mustn’t', 'it is not OK', 'You {mustn’t open} the box. [It’s dangerous.]', 14], ['don’t have to', 'you can, but it is not necessary', 'You {don’t have to open} the box. [It’s empty.]', 15], ['had to + verb', 'the past of must and have to', 'Yesterday I {had to stay} at school.', 20], ['didn’t have to + verb', 'the past of don’t have to', 'We {didn’t have to pay} last week.', 21], ['Did … have to …?', 'the question about the past', '{Did} you {have to wait} long?', 22], ['short answers', 'do, does or did', '{Yes, you do}. / {No, you don’t}.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {must / have to} + verb', 'Students {must arrive} on time.', 'g-5'],
      ['Negative (–)', 'subject + {mustn’t / don’t have to} + verb', 'My dad {doesn’t have to wear} a uniform.', 'g-7'],
      ['Question (?)', '{Do / Does} + subject + {have to} + verb?', '{Does} he {have to take} the exam?', 'g-6'],
      ['Past', 'subject + {had to / didn’t have to} + verb', 'I [forgot] my key, so I {had to climb} in.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Give a strong rule', 'emma', 'You {must turn off} your phone in the exam.', 'g-1', 'Signs and teachers often use must.'],
      ['Say what isn’t OK', 'nam', 'You {mustn’t feed} the monkeys.', 'g-2', 'Don’t do it!'],
      ['Talk about your duties', 'linh', 'I {have to look after} my brother on Sundays.', 'g-3', 'For everyday life, have to is more common than must.'],
      ['Say it’s your choice', 'daniel', 'It’s a party. You {don’t have to bring} anything.', 'g-4', 'You can bring something, but it isn’t necessary.'],
      ['Tell a friend to do something nice', 'trang', 'You {must try} this cake!', 'g-17', 'This must is friendly. It isn’t a rule.'],
      ['Explain why', 'minho', 'Sorry I’m late. I {had to wait} for the ferry.', 'g-18', 'In the past, must changes to had to.']],
    notes: [
      ['Three sounds', '<b>have to</b> sounds like /ˈhæf tə/, <b>has to</b> like /ˈhæs tə/. You do not hear the first t in <b>mustn’t</b>: /ˈmʌsnt/.'],
      ['No to after must', 'must <b>go</b>, mustn’t <b>go</b> · but: have <b>to go</b>, don’t have <b>to go</b>'],
      ['Questions', 'Ask with do or does: <b>Do</b> I <b>have to</b> come? In everyday English this is more common than “Must I come?”']],
    // [wrong, right, why]
    careful: [
      ['You must to wear a uniform.', 'You must wear a uniform.', 'No to after must.'],
      ['She have to study tonight.', 'She has to study tonight.', 'Use has to with he, she, it.'],
      ['He doesn’t has to work.', 'He doesn’t have to work.', 'After doesn’t, use have.'],
      ['Have you to go now?', 'Do you have to go now?', 'Make the question with do.'],
      ['It’s free. You mustn’t pay.', 'It’s free. You don’t have to pay.', 'It isn’t necessary, but it’s OK.'],
      ['Yesterday I must go home early.', 'Yesterday I had to go home early.', 'The past of must is had to.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    must: ['must + verb', 'You <b>must be</b> quiet. No to after must.'],
    not: ['mustn’t = it isn’t OK', 'You <b>mustn’t</b> touch it. It’s hot!'],
    have: ['have to and has to', 'I <b>have to</b> go. · She <b>has to</b> go.'],
    free: ['don’t have to = you can choose', 'It’s Sunday. I <b>don’t have to</b> get up.'],
    ask: ['Do you have to …?', '<b>Do</b> you <b>have to</b> work? · <b>Does</b> he <b>have to</b> work?'],
    past: ['had to', 'Yesterday I <b>had to</b> walk home.'] },
  items: [
    { t: 'pick', q: 'You _ your seat belt. It’s the law.', o: ['must wear', 'must to wear', 'must wearing'], a: 'must wear', p: 'must' },
    { t: 'pick', q: 'Everybody _ on time for the exam.', o: ['must to be', 'must is', 'must be'], a: 'must be', p: 'must' },
    { t: 'pick', q: 'Stop! You _ swim here. There are crocodiles.', o: ['mustn’t', 'don’t have to', 'have to'], a: 'mustn’t', p: 'not' },
    { t: 'pick', q: 'It’s a secret. You _ tell anybody!', o: ['don’t have to', 'mustn’t', 'must'], a: 'mustn’t', p: 'not' },
    { t: 'pick', q: 'The baby is sleeping. We _ make a noise.', o: ['mustn’t', 'must', 'don’t have to'], a: 'mustn’t', p: 'not' },
    { t: 'pick', q: 'My sister _ get up at four. She’s a baker.', o: ['have to', 'has to', 'must to'], a: 'has to', p: 'have' },
    { t: 'pick', q: 'My parents _ work on Saturdays.', o: ['have to', 'has to', 'having to'], a: 'have to', p: 'have' },
    { t: 'pick', q: 'Khoi _ clean the kitchen tonight.', o: ['have to', 'must to', 'has to'], a: 'has to', p: 'have' },
    { t: 'pick', q: 'The museum is free. You _ pay.', o: ['mustn’t', 'don’t have to', 'must'], a: 'don’t have to', p: 'free' },
    { t: 'pick', q: 'It’s a holiday, so he _ wear his uniform.', o: ['doesn’t have to', 'don’t have to', 'doesn’t has to'], a: 'doesn’t have to', p: 'free' },
    { t: 'pick', q: 'You _ eat it all. Give some to the duck.', o: ['have to', 'don’t have to', 'must'], a: 'don’t have to', p: 'free' },
    { t: 'pick', q: '_ we have to bring a pen?', o: ['Do', 'Must', 'Are'], a: 'Do', p: 'ask' },
    { t: 'pick', q: '_ she have to study tonight?', o: ['Has', 'Does', 'Do'], a: 'Does', p: 'ask' },
    { t: 'pick', q: 'Yesterday I _ take the bus.', o: ['must', 'have to', 'had to'], a: 'had to', p: 'past' },
    { t: 'pick', q: 'The lesson was online, so we _ go to school.', o: ['didn’t have to', 'didn’t had to', 'mustn’t'], a: 'didn’t have to', p: 'past' },
    { t: 'judge', q: 'You must to listen to the teacher.', fix: 'You must listen to the teacher.', p: 'must' },
    { t: 'judge', q: 'We must be quiet in the library.', p: 'must' },
    { t: 'judge', q: 'You mustn’t to be late.', fix: 'You mustn’t be late.', p: 'not' },
    { t: 'judge', q: 'You mustn’t use your phone in the exam.', p: 'not' },
    { t: 'judge', q: 'He have to wear a uniform.', fix: 'He has to wear a uniform.', p: 'have' },
    { t: 'judge', q: 'My teacher has to read thirty essays.', p: 'have' },
    { t: 'judge', q: 'She doesn’t has to cook tonight.', fix: 'She doesn’t have to cook tonight.', p: 'free' },
    { t: 'judge', q: 'You don’t have to help me, but you can.', p: 'free' },
    { t: 'judge', q: 'Have we to go now?', fix: 'Do we have to go now?', p: 'ask' },
    { t: 'judge', q: 'Does your dad have to work today?', p: 'ask' },
    { t: 'judge', q: 'Last week I must stay in bed.', fix: 'Last week I had to stay in bed.', p: 'past' },
    { t: 'order', a: 'You|must|put|up|your|hand|.', p: 'must' },
    { t: 'order', a: 'You|mustn’t|eat|in|the|library|.', p: 'not' },
    { t: 'order', a: 'She|has|to|take|an|exam|.', p: 'have' },
    { t: 'order', a: 'We|don’t|have|to|wear|a|tie|.', p: 'free' },
    { t: 'order', a: 'Do|you|have|to|get|up|early|?', p: 'ask' },
    { t: 'order', a: 'I|had|to|walk|to|school|yesterday|.', p: 'past' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['My', 'm:M aɪ:AY|AA'], ['favourite', 'ˈf:F eɪ:EY|EH v:V|F r:R ɪ:IH|AH|IY? t:T|D?'], ['subject', 'ˈs:S ʌ:AH|AA b:B|P? dʒ:JH|CH|ZH ɪ:IH|EH|AH k:K|G? t:T|D?'], ['is', 'ɪ:IH|IY z:Z|S'], ['art.', 'ˈɑː:AA|AO t:T|D?']],
    [['We', 'w:W iː:IY|IH'], ['have', 'h:HH æ:AE|AH|EH f:F|V'], ['to', 't:T|D ə:AH|UW|IH|UH'], ['wear', 'ˈw:W eə:EH|EY|AE|ER|IH|AH r:R?'], ['a', 'ə:AH|EH|EY?'], ['uniform.', 'ˈj:Y|IY uː:UW|UH|IH n:N ɪ:IH|AH|IY f:F ɔː:AO|OW|AA|ER m:M']],
    [['You', 'j:Y uː:UW|UH|IH'], ['mustn’t', 'ˈm:M ʌ:AH|AA s:S|Z n:N|AH|IH|M?'], ['talk', 'ˈt:T|D|CH|TH ɔː:AO|AA|OW k:K|G?'], ['in', 'ɪ:IH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['exam.', 'ɪ:IH|IY|EH|AH? ɡ:G|K z:Z|S ˈæ:AE|EH|AA m:M']],
    [['Our', 'aʊ:AW|AA|AE'], ['teacher', 'ˈt:T iː:IY|IH tʃ:CH|SH|JH ə:ER|AH|AA'], ['is', 'ɪ:IH|IY z:Z|S'], ['very', 'ˈv:V e:EH|AE r:R i:IY|IH'], ['strict.', 'ˈs:S t:T|D|CH r:R ɪ:IH|IY k:K|G? t:T|D?']],
    [['I', 'aɪ:AY|AA'], ['forgot', 'f:F ə:ER|AH|AO|R? ɡ:G|K ˈɒ:AA|AO|AH t:T|D?'], ['my', 'm:M aɪ:AY|AA'], ['homework', 'ˈh:HH əʊ:OW|AO|AH m:M w:W ɜː:ER|AH k:K|G?'], ['again.', 'ə:AH|IH|EH ɡ:G|K ˈe:EH|EY|IH|AE n:N']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['taste', '/teɪst/', 'put a little food in your mouth to see if it is good'], ['hug', '/hʌɡ/', 'put your arms around somebody'], ['onion', '/ˈʌnjən/', 'a vegetable that makes you cry when you cut it'], ['pass me …', '/pɑːs mi/', 'give me something that is near you']],
    dialogue: [['Linh', 'Khoi! What happened to your hair?'], ['Khoi', 'I had to cut it. I started a cooking course last week, and we mustn’t have long hair in the kitchen.'], ['Linh', 'Is the teacher strict?'], ['Khoi', 'Very! Her name is Mrs Phung. We have to be there at six, and she locks the door at one minute past. On Tuesday I was two minutes late, so I had to watch the lesson through the window.'], ['Linh', 'Poor you! And what did you cook on the first day?'], ['Khoi', 'Nothing. We had to cut onions. Fifty each! I cried for three hours.'], ['Linh', 'Is it expensive? Do you have to buy the food?'], ['Khoi', 'No, we don’t have to buy anything. But everybody has to clean the kitchen before they go home, and we mustn’t talk.'], ['Linh', 'It sounds terrible. Why don’t you stop?'], ['Khoi', 'Because I’m learning a lot. Yesterday we had our first exam. I made fish soup. Mrs Phung tasted it and closed her eyes. Then she said, “Pass.”'], ['Linh', 'You passed! Well done!'], ['Khoi', 'That’s what I thought. I jumped and shouted, and I hugged the man next to me.'], ['Linh', 'And then?'], ['Khoi', 'Then she said it again, a little louder. “Pass me the salt, please.”'], ['Linh', 'Oh no! So did you fail?'], ['Khoi', 'No. She put some salt in the soup, and then she ate the whole bowl. I got seven out of ten. But now there’s a new rule on the kitchen wall: You mustn’t hug your classmates!']],
  times: [[0.05,0.42,0.62,0.95,1.05,1.25,1.65],[0.05,0.18,0.3,0.52,0.75,1.48,1.62,2.0,2.12,2.52,2.85,3.28,3.88,3.98,4.1,4.4,4.62,4.95,5.32,5.41,5.55,5.94],[0.05,0.2,0.35,0.8,1.4],[0.05,0.75,0.9,1.27,1.42,1.82,2.52,2.65,2.85,2.98,3.15,3.38,3.6,4.18,4.3,4.45,4.75,4.9,5.22,5.4,5.62,5.92,6.95,7.18,7.7,7.82,8.02,8.22,8.55,9.18,9.32,9.43,9.54,9.72,10.0,10.12,10.58,10.8,10.92,11.31],[0.05,0.38,0.95,1.08,1.23,1.35,1.48,1.72,1.81,1.98,2.3,2.67],[0.05,0.82,0.92,1.02,1.2,1.45,2.33,2.75,3.32,3.48,3.85,4.03,4.35,4.67],[0.05,0.18,0.3,1.4,1.52,1.62,1.82,1.92,2.2,2.38,2.72],[0.05,0.45,0.55,0.75,0.95,1.08,1.42,2.42,2.58,3.08,3.28,3.42,3.75,3.9,4.35,4.68,4.88,5.12,5.85,5.95,6.08,6.55,6.91],[0.05,0.2,0.55,1.2,1.35,1.55,1.68,2.13],[0.04,0.29,0.49,0.92,1.02,1.84,2.42,2.54,2.69,2.92,3.29,4.07,4.19,4.49,4.82,5.62,5.99,6.32,6.79,6.94,7.09,7.47,7.62,8.44,8.67,8.89,9.34,9.69],[0.05,0.18,0.92,1.15,1.42],[0.04,0.32,0.49,0.77,1.64,1.84,2.27,2.49,3.04,3.17,3.32,3.54,3.64,3.94,4.19,4.27,4.4],[0.05,0.18,0.48],[0.05,0.28,0.42,0.62,0.75,1.18,1.23,1.52,2.4,2.65,2.78,2.98,3.45,3.95],[0.05,0.25,0.62,0.75,0.88,1.02,1.46],[0.05,0.9,1.02,1.2,1.48,1.82,1.91,2.1,2.62,2.72,2.92,3.1,3.35,3.48,3.85,4.85,4.97,5.28,5.62,5.8,6.02,6.82,6.98,7.3,7.55,7.68,7.95,8.3,8.39,8.55,8.98,9.62,9.75,10.12,10.35,10.58,11.17]],
  items: [
    { q: 'Why is Khoi’s hair different?', o: ['His old hair was too hot.', 'It is a rule of his course.', 'Linh didn’t like it.', 'He had an accident in the kitchen.'], a: 1, why: '“We mustn’t have long hair in the kitchen.”' },
    { q: 'What happened on Tuesday?', o: ['Khoi couldn’t go into the room.', 'Khoi forgot his knife.', 'The teacher was late.', 'Khoi broke a window.'], a: 0, why: 'He was two minutes late, “so I had to watch the lesson through the window.”' },
    { q: 'What do the students have to do every day?', o: ['Buy the food', 'Take an exam', 'Cut fifty onions', 'Clean the kitchen'], a: 3, why: '“Everybody has to clean the kitchen before they go home.”' },
    { q: 'Why did Khoi hug the man next to him?', o: ['The man was his friend.', 'The man was crying.', 'Khoi thought that he had good news.', 'Khoi wanted some salt.'], a: 2, why: 'The teacher said “Pass”, and Khoi thought that he passed the exam. But she only wanted the salt.' },
    { q: 'What did Mrs Phung think about the soup?', o: ['It was perfect at first.', 'She liked it with a little more salt.', 'It was too expensive.', 'It was the worst soup in the class.'], a: 1, why: '“She put some salt in the soup, and then she ate the whole bowl.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.45,1.25,1.78,1.88,2.02,2.4,2.68,2.75,2.85,3.3,4.05,4.18,4.38,4.46,4.58,4.65,4.75,5.1,5.38,5.55,5.98],[0.05,0.22,0.95,1.25,2.3,2.48,2.78,3.0,3.2,3.6],[0.05,0.22,0.55,0.62,0.75,1.18],[0.05,0.28,0.9,1.05,1.18,1.38,1.5,1.75,1.98,2.59],[0.05,0.4,0.52,0.72,0.92,1.02,1.23,1.5,2.2,2.38,2.6,2.7,2.95,3.35,3.44,3.58,4.15,4.3,4.42,4.7,4.97,5.08,5.35,5.81],[0.05,0.22,0.38,0.65,0.9,1.49],[0.05,0.45,0.6,0.72,1.1,1.35,1.48,1.56,1.7,2.35,2.48,2.92,3.12,3.25,3.48,3.62,3.88,4.31],[0.05,1.02,1.15,1.32,1.45,1.58,1.78,1.92,2.17,2.47],[0.05,0.18,0.38,0.52,0.88,1.23,1.58,1.68,2.15,2.3,3.25,3.65,4.05,4.42,5.28,5.38,5.55,5.98,6.12,6.42,6.65,7.09],[0.05,0.48,0.62,0.82,1.0,1.38,2.02,2.17,2.33,2.52,2.68,3.06],[0.05,0.42,0.55,0.72,0.92,1.05,1.68,1.82,2.05,2.17,2.38,2.5,2.8,2.9,3.32,3.7,3.8,4.03,4.4,4.58,5.06],[0.05,0.17,0.57,0.92,1.01,1.15,1.6,1.75,1.87,2.42,3.32,3.52,3.65,3.77,3.92,4.32]],
  dialogue: [['Emma', 'Listen, Min-ho. Tomorrow is our class trip to the floating market. You have to be at the school gate at five.'], ['Min-ho', 'At five? That’s perfect. I finish work at four.'], ['Emma', 'At five in the morning!'], ['Min-ho', 'Oh no! Do I have to bring my breakfast?'], ['Emma', 'No, you don’t have to bring any food. We’re going to have noodles on the boat. But you must wear a life jacket.'], ['Min-ho', 'Can I bring my guitar?'], ['Emma', 'Yes, but you mustn’t play it on the boat. The driver has to hear the other boats.'], ['Min-ho', 'OK. And what do we have to do there?'], ['Emma', 'You have to ask ten sellers a question in English. Mrs Phuong sells pineapples, and her English is better than yours!'], ['Min-ho', 'Emma, I think I’m getting ill. Do I have to come?'], ['Emma', 'No, you don’t have to come. But then you have to take the grammar exam in my office at five.'], ['Min-ho', 'You know, five in the morning is a beautiful time. See you at the gate!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What is your favourite subject? Why?', ['My favourite subject is …, because …', 'I like …, but I prefer …']],
    ['What do you have to do before school or work?', ['I have to …, and then I have to …', 'I don’t have to …, because …']],
    ['Tell me about the rules at your school or at work.', ['We have to …, and we mustn’t …', 'The strangest rule is that …']],
    ['Do students have to wear a uniform? Is it a good idea?', ['Yes, they do. I think …', 'No, they don’t, but …']],
    ['Tell me about a strict teacher. Was he or she good?', ['My … teacher was very strict. We had to …', 'Although he was strict, …']],
    ['What do you do to pass an exam?', ['I … to remember the words.', 'The night before, I …, but I never …']],
    ['Did you ever break a rule? What happened?', ['Yes! One day I …, so I had to …', 'Never! But my friend once …']],
    ['What do you do during the break?', ['I usually …', 'We go to … to …']],
    ['Are final grades important? Why?', ['Yes, because you need them to …', 'Not really. I think … is more important.']],
    ['Describe your perfect school.', ['It’s in …, and students don’t have to …', 'The best thing is that …']]],
  chat: { who: 'Fiona, a 45-year-old headteacher from Scotland. You are opening a small new school in Can Tho next month, and you have no rules yet. You want ideas from a real student. You are warm and curious, and you make small jokes. Your worst rule in your old school was “Students mustn’t laugh before lunch”. Nobody liked it, and you broke it first.',
    lesson: 'must and mustn’t, have to and don’t have to, had to; to + verb to say why, although, otherwise; and words for school life: subject, exam, rule, teacher, lesson, break, wear, timetable, uniform, mark, pass, fail, classmate, behave, grade.',
    first: 'Hello! I’m Fiona. I’m opening a new school in Can Tho next month, but I haven’t got any rules! Can you help me? First, do students have to wear a uniform at your school?',
    hints: ['Students have to …', 'They mustn’t …', 'They don’t have to …'], words: ['school uniform', 'during the break', 'take an exam', 'a strict teacher'],
    goals: ['if students have to wear a uniform, and the learner’s opinion', 'what time lessons should start, and why', 'one thing that students mustn’t do, with a reason', 'one thing that students don’t have to do', 'which subjects are the most useful', 'what happens when somebody breaks a rule', 'exams and grades: necessary or not', 'the learner asks Fiona a question with do, does or did … have to (invite them to ask it)'] },
  react: ['Really? Why do they have to do that?', 'That’s a good rule!', 'Do you have to do that every day?', 'And if you break the rule?', 'I’d love to go to that school!'],
  extra: [['be allowed to', '/bi əˈlaʊd tə/', 'B1*', 'We aren’t allowed to eat in class.'], ['get on with', '/ˌɡet ˈɒn wɪð/', 'B1*', 'I get on with all my classmates.'], ['There’s no need to …', '/ðəz ˌnəʊ ˈniːd tə/', 'B1*', 'There’s no need to hurry. The exam is at ten.']],
  model: 'My perfect school is on a small island in the Hau River, so students have to come by boat. Lessons start at nine, because nobody can learn well at six in the morning! We don’t have to wear a uniform, but we must wear hats in the sun. Every student has to choose two new subjects. I take cooking and swimming. We mustn’t use our phones in lessons. Otherwise, we have to sing in front of the class. Although the teachers are strict, they are fair, and everybody behaves well. There are no final grades, but at the end of the year you have to teach something to a classmate to show what you know. The best thing is that teachers have to do homework too!'
};
LESSON.sample = ['Do you have to wear a uniform?', 'Yes, I do, but I don’t have to wear a tie.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const VSET = ['The first part, as in LEsson', 'The second part, as in eXAM'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['subject', 'break', 'rule', 'uniform'], ['exam', 'break', 'classmate', 'timetable'], ['rule', 'lesson', 'grade', 'subject'], ['teacher', 'headteacher', 'classmate', 'exam'], ['break', 'exam', 'lesson', 'rule'], ['timetable', 'uniform', 'mark', 'teacher'], ['uniform', 'timetable', 'break', 'subject'], ['pass', 'fail', 'wear', 'behave'], ['fail', 'pass', 'behave', 'wear'], ['classmate', 'teacher', 'mark', 'rule']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ an exam', 'take', ['go', 'learn', 'take', 'wear']], ['_ a rule', 'break', ['break', 'do', 'fail', 'lose']], ['_ a good mark', 'get', ['do', 'get', 'go', 'pass']], ['_ a lesson', 'miss', ['behave', 'lose', 'miss', 'wear']], ['_ trainers', 'wear', ['do', 'make', 'take', 'wear']], ['_ the break', 'during', ['during', 'on', 'to', 'while']], ['behave _', 'well', ['good', 'nice', 'strict', 'well']], ['a school _', 'uniform', ['classmate', 'grade', 'mark', 'uniform']], ['_ the timetable', 'check', ['behave', 'check', 'pass', 'wear']], ['your _ grade', 'final', ['ending', 'final', 'finish', 'strict']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Why are you so happy?” “I _ for my English test: nine!”', 'got a good mark', 'mark'], ['“Is it maths or art now?” “I don’t know. Let’s _.”', 'check the timetable', 'timetable'], ['“Do you have to buy special clothes?” “Yes, _. It’s blue and white.”', 'a school uniform', 'uniform'], ['“Who’s the girl next to you?” “She’s _. She started today.”', 'a new classmate', 'classmate'], ['“When can we eat our sandwiches?” “_, but not in the lesson.”', 'During the break', 'break'], ['“Is Mr Long nice?” “He’s _. We mustn’t speak or laugh!”', 'a strict teacher', 'teacher'], ['“Was the baby good at the wedding?” “Yes, he _. He slept for four hours.”', 'behaved well', 'behave'], ['“What’s _?” “Geography. I love maps!”', 'your favourite subject', 'subject'], ['“Why do you have to run round the field?” “Because I _: I came in with my shoes on.”', 'broke a rule', 'rule'], ['“Can I be a doctor?” “Yes, but first you have to _.”', 'pass the exam', 'pass']].map(([q, a, w]) => ({ q, a, o: ['a new classmate', 'a school uniform', 'a strict teacher', 'behaved well', 'broke a rule', 'check the timetable', 'During the break', 'got a good mark', 'pass the exam', 'your favourite subject'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Each word has two parts. Which part is strong? Say the word, then choose. After your answer you hear the word.', items: [['subject', 0], ['exam', 1], ['teacher', 0], ['behave', 1], ['lesson', 0], ['forget', 1], ['classmate', 0], ['explain', 1], ['homework', 0], ['begin', 1]].map(([w, k]) => ({ big: w, o: VSET, a: VSET[k], after: 'x-' + w, hint: 'Say the word slowly. The strong part is longer and louder. Many nouns are strong at the start. Many verbs are strong at the end.' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['thirty', 'thirteen', 1], ['forty', 'fourteen', 0], ['fifty', 'fifteen', 1], ['eighty', 'eighteen', 0], ['desert', 'dessert', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct words.', items: [['The exam starts at eight. You _ be late!', 'mustn’t', ['don’t have to', 'have to', 'mustn’t']], ['There’s no school tomorrow, so I _ get up early.', 'don’t have to', ['don’t have to', 'have to', 'mustn’t']], ['My brother _ wear a tie at work.', 'has to', ['has to', 'have to', 'must to']], ['_ you have to do a lot of homework?', 'Do', ['Are', 'Do', 'Have']], ['Everybody _ behave well in the museum.', 'must', ['has', 'have to', 'must']], ['The bus didn’t come, so we _ walk to school.', 'had to', ['had to', 'have to', 'must']], ['Mum _ cook tonight. Dad is making pancakes.', 'doesn’t have to', ['doesn’t have to', 'don’t have to', 'mustn’t']], ['You _ touch that wall. The paint is wet.', 'mustn’t', ['don’t have to', 'has to', 'mustn’t']], ['_ your teacher have to work on Saturdays?', 'Does', ['Do', 'Does', 'Has']], ['The test was easy, so I _ study all night.', 'didn’t have to', ['didn’t had to', 'didn’t have to', 'mustn’t']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it necessary? Is it not OK? Or can the person choose? Then look at the person and the time.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['You must to be quiet.', ['You must be quiet.'], 'One small word is too much.'], ['My sister have to take an exam.', ['My sister has to take an exam.'], 'My sister = she.'], ['He doesn’t has to wear a uniform.', ['He doesn’t have to wear a uniform.', 'He does not have to wear a uniform.'], 'Look at the word after doesn’t.'], ['Have we to bring a pen?', ['Do we have to bring a pen?'], 'Make the question with do.'], ['You mustn’t to use your phone.', ['You mustn’t use your phone.', 'You must not use your phone.'], 'What comes after mustn’t?'], ['Yesterday I must stay at home.', ['Yesterday I had to stay at home.'], 'Look at the time.'], ['The library is free. You mustn’t pay.', ['The library is free. You don’t have to pay.', 'The library is free. You do not have to pay.'], 'It isn’t necessary. You can choose.'], ['The children behaved very good.', ['The children behaved very well.'], 'How did they behave? You need an adverb.'], ['Does she has to work today?', ['Does she have to work today?'], 'Look at the verb after she.'], ['We don’t have wear a tie.', ['We don’t have to wear a tie.', 'We do not have to wear a tie.'], 'One small word is missing.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'What do the signs mean? Write a sentence with You must, You mustn’t or You don’t have to and the words in brackets. Example: NO FOOD (eat here) → You mustn’t eat here.', items: [
    ['NO PHONES (use your phone)', 'You mustn’t use your phone.', 'You must not use your phone.'], ['FREE LUNCH TODAY (pay for lunch)', 'You don’t have to pay for lunch.', 'You do not have to pay for lunch.', 'You don’t have to pay for lunch today.'], ['QUIET, PLEASE! (be quiet)', 'You must be quiet.', 'You have to be quiet.'], ['DANGER! DEEP WATER (swim here)', 'You mustn’t swim here.', 'You must not swim here.'], ['UNIFORM: NOT NECESSARY ON FRIDAY (wear a uniform on Friday)', 'You don’t have to wear a uniform on Friday.', 'You do not have to wear a uniform on Friday.'], ['SHOW YOUR STUDENT CARD (show your student card)', 'You must show your student card.', 'You have to show your student card.'], ['KEEP OFF THE GRASS (walk on the grass)', 'You mustn’t walk on the grass.', 'You must not walk on the grass.'], ['NO TICKET NECESSARY (buy a ticket)', 'You don’t have to buy a ticket.', 'You do not have to buy a ticket.'], ['WASH YOUR HANDS! (wash your hands)', 'You must wash your hands.', 'You have to wash your hands.'], ['DO NOT FEED THE DUCKS (feed the ducks)', 'You mustn’t feed the ducks.', 'You must not feed the ducks.']].map(([big, ...a]) => ({ big, a, long: 1, hint: 'Is it necessary (must), not OK (mustn’t), or can you choose (don’t have to)?' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Read the story and complete it. Use the correct form of have to and the verb in brackets: positive (+), negative (–) or question (?). Example: “My uncle _ at night. (work +)” → has to work', items: [
    ['Phong’s grandmother is seventy-two, and she’s learning English. On Mondays she _ dinner at four, because her lesson starts at six. (cook +)', ['has to cook'], 'She + has to + verb.'], ['The school is near her house, so she _ the bus. (take –)', ['doesn’t have to take', 'does not have to take'], 'She + doesn’t have to + verb.'], ['“Grandma, _ homework?” asked Phong. (you / do ?)', ['do you have to do'], 'Do + you + have to + verb.'], ['“Of course! We _ ten new words every day,” she said. (learn +)', ['have to learn'], 'We + have to + verb.'], ['“But we _ a uniform, and that’s a pity.” (wear –)', ['don’t have to wear', 'do not have to wear'], 'We + don’t have to + verb.'],
    ['Last month she _ her first exam. (take +)', ['had to take'], 'Last month is in the past.'], ['She got ten out of ten, so she _ it again. (take –)', ['didn’t have to take', 'did not have to take'], 'The past negative: didn’t have to.'], ['Now everybody at home has a problem. When Grandma is in the kitchen, we _ English! (speak +)', ['have to speak'], 'We, and it is true now.'], ['“_ English too?” asks Grandpa. “I only want some rice.” (I / speak ?)', ['Do I have to speak'], 'Do + I + have to + verb.'], ['“No, you don’t,” says Grandma. “But then you _ your own dinner!” (make +)', ['have to make'], 'You + have to + verb.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A plan with the days and times of your lessons.', 'timetable', ['exam', 'subject', 'timetable', 'uniform']], ['A person in the same class as you.', 'classmate', ['classmate', 'headteacher', 'lesson', 'teacher']], ['The time between two lessons when you can rest or play.', 'break', ['break', 'grade', 'rule', 'subject']], ['To do and say good or bad things in front of other people.', 'behave', ['behave', 'fail', 'pass', 'wear']], ['A letter or number for your work in a whole course.', 'grade', ['exam', 'grade', 'rule', 'timetable']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['subject', 'uniform', 'exam', 'lesson', 'teacher'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['You can’t eat here. It’s a _ of the library.', 'rule'], ['I got a very good _ for my drawing: ten out of ten!', 'mark'], ['Study tonight, and you’ll _ the exam tomorrow.', 'pass'], ['If you _ the test, you have to take it again.', 'fail'], ['You have to _ a hat in the sun.', 'wear']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… an exam', 'break', ['break', 'fail', 'pass', 'take'], 'exam'], ['a … teacher', 'final', ['final', 'good', 'new', 'strict'], 'teacher'], ['wear …', 'homework', ['a tie', 'a uniform', 'homework', 'trainers'], 'wear'], ['… a lesson', 'behave', ['behave', 'have', 'miss', 'start'], 'lesson'], ['get a … mark', 'favourite', ['bad', 'favourite', 'good', 'high'], 'mark']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Emma and Min-ho. Write one word or one number.', items: [['The class is going to the floating _.', 'market'], ['They have to be at the school _ at five.', 'gate'], ['Min-ho finishes work at _.', 'four', '4'], ['They’re going to eat _ on the boat.', 'noodles'], ['Everybody must wear a life _.', 'jacket'], ['Min-ho can bring his _.', 'guitar'], ['He has to ask _ sellers a question.', 'ten', '10'], ['Mrs Phuong sells _.', 'pineapples']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['The trip starts in the afternoon.', 1], ['The students have to bring breakfast.', 1], ['Min-ho mustn’t play music on the boat.', 0], ['Mrs Phuong’s English is good.', 0], ['Min-ho decides to take the grammar exam.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
