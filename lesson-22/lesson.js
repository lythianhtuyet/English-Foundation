// The content of Lesson 22. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l22',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['back', '/bæk/', 'A1', 'Lie on your back and look at the ceiling.', 'lưng', 'Hãy nằm ngửa và nhìn lên trần nhà.', 'n'],
    ['tooth', '/tuːθ/', 'A1', 'The dentist pulled out a tooth, and I kept it.', 'răng', 'Nha sĩ đã nhổ một cái răng, và tôi giữ nó lại.', 'n'],
    ['doctor', '/ˈdɒktə/', 'A1', 'You should see a doctor about that cough.', 'bác sĩ', 'Bạn nên đi khám bác sĩ về cơn ho đó.', 'n'],
    ['headache', '/ˈhedeɪk/', 'A2', 'I have a headache when my son plays the drums.', 'chứng đau đầu', 'Tôi bị đau đầu khi con trai tôi chơi trống.', 'n'],
    ['cough', '/kɒf/', 'A2*', 'She’s got a bad cough, so she can’t sing today.', 'cơn ho', 'Cô ấy bị ho nặng, nên hôm nay cô ấy không hát được.', 'n'],
    ['sore throat', '/ˌsɔː ˈθrəʊt/', 'A2*', 'I got a sore throat at the football match.', 'đau họng', 'Tôi bị đau họng ở trận bóng đá.', 'n'],
    ['temperature', '/ˈtemprətʃə/', 'A2', 'The nurse will take your temperature first.', 'nhiệt độ', 'Y tá sẽ đo nhiệt độ của bạn trước.', 'n'],
    ['medicine', '/ˈmedsn/', 'A2', 'Take some medicine and go to bed early.', 'thuốc', 'Hãy uống thuốc và đi ngủ sớm.', 'n'],
    ['stomach', '/ˈstʌmək/', 'A2', 'Don’t drink coffee on an empty stomach.', 'dạ dày, bụng', 'Đừng uống cà phê khi bụng đói.', 'n'],
    ['hurt', '/hɜːt/', 'A2', 'I hurt my leg when I danced with my aunt.', 'làm đau, bị thương', 'Tôi bị đau chân khi nhảy với dì của tôi.', 'v'],
    ['chemist', '/ˈkemɪst/', 'A2*', 'Go to the chemist’s and buy some cough medicine.', 'dược sĩ, tiệm thuốc', 'Hãy đến tiệm thuốc và mua thuốc ho.', 'n'],
    ['ill', '/ɪl/', 'A2', 'I feel ill. I think it was the ninth spring roll.', 'ốm, bệnh', 'Tôi thấy không khỏe. Tôi nghĩ là do cái chả giò thứ chín.', 'adj'],
    ['pain', '/peɪn/', 'A2', 'I felt a sharp pain in my foot. It was a crab.', 'cơn đau', 'Tôi thấy đau nhói ở bàn chân. Đó là một con cua.', 'n'],
    ['treatment', '/ˈtriːtmənt/', 'B1', 'This cut is deep. You need treatment now.', 'sự điều trị', 'Vết cắt này sâu. Bạn cần được điều trị ngay.', 'n'],
    ['appointment', '/əˈpɔɪntmənt/', 'B1', 'I’d like to make an appointment for Monday morning.', 'cuộc hẹn', 'Tôi muốn đặt lịch hẹn vào sáng thứ Hai.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'back': ['lie on your back', 'nằm ngửa'],
    'tooth': ['pull out a tooth', 'nhổ một cái răng'],
    'doctor': ['see a doctor', 'đi khám bác sĩ'],
    'headache': ['have a headache', 'bị đau đầu'],
    'cough': ['a bad cough', 'ho nặng'],
    'sore throat': ['get a sore throat', 'bị đau họng'],
    'temperature': ['take your temperature', 'đo nhiệt độ của bạn'],
    'medicine': ['take some medicine', 'uống thuốc'],
    'stomach': ['an empty stomach', 'bụng đói'],
    'hurt': ['hurt my leg', 'bị đau chân'],
    'chemist': ['go to the chemist’s', 'đến tiệm thuốc'],
    'ill': ['feel ill', 'thấy không khỏe'],
    'pain': ['a sharp pain', 'cơn đau nhói'],
    'treatment': ['need treatment', 'cần được điều trị'],
    'appointment': ['make an appointment', 'đặt lịch hẹn'] },
  // Easier words: parts of the body. They count as words of the lesson too.
  more: [
    ['head', '/hed/', 'A1', 'Don’t stand up! You’ll hit your head.', 'đầu', 'Đừng đứng lên! Bạn sẽ đụng đầu đấy.', 'n'],
    ['ear', '/ɪə/', 'A1', 'Grandpa has a pen behind his ear.', 'tai', 'Ông có một cây bút sau tai.', 'n'],
    ['nose', '/nəʊz/', 'A1', 'My nose is red because I’ve got a cold.', 'mũi', 'Mũi tôi đỏ vì tôi bị cảm.', 'n'],
    ['mouth', '/maʊθ/', 'A1', 'Open your mouth, please. Now close it.', 'miệng', 'Hãy mở miệng ra. Bây giờ ngậm lại.', 'n'],
    ['arm', '/ɑːm/', 'A1', 'The baby fell asleep on my arm.', 'cánh tay', 'Em bé ngủ thiếp đi trên cánh tay tôi.', 'n'],
    ['hand', '/hænd/', 'A1', 'Wash your hands before lunch.', 'bàn tay', 'Hãy rửa tay trước bữa trưa.', 'n'],
    ['leg', '/leɡ/', 'A1', 'This chair has only three legs.', 'chân', 'Cái ghế này chỉ có ba chân.', 'n'],
    ['foot', '/fʊt/', 'A1', 'You’re standing on my foot.', 'bàn chân', 'Bạn đang đứng lên bàn chân tôi.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { back: 'backs?', tooth: '(?:tooth|teeth)', doctor: 'doctors?', headache: 'headaches?', cough: 'cough(?:s|ed|ing)?', temperature: 'temperatures?', stomach: 'stomachs?', hurt: 'hurt(?:s|ing)?', chemist: 'chemist(?:s|’s)?', pain: 'pains?', treatment: 'treatments?', appointment: 'appointments?' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Boy', 'He shouldn’t eat so many sweets.'], ['t2', 'Woman', 'She should put her phone away.'], ['t3', 'Man', 'He should cover his mouth.'], ['t4', 'Girl', 'She should sit down.'], ['t5', 'Fisherman', 'He should wear a hat.'], ['t6', 'Old man', 'He should wake up. It’s his turn.'], ['t7', 'Dog', 'It shouldn’t be in the clinic.'], ['t8', 'Doctor', 'She should have a break.']],
  pairs: [['sick', 'sit'], ['back', 'bat'], ['knife', 'night'], ['mouth', 'mouse'], ['tooth', 'two']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/k/', w: 'back', pose: 'velar', air: 'mouth', voice: 0, v: 'd1jyIpAmLe8', vs: 'A lesson on YouTube', how: ['Lift the back of your tongue. It touches the top of your mouth and stops the air.', 'Now let the air go: a small, quiet k.', 'Do not add a vowel. Say back, not back-uh.'] },
    { s: '/f/', w: 'cough', pose: 'bite', air: 'mouth', voice: 0, v: 'vE12RFyH-hY', vs: 'A lesson on YouTube', how: ['Put your top teeth on your bottom lip.', 'Blow, without your voice. The air does not stop.', 'Your lips do not close. If they close, you say cop.'] },
    { s: '/θ/', w: 'tooth', pose: 'teeth', air: 'mouth', voice: 0, v: 'b4Aj3k65HSo', how: ['Put the tip of your tongue between your teeth.', 'Blow, without your voice. You can feel the air on your finger.', 'Do not stop the air. If you stop it, you say toot.'] },
    { s: '/ək/', w: 'stomach', pose: 'uh', then: 'velar', air: 'mouth', voice: 1, how: ['The letters ch are /k/ in stomach, headache and chemist.', 'Make a very short, quiet sound, as in the first part of about.', 'Then lift the back of your tongue for /k/: stomach.'] },
    { s: '/fs/', w: 'coughs', pose: 'bite', then: 'near', air: 'mouth', voice: 0, how: ['Start with /f/: your teeth are on your lip.', 'Take your teeth away and go to /s/. The air never stops.', 'You need both sounds: he coughs, she laughs.'] }],
  aloud: ['I’ve got a terrible headache.', 'You should stay in bed this week.', 'My back hurts when I cough.', 'He should see a dentist about that tooth.', 'Don’t laugh! My stomach hurts.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Should and shouldn’t', lead: 'Use <b>should</b> to give advice: it is a good idea. <b>You should rest.</b> Use <b>shouldn’t</b> when something is a bad idea: <b>You shouldn’t go to work.</b> After should, the verb never changes, and there is no <b>to</b>.',
    // [form, when, example, clip]
    own: [['I, you, he, she, it, we, they + should + verb', 'the same for everybody', 'He {should rest}.', 8], ['shouldn’t + verb', 'shouldn’t = should not', 'You {shouldn’t work} today.', 9], ['should be + adjective', 'not should is or should are', 'You {should be} careful.', 10], ['Should I + verb?', 'ask for advice', '{Should} I {take} this medicine?', 11], ['Yes, you should. / No, you shouldn’t.', 'short answers', 'No, you {shouldn’t}.', 12], ['What / When / Who + should', 'a question word goes first', '[What] {should} I {do}?', 13]],
    names: [['I think you should …', 'a soft way to give advice', '[I think] you {should see} a doctor.', 14], ['I don’t think you should …', 'softer than shouldn’t', '[I don’t think] you {should go} to work.', 15], ['Do you think I should …?', 'a polite question', '[Do you think] I {should call} her?', 20], ['Maybe you should …', 'a very friendly idea', '[Maybe] you {should drink} some water.', 22], ['should or have to', 'should: a good idea. have to: there is no choice', 'You {have to} wear a uniform.', 23], ['should or must', 'must is stronger than should', 'You {must} see a doctor now!', 21]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {should + verb}', 'She {should stay} in bed.', 'g-5'],
      ['Negative (–)', 'subject + {shouldn’t + verb}', 'He {shouldn’t drink} cold water.', 'g-7'],
      ['Question (?)', '{Should} + subject + {verb}?', '{Should} we {call} a doctor?', 'g-6'],
      ['Softer (I think)', '[I think / I don’t think] + subject + {should + verb}', '[I don’t think] she {should drive}.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Give advice', 'linh', 'You {should drink} more water.', 'g-1', 'It’s a good idea. It is not a rule.'],
      ['Say that something is a bad idea', 'daniel', 'You {shouldn’t eat} so fast.', 'g-2', 'So comes before the adverb: so fast, so much, so late.'],
      ['Ask for advice', 'trang', 'My tooth hurts. What {should} I {do}?', 'g-3', 'First say the problem. Then ask.'],
      ['Give advice softly', 'minho', '[I think] you {should go} home.', 'g-4', 'Use this with older people and with people that you don’t know well.'],
      ['Give advice for a special situation', 'emma', '[If you feel ill], you {should tell} the teacher.', 'g-17', 'If + present simple, then should.'],
      ['Say what is right', 'nam', 'We {should help} our neighbours.', 'g-18', 'It is the right thing to do.']],
    notes: [
      ['Should or have to', 'You <b>should</b> eat breakfast. (a good idea) · You <b>have to</b> wear a helmet. (the law)'],
      ['I don’t think … should', 'Say <b>I don’t think you should go</b>. It sounds better than <b>I think you shouldn’t go</b>.'],
      ['Three more ways to help', '<b>Why don’t you</b> rest? · <b>Try to</b> sleep. · <b>Don’t</b> go out in the rain.']],
    // [wrong, right, why]
    careful: [
      ['You should to rest.', 'You should rest.', 'No to after should.'],
      ['He shoulds see a doctor.', 'He should see a doctor.', 'Should never changes.'],
      ['She should takes some medicine.', 'She should take some medicine.', 'Should + the verb without -s.'],
      ['You don’t should go to work.', 'You shouldn’t go to work.', 'Should + not = shouldn’t. No don’t.'],
      ['Do I should call him?', 'Should I call him?', 'Should goes first. No do.'],
      ['You should careful.', 'You should be careful.', 'An adjective needs be.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    form: ['should + verb', 'He <b>should rest</b>. She <b>should go</b> home.'],
    good: ['should or shouldn’t', 'You <b>should</b> sleep. You <b>shouldn’t</b> work.'],
    ask: ['questions and short answers', '<b>Should I</b> go? Yes, you <b>should</b>.'],
    think: ['I think and I don’t think', '<b>I don’t think</b> you <b>should</b> go.'],
    be: ['should be', 'You <b>should be</b> careful.'],
    must: ['should or have to', 'It’s a good idea: <b>should</b>. There’s no choice: <b>have to</b>.'] },
  items: [
    { t: 'pick', q: 'You _ in bed today.', o: ['should stay', 'should to stay', 'should staying'], a: 'should stay', p: 'form' },
    { t: 'pick', q: 'She _ see a dentist.', o: ['shoulds', 'should', 'is should'], a: 'should', p: 'form' },
    { t: 'pick', q: 'My father should _ less coffee.', o: ['drinks', 'to drink', 'drink'], a: 'drink', p: 'form' },
    { t: 'pick', q: 'You’ve got a cough. You _ smoke.', o: ['shouldn’t', 'should', 'don’t should'], a: 'shouldn’t', p: 'good' },
    { t: 'pick', q: 'It’s very hot. We _ drink a lot of water.', o: ['shouldn’t', 'should', 'aren’t'], a: 'should', p: 'good' },
    { t: 'pick', q: 'That dog is angry. You _ touch it.', o: ['should', 'should be', 'shouldn’t'], a: 'shouldn’t', p: 'good' },
    { t: 'pick', q: '_ I take this medicine now?', o: ['Should', 'Do', 'Am'], a: 'Should', p: 'ask' },
    { t: 'pick', q: 'What _ do?', o: ['I should', 'should I', 'do I should'], a: 'should I', p: 'ask' },
    { t: 'pick', q: '“Should we wait?” “Yes, we _.”', o: ['do', 'are', 'should'], a: 'should', p: 'ask' },
    { t: 'pick', q: 'I don’t think you _ to work today.', o: ['should go', 'should going', 'go should'], a: 'should go', p: 'think' },
    { t: 'pick', q: 'Do you think I _ him?', o: ['should to call', 'should call', 'should calling'], a: 'should call', p: 'think' },
    { t: 'pick', q: 'The floor is wet. You should _ careful.', o: ['are', 'to be', 'be'], a: 'be', p: 'be' },
    { t: 'pick', q: 'Children _ quiet in a hospital.', o: ['should be', 'should', 'should are'], a: 'should be', p: 'be' },
    { t: 'pick', q: 'I can’t come. I _ work until six. My boss says so.', o: ['should', 'have to', 'shouldn’t'], a: 'have to', p: 'must' },
    { t: 'pick', q: 'It’s only an idea, but you _ try this tea.', o: ['mustn’t', 'don’t have to', 'should'], a: 'should', p: 'must' },
    { t: 'judge', q: 'He should to rest.', fix: 'He should rest.', p: 'form' },
    { t: 'judge', q: 'My sister should eat more fruit.', p: 'form' },
    { t: 'judge', q: 'She should takes her medicine.', fix: 'She should take her medicine.', p: 'form' },
    { t: 'judge', q: 'You don’t should run here.', fix: 'You shouldn’t run here.', p: 'good' },
    { t: 'judge', q: 'We shouldn’t wake the baby.', p: 'good' },
    { t: 'judge', q: 'Do I should call a doctor?', fix: 'Should I call a doctor?', p: 'ask' },
    { t: 'judge', q: 'When should I come back?', p: 'ask' },
    { t: 'judge', q: 'I don’t think he should drive.', p: 'think' },
    { t: 'judge', q: 'Do you think should I go?', fix: 'Do you think I should go?', p: 'think' },
    { t: 'judge', q: 'You should careful.', fix: 'You should be careful.', p: 'be' },
    { t: 'judge', q: 'You have to wear a helmet. It’s the law.', p: 'must' },
    { t: 'order', a: 'You|should|see|a|doctor|.', p: 'form' },
    { t: 'order', a: 'He|shouldn’t|eat|so|fast|.', p: 'good' },
    { t: 'order', a: 'Should|I|open|the|window|?', p: 'ask' },
    { t: 'order', a: 'I|think|she|should|rest|.', p: 'think' },
    { t: 'order', a: 'You|should|be|careful|.', p: 'be' },
    { t: 'order', a: 'We|have to|wait|for|the|doctor|.', p: 'must' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['I’ve', 'aɪ:AY|AA v:V|F|B?'], ['got', 'ˈɡ:G|K ɒ:AA|AO|AH t:T|D?'], ['a', 'ə:AH|EH|EY|IH|AA?'], ['terrible', 'ˈt:T e:EH|AE r:R ə:AH|IH|ER b:B|P ə:AH|UH|IH|OW? l:L|OW'], ['headache.', 'ˈh:HH e:EH|AE d:D|T? eɪ:EY|EH k:K|G']],
    [['You', 'j:Y uː:UW|UH|AH|IH'], ['should', 'ʃ:SH|S|CH ʊ:UH|UW|AH|IH d:D|T?'], ['stay', 'ˈs:S t:T|D eɪ:EY|EH'], ['in', 'ɪ:IH|IY|AH n:N'], ['bed', 'ˈb:B|P e:EH|AE d:D|T?'], ['this', 'ð:DH|D|Z|TH ɪ:IH|IY|AH s:S|Z'], ['week.', 'ˈw:W iː:IY|IH k:K|G']],
    [['My', 'm:M aɪ:AY|AA|AH'], ['back', 'ˈb:B|P æ:AE|EH|AA k:K|G?'], ['hurts', 'ˈh:HH ɜː:ER|AH|AA t:T|D? s:S|Z'], ['when', 'w:W e:EH|AE|AH|IH n:N'], ['I', 'aɪ:AY|AA'], ['cough.', 'ˈk:K|G ɒ:AO|AA|AH|OW f:F|V']],
    [['He', 'h:HH iː:IY|IH'], ['should', 'ʃ:SH|S|CH ʊ:UH|UW|AH|IH d:D|T?'], ['see', 'ˈs:S|SH iː:IY|IH'], ['a', 'ə:AH|EH|EY|IH|AA?'], ['dentist', 'ˈd:D|T e:EH|AE n:N t:T|D? ɪ:IH|AH|IY s:S|Z t:T|D?'], ['about', 'ə:AH|AA|IH? ˈb:B|P aʊ:AW|AA|AE t:T|D?'], ['that', 'ð:DH|D|Z|TH æ:AE|EH|AH t:T|D?'], ['tooth.', 'ˈt:T|CH uː:UW|UH θ:TH|F']],
    [['Don’t', 'ˈd:D|T əʊ:OW|AO|AH|UH n:N t:T|D?'], ['laugh!', 'ˈl:L ɑː:AA|AE|AH|AO f:F|V'], ['My', 'm:M aɪ:AY|AA|AH'], ['stomach', 'ˈs:S t:T|D ʌ:AH|AA|AO m:M ə:AH|IH|EH|IY k:K|G?'], ['hurts.', 'ˈh:HH ɜː:ER|AH|AA t:T|D? s:S|Z']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['rare', '/reə/', 'very few people have it or see it'], ['clinic', '/ˈklɪnɪk/', 'a small place where you can see a doctor'], ['soap', '/səʊp/', 'you use it with water to wash your hands'], ['vet', '/vet/', 'a doctor for animals']],
    dialogue: [['Grace', 'Hi, Jack. Are you all right? You sound terrible.'], ['Jack', 'I’m very ill, Grace. I’ve got three problems, and I’ve looked them up on the internet.'], ['Grace', 'You shouldn’t do that! What are the three problems?'], ['Jack', 'First, I’ve got a sharp pain in my back. Second, I’m tired all the time. And third, my hands are red.'], ['Grace', 'Red? What did the website say?'], ['Jack', 'It says that I’ve got a very rare illness. Only horses get it.'], ['Grace', 'You aren’t a horse, Jack. You should see a doctor.'], ['Jack', 'I called the clinic, but the first appointment is on Thursday. Do you think I should write a letter to my family?'], ['Grace', 'Wait a minute. What did you do yesterday?'], ['Jack', 'Nothing special. I helped my neighbour. We carried her piano up to the fourth floor.'], ['Grace', 'The fourth floor? That’s why your back hurts! And when did you go to bed?'], ['Jack', 'At three. She played the piano for us, and everybody sang.'], ['Grace', 'So that’s why you’re tired. And your hands?'], ['Jack', 'They were fine in the morning. Then I painted her front door, and … oh.'], ['Grace', 'What colour is the door now, Jack?'], ['Jack', 'It’s red.'], ['Grace', 'Then you don’t need a doctor. You need some soap.'], ['Jack', 'You’re right! I’m not ill! But Grace, my dog has got red feet too. Should I take him to a vet?'], ['Grace', 'No, but you should look at your floor!']],
  times: [[0.05,0.38,0.78,0.88,1.0,1.23,1.62,1.75,2.08,2.56],[0.05,0.25,0.65,1.05,2.1,2.28,2.52,2.8,3.58,3.7,3.9,4.1,4.22,4.42,4.53,4.68,5.14],[0.05,0.2,0.45,0.65,1.08,1.2,1.27,1.48,1.75,2.36],[0.05,0.48,0.62,0.8,0.98,1.32,1.68,1.75,1.95,2.75,3.2,3.42,3.88,4.05,4.2,4.97,5.2,5.65,5.85,6.28,6.42,6.7],[0.05,0.42,0.55,0.68,0.78,1.3,1.55],[0.05,0.18,0.42,0.55,0.72,0.9,1.02,1.4,1.8,2.7,3.12,3.68,3.9,3.99],[0.05,0.15,0.3,0.42,0.82,1.27,1.4,1.6,1.78,1.9,2.47],[0.05,0.2,0.48,0.57,1.25,1.38,1.55,1.92,2.55,2.7,2.98,4.05,4.18,4.32,4.6,4.75,4.95,5.22,5.35,5.62,5.72,6.0,6.44],[0.05,0.3,0.38,0.82,0.98,1.1,1.23,1.38,1.96],[0.05,0.48,1.38,1.5,1.82,2.05,2.9,3.02,3.38,3.55,4.03,4.22,4.3,4.47,4.85,5.35],[0.05,0.2,0.57,0.98,1.23,1.4,1.52,1.8,2.48,2.6,2.8,2.92,3.05,3.22,3.35,3.66],[0.05,0.28,1.2,1.32,1.58,1.7,2.2,2.42,2.65,2.78,3.4,3.74],[0.05,0.2,0.45,0.68,0.9,1.68,1.8,2.0,2.44],[0.05,0.15,0.37,0.82,0.9,1.02,1.87,2.02,2.2,2.55,2.72,3.07,3.55,3.75,3.87,4.34],[0.05,0.3,0.65,0.8,0.95,1.23,1.5,1.92],[0.05,0.28,0.57],[0.05,0.18,0.28,0.45,0.62,0.72,1.27,1.4,1.65,1.92,2.3],[0.05,0.25,0.8,0.98,1.25,1.95,2.17,2.7,2.9,3.1,3.22,3.48,3.75,4.08,4.9,5.05,5.2,5.42,5.58,5.72,5.88,6.18],[0.05,0.38,0.52,0.65,0.85,1.0,1.1,1.35,1.72]],
  items: [
    { q: 'How did Jack learn about his “illness”?', o: ['He asked a doctor.', 'He read a website.', 'Grace told him.', 'He read a letter.'], a: 1, why: '“I’ve looked them up on the internet.”' },
    { q: 'Why can’t Jack see a doctor today?', o: ['The clinic is too far.', 'He hasn’t got any money.', 'His back hurts too much.', 'There’s no free time before Thursday.'], a: 3, why: '“The first appointment is on Thursday.”' },
    { q: 'Why does Jack’s back hurt?', o: ['He helped to carry something heavy.', 'He fell from a horse.', 'He slept on the floor.', 'He danced until three.'], a: 0, why: '“We carried her piano up to the fourth floor.”' },
    { q: 'What does Grace understand before Jack does?', o: ['The neighbour is angry.', 'Jack is a very good painter.', 'The red colour is paint.', 'The dog is ill.'], a: 2, why: '“What colour is the door now, Jack?” “It’s red.”' },
    { q: 'What will Jack probably find at home?', o: ['A letter from the clinic', 'A second piano', 'Red marks on the floor', 'A new dog'], a: 2, why: '“My dog has got red feet too.” “You should look at your floor!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.27,0.75,0.92,1.07,1.37,1.54],[0.05,0.48,1.23,1.32,1.62,1.75,2.17,2.38,2.46,2.62,3.58,3.72,3.9,4.05,4.6,5.08,5.31],[0.05,0.3,0.62,0.75,0.98,1.52,1.7,1.82,2.0,2.48],[0.05,0.35,0.6,0.78,1.42,1.72,1.88,2.25,2.93],[0.05,0.18,0.52,1.45,1.65,1.9,2.33,2.48,2.7,3.02,3.36],[0.05,0.85,0.98,1.15,1.27,1.68,2.02],[0.05,0.6,0.75,0.88,1.02,1.15,1.9],[0.05,0.48,0.6,0.72,1.12,1.38,2.1,2.2,2.33,2.65,2.95,3.05,3.22,3.6,3.85],[0.05,0.27,0.4,0.6,1.0,1.12,1.45,1.72,2.07,2.8,2.92,3.22,3.52,4.02,4.42,5.17,5.27,5.4,5.62,5.92,6.15,6.6,7.0,7.1,7.36],[0.05,0.18,0.3,0.52,0.65,0.92,1.7,1.85,2.0,2.35,2.48,2.6,3.05,3.32],[0.05,0.38,0.57,1.3,1.4,1.52,1.88,2.2,2.5,2.72,3.28,3.4,3.6,3.8,3.9,4.53,4.65,4.78,5.54],[0.05,0.35,0.92,1.05,1.2,1.45,1.55,2.28,2.58,2.87],[0.05,0.25,0.55,0.75,1.1,1.48,1.8,2.43],[0.02,0.15,0.3,0.65,1.05,1.42,1.7,2.6,2.72,2.97,3.12,3.47,3.87]],
  dialogue: [['Mrs Ha', 'Good morning. Can I help you?'], ['Khoi', 'Yes, please. It isn’t for me. It’s for a friend. He’s got a terrible stomach ache.'], ['Mrs Ha', 'I’m sorry to hear that. When did it start?'], ['Khoi', 'Last night at nine, after the noodle competition.'], ['Mrs Ha', 'A noodle competition? How many bowls did your friend eat?'], ['Khoi', 'Eleven. He won a rice cooker.'], ['Mrs Ha', 'Eleven! Has he got a temperature?'], ['Khoi', 'No, but he can’t sit down, and he feels ill when he sees soup.'], ['Mrs Ha', 'Then he should rest and drink some warm water. He shouldn’t eat anything before lunch. And he should take this medicine twice a day.'], ['Khoi', 'Should he go to work today? He’s a cook in a noodle shop.'], ['Mrs Ha', 'No, he shouldn’t! If the pain doesn’t stop by Friday, he should make an appointment with a doctor.'], ['Khoi', 'Thank you. And what about the competition next year?'], ['Mrs Ha', 'Your friend should stop after three bowls.'], ['Khoi', 'But I felt fine after three bowls! I mean, he felt fine.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['When were you last ill? What was the problem?', ['I was ill …. I had …', 'I felt …, and my … hurt.']],
    ['What do you do when you have a headache?', ['First I …. Then I …', 'I don’t take …. I usually …']],
    ['Your friend has a sore throat. What should he or she do?', ['I think she should …', 'He shouldn’t …, because …']],
    ['What does your family do when somebody has a cold?', ['My mother always makes …', 'We drink …, and we …']],
    ['Do you like going to the dentist? Why or why not?', ['Not really, because …', 'The last time I went, …']],
    ['Should people look for health advice on the internet?', ['I don’t think they should …', 'It’s useful for …, but …']],
    ['When should a person see a doctor?', ['You should see a doctor if …', 'If the pain …, you should …']],
    ['Have you ever hurt your back, your arm or your leg?', ['Yes, I have. I was …, when …', 'No, never, but my … has.']],
    ['Should a person go to work or school with a cough?', ['No, because other people …', 'If it’s a small cough, …']],
    ['What should visitors do to stay well in the Mekong Delta?', ['They should drink … and wear …', 'They shouldn’t …, because …']]],
  chat: { who: 'Owen, a 24-year-old man from Wales. You arrived in Can Tho four days ago to teach at a summer camp, and today you feel ill: you have a headache, a red face and a pain in your stomach. (You walked for five hours without a hat, and you ate four portions of ice cream and a whole durian.) You do not say these reasons until the learner asks good questions. You are friendly, a little dramatic and funny, and you are afraid of doctors. If the learner tells you about a real and serious health problem of their own, be kind and say that they should talk to a doctor or to their family.',
    lesson: 'should and shouldn’t for advice (You should …, You shouldn’t …, I think you should …, Should I …?), If you …, so that, until; and words for health: back, tooth, doctor, headache, cough, sore throat, temperature, medicine, stomach, hurt, chemist, ill, pain, treatment, appointment, and parts of the body.',
    first: 'Hello! I’m Owen, from Wales. I’m sorry, I’m lying on the floor. I feel terrible today. Can you help me? First, what’s your name?',
    hints: ['Where does it hurt?', 'I think you should …', 'You shouldn’t … until …'], words: ['feel ill', 'see a doctor', 'take some medicine', 'a sharp pain'],
    goals: ['the learner’s name', 'the learner asks what is wrong and where it hurts', 'the learner asks what Owen did or ate yesterday', 'advice about food and drink', 'advice about rest, sun and clothes', 'if Owen should see a doctor, and where he can buy medicine', 'a time when the learner was ill, and what helped', 'the learner asks Owen a question about Wales or the summer camp (invite them to ask it)'] },
  react: ['Oh no! Poor you!', 'Does it still hurt?', 'You should be careful.', 'I hope you feel better soon.', 'That’s good advice.'],
  extra: [['What’s the matter?', '/ˌwɒts ðə ˈmætə/', 'A2*', 'You look sad. What’s the matter?'], ['get better', '/ˌɡet ˈbetə/', 'A2*', 'I hope you get better soon.'], ['under the weather', '/ˌʌndə ðə ˈweðə/', 'B1*', 'I’m a bit under the weather today.']],
  model: 'Last month I had a terrible cough and a sore throat. At first I did nothing, because I had a concert on Sunday. By Friday I couldn’t speak, and my little brother was very happy. My mother took my temperature and sent me to the chemist’s. He gave me some medicine, but it was his advice that really helped. I stayed in bed until Sunday morning, and I wrote messages to my family so that my throat could rest. If you have a sore throat, you should drink warm water with honey, and you shouldn’t talk or sing. You should see a doctor if the pain doesn’t stop after a week. Whatever you do, don’t go to a football match! I missed my concert, but nobody was angry. My brother says that I should get a cough every month.'
};
LESSON.sample = ['What’s the matter?', 'I feel ill. What should I do?'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['back', 'head', 'leg', 'tooth'], ['tooth', 'ear', 'foot', 'stomach'], ['doctor', 'chemist', 'fisherman', 'teacher'], ['headache', 'cough', 'pain', 'sore throat'], ['cough', 'headache', 'temperature', 'treatment'], ['temperature', 'appointment', 'medicine', 'stomach'], ['medicine', 'doctor', 'soap', 'tooth'], ['stomach', 'arm', 'back', 'hand'], ['chemist', 'appointment', 'clinic', 'doctor'], ['appointment', 'headache', 'medicine', 'treatment']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ a doctor', 'see', ['do', 'go', 'look', 'see']], ['_ some medicine', 'take', ['do', 'eat', 'make', 'take']], ['_ an appointment', 'make', ['do', 'make', 'put', 'say']], ['_ your temperature', 'take', ['do', 'make', 'see', 'take']], ['a _ pain', 'sharp', ['fast', 'heavy', 'sharp', 'tall']], ['feel _', 'ill', ['cough', 'doctor', 'headache', 'ill']], ['an _ stomach', 'empty', ['angry', 'early', 'empty', 'open']], ['pull out a _', 'tooth', ['back', 'cough', 'headache', 'tooth']], ['lie _ your back', 'on', ['at', 'in', 'on', 'to']], ['go to the _', 'chemist’s', ['chemist’s', 'cough', 'medicine', 'treatment']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“I’ve had this pain for three weeks.” “You should _.”', 'see a doctor', 'doctor'], ['“Is he hot?” “I don’t know. Let’s _.”', 'take his temperature', 'temperature'], ['“Why are you walking like that?” “I _ at football.”', 'hurt my leg', 'hurt'], ['“Can the dentist see me today?” “No, you have to _ first.”', 'make an appointment', 'appointment'], ['“We haven’t got any medicine.” “I’ll _. It’s open until nine.”', 'go to the chemist’s', 'chemist'], ['“I drank three coffees before breakfast.” “On _? That’s a bad idea!”', 'an empty stomach', 'stomach'], ['“Why can’t Dad sing today?” “He’s got _.”', 'a bad cough', 'cough'], ['“You shouted for two hours at the match!” “Yes, and I always _.”', 'get a sore throat', 'sore throat'], ['“Ouch! I’ve got _ in my foot.” “Sorry! I’m standing on it.”', 'a sharp pain', 'pain'], ['“Turn off the music, please. I _.” “Sorry! Do you want some water?”', 'have a headache', 'headache']].map(([q, a, w]) => ({ q, a, o: ['a bad cough', 'a sharp pain', 'an empty stomach', 'get a sore throat', 'go to the chemist’s', 'have a headache', 'hurt my leg', 'make an appointment', 'see a doctor', 'take his temperature'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Listen to the word. What is its last sound: /k/, /f/ or /θ/?', items: [['headache', 0], ['cough', 1], ['tooth', 2], ['stomach', 0], ['mouth', 2], ['laugh', 1], ['back', 0], ['bath', 2], ['half', 1], ['sick', 0]].map(([w, k]) => ({ big: w, audio: 'x-' + w, a: ['/k/', '/f/', '/θ/'][k], o: ['/k/', '/f/', '/θ/'], ipa: 1, hint: 'Listen again. /k/ stops the air. /f/ and /θ/ do not: for /f/ your teeth touch your lip, for /θ/ they touch your tongue.' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['sick', 'sit', 0], ['back', 'bat', 1], ['knife', 'night', 0], ['mouth', 'mouse', 1], ['tooth', 'two', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct words.', items: [['You look tired. You _ to bed.', 'should go', ['should go', 'should to go', 'shouldn’t go']], ['The soup is very hot. You _ it now.', 'shouldn’t eat', ['should eat', 'shouldn’t ate', 'shouldn’t eat']], ['She _ her medicine after meals.', 'should take', ['should take', 'should takes', 'shoulds take']], ['My tooth hurts. What _?', 'should I do', ['do I should', 'I should do', 'should I do']], ['“Should we call Grandma?” “Yes, we _.”', 'should', ['call', 'do', 'should']], ['I _ you should drive. You’re too tired.', 'don’t think', ['don’t think', 'think not', 'not think']], ['You should _ quiet. The baby is asleep.', 'be', ['are', 'be', 'to be']], ['In this school all students _ wear a uniform. It’s a rule.', 'have to', ['have to', 'maybe', 'shouldn’t']], ['He’s got a sore throat. He _ so much.', 'shouldn’t talk', ['should talk', 'shouldn’t talk', 'shouldn’t talks']], ['If your back hurts, you _ that box.', 'shouldn’t carry', ['don’t should carry', 'should carry', 'shouldn’t carry']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it a good idea or a bad idea? After should and shouldn’t, use the verb without to and without -s.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['You should to drink more water.', ['You should drink more water.'], 'No to after should.'], ['He should sees a dentist.', ['He should see a dentist.'], 'Look at the verb after should.'], ['She don’t should go out.', ['She shouldn’t go out.', 'She should not go out.'], 'Should + not = …?'], ['Do I should wait here?', ['Should I wait here?'], 'Which word goes first in the question?'], ['You should careful on the boat.', ['You should be careful on the boat.'], 'Careful is an adjective. Which verb is missing?'], ['Do you think should I call him?', ['Do you think I should call him?'], 'After Do you think, the order is I + should.'], ['They shouldn’t eating so much salt.', ['They shouldn’t eat so much salt.', 'They should not eat so much salt.'], 'Shouldn’t + verb, without -ing.'], ['My father shoulds work less.', ['My father should work less.'], 'Should never changes.'], ['What we should buy at the chemist’s?', ['What should we buy at the chemist’s?'], 'What + should + we …?'], ['If you will feel ill, you should tell me.', ['If you feel ill, you should tell me.'], 'After if, use the present simple.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Read the problem. Write advice with You should or You shouldn’t and the words in brackets. Example: “My eyes hurt.” (look at your phone all day) → You shouldn’t look at your phone all day.', items: [
    ['“I’ve got a headache.” (listen to loud music)', 'You shouldn’t listen to loud music.'], ['“My tooth hurts.” (see a dentist)', 'You should see a dentist.'], ['“I can’t sleep at night.” (drink coffee in the evening)', 'You shouldn’t drink coffee in the evening.'], ['“I always lose my appointment card.” (write the time on your hand)', 'You should write the time on your hand.'], ['“I’ve got a bad cough.” (go to a concert)', 'You shouldn’t go to a concert.'], ['“My hands are dirty.” (wash them before lunch)', 'You should wash them before lunch.'], ['“I hurt my back yesterday.” (carry heavy bags)', 'You shouldn’t carry heavy bags.'], ['“I feel ill on boats.” (look at the river bank)', 'You should look at the river bank.'], ['“My stomach hurts after big meals.” (eat more slowly)', 'You should eat more slowly.'], ['“I’m afraid of the doctor.” (take a friend with you)', 'You should take a friend with you.']].map(([big, ...a]) => ({ big, a: a.concat(a.map(x => x.replace('shouldn’t', 'should not')).filter(x => !a.includes(x))), long: 1, hint: 'Is it a good idea for this problem? You should + verb. Is it a bad idea? You shouldn’t + verb.' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Emma is ill, and everybody has advice. Read the story and complete it. Use should or shouldn’t and the verb in brackets. Example: “You _ at home. (stay)” → should stay', items: [
    ['Emma woke up with a sore throat. “You look terrible,” said Lucy. “You _ to work today.” (go)', ['shouldn’t go', 'should not go'], 'Lucy says that it’s a bad idea.'], ['“You _ some warm water with honey.” (drink)', ['should drink'], 'It’s good for her throat.'], ['Then Emma’s boss phoned. “You _ now,” he said. “I can’t hear you.” (talk)', ['shouldn’t talk', 'should not talk'], 'Her throat hurts, so it’s a bad idea.'], ['“You _ me an email.” (send)', ['should send'], 'This is better than talking.'], ['At ten Daniel came with a very hot chilli soup. “You _ all of it,” he said. “It kills everything.” (eat)', ['should eat'], 'Daniel thinks that his soup is good for her.'], ['“Daniel, a person with a sore throat _ chillies!” said Lucy. (eat)', ['shouldn’t eat', 'should not eat'], 'Lucy doesn’t agree with Daniel.'], ['“OK, OK. What _, then?” asked Daniel. (I / cook)', ['should I cook'], 'What + should + I + verb.'], ['Next, Mrs Hanh came down from her flat. “She _ quiet,” she said, and she sang for an hour. (be)', ['should be'], 'Should + be + adjective.'], ['By lunchtime there were nine people in the room. “I think you _ home,” said Emma softly. (all / go)', ['should all go'], 'All goes after should.'], ['“You’re right. If you want to get better, you _ visitors,” said Daniel, and he sat down. (have)', ['shouldn’t have', 'should not have'], 'Visitors are bad for her today.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A person who helps you when you are ill.', 'doctor', ['appointment', 'doctor', 'fisherman', 'waiter']], ['You take it when you want to get better.', 'medicine', ['headache', 'medicine', 'pain', 'stomach']], ['A person who sells medicine.', 'chemist', ['cashier', 'chemist', 'dentist', 'patient']], ['A time when you will meet a doctor or a dentist.', 'appointment', ['appointment', 'medicine', 'temperature', 'treatment']], ['The part of your body where your food goes.', 'stomach', ['back', 'hand', 'stomach', 'tooth']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['cough', 'headache', 'temperature', 'treatment', 'tooth'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I _ my leg when I fell off my bicycle.', 'hurt'], ['She feels _, so she’s staying in bed.', 'ill'], ['I’ve got a _ in my left arm.', 'pain'], ['He carried the piano, and now his _ hurts.', 'back'], ['A sore _ is terrible for a singer.', 'throat']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + (a[0] == 'throat' ? 'sore-throat' : a[0]) })),
    ...[['… some medicine', 'do', ['buy', 'do', 'need', 'take'], 'medicine'], ['a … pain', 'tall', ['bad', 'sharp', 'tall', 'terrible'], 'pain'], ['… an appointment', 'say', ['change', 'make', 'miss', 'say'], 'appointment'], ['… a doctor', 'look', ['ask', 'call', 'look', 'see'], 'doctor'], ['a … cough', 'wide', ['bad', 'small', 'terrible', 'wide'], 'cough']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Khoi at the chemist’s. Write one word or one number.', items: [['Khoi says that the medicine is for a _.', 'friend'], ['The stomach ache started at _ o’clock.', 'nine', '9'], ['The “friend” ate _ bowls of noodles.', 'eleven', '11'], ['He won a rice _.', 'cooker'], ['He should drink some warm _.', 'water'], ['He should take the medicine _ a day.', 'twice'], ['He works as a _.', 'cook'], ['If the pain doesn’t stop by _, he should see a doctor.', 'Friday']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['The problem started after a competition.', 0], ['The “friend” has got a high temperature.', 1], ['Mrs Ha says that he should eat some soup now.', 1], ['Mrs Ha thinks that three bowls are enough.', 0], ['Khoi was the person in the competition.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
