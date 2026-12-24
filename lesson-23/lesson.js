// The content of Lesson 23. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l23',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['exercise', '/ˈeksəsaɪz/', 'A1', 'My doctor says that I should do some exercise.', 'sự tập thể dục', 'Bác sĩ nói tôi nên tập thể dục.', 'n'],
    ['gym', '/dʒɪm/', 'A1', 'Dad goes to the gym, but only for the hot shower.', 'phòng tập thể dục', 'Bố đi phòng tập, nhưng chỉ để tắm nước nóng.', 'n'],
    ['match', '/mætʃ/', 'A1', 'We watched a match in the rain for two hours.', 'trận đấu', 'Chúng tôi đã xem một trận đấu dưới mưa suốt hai tiếng.', 'n'],
    ['win', '/wɪn/', 'A1', 'My sister wants to win a medal, or maybe two.', 'thắng, giành được', 'Em gái tôi muốn giành một huy chương, hoặc có thể là hai.', 'v'],
    ['football', '/ˈfʊtbɔːl/', 'A1', 'My grandmother plays football with my sons.', 'bóng đá', 'Bà tôi chơi bóng đá với các con trai tôi.', 'n'],
    ['player', '/ˈpleɪə/', 'A1', 'The best player in our team is nine years old.', 'cầu thủ, người chơi', 'Cầu thủ giỏi nhất trong đội chúng tôi mới chín tuổi.', 'n'],
    ['run', '/rʌn/', 'A1', 'I went for a run, and a goose ran after me.', 'cuộc chạy bộ', 'Tôi đi chạy bộ, và một con ngỗng đuổi theo tôi.', 'n'],
    ['race', '/reɪs/', 'A2', 'I took part in a race and came last.', 'cuộc đua', 'Tôi đã tham gia một cuộc đua và về cuối cùng.', 'n'],
    ['fit', '/fɪt/', 'A2*', 'He keeps fit by carrying his twins upstairs.', 'khỏe, cân đối', 'Anh ấy giữ dáng bằng cách bế cặp sinh đôi lên lầu.', 'adj'],
    ['training', '/ˈtreɪnɪŋ/', 'A2', 'I missed training because I fell asleep on the bus.', 'buổi tập luyện', 'Tôi bỏ lỡ buổi tập vì ngủ quên trên xe buýt.', 'n'],
    ['coach', '/kəʊtʃ/', 'A2', 'He’s a swimming coach, but he’s afraid of fish.', 'huấn luyện viên', 'Anh ấy là huấn luyện viên bơi lội, nhưng anh ấy sợ cá.', 'n'],
    ['score', '/skɔː/', 'A2', 'She scored a goal with her nose!', 'ghi (bàn, điểm)', 'Cô ấy đã ghi bàn bằng mũi!', 'v'],
    ['compete', '/kəmˈpiːt/', 'A2*', 'We compete against another team every Sunday, and we always lose.', 'thi đấu', 'Chúng tôi thi đấu với một đội khác mỗi Chủ nhật, và chúng tôi luôn thua.', 'v'],
    ['stadium', '/ˈsteɪdiəm/', 'B1', 'He sang to a full stadium, and nobody listened.', 'sân vận động', 'Anh ấy hát trước một sân vận động chật kín, và không ai nghe.', 'n'],
    ['champion', '/ˈtʃæmpiən/', 'B1', 'My aunt is a world champion at chess.', 'nhà vô địch', 'Dì tôi là nhà vô địch thế giới môn cờ vua.', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'exercise': ['do some exercise', 'tập thể dục'],
    'gym': ['go to the gym', 'đi phòng tập'],
    'match': ['watch a match', 'xem một trận đấu'],
    'win': ['win a medal', 'giành huy chương'],
    'football': ['play football', 'chơi bóng đá'],
    'player': ['the best player', 'cầu thủ giỏi nhất'],
    'run': ['go for a run', 'đi chạy bộ'],
    'race': ['take part in a race', 'tham gia một cuộc đua'],
    'fit': ['keep fit', 'giữ cơ thể khỏe mạnh'],
    'training': ['miss training', 'bỏ lỡ buổi tập'],
    'coach': ['a swimming coach', 'huấn luyện viên bơi lội'],
    'score': ['score a goal', 'ghi một bàn thắng'],
    'compete': ['compete against another team', 'thi đấu với một đội khác'],
    'stadium': ['a full stadium', 'sân vận động chật kín'],
    'champion': ['a world champion', 'nhà vô địch thế giới'] },
  // Easier words: ball games and actions. They count as words of the lesson too.
  more: [
    ['team', '/tiːm/', 'A1', 'There are eleven people in our team and one ball.', 'đội', 'Đội chúng tôi có mười một người và một quả bóng.', 'n'],
    ['goal', '/ɡəʊl/', 'A2', 'What a goal! Now we’ve got one, and they’ve got nine.', 'bàn thắng', 'Bàn thắng đẹp quá! Giờ chúng ta có một, còn họ có chín.', 'n'],
    ['ball', '/bɔːl/', 'A1', 'The ball is in the river again.', 'quả bóng', 'Quả bóng lại rơi xuống sông rồi.', 'n'],
    ['tennis', '/ˈtenɪs/', 'A1', 'We play tennis before work.', 'quần vợt', 'Chúng tôi chơi quần vợt trước giờ làm.', 'n'],
    ['badminton', '/ˈbædmɪntən/', 'A1', 'You can’t play badminton in the wind.', 'cầu lông', 'Bạn không thể chơi cầu lông khi có gió.', 'n'],
    ['volleyball', '/ˈvɒlibɔːl/', 'A2', 'They play volleyball on the beach.', 'bóng chuyền', 'Họ chơi bóng chuyền trên bãi biển.', 'n'],
    ['jump', '/dʒʌmp/', 'A1', 'Cats can jump very high.', 'nhảy', 'Mèo có thể nhảy rất cao.', 'v'],
    ['throw', '/θrəʊ/', 'A2', 'Throw the ball to me, not to the dog!', 'ném', 'Ném bóng cho tôi, đừng ném cho con chó!', 'v']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { exercise: 'exercises?', gym: 'gyms?', match: 'match(?:es)?', win: '(?:wins?|won|winning)', player: 'players?', run: '(?:runs?|ran|running)', race: 'races?', fit: 'fit(?:ter)?', coach: 'coach(?:es)?', score: 'scor(?:es?|ed|ing)', compete: 'compet(?:es?|ed|ing)', stadium: 'stadiums?', champion: 'champions?' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Runner', 'She’s run here every morning since 2019.'], ['t2', 'Goalkeeper', 'He hasn’t stopped a ball since Monday.'], ['t3', 'Swimmer', 'He’s been in the water for two hours.'], ['t4', 'Coach', 'She’s shouted at her team since six o’clock.'], ['t5', 'Old man', 'He’s done tai chi for forty years.'], ['t6', 'Badminton players', 'They lost their last ball ten minutes ago.'], ['t7', 'Dog', 'It’s had the football for half an hour.'], ['t8', 'Sleeping man', 'He came here for a run an hour ago.']],
  pairs: [['work', 'walk'], ['bird', 'board'], ['burn', 'born'], ['fur', 'four'], ['turn', 'torn']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/ɜː/', w: 'work', pose: 'uh', air: 'mouth', voice: 1, v: 'pC7XMsyby3k', vs: 'A lesson on YouTube', how: ['Your tongue is in the middle of your mouth. It touches nothing.', 'Your lips are relaxed. They are not round.', 'Hold the sound: it is long. Do not curl your tongue at the end.'] },
    { s: '/ɔː/', w: 'score', pose: 'aw', air: 'mouth', voice: 1, v: 'Xx3v1hCRp9k', vs: 'A lesson on YouTube', how: ['Pull the back of your tongue back.', 'Make your lips round, as if you hold a small ball with them.', 'Hold the sound: it is long, and your lips do not move.'] },
    { s: '/eɪ/', w: 'race', pose: 'eh', then: 'ee', air: 'mouth', voice: 1, how: ['Start with the sound in ten.', 'Move your tongue up. Your mouth closes a little.', 'You hear two parts: e, then i. Then finish the word: race.'] },
    { s: '/tʃ/', w: 'coach', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, how: ['The front of your tongue stops the air behind your teeth.', 'Open a little and push the air out: ch.', 'There is no voice. Do not lose this sound: coach, match.'] },
    { s: '/pl/', w: 'player', pose: 'lips', then: 'ridge', air: 'mouth', voice: 1, how: ['Close your lips for /p/. Your tongue is ready behind your top teeth.', 'Open your lips and say /l/ at once.', 'Do not put a vowel between them: player, not puh-layer.'] }],
  aloud: ['He scored four goals in the first match.', 'I’ve worked at this sports club since March.', 'She hurt her leg two hours ago.', 'How long have you been a football coach?', 'We’ve played on this court for years.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'How long have you …? for, since and ago', lead: 'Something started in the past, and it is still true now. Use <b>have / has + past participle</b>: <b>I’ve lived here for five years.</b> Use <b>for</b> with how long, and <b>since</b> with the start. With <b>ago</b> the time is finished, so use the past simple: <b>I moved here five years ago.</b>',
    // [form, when, example, clip]
    own: [['have / has + past participle + for', 'for + how long: two years, a week', 'I’{ve played} tennis [for] two years.', 8], ['have / has + past participle + since', 'since + the start: 2020, May, six o’clock', 'She’{s had} this bike [since] May.', 9], ['past simple + time + ago', 'when it happened. The time is finished', 'We {met} the coach two weeks [ago].', 10], ['How long have you …?', 'ask about the time from the start until now', '[How long] {have} you {known} him?', 11], ['When did you …?', 'ask about the start', '[When] {did} you {start} running?', 12], ['haven’t / hasn’t + past participle', 'the last time was long ago', 'He {hasn’t run} [since] March.', 13]],
    names: [['be: have been', 'not I am here for two hours', 'She’{s been} a coach [for] ten years.', 21], ['since + past simple', 'the start can be a short sentence', 'I’{ve swum} here [since] I {was} six.', 20], ['all day / all my life', 'no for before all', 'I’{ve lived} here [all my life].', 14], ['have been + verb -ing', 'an action that goes on and on until now', 'We’{ve been waiting} [for] an hour.', 15], ['a long time ago', 'also: a minute ago, ages ago', 'They {won} the cup [a long time ago].', 22], ['How long did …?', 'the action is finished', '[How long] {did} the race {take}?', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {have / has + past participle} + [for / since]', 'He’{s been} champion [for] three years.', 'g-5'],
      ['Negative (–)', 'subject + {haven’t / hasn’t + past participle} + [for / since]', 'We {haven’t played} [since] Sunday.', 'g-7'],
      ['Question (?)', '[How long] + {have / has} + subject + {past participle}?', '[How long] {has} she {been} the coach?', 'g-6'],
      ['Finished time', 'subject + {past simple} + time + [ago]', 'He {scored} a minute [ago].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Say how long', 'linh', 'I’{ve had} these trainers [for] six years.', 'g-1', 'For + a length of time: ten minutes, six years, a long time.'],
      ['Say when it started', 'daniel', 'I’{ve been} tired [since] Monday.', 'g-2', 'Since + a point in time: Monday, 2020, lunch, I was ten.'],
      ['Say when it happened', 'trang', 'The match {finished} ten minutes [ago].', 'g-3', 'Ago comes after the time. The verb is in the past simple.'],
      ['Ask how long', 'minho', '[How long] {have} you {been} in this team?', 'g-4', 'The person is still in the team now.'],
      ['Talk about something that hasn’t stopped', 'emma', 'It’{s been raining} [since] lunch.', 'g-17', 'Have been + -ing: the rain goes on and on.'],
      ['Say that the last time was long ago', 'nam', 'I {haven’t done} any exercise [for] a month.', 'g-18', 'The last time was a month ago.']],
    notes: [
      ['For or since?', '<b>for</b> three days, a week, ten years, a long time · <b>since</b> Tuesday, March, 2021, breakfast, I was born'],
      ['Now or finished?', '<b>I’ve worked</b> there for a year. (I still work there.) · <b>I worked</b> there for a year. (I don’t work there now.)'],
      ['Past participles for this lesson', 'be – <b>been</b> · have – <b>had</b> · know – <b>known</b> · run – <b>run</b> · swim – <b>swum</b> · win – <b>won</b> · do – <b>done</b>']],
    // [wrong, right, why]
    careful: [
      ['I am here for two hours.', 'I’ve been here for two hours.', 'It started in the past, so use have been.'],
      ['I’ve known her since five years.', 'I’ve known her for five years.', 'Five years is a length of time, so use for.'],
      ['He’s lived here for 2020.', 'He’s lived here since 2020.', '2020 is the start, so use since.'],
      ['I’ve started a year ago.', 'I started a year ago.', 'With ago, use the past simple.'],
      ['How long do you know him?', 'How long have you known him?', 'Ask about the time until now with have.'],
      ['We met ago two days.', 'We met two days ago.', 'Ago comes after the time.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    len: ['for + how long', 'I’ve lived here <b>for</b> two years.'],
    start: ['since + the start', 'I’ve lived here <b>since</b> 2021.'],
    ago: ['past simple + ago', 'I <b>moved</b> here two years <b>ago</b>.'],
    form: ['have + past participle', 'She <b>has been</b> a coach for ten years.'],
    ask: ['How long have you …?', '<b>How long have</b> you <b>known</b> her?'],
    not: ['haven’t … for / since', 'I <b>haven’t run</b> since March.'] },
  items: [
    { t: 'pick', q: 'I’ve played tennis _ six years.', o: ['for', 'since', 'ago'], a: 'for', p: 'len' },
    { t: 'pick', q: 'They’ve been in the gym _ an hour.', o: ['since', 'for', 'ago'], a: 'for', p: 'len' },
    { t: 'pick', q: 'We’ve known the coach _ a long time.', o: ['since', 'from', 'for'], a: 'for', p: 'len' },
    { t: 'pick', q: 'She’s lived in Vinh Long _ 2018.', o: ['for', 'since', 'in'], a: 'since', p: 'start' },
    { t: 'pick', q: 'He’s had a headache _ breakfast.', o: ['since', 'for', 'ago'], a: 'since', p: 'start' },
    { t: 'pick', q: 'I’ve loved football since I _ five.', o: ['am', 'was', 'have been'], a: 'was', p: 'start' },
    { t: 'pick', q: 'The race started ten minutes _.', o: ['since', 'for', 'ago'], a: 'ago', p: 'ago' },
    { t: 'pick', q: 'We _ the cup three years ago.', o: ['won', 'have won', 'win'], a: 'won', p: 'ago' },
    { t: 'pick', q: 'I bought this ball _.', o: ['ago a week', 'since a week', 'a week ago'], a: 'a week ago', p: 'ago' },
    { t: 'pick', q: 'She _ our coach since January.', o: ['is', 'has been', 'was'], a: 'has been', p: 'form' },
    { t: 'pick', q: 'I’ve _ these trainers for years.', o: ['have', 'having', 'had'], a: 'had', p: 'form' },
    { t: 'pick', q: 'He’s _ his best friend since school.', o: ['known', 'knew', 'know'], a: 'known', p: 'form' },
    { t: 'pick', q: 'How long _ you been here?', o: ['are', 'have', 'do'], a: 'have', p: 'ask' },
    { t: 'pick', q: '_ has she worked at the stadium?', o: ['When', 'How much', 'How long'], a: 'How long', p: 'ask' },
    { t: 'pick', q: 'We haven’t won a match _ March.', o: ['since', 'for', 'ago'], a: 'since', p: 'not' },
    { t: 'pick', q: 'I _ for a month. My legs hurt already.', o: ['don’t run', 'haven’t run', 'didn’t ran'], a: 'haven’t run', p: 'not' },
    { t: 'judge', q: 'I’ve been here since two hours.', fix: 'I’ve been here for two hours.', p: 'len' },
    { t: 'judge', q: 'He’s been tired for three days.', p: 'len' },
    { t: 'judge', q: 'She’s had a cold since Monday.', p: 'start' },
    { t: 'judge', q: 'I’ve known Linh for 2020.', fix: 'I’ve known Linh since 2020.', p: 'start' },
    { t: 'judge', q: 'I’ve seen him five minutes ago.', fix: 'I saw him five minutes ago.', p: 'ago' },
    { t: 'judge', q: 'The match finished an hour ago.', p: 'ago' },
    { t: 'judge', q: 'I am in this team for a year.', fix: 'I’ve been in this team for a year.', p: 'form' },
    { t: 'judge', q: 'They’ve lived next to the stadium all their lives.', p: 'form' },
    { t: 'judge', q: 'How long do you know her?', fix: 'How long have you known her?', p: 'ask' },
    { t: 'judge', q: 'We haven’t played since the rain started.', p: 'not' },
    { t: 'order', a: 'I’ve|played|badminton|for|two|years|.', p: 'len' },
    { t: 'order', a: 'She’s|been|ill|since|Friday|.', p: 'start' },
    { t: 'order', a: 'He|scored|a|goal|ten|minutes|ago|.', p: 'ago' },
    { t: 'order', a: 'We’ve|had|this|coach|since|May|.', p: 'form' },
    { t: 'order', a: 'How|long|have|you|been|a|runner|?', p: 'ask' },
    { t: 'order', a: 'I|haven’t|swum|for|a|month|.', p: 'not' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['He', 'h:HH iː:IY|IH'], ['scored', 'ˈs:S k:K|G ɔː:AO|OW|AA|UH d:D|T?'], ['four', 'ˈf:F ɔː:AO|OW|AA|UH'], ['goals', 'ˈɡ:G|K əʊ:OW|AO|UH l:L|OW? z:Z|S?'], ['in', 'ɪ:IH|IY|AH n:N'], ['the', 'ð:DH|D|Z|TH ə:AH|IY|IH?'], ['first', 'ˈf:F ɜː:ER|AH|AA s:S|Z t:T|D?'], ['match.', 'ˈm:M æ:AE|EH|AA tʃ:CH|SH|T']],
    [['I’ve', 'aɪ:AY|AA v:V|F|B?'], ['worked', 'ˈw:W ɜː:ER|AH|AA k:K|G t:T|D?'], ['at', 'ə:AH|AE|EH|IH t:T|D?'], ['this', 'ð:DH|D|Z|TH ɪ:IH|IY|AH s:S|Z'], ['sports', 'ˈs:S p:P|B ɔː:AO|OW|AA|UH t:T|D? s:S|Z'], ['club', 'ˈk:K|G l:L ʌ:AH|AA|AO b:B|P?'], ['since', 's:S ɪ:IH|IY|EH n:N s:S|Z'], ['March.', 'ˈm:M ɑː:AA|AE|AH|AO tʃ:CH|SH|T']],
    [['She', 'ʃ:SH|S|CH iː:IY|IH'], ['hurt', 'ˈh:HH ɜː:ER|AH|AA t:T|D?'], ['her', 'h:HH? ə:ER|AH|EH'], ['leg', 'ˈl:L e:EH|AE|EY ɡ:G|K'], ['two', 'ˈt:T|D uː:UW|UH'], ['hours', 'ˈaʊ:AW|AA|AE ə:AH|ER|W? z:Z|S'], ['ago.', 'ə:AH|EH ˈɡ:G|K əʊ:OW|AO|UH']],
    [['How', 'ˈh:HH aʊ:AW|AA|AE'], ['long', 'ˈl:L ɒ:AO|AA|AH|OW ŋ:NG|N'], ['have', 'h:HH? ə:AH|AE|EH|IH v:V|F|B'], ['you', 'j:Y uː:UW|UH|AH|IH'], ['been', 'b:B|P iː:IY|IH n:N'], ['a', 'ə:AH|EH|EY|IH|AA?'], ['football', 'ˈf:F ʊ:UH|UW|AH t:T|D|P? b:B|P ɔː:AO|OW|AA|AH l:L|OW'], ['coach?', 'ˈk:K|G əʊ:OW|AO|UH tʃ:CH|SH|T']],
    [['We’ve', 'w:W iː:IY|IH v:V|F|B?'], ['played', 'ˈp:P|B l:L eɪ:EY|EH d:D|T?'], ['on', 'ɒ:AA|AO|AH n:N'], ['this', 'ð:DH|D|Z|TH ɪ:IH|IY|AH s:S|Z'], ['court', 'ˈk:K|G ɔː:AO|OW|AA|UH t:T|D'], ['for', 'f:F ə:ER|AH|AO|R'], ['years.', 'ˈj:Y ɪə:IH|IY|EH|ER r:R|AH? z:Z|S']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['queue', '/kjuː/', 'a line of people who are waiting'], ['final', '/ˈfaɪnl/', 'the last and most important match'], ['ticket office', '/ˈtɪkɪt ˌɒfɪs/', 'the place where you buy tickets'], ['weigh', '/weɪ/', 'have a weight: it weighs ten kilos']],
    dialogue: [['Emma', 'Daniel, where are you? I’ve called you four times!'], ['Daniel', 'I’m at the stadium. I want to buy two tickets for the final. It’s a surprise for Linh.'], ['Emma', 'How nice! How long have you been there?'], ['Daniel', 'Since five o’clock this morning. There are hundreds of people in front of me.'], ['Emma', 'Five? That was six hours ago! Have you eaten anything?'], ['Daniel', 'The woman in front of me gave me half of her bread. We’ve become good friends. She’s been here since midnight.'], ['Emma', 'Since midnight? She really loves football.'], ['Daniel', 'That’s the strange thing. I asked her about her favourite player, and she said, “My mother.”'], ['Emma', 'Does her mother play football?'], ['Daniel', 'I don’t know. And everybody has brought a big bag or an empty box. The man behind me has got a baby’s bath.'], ['Emma', 'Daniel, is there a sign at the front?'], ['Daniel', 'Yes, but I can’t read it from here. Wait, the queue is moving. It says: “New supermarket! Free rice for the first five hundred customers.”'], ['Emma', 'A supermarket? So where’s the ticket office?'], ['Daniel', 'Oh. It’s behind me, on the other side of the road. There’s nobody there. I think it’s been empty all morning.'], ['Emma', 'Then go and buy the tickets now!'], ['Daniel', 'I can’t. I’m number twelve, Emma! I’ve waited for six hours, and I want my rice.'], ['Emma', 'And what will you tell Linh?'], ['Daniel', 'That I’ve got a surprise for her. It weighs ten kilos.']],
  times: [[0.04,0.49,0.79,0.97,1.34,1.54,1.82,1.97,2.24,2.7],[0.05,0.2,0.28,0.42,1.5,1.62,1.78,1.88,2.2,2.45,2.9,2.99,3.12,3.95,4.1,4.2,4.88,5.05,5.38],[0.05,0.28,0.82,1.05,1.3,1.42,1.55,1.8,1.98],[0.05,0.32,0.8,1.27,1.52,2.33,2.5,2.7,3.12,3.28,3.65,3.82,4.05,4.12,4.26],[0.05,0.57,0.72,0.85,1.1,1.4,1.78,1.9,2.02,2.35,2.85],[0.05,0.2,0.52,0.7,0.9,0.98,1.15,1.4,1.6,1.92,2.02,2.2,2.95,3.2,3.58,3.82,4.72,4.95,5.2,5.55,5.82,6.28],[0.05,0.28,1.0,1.15,1.45,1.72,2.19],[0.04,0.32,0.47,1.02,1.94,2.09,2.39,2.52,2.77,2.99,3.49,3.99,4.12,4.27,4.59,4.79,5.18],[0.05,0.2,0.32,0.6,0.9,1.39],[0.05,0.18,0.38,1.15,1.27,1.8,2.0,2.28,2.4,2.72,3.25,3.4,3.55,3.95,4.85,4.97,5.28,5.65,5.78,5.95,6.1,6.22,6.72,7.06],[0.05,0.57,0.72,0.9,1.05,1.35,1.42,1.55,1.91],[0.05,0.45,0.6,0.75,1.1,1.35,1.48,1.65,2.48,2.95,3.1,3.4,3.58,4.05,4.22,5.03,5.32,6.45,6.72,7.12,7.22,7.35,7.72,8.02,8.4,8.95],[0.05,0.2,1.15,1.3,1.58,1.72,2.08,2.51],[0.05,0.62,0.82,1.3,1.52,1.62,1.78,2.05,2.33,2.41,2.58,3.3,3.62,4.12,4.9,5.03,5.2,5.35,5.6,6.02,6.28,6.67],[0.05,0.27,0.57,0.7,0.95,1.1,1.55,1.86],[0.05,0.22,1.05,1.2,1.48,1.95,2.65,2.85,3.25,3.45,3.75,4.2,4.32,4.45,4.65,4.9,5.28],[0.05,0.2,0.35,0.48,0.6,0.85,1.14],[0.04,0.24,0.42,0.57,0.67,1.24,1.42,1.97,2.09,2.44,2.84,3.35]],
  items: [
    { q: 'What did Daniel want to do at the stadium?', o: ['Play in the final', 'Meet his favourite player', 'Get tickets for a match', 'Buy some bread'], a: 2, why: '“I want to buy two tickets for the final.”' },
    { q: 'What time is it now?', o: ['About five o’clock', 'About eleven o’clock', 'About midnight', 'About six o’clock'], a: 1, why: 'He has been there since five. “That was six hours ago!”' },
    { q: 'What was strange about the woman?', o: ['She didn’t seem to know about football.', 'She was a famous player.', 'She didn’t want to talk.', 'She sold tickets.'], a: 0, why: 'Daniel asked about her favourite player, and she said, “My mother.”' },
    { q: 'Why have people brought bags and boxes?', o: ['To sit on them', 'To sell things at the match', 'To carry food for the players', 'To take rice home'], a: 3, why: '“Free rice for the first five hundred customers.”' },
    { q: 'Why doesn’t Daniel buy the tickets now?', o: ['The ticket office has closed.', 'He has no money.', 'He doesn’t want to lose his place.', 'Linh doesn’t like football.'], a: 2, why: '“I’m number twelve, Emma! I’ve waited for six hours, and I want my rice.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.62,1.05,1.18,1.45,2.08,2.2,2.33,2.4,2.6,2.98],[0.05,0.52,0.7,0.85,0.92,1.25,1.45,1.72,2.22],[0.05,0.3,1.15,1.35,1.62,1.85,2.1,2.62,2.72,2.9,3.22,3.52,3.7],[0.05,0.2,0.62,0.88,0.96,1.12,2.12,2.28,2.5,2.8,3.05,3.53],[0.05,0.28,0.82,0.95,1.15,1.3,1.42,1.75,1.9,2.1,2.82],[0.05,0.32,0.62,1.35,1.5,1.8,1.9,2.05,2.49],[0.05,0.2,0.38,0.8,0.96],[0.05,0.78,0.92,1.08,1.15,1.3,1.78,2.05,2.28,2.95,3.1,3.25,3.45,3.55,3.85,4.21],[0.05,0.3,0.95,1.3,1.48,1.96],[0.05,0.78,0.92,1.12,1.45,1.91],[0.05,0.35,0.6,1.0,1.65,1.8,1.92,2.1,2.33,2.8],[0.05,0.78,0.95,1.2,1.38,1.58,3.1,3.35,3.68,3.76,3.92,4.4],[0.05,0.57,0.72,0.9,1.18,1.85,1.98,2.15,2.38,2.45,2.55,2.75,2.85,3.02,3.45,3.62,3.9,4.29],[0.05,0.3,1.1,1.3,1.5,2.22,2.45,2.65,2.8,2.92,3.08,3.25,3.38,3.71],[0.05,0.45,1.27,1.4,1.88,2.0,2.3,2.72,2.8,3.3,3.56]],
  dialogue: [['Ms Hoai', 'Hello! Welcome to River Gym. Are you a new member?'], ['Min-ho', 'No, I’ve been a member for two years.'], ['Ms Hoai', 'Two years? I’ve worked here since January, and I’ve never seen you.'], ['Min-ho', 'I always sit in the café. You’ve got very good coffee.'], ['Ms Hoai', 'I see. And when did you last do some exercise?'], ['Min-ho', 'Three weeks ago. I ran for the bus.'], ['Ms Hoai', 'Did you catch it?'], ['Min-ho', 'No. But I’m in a football match on Sunday, so I need to get fit.'], ['Ms Hoai', 'On Sunday? Today is Friday!'], ['Min-ho', 'Yes. Is that enough time?'], ['Ms Hoai', 'Well, let’s start slowly. Have you got any trainers?'], ['Min-ho', 'Yes. I bought them in 2023. They’re still in the box.'], ['Ms Hoai', 'Great. Put them on, please. You can go for a run on this machine for ten minutes.'], ['Min-ho', 'Ten minutes? Oh, my legs! How long have I been on it now?'], ['Ms Hoai', 'Forty seconds. And Min-ho, you haven’t started the machine yet.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Which sport do you do or watch? How long have you liked it?', ['I’ve played … for …', 'I’ve watched … since I was …']],
    ['When did you last do some exercise? What did you do?', ['The last time was … ago. I …', 'I haven’t … since …']],
    ['How do people in your family keep fit?', ['My father has … for years.', 'My sister …, and she …']],
    ['Do you prefer doing sport or watching it? Why?', ['I’d rather …, because …', 'Watching is …, but doing it is …']],
    ['Would you like to take part in a race? Why or why not?', ['Yes, as long as …', 'No, because I …']],
    ['Who is the best player or athlete in your country? What do you know about this person?', ['I think it’s …. He’s been … since …', 'She won … years ago.']],
    ['Describe a match or a race that you remember.', ['It was … ago. I was with …', 'At first …, but in the end …']],
    ['Is it better to compete alone or in a team?', ['In a team, because …', 'The more …, the more …']],
    ['What sports facilities are there near your home? What is missing?', ['There’s a … near …. We’ve had it since …', 'We haven’t got …, so …']],
    ['Should children do sport every day at school?', ['I think they should …, because …', 'It’s good for … as well as …']]],
  chat: { who: 'Ingrid, a 31-year-old woman from Norway. You moved to Can Tho two months ago to work as an engineer. You have skied since you were three, and you won a small race ten years ago (there were only four people in it, and one fell over: you say this only if the learner asks about the race). There is no snow in Can Tho, so you need a new sport. You have not done any exercise for two months, and you feel tired and a little heavy. Last week you tried to ski down the sand at the river and lost a ski in the water. You are cheerful, honest and funny.',
    lesson: 'the present perfect with for and since (How long have you …? I’ve played … for / since …), the past simple with ago, When did you …?; and words for sport: exercise, gym, match, win, football, player, run, race, fit, training, coach, score, compete, stadium, champion, team, badminton, volleyball.',
    first: 'Hi! I’m Ingrid, from Norway. I’ve lived in Can Tho for two months, and I’ve got a problem: I love skiing, but there’s no snow here! I need a new sport. First, what’s your name?',
    hints: ['How long have you …?', 'I’ve played … since …', 'You could try …, because …'], words: ['keep fit', 'take part in a race', 'go for a run', 'miss training'],
    goals: ['the learner’s name', 'a sport that the learner does or watches, and how long', 'when the learner last did some exercise', 'the learner asks how long Ingrid has skied or lived here', 'the learner asks about the race that Ingrid won', 'a new sport for Ingrid in Can Tho, with a reason', 'where and when people do this sport, and what she needs', 'the learner asks Ingrid a question about Norway or invites her to do sport together (invite them to ask it)'] },
  react: ['Really? That’s a long time!', 'Good for you!', 'What was the score?', 'I haven’t done that for years.', 'You must be very fit!'],
  extra: [['be good at', '/ˌbi ˈɡʊd ət/', 'A2*', 'My cousin is good at every sport with a ball.'], ['take up', '/ˌteɪk ˈʌp/', 'B1*', 'I took up tennis three years ago.'], ['give up', '/ˌɡɪv ˈʌp/', 'B1*', 'Don’t give up! It’s only one kilometre.']],
  model: 'I’ve played badminton ever since my uncle left two old rackets at our house. That was nine years ago, and he has never asked for them back. I play with my friend Trang every Tuesday and Thursday in the park. I’m not a champion. I’ve won only one match this year, and Trang had a bad cold that day. But I love the game because it’s fast, cheap and good for my eyes as well as my legs. The more we play, the louder we laugh. Six months ago we started a small club for our neighbours. We’ve had eleven members since May, and the best player is seventy-nine. She hasn’t lost a match yet. You can join us as long as you don’t mind losing to her. We’re in the park at half past five.'
};
LESSON.sample = ['How long have you played football?', 'For two years. I started in 2024.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['match', 'gym', 'race', 'training'], ['race', 'coach', 'goal', 'match'], ['coach', 'champion', 'player', 'teacher'], ['champion', 'coach', 'stadium', 'training'], ['stadium', 'gym', 'hospital', 'race'], ['gym', 'market', 'match', 'stadium'], ['score', 'compete', 'throw', 'win'], ['win', 'lose', 'run', 'score'], ['player', 'ball', 'coach', 'driver'], ['training', 'exercise', 'match', 'stadium']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ some exercise', 'do', ['do', 'go', 'make', 'play']], ['_ a match', 'watch', ['do', 'look', 'run', 'watch']], ['_ a medal', 'win', ['beat', 'do', 'score', 'win']], ['_ football', 'play', ['do', 'go', 'make', 'play']], ['_ for a run', 'go', ['do', 'go', 'make', 'play']], ['_ part in a race', 'take', ['do', 'give', 'make', 'take']], ['keep _', 'fit', ['exercise', 'fit', 'gym', 'training']], ['_ a goal', 'score', ['do', 'play', 'score', 'win']], ['compete _ another team', 'against', ['against', 'at', 'on', 'over']], ['a world _', 'champion', ['champion', 'football', 'gym', 'training']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“You look great! How do you _?” “I live on the ninth floor, and the lift is broken.”', 'keep fit', 'fit'], ['“Why is the team angry with you?” “I _ again. I was at the cinema.”', 'missed training', 'training'], ['“Did your team _?” “Yes, two, but both in the wrong end!”', 'score a goal', 'score'], ['“I can’t swim.” “My brother is _. He can teach you.”', 'a swimming coach', 'coach'], ['“Shall we _ before breakfast?” “OK, but not too fast. I’ve got old trainers.”', 'go for a run', 'run'], ['“Is she really good at chess?” “Good? She’s _!”', 'a world champion', 'champion'], ['“Were there many people?” “Yes, it was _. We couldn’t find our seats.”', 'a full stadium', 'stadium'], ['“Do you want to _?” “Yes, if it’s shorter than a kilometre.”', 'take part in a race', 'race'], ['“What are you doing on the sofa?” “I’m going to _ on TV.”', 'watch a match', 'match'], ['“Who’s _ in your team?” “The goalkeeper. She can stop everything.”', 'the best player', 'player']].map(([q, a, w]) => ({ q, a, o: ['a full stadium', 'a swimming coach', 'a world champion', 'go for a run', 'keep fit', 'missed training', 'score a goal', 'take part in a race', 'the best player', 'watch a match'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Listen to the word. What is its vowel: /ɜː/ or /ɔː/? Do not trust the letters!', items: [['sport', 1], ['work', 0], ['ball', 1], ['hurt', 0], ['walk', 1], ['world', 0], ['nurse', 0], ['warm', 1], ['first', 0], ['score', 1]].map(([w, k]) => ({ big: w, audio: 'x-' + w, a: ['/ɜː/', '/ɔː/'][k], o: ['/ɜː/', '/ɔː/'], ipa: 1, hint: 'Listen again. For /ɔː/ your lips are round. For /ɜː/ they are relaxed. The letters w + or usually make /ɜː/ (work), and w + ar makes /ɔː/ (warm).' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['work', 'walk', 1], ['bird', 'board', 0], ['burn', 'born', 1], ['fur', 'four', 0], ['turn', 'torn', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct words.', items: [['I’ve been in this team _ four years.', 'for', ['ago', 'for', 'since']], ['She’s had the same coach _ 2019.', 'since', ['for', 'in', 'since']], ['The match _ twenty minutes ago.', 'started', ['has started', 'started', 'starts']], ['How long _ how to swim?', 'have you known', ['do you know', 'have you known', 'you know']], ['He _ at the stadium since he was twenty.', 'has worked', ['has worked', 'worked', 'works']], ['We haven’t won a match _ a long time.', 'for', ['ago', 'for', 'since']], ['I’ve lived near the gym _.', 'all my life', ['all my life', 'for all my life', 'since all my life']], ['They got married _.', 'ten years ago', ['ago ten years', 'since ten years', 'ten years ago']], ['Dad _ on the sofa since the match began.', 'has been', ['has been', 'is', 'was']], ['I’ve run every morning since I _ this dog.', 'got', ['get', 'got', 'have got']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it a length of time (for), the start (since) or a finished time (ago)? With for and since until now, use have or has.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['I’ve played tennis since six years.', ['I’ve played tennis for six years.', 'I have played tennis for six years.'], 'Six years is a length of time.'], ['She’s been our coach for January.', ['She’s been our coach since January.', 'She has been our coach since January.'], 'January is the start.'], ['He is ill since Tuesday.', ['He’s been ill since Tuesday.', 'He has been ill since Tuesday.'], 'He became ill on Tuesday, and he is still ill. Which verb form do you need?'], ['I’ve lost my racket two days ago.', ['I lost my racket two days ago.'], 'Which tense goes with ago?'], ['How long do you know Min-ho?', ['How long have you known Min-ho?'], 'Ask about the time until now.'], ['We’ve have this ball for a year.', ['We’ve had this ball for a year.', 'We have had this ball for a year.'], 'What is the past participle of have?'], ['The race started ago ten minutes.', ['The race started ten minutes ago.'], 'Where does ago go?'], ['They haven’t trained since two weeks.', ['They haven’t trained for two weeks.', 'They have not trained for two weeks.'], 'Is two weeks a start or a length of time?'], ['I’ve lived here since I have been a child.', ['I’ve lived here since I was a child.', 'I have lived here since I was a child.'], 'After since, the start is in the past simple.'], ['He has work at the gym for three months.', ['He has worked at the gym for three months.', 'He’s worked at the gym for three months.'], 'Has + past participle.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Read the facts. Write one sentence with the words in brackets. Example: I know Linh. We met in 2020. (know / since) → I’ve known Linh since 2020.', items: [
    ['I live in Can Tho. I moved here in May. (live / since)', 'I’ve lived in Can Tho since May.'], ['We’re in the stadium. We arrived two hours ago. (be / for)', 'We’ve been in the stadium for two hours.'], ['I have a bad back. It started on Monday. (have / since)', 'I’ve had a bad back since Monday.'], ['She plays tennis. She started six years ago. (play / for)', 'She’s played tennis for six years.'], ['He knows the coach. They met in 2021. (know / since)', 'He’s known the coach since 2021.'], ['They’re married. The wedding was ten years ago. (be / for)', 'They’ve been married for ten years.'], ['I last ran in March. (not run / since)', 'I haven’t run since March.'], ['The team last won two years ago. (not win / for)', 'The team hasn’t won for two years.'], ['She works at the gym. She started in January. (work / since)', 'She’s worked at the gym since January.'], ['I have this ball. I bought it a week ago. (have / for)', 'I’ve had this ball for a week.']].map(([big, a]) => ({ big, a: [a, a.replace('’ve', ' have').replace('’s', ' has').replace('n’t', ' not')], long: 1, hint: 'Have or has + past participle. Then for + how long, or since + the start.' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Jack wants to get fit. Read the story and complete it. Write for, since or ago, or use the words in brackets in the correct form. Example: “He _ a member of a gym since Monday. (be)” → has been', items: [
    ['Jack bought a pair of orange trainers three days _.', ['ago'], 'Bought is in the past simple.'], ['“How long _ them?” asked Olivia. (you / have)', ['have you had'], 'He still has them now.'], ['“_ Saturday,” said Jack. “They’re very fast.”', ['Since'], 'Saturday is the start.'], ['“And how many times _ in them?” (you / run)', ['have you run'], 'Until now. The past participle of run is run.'], ['“I _ yet,” said Jack. “I want to keep them clean.” (not start)', ['haven’t started', 'have not started'], 'Yet goes with the present perfect.'], ['He looked at his trainers in the mirror _ twenty minutes.', ['for'], 'How long?'], ['At six o’clock he went out at last. He _ to the corner, and he came home by taxi. (run)', ['ran'], 'The story is in the past simple.'], ['“I _ this tired since I left school,” he said, and he lay down on the floor. (not be)', ['haven’t been', 'have not been'], 'Not + be + since …'], ['That was five weeks _, and Jack has a new plan: chess.', ['ago'], 'Was + a finished time.'], ['The trainers _ in their box since that evening, and they are still very clean. (be)', ['have been'], 'They are still there now.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A person who helps a team or an athlete to get better.', 'coach', ['champion', 'coach', 'customer', 'player']], ['A very big place where thousands of people watch sport.', 'stadium', ['gym', 'library', 'match', 'stadium']], ['The winner of an important competition.', 'champion', ['champion', 'coach', 'race', 'training']], ['A game between two teams or two people.', 'match', ['goal', 'match', 'run', 'stadium']], ['A competition to see who is the fastest.', 'race', ['ball', 'gym', 'race', 'training']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['exercise', 'football', 'training', 'score', 'compete'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['It’s raining, so let’s run on the machines in the _.', 'gym'], ['Did you _ the match or lose it?', 'win'], ['She’s the tallest _ in the basketball team.', 'player'], ['I’m tired, but I’ll go for a short _.', 'run'], ['He walks up nine floors every day, so he’s very _.', 'fit']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… football', 'go', ['go', 'like', 'play', 'watch'], 'football'], ['a … race', 'tall', ['difficult', 'long', 'short', 'tall'], 'race'], ['a swimming …', 'match', ['coach', 'match', 'race', 'teacher'], 'coach'], ['… a match', 'score', ['lose', 'score', 'watch', 'win'], 'match'], ['do some …', 'football match', ['exercise', 'football match', 'sport', 'training'], 'exercise']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Min-ho at the gym. Write one word or one number.', items: [['Min-ho has been a member for _ years.', 'two', '2'], ['Ms Hoai has worked there since _.', 'January'], ['Min-ho always sits in the _.', 'café', 'cafe'], ['He last did some exercise three _ ago.', 'weeks'], ['He ran for the _.', 'bus'], ['His football match is on _.', 'Sunday'], ['He bought his trainers in _.', '2023'], ['He should run on the machine for _ minutes.', 'ten', '10']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Ms Hoai has seen Min-ho many times.', 1], ['Min-ho didn’t catch the bus.', 0], ['There are only two days before the match.', 0], ['Min-ho’s trainers are old and dirty.', 1], ['Min-ho has run on the machine for forty seconds.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
