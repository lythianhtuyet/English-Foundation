// The content of Lesson 1. To make another lesson, change this file and its audio and pictures.
const LESSON = {
  id: 'l1',
  words: [
    ['name', '/neɪm/', 'A1', 'My name is Linh.', 'tên', 'Tên tôi là Linh.', 'n'],
    ['age', '/eɪdʒ/', 'A1', 'Write your name and age.', 'tuổi', 'Hãy viết tên và tuổi của bạn.', 'n'],
    ['country', '/ˈkʌntri/', 'A1', 'Vietnam is my country.', 'đất nước, quốc gia', 'Việt Nam là đất nước của tôi.', 'n'],
    ['city', '/ˈsɪti/', 'A1', 'Can Tho is a beautiful city.', 'thành phố', 'Cần Thơ là một thành phố đẹp.', 'n'],
    ['address', '/əˈdres/', 'A1', 'My address is 12 Le Loi Street.', 'địa chỉ', 'Địa chỉ của tôi là số 12 đường Lê Lợi.', 'n'],
    ['student', '/ˈstjuːdnt/', 'A1', 'I’m a student.', 'học sinh, sinh viên', 'Tôi là sinh viên.', 'n'],
    ['married', '/ˈmærid/', 'A1', 'They are married.', 'đã kết hôn', 'Họ đã kết hôn.', 'adj'],
    ['language', '/ˈlæŋɡwɪdʒ/', 'A1', 'English is a language.', 'ngôn ngữ', 'Tiếng Anh là một ngôn ngữ.', 'n'],
    ['single', '/ˈsɪŋɡl/', 'A2', 'He isn’t married. He’s single.', 'độc thân', 'Anh ấy chưa kết hôn. Anh ấy độc thân.', 'adj'],
    ['nationality', '/ˌnæʃəˈnæləti/', 'A2*', 'What nationality are you?', 'quốc tịch', 'Bạn mang quốc tịch gì?', 'n'],
    ['surname', '/ˈsɜːneɪm/', 'A2*', 'My surname is Tran.', 'họ (trong họ tên)', 'Họ của tôi là Trần.', 'n'],
    ['foreign', '/ˈfɒrən/', 'A2', 'English is a foreign language for me.', 'thuộc về nước ngoài', 'Với tôi, tiếng Anh là một ngoại ngữ.', 'adj'],
    ['abroad', '/əˈbrɔːd/', 'A2', 'My sister is a student abroad.', 'ở nước ngoài', 'Chị tôi là sinh viên ở nước ngoài.', 'adv'],
    ['hometown', '/ˈhəʊmtaʊn/', 'B1*', 'Ca Mau is my hometown.', 'quê, quê hương', 'Cà Mau là quê của tôi.', 'n'],
    ['graduate', '/ˈɡrædʒuət/', 'B1', 'He’s a graduate of Can Tho University.', 'người đã tốt nghiệp đại học', 'Anh ấy đã tốt nghiệp Đại học Cần Thơ.', 'n']],
  // [country, IPA, nationality, IPA, example, country and nationality in Vietnamese, example in Vietnamese]
  countries: [
    ['Vietnam', '/ˌviːetˈnæm/', 'Vietnamese', '/ˌviːetnəˈmiːz/', 'I’m from Vietnam. I’m Vietnamese.', 'Việt Nam', 'người Việt Nam', 'Tôi đến từ Việt Nam. Tôi là người Việt Nam.'],
    ['Japan', '/dʒəˈpæn/', 'Japanese', '/ˌdʒæpəˈniːz/', 'Ken is from Japan. He’s Japanese.', 'Nhật Bản', 'người Nhật', 'Ken đến từ Nhật Bản. Anh ấy là người Nhật.'],
    ['Korea', '/kəˈriːə/', 'Korean', '/kəˈriːən/', 'Min-ho is from Korea. He’s Korean.', 'Hàn Quốc', 'người Hàn Quốc', 'Min-ho đến từ Hàn Quốc. Anh ấy là người Hàn Quốc.'],
    ['Thailand', '/ˈtaɪlænd/', 'Thai', '/taɪ/', 'They’re from Thailand. They’re Thai.', 'Thái Lan', 'người Thái', 'Họ đến từ Thái Lan. Họ là người Thái.'],
    ['England', '/ˈɪŋɡlənd/', 'English', '/ˈɪŋɡlɪʃ/', 'Daniel is from England. He’s English.', 'nước Anh', 'người Anh', 'Daniel đến từ nước Anh. Anh ấy là người Anh.'],
    ['Australia', '/ɒˈstreɪliə/', 'Australian', '/ɒˈstreɪliən/', 'Emma is from Australia. She’s Australian.', 'nước Úc', 'người Úc', 'Emma đến từ nước Úc. Cô ấy là người Úc.']],
  towns: [['cantho', 'Can Tho', 'e'], ['camau', 'Ca Mau', 'e'], ['vinhlong', 'Vinh Long', 'e'], ['sadec', 'Sa Dec', 'n'], ['longxuyen', 'Long Xuyen', 'w']],
  pairs: [['my', 'mine'], ['why', 'wife'], ['I', 'ice'], ['who', 'whose'], ['A', 'age']],
  // How to make each last sound. stop = the air stops first; then = the position after the air is let go.
  sounds: [
    { s: '/m/', w: 'name', pose: 'lips', air: 'nose', voice: 1, v: '0Te4Us8Tsv8', how: ['Close your lips.', 'Let the air go out through your nose.', 'Use your voice.'] },
    { s: '/n/', w: 'hometown', pose: 'nose', air: 'nose', voice: 1, v: 'qkgucMjv4T0', how: ['Put the tip of your tongue behind your top teeth. Keep your lips open.', 'Let the air go out through your nose.', 'Use your voice.'] },
    { s: '/t/', w: 'student', pose: 'ridge', then: 'near', air: 'mouth', voice: 0, stop: 1, v: '0T1QYByMxrs', how: ['Put the tip of your tongue behind your top teeth. Stop the air.', 'Let the air go.', 'Do not use your voice.'] },
    { s: '/d/', w: 'married', pose: 'ridge', then: 'near', air: 'mouth', voice: 1, stop: 1, v: 'qA5ZYC89oso', how: ['Put the tip of your tongue behind your top teeth. Stop the air.', 'Let the air go. It is softer than /t/.', 'Use your voice.'] },
    { s: '/s/', w: 'address', pose: 'near', air: 'mouth', voice: 0, v: 'QtH3vRXmvvo', how: ['Put your tongue near the place behind your top teeth. Do not touch it.', 'Push the air out: sssss.', 'Do not use your voice.'] },
    { s: '/z/', w: 'Japanese', pose: 'near', air: 'mouth', voice: 1, v: 'o1ZvmX80t7Q', how: ['Put your tongue in the same place as for /s/.', 'Push the air out: zzzzz, like a bee.', 'Use your voice.'] },
    { s: '/ʃ/', w: 'English', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Move your tongue back a little from /s/. Make your lips round.', 'Push the air out: shhhh.', 'Do not use your voice.'] },
    { s: '/dʒ/', w: 'age', pose: 'backstop', then: 'back', air: 'mouth', voice: 1, stop: 1, v: '0IeQmGdo7gQ', how: ['Put your tongue behind your top teeth. Stop the air. Make your lips round.', 'Let the air go slowly.', 'Use your voice.'] },
    { s: '/v/', w: 'five', pose: 'bite', air: 'mouth', voice: 1, v: 'mO04G0v5a_c', how: ['Put your top teeth on your bottom lip.', 'Push the air out: vvvvv.', 'Use your voice.'] },
    { s: '/l/', w: 'single', pose: 'ridge', air: 'mouth', voice: 1, v: 'CwWLgmMk0Z0', how: ['Put the tip of your tongue behind your top teeth. Keep it there.', 'Let the air go out at the sides of your tongue.', 'Use your voice.'] }],
  aloud: ['My name’s Linh and my surname is Tran.', 'I’m nineteen and I’m a student.', 'Can Tho is my hometown. It’s a nice city.', 'She’s married and her husband is Japanese.', 'English isn’t my first language.'],
  // Grammar notes: form, use, short forms, mistakes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'The verb be: am, is, are', lead: 'An English sentence needs a verb. When you say who, what, where or how somebody is, the verb is <b>be</b>. In the present it has three forms: <b>am, is, are</b>.',
    forms: [
      { who: 'I', be: 'am', yes: ['I’m', 'I am'], no: 'I’m not', ask: 'Am I …?', short: ['Yes, I am.', 'No, I’m not.'] },
      { who: 'He, She, It', also: 'one person or thing', be: 'is', yes: ['He’s, She’s, It’s', 'He is'], no: 'He isn’t', ask: 'Is he …?', short: ['Yes, he is.', 'No, he isn’t.'] },
      { who: 'You, We, They', also: 'two or more people or things', be: 'are', yes: ['You’re, We’re, They’re', 'You are'], no: 'You aren’t', ask: 'Are you …?', short: ['Yes, we are.', 'No, we aren’t.'] }],
    // [name, pattern, example, clip]; {} marks be, [] marks the subject
    patterns: [
      ['Positive', '[subject] {am / is / are} …', '[Linh] {is} a student.', 'g-7'],
      ['Negative', '[subject] {am / is / are + not} …', '[Linh] {isn’t} a teacher.', 'g-8'],
      ['Yes/No question', '{Am / Is / Are} [subject] …?', '{Is} [Linh] a student?', 'g-9'],
      ['Wh- question', 'question word {am / is / are} [subject] …?', 'Where {are} [you] from?', 'g-10']],
    // [use, face, example, clip, note]
    uses: [
      ['Names', 'linh', 'My name{’s} Linh. My surname {is} Tran.', 'g-1', 'Say who you are, or who another person is.'],
      ['Age', 'trang', 'I{’m} nineteen years old. My brother {is} twenty-two.', 'g-2', 'Use be, not have. You can leave out “years old”.'],
      ['Jobs and family life', 'emma', 'I{’m} a teacher. My husband {is} a nurse.', 'g-3', 'Put a or an before one job. Also: I’m married. He’s single.'],
      ['Countries and nationalities', 'linh', 'I{’m} from Ca Mau. I{’m} Vietnamese.', 'g-4', 'Say be from + a place, or be + a nationality. Start both with a capital letter.'],
      ['What somebody or something is like', 'trang', 'My hometown {is} small, but it{’s} beautiful.', 'g-5', 'Put be before the adjective. Vietnamese does not need a verb here, but English does.'],
      ['Where somebody or something is', 'emma', 'I{’m} in Can Tho. My parents {are} in England.', 'g-6', 'Say be + in, at or near + a place.']],
    notes: [
      ['Speaking and messages', 'Use short forms: <b>I’m, she’s, they aren’t</b>. In formal writing, use full forms: <b>I am, she is, they are not</b>.'],
      ['Short answers', 'Do not use a short form after yes: <b>Yes, I am.</b> not <s>Yes, I’m.</s>'],
      ['Two negative forms', '<b>He isn’t</b> and <b>he’s not</b> mean the same. For I, there is only one: <b>I’m not</b>.']],
    // [wrong, right, why]
    careful: [
      ['I have twenty years old.', 'I’m twenty years old.', 'Use be for age.'],
      ['She friendly.', 'She’s friendly.', 'Do not forget be.'],
      ['My parents is from Vinh Long.', 'My parents are from Vinh Long.', 'Two people: are.'],
      ['You are married?', 'Are you married?', 'In a question, be goes first.'],
      ['She is teacher.', 'She is a teacher.', 'Put a before one job.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { points: {
    be: ['am, is, are', 'I → am. He, she, it and one person or thing → is. You, we, they and two or more → are.'],
    not: ['Negative', 'Put <b>not</b> after be: I’m not, he isn’t, they aren’t.'],
    ask: ['Questions', 'Put <b>am, is</b> or <b>are</b> before the person: Are you …? Is she …? Where are you …?'],
    short: ['Short answers', 'Say <b>Yes, I am</b> or <b>Yes, he is</b>. Do not use ’m or ’s at the end. For no, say <b>No, she isn’t</b>.'],
    age: ['Age', 'Use <b>be</b> for age, not have: I’m nineteen. She is twenty years old.'],
    miss: ['Do not forget be', 'An English sentence needs a verb: She <b>is</b> friendly. They <b>are</b> from Dong Thap.'] },
  items: [
    { t: 'pick', q: 'I _ from Can Tho.', o: ['am', 'is', 'are'], a: 'am', p: 'be' },
    { t: 'pick', q: 'Emma _ an English teacher.', o: ['am', 'is', 'are'], a: 'is', p: 'be' },
    { t: 'pick', q: 'We _ students at Can Tho University.', o: ['am', 'is', 'are'], a: 'are', p: 'be' },
    { t: 'pick', q: 'Linh and Min-ho _ new students.', o: ['am', 'is', 'are'], a: 'are', p: 'be' },
    { t: 'pick', q: 'My hometown _ Sa Dec.', o: ['am', 'is', 'are'], a: 'is', p: 'be' },
    { t: 'pick', q: 'You _ very friendly.', o: ['am', 'is', 'are'], a: 'are', p: 'be' },
    { t: 'pick', q: 'My grandparents _ from Ca Mau.', o: ['am', 'is', 'are'], a: 'are', p: 'be' },
    { t: 'pick', q: 'The market _ in Can Tho.', o: ['am', 'is', 'are'], a: 'is', p: 'be' },
    { t: 'pick', q: 'Emma is Australian. She _ English.', o: ['’m not', 'isn’t', 'aren’t'], a: 'isn’t', p: 'not' },
    { t: 'pick', q: 'I _ married. I’m single.', o: ['’m not', 'isn’t', 'aren’t'], a: '’m not', p: 'not' },
    { t: 'pick', q: 'They _ from Hue. They’re from Vinh Long.', o: ['’m not', 'isn’t', 'aren’t'], a: 'aren’t', p: 'not' },
    { t: 'pick', q: '_ you from Long Xuyen?', o: ['Am', 'Is', 'Are'], a: 'Are', p: 'ask' },
    { t: 'pick', q: '_ your teacher Vietnamese?', o: ['Am', 'Is', 'Are'], a: 'Is', p: 'ask' },
    { t: 'pick', q: 'A: Are you a student? B: Yes, I _.', o: ['am', '’m', 'are'], a: 'am', p: 'short' },
    { t: 'pick', q: 'A: Is she married? B: No, she _.', o: ['isn’t', 'is', 'not'], a: 'isn’t', p: 'short' },
    { t: 'judge', q: 'She friendly.', fix: 'She is friendly.', p: 'miss' },
    { t: 'judge', q: 'I have nineteen years old.', fix: 'I’m nineteen years old.', p: 'age' },
    { t: 'judge', q: 'My brother is twenty.', p: 'age' },
    { t: 'judge', q: 'He not from Hanoi.', fix: 'He isn’t from Hanoi.', p: 'not' },
    { t: 'judge', q: 'Where you are from?', fix: 'Where are you from?', p: 'ask' },
    { t: 'judge', q: 'Where are you from?', p: 'ask' },
    { t: 'judge', q: 'My friends is in Can Tho.', fix: 'My friends are in Can Tho.', p: 'be' },
    { t: 'judge', q: 'My parents from Dong Thap.', fix: 'My parents are from Dong Thap.', p: 'miss' },
    { t: 'judge', q: 'It’s a big city.', p: 'miss' },
    { t: 'judge', q: 'A: Is he Thai? B: Yes, he’s.', fix: 'A: Is he Thai? B: Yes, he is.', p: 'short' },
    { t: 'order', a: 'Are|you|a|new|student|?', p: 'ask' },
    { t: 'order', a: 'How old|are|you|?', p: 'ask' },
    { t: 'order', a: 'She|is|not|from|Can Tho|.', p: 'not' },
    { t: 'order', a: 'My|name|is|Minh|.', p: 'be' },
    { t: 'order', a: 'Is|your|sister|married|?', p: 'ask' },
    { t: 'order', a: 'We|aren’t|from|Korea|.', p: 'not' },
    { t: 'order', a: 'I|am|nineteen|years|old|.', p: 'age' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['My', 'm:M aɪ:AY'], ['name’s', 'n:N eɪ:EY m:M z:Z'], ['Linh', 'l:L ɪ:IH|IY n:N|NG', 'name'], ['and', 'ə:AE|AH|EH n:N d:D'], ['my', 'm:M aɪ:AY'], ['surname', 'ˈs:S ɜː:ER|AH n:N eɪ:EY m:M'], ['is', 'ɪ:IH|AH z:Z'], ['Tran.', 't:T|CH r:R æ:AE|AA|AH n:N|NG', 'name']],
    [['I’m', 'aɪ:AY m:M'], ['nineteen', 'ˌn:N aɪ:AY n:N ˈt:T iː:IY n:N'], ['and', 'ə:AE|AH|EH n:N d:D?'], ['I’m', 'aɪ:AY m:M'], ['a', 'ə:AH|EY'], ['student.', 'ˈs:S t:T|CH juː:UW d:D|JH :AH|IH n:N t:T']],
    [['Can', 'k:K|G ə:AE|AH|EH|ER n:N', 'name'], ['Tho', 't:T|TH ə:OW|ER|AH|AO', 'name'], ['is', 'ɪ:IH|AH z:Z'], ['my', 'm:M aɪ:AY'], ['hometown.', 'ˈh:HH əʊ:OW m:M t:T aʊ:AW n:N'], ['It’s', 'ɪ:IH t:T s:S'], ['a', 'ə:AH|EY'], ['nice', 'n:N aɪ:AY s:S'], ['city.', 'ˈs:S ɪ:IH t:T|D i:IY|IH']],
    [['She’s', 'ʃ:SH iː:IY|IH z:Z'], ['married', 'ˈm:M æ:AE|EH r:R i:IY|IH d:D'], ['and', 'ə:AE|AH|EH n:N d:D'], ['her', 'h:HH? ɜː:ER|AH'], ['husband', 'ˈh:HH ʌ:AH|AA z:Z b:B ə:AH|AE|IH n:N d:D'], ['is', 'ɪ:IH|AH z:Z'], ['Japanese.', 'ˌdʒ:JH æ:AE|EH|AH p:P ə:AH|AE n:N ˈiː:IY z:Z']],
    [['English', 'ˈɪ:IH|IY|EH ŋ:NG ɡ:G? l:L ɪ:IH|AH ʃ:SH'], ['isn’t', 'ˈɪ:IH|IY z:Z :AH|IH n:N t:T'], ['my', 'm:M aɪ:AY'], ['first', 'f:F ɜː:ER|AH s:S t:T'], ['language.', 'ˈl:L æ:AE|EH ŋ:NG ɡ:G? w:W ɪ:IH|AH|EH dʒ:JH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['member', '/ˈmembə/', 'a person in a club'], ['course', '/kɔːs/', 'a set of lessons'], ['difficult', '/ˈdɪfɪkəlt/', 'not easy'], ['famous', '/ˈfeɪməs/', 'many people know it']],
  dialogue: [['Trang', 'Good evening. Welcome to the Language Club. Is this your first time here?'], ['Daniel', 'Yes, it is. I’m Daniel. I’m new in Can Tho.'], ['Trang', 'Nice to meet you, Daniel. I’m Trang. I need some information for your member card. What’s your surname, please?'], ['Daniel', 'It’s Reed.'], ['Trang', 'And what’s your nationality? Are you Australian?'], ['Daniel', 'No, I’m not. My wife is Australian, but I’m English.'], ['Trang', 'I see. Are you an English teacher here?'], ['Daniel', 'No, I’m a student. I’m a graduate of a university in London, and now I’m here for a Vietnamese course. It’s a difficult language!'], ['Trang', 'Don’t worry. Our members are very friendly. What’s your address in Can Tho?'], ['Daniel', 'It’s 45 Nguyen Trai Street.'], ['Trang', 'Thank you. Here’s your card. The club is open on Tuesdays and Thursdays. On Tuesdays we’re in this room. On Thursdays we’re at the café near the river.'], ['Daniel', 'Great. Are all the members from Can Tho?'], ['Trang', 'No, they aren’t. Some are from Vinh Long, and two are from Korea. I’m from Sa Dec. It’s famous for its flowers.'], ['Daniel', 'It sounds beautiful. Thank you, Trang. See you on Thursday!']],
  times: [[0.05, 0.22, 0.95, 1.37, 1.45, 1.55, 2.0, 2.42, 2.55, 2.72, 2.9, 3.17, 3.5, 3.85], [0.05, 0.45, 0.57, 1.08, 1.32, 2.17, 2.38, 2.58, 2.75, 3.0, 3.52], [0.05, 0.32, 0.42, 0.65, 0.78, 1.4, 1.6, 2.08, 2.2, 2.4, 2.52, 3.2, 3.32, 3.5, 3.8, 4.78, 4.95, 5.15, 5.6, 6.0], [0.05, 0.28, 0.82], [0.05, 0.18, 0.38, 0.5, 1.6, 1.72, 1.85, 2.5], [0.05, 0.42, 0.62, 1.35, 1.55, 1.9, 2.08, 2.88, 3.02, 3.25, 3.92], [0.05, 0.22, 0.57, 0.68, 0.78, 0.85, 1.2, 1.62, 2.1], [0.05, 0.45, 0.62, 0.8, 1.8, 1.95, 2.08, 2.68, 2.76, 2.88, 3.65, 3.78, 4.53, 4.65, 5.05, 5.3, 5.65, 5.75, 5.92, 6.8, 7.62, 7.75, 7.88, 8.32, 9.0], [0.05, 0.3, 0.75, 0.9, 1.23, 1.32, 1.62, 2.65, 2.88, 3.02, 3.38, 3.52, 3.78, 4.1], [0.05, 0.28, 1.05, 1.52, 1.92, 2.48], [0.05, 0.32, 0.6, 0.82, 1.0, 1.88, 1.98, 2.2, 2.33, 2.65, 2.82, 3.4, 3.52, 4.22, 4.42, 4.92, 5.12, 5.2, 5.4, 6.35, 6.58, 7.12, 7.3, 7.38, 7.48, 7.95, 8.1, 8.2, 8.7], [0.05, 0.78, 0.9, 1.08, 1.18, 1.58, 1.78, 2.08, 2.65], [0.05, 0.28, 0.48, 1.23, 1.4, 1.5, 1.68, 1.88, 2.2, 2.35, 2.52, 2.62, 2.8, 3.4, 3.58, 3.78, 4.03, 4.47, 4.68, 5.05, 5.18, 5.35, 6.18], [0.05, 0.18, 0.57, 1.45, 1.75, 1.98, 2.72, 2.92, 3.02, 3.25, 3.95]],
  items: [
    { q: 'Why is Daniel at the club this evening?', o: ['To teach English', 'To meet his wife', 'To become a member', 'To buy some flowers'], a: 2, why: 'It is his first time there, and Trang gives him a member card.' },
    { q: 'What nationality is Daniel?', o: ['Australian', 'English', 'Korean', 'Vietnamese'], a: 1, why: '“My wife is Australian, but I’m English.”' },
    { q: 'Why is Daniel in Can Tho?', o: ['He is an English teacher.', 'His wife is from Can Tho.', 'He works at the club.', 'He is on a language course.'], a: 3, why: '“I’m here for a Vietnamese course.”' },
    { q: 'Where is Daniel’s next meeting with the club?', o: ['At the café near the river', 'In the same room', 'At 45 Nguyen Trai Street', 'In Sa Dec'], a: 0, why: 'Daniel says “See you on Thursday”. On Thursdays the club is at the café near the river.' },
    { q: 'Which sentence is true about the club members?', o: ['They are all from Can Tho.', 'Two of them are from Korea.', 'Most of them are from Sa Dec.', 'They are all teachers.'], a: 1, why: '“Some are from Vinh Long, and two are from Korea.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/times.py.
  times: [[0.05, 0.5, 0.6, 0.7, 0.78, 0.98, 1.55], [0.05, 0.55, 0.7, 1.32, 1.52, 1.88, 2.6], [0.05, 0.35, 0.45, 0.7, 0.82, 1.6, 1.8, 2.08], [0.05, 0.38, 0.5, 0.75, 0.98, 1.62, 1.75, 1.88, 2.08, 2.38, 2.95], [0.05, 0.3, 0.45, 0.78, 0.98, 1.18, 1.38, 2.15, 2.38, 2.48, 2.6, 2.8], [0.05, 0.28, 0.48, 1.23, 1.4, 2.12], [0.05, 0.28, 0.55, 0.72, 1.0], [0.05, 0.28, 1.32, 1.5, 1.98], [0.05, 0.22, 1.12, 1.32, 1.52, 1.7, 2.35, 2.48, 2.82, 3.12], [0.05, 0.22, 0.5, 1.38], [0.05, 0.32, 0.45, 1.0, 1.18, 1.85]],
  dialogue: [['Linh', 'Hi. Are you a new student?'], ['Min-ho', 'Yes, I am. My name’s Min-ho.'], ['Linh', 'Nice to meet you, Min-ho. I’m Linh.'], ['Min-ho', 'Nice to meet you too. Are you from Can Tho?'], ['Linh', 'No, I’m not. I’m from Ca Mau. Where are you from?'], ['Min-ho', 'I’m from Busan, in Korea.'], ['Linh', 'How old are you?'], ['Min-ho', 'I’m twenty-two. And you?'], ['Linh', 'I’m nineteen. Look, that’s our teacher. Her name’s Emma.'], ['Min-ho', 'Is she English?'], ['Linh', 'No, she isn’t. She’s Australian.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What’s your full name?', ['My name’s …', 'My first name is … and my surname is …', 'Please call me …']],
    ['How do you spell your surname?', ['It’s …', 'My surname is … You spell it …']],
    ['Where are you from?', ['I’m from …', 'My hometown is …', 'I’m from …, and I’m …']],
    ['Is your hometown in the Mekong Delta? Is it big or small?', ['Yes, it is. It’s …', 'No, it isn’t. It’s in …', 'It’s small, but it’s …']],
    ['How old are you?', ['I’m … years old.', 'I’m … And you?']],
    ['Are you a student or a graduate?', ['I’m a student at …', 'I’m a graduate of …', 'I’m a … (nurse, driver)']],
    ['What nationality are you?', ['I’m …', 'I’m …, and my hometown is …']],
    ['Are you married or single?', ['I’m …', 'I’m … What about you?']],
    ['Is English your first language?', ['No, it isn’t. My first language is …', 'No, it’s a foreign language for me.']],
    ['Who is your English teacher? Where is he or she from?', ['My teacher is …', 'He’s from … / She’s from …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho.',
    lesson: 'introducing yourself and other people, with am, is and are.',
    first: 'Hello! I’m Emma, your new English teacher. What’s your name?',
    hints: ['My name’s …', 'Hi, Emma. I’m …', 'I’m … And you?'], words: ['first name', 'surname', 'full name'],
    goals: ['the learner’s name', 'where the learner is from', 'what the learner’s hometown is like: big or small, in the Mekong Delta or not', 'if the learner is a student, or what job they have', 'how old the learner is (they may choose any age or not say it)', 'the learner’s first language', 'one friend or classmate of the learner: name, where from, what he or she is like', 'the learner asks Emma one question about herself (invite them to ask it)'] },
  react: ['And you?', 'What about you?', 'Really? Me too!', 'That’s nice.', 'Nice to meet you.'],
  extra: [['originally', '/əˈrɪdʒənəli/', 'B1', 'I’m originally from Ca Mau.'], ['at the moment', '/ət ðə ˈməʊmənt/', 'A2*', 'I’m in Can Tho at the moment.'], ['… because …', '/bɪˈkɒz/', 'A1', 'I’m here because I’m a student.']],
  model: 'Hello! My name’s Linh and my surname is Tran. I’m nineteen years old. I’m originally from Ca Mau, but I’m in Can Tho at the moment because I’m a student here. English isn’t my first language. I’m single. My hometown is small, but it’s beautiful!'
};

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const BOX = ['address', 'age', 'foreign', 'graduate', 'hometown', 'language', 'married', 'nationality', 'single', 'surname'];
const SOUNDS = ['/m/', '/n/', '/t/', '/d/', '/s/', '/z/', '/ʃ/', '/dʒ/', '/v/', '/l/'];
const BE = ['am', 'is', 'are'];
const others = (w, n) => { const L = LESSON.words.map(x => x[0]), i = L.indexOf(w); return [1, 4, 8].slice(0, n).map(k => L[(i + k) % L.length]).concat(w).sort(); };
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the word.', items: ['student', 'married', 'address', 'graduate', 'language', 'abroad', 'surname', 'city', 'hometown', 'age'].map(w => ({ pic: w, o: others(w, 3), a: w, after: 'w-' + w })) },
  e1: { title: 'Exercise 1', say: 'Complete the sentence. Choose a word from the box.', items: [
    ['A: What’s your _? B: I’m Thai.', 'nationality'], ['My first name is Linh and my _ is Tran.', 'surname'], ['My _ is 25 Tran Phu Street.', 'address'], ['Anna is _. Her husband is Tom.', 'married'], ['Minh isn’t married. He’s _.', 'single'], ['Vietnamese is my first _.', 'language'], ['I’m from Sa Dec. It’s my _.', 'hometown'], ['Emma is from Australia. She’s a _ teacher in Vietnam.', 'foreign'], ['Please write your name and _. For example: Linh, 19.', 'age'], ['Nam isn’t a student now. He’s a _ of Can Tho University.', 'graduate']].map(([q, a]) => ({ q, a, o: BOX })) },
  e2: { title: 'Exercise 2', say: 'Write the country or the nationality.', items: [
    ['Yuki is from Japan. She’s _.', 'Japanese', 'Japan'], ['Minh is from _. He’s Vietnamese.', 'Vietnam', 'Vietnam'], ['Kate is from England. She’s _.', 'English', 'England'], ['Somchai is from Thailand. He’s _.', 'Thai', 'Thailand'], ['Jack is from _. He’s Australian.', 'Australia', 'Australia']].map(([q, a, f]) => ({ q, a: [a], flag: f })) },
  e3: { title: 'Exercise 3', say: 'Listen to the word. What is its last sound?', items: [['name', '/m/'], ['age', '/dʒ/'], ['student', '/t/'], ['married', '/d/'], ['address', '/s/'], ['English', '/ʃ/'], ['Japanese', '/z/'], ['hometown', '/n/'], ['five', '/v/'], ['single', '/l/']].map(([w, a]) => ({ big: w, audio: 'x-' + w.toLowerCase(), a, o: SOUNDS, ipa: 1 })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['my', 'mine', 1], ['why', 'wife', 1], ['I', 'ice', 1], ['who', 'whose', 0], ['A', 'age', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose am, is or are.', items: [['I _ a student.', 'am'], ['My surname _ Tran.', 'is'], ['We _ from Vinh Long.', 'are'], ['They _ Korean.', 'are'], ['He _ twenty years old.', 'is'], ['You _ in my class.', 'are'], ['Ca Mau _ my hometown.', 'is'], ['My parents _ in Can Tho.', 'are'], ['_ you married?', 'Are'], ['_ she a foreign student?', 'Is']].map(([q, a]) => ({ q, a, o: q[0] == '_' ? ['Am', 'Is', 'Are'] : BE })) },
  e6: { title: 'Exercise 6', say: 'Write the new sentence.', items: [
    ['neg', 'I’m Thai.', 'I’m not Thai.'], ['neg', 'She’s a teacher.', 'She isn’t a teacher.'], ['neg', 'They’re from Japan.', 'They aren’t from Japan.'], ['neg', 'We’re single.', 'We aren’t single.'], ['neg', 'He’s from this city.', 'He isn’t from this city.'],
    ['q', 'You’re from Can Tho.', 'Are you from Can Tho?'], ['q', 'She’s married.', 'Is she married?'], ['q', 'They’re students.', 'Are they students?'], ['q', 'He’s Korean.', 'Is he Korean?'], ['q', 'Your hometown is beautiful.', 'Is your hometown beautiful?']].map(([k, b, a]) => ({ note: k == 'neg' ? 'Make it negative.' : 'Make a question.', big: b, a: [a], long: 1 })) },
  e7: { title: 'Exercise 7', say: 'Write a short sentence or a question with be. Example: I / a student → I’m a student.', items: [
    ['my name / Minh', 'My name is Minh.'], ['she / Japanese', 'She’s Japanese.'], ['we / from Ca Mau', 'We’re from Ca Mau.'], ['Can Tho / my hometown', 'Can Tho is my hometown.'], ['he / not / married', 'He isn’t married.'], ['they / not / teachers', 'They aren’t teachers.'], ['English / a foreign language', 'English is a foreign language.'], ['you / a graduate / ?', 'Are you a graduate?'], ['where / you / from / ?', 'Where are you from?'], ['how old / he / ?', 'How old is he?']].map(([b, a]) => ({ big: b, a: [a], long: 1 })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: She friendly. → She’s friendly.', items: [
    ['I have eighteen years old.', 'I’m eighteen years old.', 'I’m eighteen.'], ['My teacher very friendly.', 'My teacher is very friendly.'], ['Linh and Min-ho is students.', 'Linh and Min-ho are students.', 'Linh and Minho are students.', 'Linh and Min ho are students.'], ['We not from Vinh Long.', 'We aren’t from Vinh Long.'], ['Are your sister married?', 'Is your sister married?'],
    ['What your surname?', 'What’s your surname?'], ['Where are Emma from?', 'Where is Emma from?'], ['No, he not.', 'No, he isn’t.'], ['My new address are 12 Hoa Binh Street.', 'My new address is 12 Hoa Binh Street.'], ['They isn’t from Ca Mau.', 'They aren’t from Ca Mau.']].map(([big, ...a], i) => ({ big, a, long: 1, note: i == 7 ? 'A: Is Min-ho Thai? Write B’s answer.' : '' })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions (there, 6 to 10 use only the IPA), so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['This person studies at a school or a university.', 'student', ['address', 'student', 'surname', 'city']], ['You have a husband or a wife.', 'married', ['single', 'foreign', 'married', 'age']], ['In another country, not in your own.', 'abroad', ['abroad', 'hometown', 'language', 'address']], ['This person has finished university.', 'graduate', ['nationality', 'student', 'name', 'graduate']], ['A very big town with a lot of people.', 'city', ['country', 'city', 'address', 'language']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['country', 'language', 'foreign', 'surname', 'nationality'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['A: What’s your _? B: I’m nineteen.', 'age'], ['My new _ is 30 Vo Van Kiet Street, Can Tho.', 'address'], ['I’m in Can Tho at the moment, but I’m from Sa Dec. Sa Dec is my _.', 'hometown', 'home town'], ['A: Is your brother married? B: No, he’s _.', 'single'], ['My first _ is Linh. My surname is Tran.', 'name']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['My sister is a student _. She’s in Japan.', 'abroad', ['foreign', 'abroad', 'country']], ['Korean is a _ language for me. My first language is Vietnamese.', 'foreign', ['foreign', 'abroad', 'nationality']], ['Thailand is a _. Its people are Thai.', 'country', ['city', 'nationality', 'country']], ['Write your _ here. For example: Vietnamese, Korean or Thai.', 'nationality', ['country', 'nationality', 'surname']], ['In the Vietnamese name Le Thi Mai, Le is the _.', 'surname', ['first name', 'age', 'surname']]].map(([q, a, o]) => ({ note: 'Be careful with these words. Choose the right one.', q, a, o, after: 'w-' + a }))] },
  e8: { title: 'Exercise 8', say: 'Listen to the conversation. Choose the answer.', items: [
    ['Min-ho is …', 'a new student', ['a teacher', 'a new student', 'Linh’s brother']], ['Linh is from …', 'Ca Mau', ['Ca Mau', 'Can Tho', 'Busan']], ['Min-ho is …', 'twenty-two', ['nineteen', 'twenty', 'twenty-two']], ['The teacher is …', 'Australian', ['English', 'Korean', 'Australian']]].map(([big, a, o]) => ({ big, a, o })) },
  e9: { title: 'Exercise 9', say: 'Listen again. Write one word.', items: [['Nice to _ you, Min-ho.', 'meet'], ['Nice to meet you _.', 'too'], ['Where _ you from?', 'are'], ['_ old are you?', 'How']].map(([q, a]) => ({ q, a: [a] })) }
};
LESSON.game.names = ['Linh', 'Minh', 'Can Tho', 'Min-ho', 'Emma'];
