// The content of Lesson 19. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l19',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['university', '/ˌjuːnɪˈvɜːsəti/', 'A1', 'My brother wants to go to university.', 'trường đại học', 'Anh trai tôi muốn học đại học.', 'n'],
    ['course', '/kɔːs/', 'A1', 'I decided to take a course in cooking.', 'khóa học', 'Tôi đã quyết định tham gia một khóa học nấu ăn.', 'n'],
    ['skill', '/skɪl/', 'A1', 'It’s never too late to learn a new skill.', 'kỹ năng', 'Học một kỹ năng mới thì không bao giờ là quá muộn.', 'n'],
    ['project', '/ˈprɒdʒekt/', 'A1', 'We need to work on a project about rivers.', 'dự án, bài tập lớn', 'Chúng tôi cần làm một dự án về các con sông.', 'n'],
    ['online', '/ˌɒnˈlaɪn/', 'A1', 'I like to study online in my pyjamas.', 'trực tuyến', 'Tôi thích học trực tuyến khi mặc đồ ngủ.', 'adv'],
    ['improve', '/ɪmˈpruːv/', 'A1', 'Singing is a fun way to improve your English.', 'cải thiện', 'Ca hát là một cách vui để cải thiện tiếng Anh của bạn.', 'v'],
    ['education', '/ˌedʒuˈkeɪʃn/', 'A2', 'Every child needs a good education.', 'giáo dục, sự học hành', 'Mọi đứa trẻ đều cần được học hành tốt.', 'n'],
    ['degree', '/dɪˈɡriː/', 'A2', 'She hopes to get a degree in science.', 'bằng đại học', 'Cô ấy hy vọng lấy được bằng đại học ngành khoa học.', 'n'],
    ['lecture', '/ˈlektʃə/', 'A2', 'Dr Ha is going to give a lecture about fish.', 'bài giảng', 'Tiến sĩ Hà sắp giảng một bài về cá.', 'n'],
    ['essay', '/ˈeseɪ/', 'A2', 'I have to write an essay by Friday.', 'bài luận', 'Tôi phải viết một bài luận trước thứ Sáu.', 'n'],
    ['attend', '/əˈtend/', 'A2', 'I attend a class every Monday evening.', 'tham dự', 'Tôi tham dự một lớp học vào mỗi tối thứ Hai.', 'v'],
    ['method', '/ˈmeθəd/', 'A2', 'Drawing pictures is a good method for me.', 'phương pháp', 'Vẽ tranh là một phương pháp tốt đối với tôi.', 'n'],
    ['research', '/rɪˈsɜːtʃ/', 'A2', 'They do research on clean water.', 'nghiên cứu', 'Họ nghiên cứu về nước sạch.', 'n'],
    ['knowledge', '/ˈnɒlɪdʒ/', 'A2', 'Quizzes are good for your general knowledge.', 'kiến thức', 'Các câu đố rất tốt cho kiến thức phổ thông của bạn.', 'n'],
    ['concentrate', '/ˈkɒnsntreɪt/', 'B1', 'Turn off your phone and concentrate on your work.', 'tập trung', 'Hãy tắt điện thoại và tập trung vào công việc của bạn.', 'v']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'university': ['go to university', 'học đại học'],
    'course': ['take a course', 'tham gia một khóa học'],
    'skill': ['learn a new skill', 'học một kỹ năng mới'],
    'project': ['work on a project', 'làm một dự án'],
    'online': ['study online', 'học trực tuyến'],
    'improve': ['improve your English', 'cải thiện tiếng Anh của bạn'],
    'education': ['a good education', 'nền giáo dục tốt'],
    'degree': ['get a degree', 'lấy bằng đại học'],
    'lecture': ['give a lecture', 'giảng bài'],
    'essay': ['write an essay', 'viết một bài luận'],
    'attend': ['attend a class', 'tham dự một lớp học'],
    'method': ['a good method', 'một phương pháp tốt'],
    'research': ['do research', 'làm nghiên cứu'],
    'knowledge': ['general knowledge', 'kiến thức phổ thông'],
    'concentrate': ['concentrate on your work', 'tập trung vào công việc'] },
  // Easier words for studying. They count as words of the lesson too.
  more: [
    ['notes', '/nəʊts/', 'A1', 'She takes notes with a green pen.', 'ghi chú', 'Cô ấy ghi chú bằng bút màu xanh lá.', 'n'],
    ['group', '/ɡruːp/', 'A1', 'Our group meets in a café.', 'nhóm', 'Nhóm chúng tôi gặp nhau ở một quán cà phê.', 'n'],
    ['college', '/ˈkɒlɪdʒ/', 'A1', 'He’s learning to cook at college.', 'trường cao đẳng', 'Anh ấy đang học nấu ăn ở trường cao đẳng.', 'n'],
    ['video', '/ˈvɪdiəʊ/', 'A1', 'This video shows you how to fix a bike.', 'video', 'Video này chỉ cho bạn cách sửa xe đạp.', 'n'],
    ['app', '/æp/', 'A2', 'The app asks me ten questions every day.', 'ứng dụng', 'Ứng dụng này hỏi tôi mười câu mỗi ngày.', 'n'],
    ['quiz', '/kwɪz/', 'A2', 'We finished the lesson with a funny quiz.', 'câu đố, bài đố vui', 'Chúng tôi kết thúc bài học bằng một bài đố vui.', 'n'],
    ['laptop', '/ˈlæptɒp/', 'A2', 'My cat likes sleeping on my laptop.', 'máy tính xách tay', 'Con mèo của tôi thích ngủ trên máy tính xách tay của tôi.', 'n'],
    ['presentation', '/ˌpreznˈteɪʃn/', 'A2', 'I spoke too quickly in my presentation.', 'bài thuyết trình', 'Tôi đã nói quá nhanh trong bài thuyết trình.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { university: 'universit(?:y|ies)', course: 'courses?', skill: 'skills?', project: 'projects?', improve: 'improv(?:e|es|ed|ing)', degree: 'degrees?', lecture: 'lectures?', essay: 'essays?', attend: 'attend(?:s|ed|ing)?', method: 'methods?', concentrate: 'concentrat(?:e|es|ed|ing)' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Lecture room', 'She’s speaking slowly and clearly.'], ['t2', 'Library', 'They’re reading quietly.'], ['t3', 'Science room', 'He’s working carefully.'], ['t4', 'Computer room', 'She’s typing fast.'], ['t5', 'Music room', 'He’s singing badly.'], ['t6', 'Café', 'They’re laughing loudly.'], ['t7', 'Garden', 'She’s painting well.'], ['t8', 'Gate', 'He’s arriving late.']],
  pairs: [['educate', 'education'], ['photograph', 'photography'], ['concentrate', 'concentration'], ['Japan', 'Japanese'], ['quite', 'quiet']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/ɜː/', w: 'university', pose: 'uh', air: 'mouth', voice: 1, how: ['Put your tongue in the middle of your mouth. It touches nothing.', 'Make the sound long, because this part is strong.', 'Say uniVERsity. In British English there is no r sound here.'] },
    { s: '/eɪ/', w: 'education', pose: 'eh', then: 'ee', air: 'mouth', voice: 1, how: ['Start with /e/, as in ten.', 'Move up to /ɪ/. This sound has two parts.', 'Say eduCAtion. The part before -tion is always strong.'] },
    { s: '/uː/', w: 'improvement', pose: 'oo', air: 'mouth', voice: 1, how: ['Make your lips small and round.', 'The back of your tongue is high. Make the sound long.', 'Say imPROVEment. The other two parts are short.'] },
    { s: '/ɒ/', w: 'concentrate', pose: 'low', air: 'mouth', voice: 1, how: ['Open your mouth. Your lips are a little round.', 'Your tongue is low and at the back. The sound is short but strong.', 'Say CONcentrate. The strong part comes first.'] },
    { s: '/ə/', w: 'lecture', pose: 'uh', air: 'mouth', voice: 1, how: ['Relax your mouth, your tongue and your lips.', 'Make a very short, quiet sound.', 'Say LECture. In a long word only one part is strong, and the other parts often have this sound.'] }],
  aloud: ['I want to go to university.', 'I enjoy studying with my friends.', 'She speaks English very well.', 'He decided to take a course.', 'Please read the essay carefully.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Verbs with to and -ing, and adverbs', lead: 'When you put two verbs together, the first verb decides the form of the second. After <b>want</b> and <b>decide</b>, use <b>to</b> + verb. After <b>enjoy</b> and <b>finish</b>, use the verb with <b>-ing</b>. Then use an adverb, such as <b>slowly</b> or <b>well</b>, to say <b>how</b> you do something.',
    // [form, when, example, clip]
    own: [['want, need, hope, plan, decide, learn + to + verb', 'often about the future', 'I {want to study} science.', 8], ['would like + to + verb', 'a polite way to say want', 'I’d {like to improve} my English.', 9], ['enjoy, finish, stop, keep, don’t mind + -ing', 'often about something that you do or did', 'She {enjoys studying} online.', 10], ['like, love, hate, start + -ing or to', 'both are correct', 'He {loves reading}. / He {loves to read}.', 11], ['want, ask, tell + person + to + verb', 'the other person does the action', 'My mum {wants me to get} a degree.', 12], ['learn, show … + how to + verb', 'a skill', 'He showed me {how to swim}.', 13]],
    names: [['adjective + -ly', 'how you do something', 'She’s a {slow} reader. She reads {slowly}.', 14], ['-y → -ily', 'change y to i', 'The test was {easy}. I passed it {easily}.', 15], ['good → well', 'a special form', 'He’s a {good} singer. He sings {well}.', 20], ['hard, fast, early, late', 'no change, no -ly', 'She’s a {hard} worker. She works {hard}.', 21], ['verb + object + adverb', 'the adverb goes after the object', 'He wrote [the essay] {carefully}.', 22], ['be, look, feel + adjective', 'no adverb after these verbs', 'You look {tired}. The library is {quiet}.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + verb + {to + verb} or {-ing}', 'We {decided to take} a course.', 'g-5'],
      ['Negative (–)', 'subject + don’t + verb + {to + verb} or {-ing}', 'I {don’t enjoy writing} essays.', 'g-7'],
      ['Question (?)', 'Do + subject + verb + {to + verb} or {-ing}?', 'Do you {want to study} with me?', 'g-6'],
      ['How?', 'subject + verb + object + {adverb}', 'She [explained the method] {clearly}.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Talk about plans', 'linh', 'I {hope to go} to university next year.', 'g-1', 'Use hope, plan, want or decide + to.'],
      ['Say what you like doing', 'daniel', 'I {enjoy learning} songs in Vietnamese.', 'g-2', 'After enjoy, always use -ing.'],
      ['Ask politely', 'trang', 'I’d {like to ask} a question, please.', 'g-3', 'I’d like = I would like.'],
      ['Say what other people want', 'minho', 'Our teacher {wants us to speak} more.', 'g-4', 'Use me, him, her, us or them, not I or we.'],
      ['Say how', 'emma', 'You’re driving too {fast}. Please drive {carefully}.', 'g-17', 'How do you drive? Fast. Carefully.'],
      ['Give advice', 'nam', '{Stop reading} and {try to say} it aloud.', 'g-18', 'Stop + -ing, but try + to.']],
    notes: [
      ['Like or would like', 'I <b>like studying</b> here (it is true now) · I<b>’d like to study</b> here (I want it in the future)'],
      ['Stop', 'I <b>stopped eating</b> = I ate, and then I didn’t. · I <b>stopped to eat</b> = I stopped because I wanted to eat.'],
      ['Hard and hardly', 'She works <b>hard</b> = she works a lot. Do not say hardly: it means “almost not”.']],
    // [wrong, right, why]
    careful: [
      ['I want study English.', 'I want to study English.', 'Want + to + verb.'],
      ['I enjoy to read.', 'I enjoy reading.', 'Enjoy + -ing.'],
      ['She wants that I help her.', 'She wants me to help her.', 'Want + person + to + verb.'],
      ['He speaks English good.', 'He speaks English well.', 'How does he speak? You need an adverb.'],
      ['She speaks very well English.', 'She speaks English very well.', 'The adverb goes after the object.'],
      ['I studied very hardly.', 'I studied very hard.', 'Hard does not change.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    to: ['want, decide, hope … + to', 'I <b>want to</b> learn. She <b>decided to</b> stay.'],
    ing: ['enjoy, finish, stop … + -ing', 'I <b>enjoy cooking</b>. He <b>finished eating</b>.'],
    would: ['like and would like', 'I <b>like swimming</b>. · I<b>’d like to swim</b> now.'],
    them: ['want + person + to', 'He wants <b>me to help</b> him.'],
    ly: ['adjective or adverb?', 'She’s <b>quiet</b>. She speaks <b>quietly</b>.'],
    odd: ['well, hard, fast, late', 'He cooks <b>well</b> and works <b>hard</b>.'] },
  items: [
    { t: 'pick', q: 'I want _ a new skill.', o: ['to learn', 'learning', 'learn'], a: 'to learn', p: 'to' },
    { t: 'pick', q: 'We decided _ the bus.', o: ['taking', 'take', 'to take'], a: 'to take', p: 'to' },
    { t: 'pick', q: 'She hopes _ a degree next year.', o: ['getting', 'to get', 'gets'], a: 'to get', p: 'to' },
    { t: 'pick', q: 'My brother enjoys _ online.', o: ['to study', 'study', 'studying'], a: 'studying', p: 'ing' },
    { t: 'pick', q: 'Have dinner when you finish _ your essay.', o: ['writing', 'to write', 'write'], a: 'writing', p: 'ing' },
    { t: 'pick', q: 'Stop _! The baby is sleeping.', o: ['to sing', 'singing', 'sing'], a: 'singing', p: 'ing' },
    { t: 'pick', q: 'I’d like _ a question.', o: ['asking', 'ask', 'to ask'], a: 'to ask', p: 'would' },
    { t: 'pick', q: 'Would you like _ with us tonight?', o: ['to eat', 'eating', 'eat'], a: 'to eat', p: 'would' },
    { t: 'pick', q: 'My parents want _ a doctor.', o: ['that I am', 'me to be', 'I to be'], a: 'me to be', p: 'them' },
    { t: 'pick', q: 'The teacher told _ quiet.', o: ['us to be', 'we to be', 'us being'], a: 'us to be', p: 'them' },
    { t: 'pick', q: 'Please speak _. I’m writing it down.', o: ['slow', 'slowness', 'slowly'], a: 'slowly', p: 'ly' },
    { t: 'pick', q: 'This library is very _.', o: ['quietly', 'quiet', 'quieter'], a: 'quiet', p: 'ly' },
    { t: 'pick', q: 'He answered all the questions _.', o: ['easily', 'easy', 'easyly'], a: 'easily', p: 'ly' },
    { t: 'pick', q: 'Linh sings very _.', o: ['good', 'well', 'goodly'], a: 'well', p: 'odd' },
    { t: 'pick', q: 'I studied _ for the exam.', o: ['hardly', 'harder than', 'hard'], a: 'hard', p: 'odd' },
    { t: 'judge', q: 'I need finish my project.', fix: 'I need to finish my project.', p: 'to' },
    { t: 'judge', q: 'They’re planning to study in Hue.', p: 'to' },
    { t: 'judge', q: 'I don’t mind waiting.', p: 'ing' },
    { t: 'judge', q: 'He enjoys to help his classmates.', fix: 'He enjoys helping his classmates.', p: 'ing' },
    { t: 'judge', q: 'I’d like going home now.', fix: 'I’d like to go home now.', p: 'would' },
    { t: 'judge', q: 'Do you like studying at night?', p: 'would' },
    { t: 'judge', q: 'She wants that we come early.', fix: 'She wants us to come early.', p: 'them' },
    { t: 'judge', q: 'Dad asked me to turn off the light.', p: 'them' },
    { t: 'judge', q: 'She closed the door quiet.', fix: 'She closed the door quietly.', p: 'ly' },
    { t: 'judge', q: 'You speak English very good.', fix: 'You speak English very well.', p: 'odd' },
    { t: 'judge', q: 'The bus is going too fast.', p: 'odd' },
    { t: 'order', a: 'I|want|to|improve|my|English|.', p: 'to' },
    { t: 'order', a: 'She|enjoys|working|on|projects|.', p: 'ing' },
    { t: 'order', a: 'I’d|like|to|take|this|course|.', p: 'would' },
    { t: 'order', a: 'He|asked|me|to|wait|.', p: 'them' },
    { t: 'order', a: 'She|read|the|essay|carefully|.', p: 'ly' },
    { t: 'order', a: 'My|sister|speaks|Korean|well|.', p: 'odd' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['I', 'aɪ:AY|AA'], ['want', 'ˈw:W ɒ:AA|AO|AH|OW n:N t:T|D?'], ['to', 't:T|D ə:AH|UW|IH|UH'], ['go', 'ˈɡ:G|K əʊ:OW|AO|AH'], ['to', 't:T|D ə:AH|UW|IH|UH|ER'], ['university.', 'j:Y|IY uː:UW|UH|IH|IY n:N ɪ:IH|AH|IY? ˈv:V|F ɜː:ER|AH|AA s:S|Z ə:AH|IH|IY|EH? t:T|D|CH i:IY|IH']],
    [['I', 'aɪ:AY|AA'], ['enjoy', 'ɪ:IH|EH|IY|AH n:N ˈdʒ:JH|CH|ZH ɔɪ:OY|AO|AY'], ['studying', 'ˈs:S t:T|D ʌ:AH|AA d:D|T i:IY|IH ɪ:IH|IY? ŋ:NG|N'], ['with', 'w:W ɪ:IH|IY|AH ð:DH|TH|D?'], ['my', 'm:M aɪ:AY|AA'], ['friends.', 'ˈf:F r:R e:EH|AE|IH n:N d:D|T? z:Z|S']],
    [['She', 'ʃ:SH|S|CH iː:IY|IH'], ['speaks', 'ˈs:S p:P|B iː:IY|IH k:K|G? s:S|Z'], ['English', 'ˈɪ:IH|IY ŋ:NG|N ɡ:G|K? l:L ɪ:IH|IY|AH ʃ:SH|S|CH'], ['very', 'ˈv:V|W e:EH|AE r:R i:IY|IH'], ['well.', 'ˈw:W e:EH|AE|AH l:L|OW?']],
    [['He', 'h:HH iː:IY|IH'], ['decided', 'd:D|T ɪ:IH|IY|AH ˈs:S aɪ:AY|AA d:D|T ɪ:IH|AH|IY|EH d:D|T?'], ['to', 't:T|D ə:AH|UW|IH|UH'], ['take', 'ˈt:T|D eɪ:EY|EH k:K|G?'], ['a', 'ə:AH|EH|EY|IH?'], ['course.', 'ˈk:K ɔː:AO|OW|AA s:S|Z']],
    [['Please', 'ˈp:P|B l:L iː:IY|IH z:Z|S'], ['read', 'ˈr:R iː:IY|IH d:D|T?'], ['the', 'ð:DH|D|TH? iː:IY|AH|IH'], ['essay', 'ˈe:EH|AE s:S eɪ:EY|EH|IY'], ['carefully.', 'ˈk:K eə:EH|EY|AE|ER f:F ə:AH|UH|ER|IH? l:L i:IY|IH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['surprise', '/səˈpraɪz/', 'do something that a person does not expect'], ['repeat', '/rɪˈpiːt/', 'say something again'], ['rabbit', '/ˈræbɪt/', 'a small animal with long ears'], ['carrot', '/ˈkærət/', 'a long orange vegetable']],
    dialogue: [['Olivia', 'You look happy, Jack. What are you doing?'], ['Jack', 'I’m taking an online course. It’s called “Speak Vietnamese in seven days”. I want to surprise our neighbours.'], ['Olivia', 'Seven days? Nobody can learn a language in a week!'], ['Jack', 'I know, but I’m working hard. I listen carefully and repeat every sentence ten times. I even practise in the shower.'], ['Olivia', 'So that was you! I thought that somebody was ill.'], ['Jack', 'Very funny. Anyway, yesterday I finished studying lesson five, so I decided to go to the market.'], ['Olivia', 'Did you speak to anybody?'], ['Jack', 'Yes, to the woman who sells vegetables. I said my best sentence perfectly. She stopped working and looked at me.'], ['Olivia', 'Was she angry?'], ['Jack', 'No, she laughed so loudly that everybody came to look. Then she asked me to say it again. In the end twenty people were listening, and a man gave me a carrot.'], ['Olivia', 'A carrot? What did you say to them?'], ['Jack', '“Good morning. I’m Jack, and I’d like to buy some vegetables.” That’s what I wanted to say.'], ['Olivia', 'Show me the course, please. Jack, who is it for?'], ['Jack', 'Beginners, I think. There are a lot of songs, and the teacher wears very long ears.'], ['Olivia', 'It’s for four-year-old children! You said, “Good morning. I’m a little rabbit, and I’m very hungry!”'], ['Jack', 'Oh. That explains the carrot. But my pronunciation was excellent!']],
  times: [[0.05,0.18,0.4,0.78,1.25,1.4,1.5,1.65,2.05],[0.05,0.25,0.6,0.75,1.25,2.08,2.28,2.62,3.0,3.82,4.03,4.38,5.25,5.38,5.52,5.62,6.25,6.45,6.87],[0.05,0.4,1.1,1.52,1.7,1.88,1.95,2.38,2.45,2.58,2.87],[0.05,0.22,0.7,0.85,1.05,1.52,2.5,2.62,2.98,3.55,3.68,4.18,4.53,5.08,5.35,6.35,6.45,6.75,7.25,7.34,7.52,7.89],[0.05,0.2,0.42,0.65,1.0,1.18,1.4,1.62,2.08,2.33,2.63],[0.05,0.48,1.42,2.1,2.68,2.85,3.2,3.7,4.1,4.88,5.03,5.15,5.7,5.8,6.02,6.1,6.22,6.64],[0.05,0.18,0.3,0.62,0.78,1.33],[0.05,0.6,0.7,0.82,1.15,1.4,1.8,2.95,3.1,3.35,3.58,4.0,4.55,5.65,5.78,6.15,6.65,6.78,7.0,7.1,7.24],[0.05,0.22,0.45,0.89],[0.05,0.52,0.65,1.05,1.35,1.88,2.02,2.55,2.85,2.98,3.72,3.95,4.12,4.42,4.55,4.72,4.97,5.1,6.08,6.19,6.35,6.78,7.15,7.52,7.65,8.48,8.57,8.7,9.1,9.35,9.48,9.6,9.98],[0.05,0.18,0.8,1.0,1.15,1.3,1.55,1.68,1.88],[0.05,0.28,0.95,1.23,1.98,2.1,2.28,2.5,2.62,2.95,3.2,4.28,4.55,4.7,4.85,5.18,5.35,5.65],[0.05,0.2,0.32,0.42,0.85,1.48,1.88,2.05,2.2,2.38,2.6],[0.03,0.66,0.83,1.53,1.71,1.86,1.93,2.11,2.33,2.96,3.06,3.21,3.68,4.03,4.38,4.78,5.11],[0.05,0.22,0.4,1.18,1.92,2.1,2.5,2.72,3.32,3.48,3.52,3.82,4.25,4.38,4.58,4.85,5.29],[0.05,0.62,0.82,1.5,1.65,2.48,2.6,2.8,3.72,3.98,4.44]],
  items: [
    { q: 'What does Olivia think about the name of the course?', o: ['It is too long.', 'It is a good name for children.', 'It promises something impossible.', 'It has a mistake in it.'], a: 2, why: '“Nobody can learn a language in a week!”' },
    { q: 'What did Olivia think when she heard Jack in the shower?', o: ['Somebody was not well.', 'Somebody was singing beautifully.', 'The neighbours were angry.', 'The shower was broken.'], a: 0, why: '“So that was you! I thought that somebody was ill.”' },
    { q: 'What did the woman at the market do first?', o: ['She called her friends.', 'She gave Jack some vegetables.', 'She answered in English.', 'She stopped her work.'], a: 3, why: '“She stopped working and looked at me.”' },
    { q: 'Why did the man give Jack a carrot?', o: ['Jack paid for it.', 'Jack said that he was a hungry rabbit.', 'Jack asked for vegetables.', 'The man wanted to learn English.'], a: 1, why: 'Jack said, “I’m a little rabbit, and I’m very hungry!”' },
    { q: 'How does Jack feel at the end of the conversation?', o: ['Angry with the teacher', 'Too tired to study', 'Proud of how he spoke', 'Frightened of the market'], a: 2, why: '“But my pronunciation was excellent!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.6,0.8,0.88,1.1,1.45,1.78,2.22,2.3,2.42,2.82],[0.05,0.25,0.52,0.72,1.65,1.78,1.92,2.02,2.33,2.75,3.48,3.88,4.0,4.62,4.78,4.92,5.22,5.55,5.88,5.98,6.1,6.52,6.68,6.88,7.0,7.09,7.28,7.58],[0.05,0.32,0.82,0.98,1.1,1.42],[0.05,0.22,0.52,1.42,1.58,1.88,2.02,2.4,2.82,3.62,3.75,4.08,4.38,4.53,5.05,5.2,5.5,5.7,5.82,5.95,6.49],[0.05,0.18,0.4,0.62,0.84],[0.05,1.23,1.38,1.82,2.3,2.52,3.32,3.45,3.6,4.1,4.4,4.53,4.68,4.97,5.5,5.88],[0.05,0.2,0.32,0.42,0.57,0.7,1.13],[0.05,0.52,0.8,0.92,1.38,1.48,1.65,2.12,2.5,2.65,2.88],[0.05,0.18,0.32,0.45,0.6,0.97],[0.05,0.18,0.38,0.88,1.0,1.15,1.42,1.52,2.7,2.95,3.05,3.58,3.82,4.0,4.15,4.7,4.85,5.25,5.38,5.78],[0.05,0.32,0.72,0.88,0.98,1.1,1.42,2.55,2.65,2.9,3.02,3.45,3.58,3.65,3.78,4.25,4.35,4.45,4.72,4.85,5.18,5.32,5.4,5.52,5.95],[0.05,0.7,0.85,1.05,1.38,1.58,2.22,3.2,3.65,3.9,4.0,4.4,4.6,5.22,5.32,5.42,5.62,6.12,6.48,6.97]],
  dialogue: [['Trang', 'Daniel, why are there yellow notes everywhere in your kitchen?'], ['Daniel', 'It’s my new method. I want to learn twenty Vietnamese words a week, so I write each word on a note and put it on the thing.'], ['Trang', 'That’s clever! Does it work?'], ['Daniel', 'I think so. I learned the first words quickly, and last night I decided to use them in a restaurant.'], ['Trang', 'And how was it?'], ['Daniel', 'Strange. I spoke slowly and clearly, but the waiter asked me to say everything again.'], ['Trang', 'What did you want to order?'], ['Daniel', 'Chicken soup for me, and an orange juice for Emma.'], ['Trang', 'And what did you say?'], ['Daniel', 'I don’t know, but he brought the manager. Then the manager brought us a chair and opened a window.'], ['Trang', 'Oh, Daniel! Look at your notes carefully. The word for window is on the chicken, and the word for chair is on the juice!'], ['Daniel', 'What? But I checked them all! Wait. Min-ho cleaned the kitchen on Monday, and he was laughing very loudly.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['When and where do you study best?', ['I study best in …, because …', 'I can’t concentrate when …']],
    ['How do you learn new words?', ['I learn them by …', 'Instead of …, I …']],
    ['What do you enjoy learning? What don’t you enjoy?', ['I really enjoy …', 'I don’t mind …, but I hate …']],
    ['Do you prefer studying alone or in a group? Why?', ['I prefer …, because …', 'When I study alone, I …']],
    ['What new skill would you like to learn?', ['I’d like to learn how to …', 'I hope to … one day.']],
    ['Tell me about something that you learned as a child. Who taught you?', ['… taught me to …', 'At first I did it badly, but …']],
    ['Is it better to study online or in a classroom?', ['Online lessons are …, but …', 'In a classroom you can …']],
    ['What do your parents or friends want you to do in the future?', ['My … wants me to …', 'They’d like me to …, but I …']],
    ['What do you do well? What do you do badly?', ['I … quite well.', 'I … very badly, but I …']],
    ['Does everybody need to go to university? Why?', ['I don’t think so. You can also learn by …', 'Yes, because a degree …']]],
  chat: { who: 'Sanjay, a 33-year-old teacher from London. You are making a new app for students who want to learn English, and you need ideas from a real student in Vietnam. You are friendly, curious and a little funny. You make jokes about your first app: it shouted the answers so loudly that people threw their phones away.',
    lesson: 'verbs with to (want, need, hope, decide, plan, would like), verbs with -ing (enjoy, finish, stop, don’t mind), want somebody to do something, adverbs such as quickly, carefully, well and hard; by + -ing, instead of + -ing; and words for learning: university, course, skill, improve, online, project, degree, lecture, knowledge, essay, education, method, research, attend, concentrate.',
    first: 'Hi! I’m Sanjay. I’m making a new app for English students, and I don’t want to do it badly again. Can you help me? First, how do you learn new words?',
    hints: ['I learn words by …', 'I enjoy …', 'I’d like to …'], words: ['study online', 'a good method', 'concentrate on my work', 'improve my English'],
    goals: ['how the learner learns new words', 'when and where the learner studies best', 'what the learner enjoys and doesn’t enjoy doing in English lessons', 'what makes it difficult to concentrate', 'which skill the learner would like to improve, and why', 'if the learner prefers studying online or in a classroom', 'one thing that the app must do, and one thing that it mustn’t do', 'the learner asks Sanjay a question about his app or his own studies (invite them to ask it)'] },
  react: ['Really? Does that work well?', 'I’d like to try that!', 'How did you learn to do it?', 'I do that very badly!', 'What do you enjoy most?'],
  extra: [['by heart', '/baɪ ˈhɑːt/', 'B1*', 'I know this song by heart.'], ['pay attention to', '/ˌpeɪ əˈtenʃn tə/', 'B1*', 'Pay attention to the last sounds.'], ['give up', '/ˌɡɪv ˈʌp/', 'B1*', 'Don’t give up! You’re improving.']],
  model: 'I learn best when I’m moving. I can’t concentrate at a desk, so I learn new words by walking around the kitchen and saying them loudly. My mother always closes the door. Instead of writing long lists, I draw small, funny pictures. For example, “lecture” is a sleeping cat in my notebook. That way, I remember words easily. I also enjoy studying with Daniel. Every Sunday he asks me to explain the grammar. It’s hard, but it shows me what I don’t know. I stopped studying late at night, because I always forgot everything by the morning. This year I’d like to speak more quickly and write better essays. What helps me most is laughing. When I laugh at a mistake, I never make it again!'
};
LESSON.sample = ['What would you like to learn?', 'I’d like to learn how to swim well.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const VSET = ['The first part, as in FAmily', 'The second part, as in toMOrrow', 'The third part, as in afterNOON'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['university', 'essay', 'method', 'skill'], ['project', 'degree', 'lecture', 'online'], ['degree', 'course', 'essay', 'research'], ['lecture', 'attend', 'method', 'project'], ['essay', 'knowledge', 'lecture', 'skill'], ['research', 'degree', 'improve', 'course'], ['online', 'essay', 'project', 'university'], ['concentrate', 'attend', 'improve', 'degree'], ['improve', 'concentrate', 'research', 'online'], ['skill', 'degree', 'education', 'lecture']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ an essay', 'write', ['do', 'make', 'speak', 'write']], ['_ research', 'do', ['do', 'go', 'learn', 'make']], ['_ a degree', 'get', ['do', 'get', 'learn', 'pass']], ['_ a lecture', 'give', ['give', 'make', 'say', 'tell']], ['work _ a project', 'on', ['at', 'in', 'on', 'to']], ['concentrate _ your work', 'on', ['at', 'for', 'in', 'on']], ['_ to university', 'go', ['attend', 'go', 'study', 'take']], ['learn a new _', 'skill', ['degree', 'knowledge', 'project', 'skill']], ['_ a course', 'take', ['go', 'learn', 'make', 'take']], ['_ knowledge', 'general', ['big', 'general', 'main', 'usual']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Can I use your laptop? I have to _ by Friday.”', 'write an essay', 'essay'], ['“Your son is eighteen! What are his plans?” “He wants to _.”', 'go to university', 'university'], ['“Why are you in the river with bottles?” “We _ on clean water.”', 'do research', 'research'], ['“I never go to a classroom.” “Me too. I _.”', 'study online', 'online'], ['“It’s so noisy! I can’t _.”', 'concentrate on my work', 'concentrate'], ['“What’s the capital of Australia?” “You need to improve your _!”', 'general knowledge', 'knowledge'], ['“How do you remember so many words?” “I sing them. It’s _.”', 'a good method', 'method'], ['“Is Mum at home on Monday evenings?” “No, she has to _.”', 'attend a class', 'attend'], ['“Grandpa is learning to swim!” “It’s never too late to _.”', 'learn a new skill', 'skill'], ['“Why is the room full?” “A famous writer is going to _.”', 'give a lecture', 'lecture']].map(([q, a, w]) => ({ q, a, o: ['a good method', 'attend a class', 'concentrate on my work', 'do research', 'general knowledge', 'give a lecture', 'go to university', 'learn a new skill', 'study online', 'write an essay'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'These words are long. Which part is strong? Say the word, then choose. After your answer you hear the word.', items: [['concentrate', 0], ['improvement', 1], ['education', 2], ['example', 1], ['presentation', 2], ['difficult', 0], ['university', 2], ['remember', 1], ['quietly', 0], ['conversation', 2]].map(([w, k]) => ({ big: w, o: VSET, a: VSET[k], after: 'x-' + w, hint: 'Say the word slowly and count the parts on your fingers. In words with -tion, the strong part is just before -tion.' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['educate', 'education', 1], ['photograph', 'photography', 1], ['concentrate', 'concentration', 0], ['Japan', 'Japanese', 1], ['quite', 'quiet', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct words.', items: [['My sister wants _ a pilot.', 'to be', ['be', 'being', 'to be']], ['We finished _ our project at midnight.', 'writing', ['to write', 'write', 'writing']], ['I’d like _ this book, please.', 'to buy', ['buy', 'buying', 'to buy']], ['Dad doesn’t mind _ the dishes.', 'washing', ['to wash', 'wash', 'washing']], ['The teacher asked _ our phones away.', 'us to put', ['us putting', 'us to put', 'we put']], ['She plays the guitar _.', 'beautifully', ['beautiful', 'beautifully', 'very beautiful']], ['The students were very _ in the exam.', 'quiet', ['quiet', 'quietly', 'quietness']], ['Our neighbour cooks very _.', 'well', ['good', 'nice', 'well']], ['You must study _ to get a degree.', 'hard', ['difficult', 'hard', 'hardly']], ['I’m learning how _ Korean food.', 'to cook', ['cook', 'cooking', 'to cook']]].map(([q, a, o]) => ({ q, a, o, hint: 'Look at the verb before the gap: to + verb, or -ing? If the word says how, you need an adverb.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['I want learn French.', ['I want to learn French.'], 'One small word is missing after want.'], ['She enjoys to study at night.', ['She enjoys studying at night.'], 'Enjoy + which form?'], ['He speaks English very good.', ['He speaks English very well.'], 'How does he speak?'], ['We decided going by bus.', ['We decided to go by bus.'], 'Decide + which form?'], ['My mum wants that I study science.', ['My mum wants me to study science.'], 'Want + person + to + verb.'], ['Please drive slow.', ['Please drive slowly.'], 'You need an adverb.'], ['I finished to read the book.', ['I finished reading the book.'], 'Finish + which form?'], ['She plays very well the piano.', ['She plays the piano very well.'], 'The adverb goes after the object.'], ['He studied hardly for the test.', ['He studied hard for the test.'], 'The adverb of hard is special.'], ['I’d like improve my writing.', ['I’d like to improve my writing.', 'I would like to improve my writing.'], 'I’d like + which form?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Say it in another way. Write a sentence with the verb and an adverb. Start with the same person. Example: “Lan is a quiet speaker.” → Lan speaks quietly.', items: [
    ['Khoi is a careful driver.', 'Khoi drives carefully.'], ['Linh is a good singer.', 'Linh sings well.'], ['My cat is a quick eater.', 'My cat eats quickly.'], ['Emma is a clear speaker.', 'Emma speaks clearly.'], ['Daniel is a bad dancer.', 'Daniel dances badly.'], ['My parents are hard workers.', 'My parents work hard.'], ['Trang is a fast swimmer.', 'Trang swims fast.'], ['Grandma is a slow reader.', 'Grandma reads slowly.'], ['The boys are noisy players.', 'The boys play noisily.'], ['Min-ho is a happy cook.', 'Min-ho cooks happily.']].map(([big, ...a]) => ({ big, a, long: 1, hint: 'Find the verb: driver → drive. Then find the adverb. After he, she and it, the verb needs -s.' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Read the story and complete it. Use to + verb, the verb with -ing, or an adverb. The word is in brackets. Example: “She hopes _ a course. (take)” → to take', items: [
    ['Daniel wanted _ a motorbike, so he asked Khoi for help. (ride)', ['to ride'], 'Want + to + verb.'], ['“No problem,” said Khoi. “I enjoy _ people.” (teach)', ['teaching'], 'Enjoy + -ing.'], ['They decided _ in an empty car park near the market. (practise)', ['to practise', 'to practice'], 'Decide + to + verb.'], ['“First, listen to me _,” said Khoi. (careful)', ['carefully'], 'How must he listen?'], ['Daniel drove so _ that an old man with a duck walked past him. (slow)', ['slowly'], 'How did he drive?'],
    ['“I’d like _ a little faster,” said Daniel. (go)', ['to go'], 'I’d like + to + verb.'], ['For two minutes he drove really _. (good)', ['well'], 'The adverb of good is special.'], ['Then he saw the duck again, and he forgot _. (stop)', ['to stop'], 'Forget + to + verb.'], ['He landed in a big basket of mangoes. They were soft, so he didn’t mind _ there for a while. (sit)', ['sitting'], 'Mind + -ing.'], ['“You learn very _,” said Khoi. “Now you also know where to buy mangoes.” (fast)', ['fast'], 'This adverb does not change.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A way of doing something.', 'method', ['degree', 'method', 'project', 'skill']], ['Something that you can do well because you practise it.', 'skill', ['essay', 'lecture', 'skill', 'university']], ['To go to a class, a meeting or a school.', 'attend', ['attend', 'concentrate', 'improve', 'research']], ['To think only about one thing.', 'concentrate', ['attend', 'concentrate', 'improve', 'online']], ['All the things that you know.', 'knowledge', ['course', 'essay', 'knowledge', 'method']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['university', 'research', 'lecture', 'education', 'essay'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I want to take a _ in cooking.', 'course'], ['She studied for four years to get a _.', 'degree'], ['I read every day to _ my English.', 'improve'], ['Our group is working on a _ about rice.', 'project'], ['We study _, so I can stay at home.', 'online']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… a course', 'go', ['finish', 'go', 'start', 'take'], 'course'], ['a … degree', 'fast', ['fast', 'history', 'science', 'university'], 'degree'], ['… an essay', 'attend', ['attend', 'finish', 'read', 'write'], 'essay'], ['improve your …', 'homework', ['homework', 'knowledge', 'skills', 'writing'], 'improve'], ['… a lecture', 'learn', ['attend', 'give', 'learn', 'listen to'], 'lecture']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Trang and Daniel. Write one word or one number.', items: [['The notes in the kitchen are _.', 'yellow'], ['Daniel wants to learn _ words a week.', 'twenty', '20'], ['Last night he used the words in a _.', 'restaurant'], ['He spoke slowly and _.', 'clearly'], ['Daniel wanted to order chicken _.', 'soup'], ['The manager brought a _ and opened a window.', 'chair'], ['The word for chair is on the _.', 'juice'], ['Min-ho cleaned the kitchen on _.', 'Monday']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Daniel writes the new words in a book.', 1], ['Emma was with Daniel in the restaurant.', 0], ['The waiter understood Daniel at once.', 1], ['Some of the notes are in the wrong place.', 0], ['Daniel thinks that Min-ho moved the notes.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
