// The content of Lesson 5. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l5',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['hobby', '/ˈhɒbi/', 'A1', 'I want to start a new hobby.', 'sở thích', 'Tôi muốn bắt đầu một sở thích mới.', 'n'],
    ['swimming', '/ˈswɪmɪŋ/', 'A1', 'We go swimming on Sunday.', 'môn bơi, việc bơi lội', 'Chúng tôi đi bơi vào Chủ nhật.', 'n'],
    ['music', '/ˈmjuːzɪk/', 'A1', 'I listen to music on the bus.', 'âm nhạc', 'Tôi nghe nhạc trên xe buýt.', 'n'],
    ['guitar', '/ɡɪˈtɑː/', 'A1', 'He plays the guitar.', 'đàn ghi-ta', 'Anh ấy chơi đàn ghi-ta.', 'n'],
    ['enjoy', '/ɪnˈdʒɔɪ/', 'A1', 'They enjoy the game.', 'thích, tận hưởng', 'Họ thích trò chơi đó.', 'v'],
    ['sometimes', '/ˈsʌmtaɪmz/', 'A1', 'I sometimes cook dinner.', 'đôi khi, thỉnh thoảng', 'Tôi thỉnh thoảng nấu bữa tối.', 'adv'],
    ['favourite', '/ˈfeɪvərɪt/', 'A1', 'Blue is my favourite colour.', 'yêu thích nhất', 'Màu xanh dương là màu tôi yêu thích nhất.', 'adj'],
    ['relax', '/rɪˈlæks/', 'A1', 'I relax at home after work.', 'thư giãn, nghỉ ngơi', 'Tôi thư giãn ở nhà sau giờ làm.', 'v'],
    ['reading', '/ˈriːdɪŋ/', 'A1', 'My sister loves reading.', 'việc đọc sách', 'Chị tôi rất thích đọc sách.', 'n'],
    ['team', '/tiːm/', 'A1', 'He plays in a football team.', 'đội, nhóm', 'Anh ấy chơi trong một đội bóng đá.', 'n'],
    ['cinema', '/ˈsɪnəmə/', 'A1', 'Let’s go to the cinema!', 'rạp chiếu phim', 'Mình đi xem phim ở rạp đi!', 'n'],
    ['activity', '/ækˈtɪvəti/', 'A1', 'Running is a healthy activity.', 'hoạt động', 'Chạy bộ là một hoạt động tốt cho sức khỏe.', 'n'],
    ['chess', '/tʃes/', 'A2*', 'My uncles often play chess.', 'cờ vua', 'Các chú của tôi thường chơi cờ vua.', 'n'],
    ['creative', '/kriˈeɪtɪv/', 'A2', 'She’s a creative person. She makes her own bags.', 'sáng tạo', 'Cô ấy là một người sáng tạo. Cô ấy tự làm túi xách.', 'adj'],
    ['leisure', '/ˈleʒə/', 'B1', 'What are your favourite leisure activities?', 'sự giải trí, thời gian rảnh', 'Các hoạt động giải trí bạn yêu thích là gì?', 'n']],
  // One common phrase for each word: [phrase, Vietnamese]. The clip is sound/c-<word>.mp3.
  phrases: {
    'hobby': ['start a new hobby', 'bắt đầu một sở thích mới'],
    'swimming': ['go swimming', 'đi bơi'],
    'music': ['listen to music', 'nghe nhạc'],
    'guitar': ['play the guitar', 'chơi đàn ghi-ta'],
    'enjoy': ['enjoy the game', 'thích trò chơi'],
    'sometimes': ['sometimes cook dinner', 'thỉnh thoảng nấu bữa tối'],
    'favourite': ['my favourite colour', 'màu tôi yêu thích nhất'],
    'relax': ['relax at home', 'thư giãn ở nhà'],
    'reading': ['love reading', 'rất thích đọc sách'],
    'team': ['a football team', 'đội bóng đá'],
    'cinema': ['go to the cinema', 'đi xem phim ở rạp'],
    'activity': ['a healthy activity', 'hoạt động tốt cho sức khỏe'],
    'chess': ['play chess', 'chơi cờ vua'],
    'creative': ['a creative person', 'một người sáng tạo'],
    'leisure': ['leisure activities', 'các hoạt động giải trí'] },
  // Easier words for free time. They count as words of the lesson too.
  more: [
    ['football', '/ˈfʊtbɔːl/', 'A1', 'The boys play football after school.', 'bóng đá', 'Các cậu bé chơi bóng đá sau giờ học.', 'n'],
    ['film', '/fɪlm/', 'A1', 'It’s a very funny film.', 'bộ phim', 'Đó là một bộ phim rất vui.', 'n'],
    ['game', '/ɡeɪm/', 'A1', 'This game is easy.', 'trò chơi', 'Trò chơi này dễ.', 'n'],
    ['sing', '/sɪŋ/', 'A1', 'My mother sings in the kitchen.', 'hát', 'Mẹ tôi hát trong bếp.', 'v'],
    ['dance', '/dɑːns/', 'A1', 'They dance in the park.', 'nhảy, múa', 'Họ nhảy múa trong công viên.', 'v'],
    ['draw', '/drɔː/', 'A1', 'The children draw boats.', 'vẽ', 'Bọn trẻ vẽ những chiếc thuyền.', 'v'],
    ['free', '/friː/', 'A1', 'Are you free this evening?', 'rảnh', 'Tối nay bạn có rảnh không?', 'adj'],
    ['often', '/ˈɒfn/', 'A1', 'I often call my grandmother.', 'thường, hay', 'Tôi thường gọi điện cho bà.', 'adv']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { hobby: 'hobb(?:y|ies)', enjoy: 'enjoy(?:s|ed|ing)?', relax: 'relax(?:es|ed|ing)?', team: 'teams?', cinema: 'cinemas?', activity: 'activit(?:y|ies)', film: 'films?', game: 'games?', sing: 's(?:ings?|ang|inging)', dance: 'danc(?:es?|ed|ing)', draw: 'draw(?:s|ing)?', favourite: 'favou?rite', guitar: 'guitars?' },
  // Free time, the big picture. [key, name, sentence, his or her]
  towns: [['t1', 'Linh', 'She reads every night.', 'her'], ['t2', 'Min-ho', 'He often plays the guitar.', 'his'], ['t3', 'Trang', 'She sometimes goes to the cinema.', 'her'], ['t4', 'Phong', 'He plays football in a team.', 'his'], ['t5', 'Emma', 'She goes swimming on Sunday.', 'her'], ['t6', 'Yen', 'She listens to music in her garden.', 'her'], ['t7', 'Daniel', 'He cooks for his friends.', 'his'], ['t8', 'Mr Sau', 'He plays chess with his brother.', 'his']],
  pairs: [['eat', 'it'], ['leave', 'live'], ['seat', 'sit'], ['feel', 'fill'], ['sheep', 'ship']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/iː/', w: 'team', pose: 'ee', air: 'mouth', voice: 1, how: ['Smile a little. Lift the front of your tongue high in your mouth.', 'Use your voice and make the sound long: eeee.', 'Hold it: team. If it is short, people hear “Tim”.'] },
    { s: '/ɪ/', w: 'swim', pose: 'ih', air: 'mouth', voice: 1, how: ['Relax your lips. Do not smile.', 'Your tongue is a little lower than for /iː/.', 'Use your voice. Make the sound short: swim.'] },
    { s: '/ŋ/', w: 'reading', pose: 'velarnose', air: 'nose', voice: 1, how: ['Lift the back of your tongue and stop the air in your mouth.', 'Let the air go out through your nose. Use your voice.', 'Do not say /ɡ/ at the end: reading, swimming.'] },
    { s: '/ʒ/', w: 'leisure', pose: 'back', air: 'mouth', voice: 1, how: ['Your mouth is the same as for /ʃ/ in finish: pull your tongue back and make your lips round.', 'Now use your voice. Put your hand on your neck. You can feel it.', 'Do not say /z/ or /j/: lei-sure.'] },
    { s: '/tʃ/', w: 'chess', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, stop: 1, how: ['Put your tongue behind your top teeth and stop the air.', 'Make your lips round. Let the air go: ch!', 'Push out more air than for the Vietnamese ch.'] }],
  aloud: ['Do you read in the evening?', 'We meet the team every week.', 'She enjoys swimming with her sister.', 'Is this film at the cinema?', 'He sometimes plays the guitar in his free time.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Present simple: questions', lead: 'Use <b>do</b> or <b>does</b> to ask about routines, hobbies and likes. With <b>he, she, it</b>, use <b>does</b>. The verb after it has no -s.',
    // [subject, type, example, clip]
    own: [['I, you, we, they', 'Question', '{Do} you {play} chess?', 8], ['he, she, it', 'Question', '{Does} she {play} chess?', 9], ['I, you, we, they', 'Short answers', 'Yes, I {do}. / No, I {don’t}.', 10], ['he, she, it', 'Short answers', 'Yes, she {does}. / No, she {doesn’t}.', 11]],
    names: [['100%', '[always]', 'I [always] read at night.', 12], ['80%', '[usually]', 'He [usually] plays on Friday.', 13], ['60%', '[often]', 'They [often] go to the cinema.', 14], ['30%', '[sometimes]', 'She [sometimes] sings.', 15], ['0%', '[never]', 'We [never] dance.', 19]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the words for how often and when
    patterns: [
      ['Yes/No question', '{Do / Does} + subject + {verb} …?', '{Does} your brother {like} football?', 'g-5'],
      ['What, when, where …', 'question word + {do / does} + subject + {verb} …?', 'What {do} you {do} in your free time?', 'g-6'],
      ['How often …?', 'How often + {do / does} + subject + {verb} …?', 'How often {does} she {go} swimming?', 'g-7'],
      ['Likes', 'subject + {like / love / enjoy} + {verb + -ing}', 'I {love reading}, but I {don’t like running}.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Ask about hobbies', 'linh', '{Do} you {play} the guitar?', 'g-1', 'Answer with Yes, I do or No, I don’t. Do not say Yes, I play.'],
      ['Ask about another person', 'minho', '{Does} Trang {enjoy} her English class?', 'g-2', 'Does has the -s, so the verb has no -s.'],
      ['Ask for information', 'emma', 'Where {do} your friends {meet}?', 'g-3', 'The question word comes first, then do or does.'],
      ['Say how often', 'trang', 'I [often] {go} to the cinema. I’m [sometimes] late.', 'g-4', 'Often and sometimes go before the verb, but after am, is, are.'],
      ['Say what you like', 'daniel', 'I {enjoy cooking}. My sister {hates cooking}!', 'g-17', 'After like, love, enjoy and hate, use verb + -ing.'],
      ['Start a conversation', 'nam', 'I love football. {Do} you {like} it too?', 'g-18', 'Say something about you, then ask. It’s friendly.']],
    notes: [
      ['play, go or do', '<b>play</b> football, <b>play</b> chess, <b>play</b> the guitar · <b>go</b> swimming, <b>go</b> running · <b>do</b> yoga, <b>do</b> sport'],
      ['How often?', '<b>every</b> day, <b>every</b> week, <b>once</b> a week, <b>twice</b> a month. Put these words at the end: I go swimming <b>once a week</b>.'],
      ['be or do', '<b>Are you</b> free? <b>Is she</b> creative? (be + adjective) · <b>Do you</b> relax? <b>Does she</b> sing? (do + verb). Do not use both: not Are you like music?']],
    // [wrong, right, why]
    careful: [
      ['You like music?', 'Do you like music?', 'A question needs do or does.'],
      ['Does she plays chess?', 'Does she play chess?', 'No -s after does.'],
      ['Are you play the guitar?', 'Do you play the guitar?', 'Before a verb, use do, not are.'],
      ['Do he like football?', 'Does he like football?', 'he, she, it: does.'],
      ['Where you play?', 'Where do you play?', 'After where, when and what, use do or does.'],
      ['I enjoy to swim.', 'I enjoy swimming.', 'After enjoy, use verb + -ing.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Dao', 'Rinh', 'Phong'], points: {
    do: ['Do or Does', 'I, you, we, they → <b>Do</b>. He, she, it and one person → <b>Does</b>.'],
    base: ['The verb after does', 'No -s after does: Does she <b>play</b>?'],
    short: ['Short answers', 'Do you …? → Yes, I <b>do</b>. Does he …? → No, he <b>doesn’t</b>.'],
    wh: ['Questions with what, where, when, how often', 'Question word + <b>do / does</b> + person + verb: Where <b>do</b> you <b>play</b>?'],
    be: ['be or do', 'Adjective → <b>Are you</b> free? Verb → <b>Do you</b> relax?'],
    adv: ['The place of often and sometimes', 'Before the verb: I <b>often</b> sing. After be: I’m <b>sometimes</b> late.'],
    ing: ['like, love, enjoy, hate + -ing', 'I enjoy <b>swimming</b>. She loves <b>reading</b>.'] },
  items: [
    { t: 'pick', q: '_ you like music?', o: ['Do', 'Does', 'Are'], a: 'Do', p: 'do' },
    { t: 'pick', q: '_ your sister play chess?', o: ['Do', 'Is', 'Does'], a: 'Does', p: 'do' },
    { t: 'pick', q: '_ they meet on Friday?', o: ['Are', 'Do', 'Does'], a: 'Do', p: 'do' },
    { t: 'pick', q: 'Does Min-ho _ the guitar?', o: ['plays', 'play', 'playing'], a: 'play', p: 'base' },
    { t: 'pick', q: 'Does the film _ at seven?', o: ['start', 'starts', 'is start'], a: 'start', p: 'base' },
    { t: 'pick', q: 'Does Emma _ a hobby?', o: ['has', 'haves', 'have'], a: 'have', p: 'base' },
    { t: 'pick', q: 'Do you sing? Yes, I _.', o: ['sing', 'do', 'am'], a: 'do', p: 'short' },
    { t: 'pick', q: 'Does he dance? No, he _.', o: ['doesn’t', 'don’t', 'isn’t'], a: 'doesn’t', p: 'short' },
    { t: 'pick', q: 'Do they enjoy it? No, they _.', o: ['aren’t', 'doesn’t', 'don’t'], a: 'don’t', p: 'short' },
    { t: 'pick', q: 'Where _ you play football?', o: ['do', 'are', 'does'], a: 'do', p: 'wh' },
    { t: 'pick', q: 'How often _ she go swimming?', o: ['is', 'does', 'do'], a: 'does', p: 'wh' },
    { t: 'pick', q: '_ you free on Sunday?', o: ['Do', 'Does', 'Are'], a: 'Are', p: 'be' },
    { t: 'pick', q: '_ she creative?', o: ['Is', 'Does', 'Do'], a: 'Is', p: 'be' },
    { t: 'pick', q: 'I enjoy _ in the evening.', o: ['read', 'reading', 'to read'], a: 'reading', p: 'ing' },
    { t: 'pick', q: 'My brother loves _.', o: ['swims', 'swim', 'swimming'], a: 'swimming', p: 'ing' },
    { t: 'judge', q: 'Do your mother like films?', fix: 'Does your mother like films?', p: 'do' },
    { t: 'judge', q: 'Do Nam and Mai play chess?', p: 'do' },
    { t: 'judge', q: 'Does he plays in a team?', fix: 'Does he play in a team?', p: 'base' },
    { t: 'judge', q: 'Does your team win every game?', p: 'base' },
    { t: 'judge', q: 'Do you like it? Yes, I like.', fix: 'Do you like it? Yes, I do.', p: 'short' },
    { t: 'judge', q: 'What you do at the weekend?', fix: 'What do you do at the weekend?', p: 'wh' },
    { t: 'judge', q: 'When does the club open?', p: 'wh' },
    { t: 'judge', q: 'Are you play football?', fix: 'Do you play football?', p: 'be' },
    { t: 'judge', q: 'I go often to the cinema.', fix: 'I often go to the cinema.', p: 'adv' },
    { t: 'judge', q: 'She is sometimes late.', p: 'adv' },
    { t: 'judge', q: 'We enjoy to dance.', fix: 'We enjoy dancing.', p: 'ing' },
    { t: 'order', a: 'Do|you|play|the|guitar|?', p: 'do' },
    { t: 'order', a: 'Does|she|like|reading|?', p: 'base' },
    { t: 'order', a: 'What|do|you|do|at|the|weekend|?', p: 'wh' },
    { t: 'order', a: 'How|often|does|he|go|swimming|?', p: 'wh' },
    { t: 'order', a: 'I|sometimes|play|chess|with|my|uncle|.', p: 'adv' },
    { t: 'order', a: 'My|friends|love|playing|football|.', p: 'ing' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['Do', 'd:D|JH ə:AH|UW|UH|IH?'], ['you', 'j:Y? uː:UW|UH|AH|IH'], ['read', 'ˈr:R iː:IY|IH d:D?'], ['in', 'ɪ:IH|AH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['evening?', 'ˈiː:IY|IH? v:V n:N ɪ:IH|IY|AH ŋ:NG']],
    [['We', 'w:W iː:IY|IH'], ['meet', 'ˈm:M iː:IY|IH t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['team', 'ˈt:T iː:IY|IH m:M'], ['every', 'ˈe:EH|AE v:V r:R i:IY|IH'], ['week.', 'ˈw:W iː:IY|IH k:K']],
    [['She', 'ʃ:SH iː:IY|IH'], ['enjoys', 'ɪ:IH|EH|AH|IY n:N ˈdʒ:JH ɔɪ:OY|AO z:Z'], ['swimming', 'ˈs:S w:W ɪ:IH|IY|AH m:M ɪ:IH|IY|AH ŋ:NG'], ['with', 'w:W ɪ:IH|IY|AH ð:DH|TH|D'], ['her', 'h:HH? ə:ER|AH|EH|UH|AO?'], ['sister.', 'ˈs:S ɪ:IH|IY s:S t:T ə:AH|IH|EH|AE|ER|AA|UH?']],
    [['Is', 'ɪ:IH|IY|AH z:Z'], ['this', 'ð:DH? ɪ:IH|IY|AH s:S'], ['film', 'ˈf:F ɪ:IH|IY|EH l:L m:M'], ['at', 'ə:AE|AH|EH|IH t:T?'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['cinema?', 'ˈs:S ɪ:IH|IY|EH n:N ə:AH|IH|EH|UH? m:M ə:AH|AA|ER|EH|IH|AE?']],
    [['He', 'h:HH? iː:IY|IH'], ['sometimes', 'ˈs:S ʌ:AH|AA|AE m:M t:T aɪ:AY m:M z:Z'], ['plays', 'ˈp:P l:L eɪ:EY|EH z:Z'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['guitar', 'ɡ:G ɪ:IH|AH|IY|UH? ˈt:T ɑː:AA|AE|AH|AO|AY'], ['in', 'ɪ:IH|AH|IY n:N'], ['his', 'h:HH? ɪ:IH|IY|AH z:Z'], ['free', 'ˈf:F r:R iː:IY|IH'], ['time.', 'ˈt:T aɪ:AY m:M']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['bored', '/bɔːd/', 'not happy because you have nothing to do'], ['terrible', '/ˈterəbl/', 'very bad'], ['dish', '/dɪʃ/', 'food that you cook for a meal'], ['stomach', '/ˈstʌmək/', 'the part of your body where food goes']],
  dialogue: [['Trang', 'Hi, Daniel! You look sad. What’s the problem?'], ['Daniel', 'I’m not sad, I’m bored! I study all week, and I don’t do anything at the weekend. I need a hobby.'], ['Trang', 'Good idea! The Youth House has a lot of clubs. Do you like music? There’s a guitar club on Friday evening.'], ['Daniel', 'I love music, but I’m terrible at the guitar. My sister always leaves the room when I play!'], ['Trang', 'OK, no guitar. What about swimming?'], ['Daniel', 'I enjoy swimming, but I go with Min-ho every Sunday. I want something new.'], ['Trang', 'Do you play chess? The chess club meets on Saturday morning, and it’s free.'], ['Daniel', 'I sometimes play with my dad, but it’s a very quiet game. I sit and read all week. I want to move and talk to people!'], ['Trang', 'Move and talk. Well, there’s a cooking club. First they go to the market together. Then they cook, and they eat.'], ['Daniel', 'That sounds great! Does the teacher cook food from the Mekong Delta?'], ['Trang', 'Yes, she does. They make a different dish every week. My favourite is sour fish soup.'], ['Daniel', 'When does it start?'], ['Trang', 'At eight o’clock on Saturday morning. A lesson is fifty thousand dong.'], ['Daniel', 'Perfect. What do I need?'], ['Trang', 'Only an empty stomach! So don’t have breakfast before the lesson.'], ['Daniel', 'No problem. See you on Saturday!']],
  times: [[0.05,0.32,0.68,0.78,1.0,1.72,1.92,2.02,2.44],[0.05,0.15,0.42,0.85,1.08,1.9,2.05,2.4,2.65,3.28,3.38,3.48,3.68,3.85,4.28,4.35,4.45,5.55,5.7,5.92,6.05,6.33],[0.05,0.22,1.15,1.25,1.5,1.75,1.88,1.95,2.12,2.22,2.65,2.78,2.88,3.08,3.82,4.03,4.1,4.53,4.75,4.9,5.32,5.68],[0.05,0.25,0.57,1.27,1.42,1.72,2.22,2.3,2.4,3.52,3.75,4.18,4.58,4.88,5.03,5.38,5.5,5.68,6.13],[0.05,0.5,0.65,1.32,1.45,1.75,2.17],[0.05,0.2,0.8,1.38,1.52,1.68,1.92,2.1,2.65,3.0,3.95,4.08,4.38,4.85,5.14],[0.02,0.15,0.25,0.52,1.4,1.5,1.78,2.05,2.3,2.45,2.95,3.32,3.42,3.65,3.96],[0.05,0.2,0.75,1.0,1.18,1.4,1.9,2.02,2.12,2.2,2.58,3.1,3.95,4.2,4.5,4.68,5.0,5.28,6.1,6.22,6.38,6.48,6.75,6.9,7.2,7.32,7.66],[0.05,0.28,0.42,1.2,1.42,1.62,1.7,2.05,2.85,3.15,3.28,3.48,3.55,3.65,4.03,4.62,4.8,4.97,5.28,5.38,5.55,5.87],[0.05,0.32,0.78,1.62,1.8,1.95,2.42,2.72,3.1,3.25,3.38,3.88,4.26],[0.05,0.38,0.5,0.82,0.92,1.1,1.18,1.48,1.75,2.05,3.0,3.22,3.68,3.8,4.1,4.35,4.62],[0.05,0.18,0.35,0.52,1.0],[0.05,0.18,0.4,0.68,0.85,1.3,2.2,2.3,2.68,2.82,3.12,3.55,3.86],[0.05,0.92,1.05,1.2,1.35,1.69],[0.05,0.38,0.48,0.78,1.48,1.62,1.8,2.0,2.5,2.78,2.88,3.26],[0.05,0.32,1.08,1.27,1.38,1.62,2.11]],
  items: [
    { q: 'Why does Daniel want a hobby?', o: ['He has a lot of work.', 'He is bored at the weekend.', 'He doesn’t have any friends.', 'His sister has a hobby.'], a: 1, why: '“I’m bored! I study all week, and I don’t do anything at the weekend.”' },
    { q: 'Why is the guitar club not right for Daniel?', o: ['It’s on Friday.', 'He doesn’t like music.', 'He isn’t good at the guitar.', 'His sister is in the club.'], a: 2, why: '“I love music, but I’m terrible at the guitar.”' },
    { q: 'What does Daniel say about chess?', o: ['He doesn’t know the game.', 'It’s expensive.', 'He plays every Sunday.', 'It’s too quiet for him.'], a: 3, why: '“It’s a very quiet game … I want to move and talk to people!”' },
    { q: 'What do people in the cooking club do first?', o: ['They go to the market.', 'They cook a soup.', 'They have breakfast.', 'They talk about food.'], a: 0, why: '“First they go to the market together. Then they cook, and they eat.”' },
    { q: 'What does Trang tell Daniel to do?', o: ['Bring some fish', 'Come without breakfast', 'Pay on Friday', 'Come at nine o’clock'], a: 1, why: '“Only an empty stomach! So don’t have breakfast before the lesson.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.35,1.08,1.2,1.35,1.48,1.85,2.1,2.33,3.1,3.2,3.35,3.58,3.72,4.03,4.41],[0.05,0.62,0.78,1.08,1.68],[0.05,0.55,0.78,1.02,1.5,2.31],[0.05,1.05,1.23,1.35,1.5,2.2,2.33,2.6,2.92,3.48,3.94],[0.02,0.15,0.28,0.62,0.85,0.92,1.08,1.59],[0.05,0.5,0.68,1.42,1.58,2.0,2.12,3.22,3.4,4.03,4.3,4.68,4.8,5.24],[0.05,0.15,0.28,0.4,0.62,0.82,1.46],[0.05,0.62,0.8,1.3,1.45,1.72,1.82,2.38,2.52,2.7,2.9,3.22,4.05,4.25,4.68,4.9,5.22,5.37],[0.05,0.25,0.65,0.8,0.98,1.1,1.23,1.91],[0.05,0.18,0.42,0.82,1.02,1.45,2.22,2.38,2.75,2.92,3.4,4.15,4.28,4.68,4.9,5.22],[0.05,0.42,0.57,0.88,1.6,1.75,2.0,2.12,2.25,2.55,2.82,3.15]],
  dialogue: [['Linh', 'Hi, Min-ho! I have a survey about free time. Are you free for five minutes?'], ['Min-ho', 'Sure. I love questions!'], ['Linh', 'Great. What’s your favourite activity?'], ['Min-ho', 'Football! I’m in a team. We play every Tuesday evening.'], ['Linh', 'Do you often go to the cinema?'], ['Min-ho', 'No, I don’t. The tickets are expensive. I sometimes watch films at home.'], ['Linh', 'And do you play any music?'], ['Min-ho', 'Yes, I do. I play the guitar, but I’m not very good. My neighbours don’t like it!'], ['Linh', 'Oh no! So how do you relax?'], ['Min-ho', 'I go swimming on Sunday morning. The pool is quiet then. What about you, Linh?'], ['Linh', 'Me? I love reading. I read for an hour every night.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What do you do in your free time?', ['In my free time I …', 'I often …, and I sometimes …']],
    ['What’s your favourite hobby? Why do you like it?', ['My favourite hobby is … because …', 'I love …. It helps me relax.']],
    ['Do you like music? What kind of music?', ['Yes, I do. I listen to …', 'I love …, but I don’t like …']],
    ['How often do you play sport?', ['I play … once a week.', 'I never play sport, but I …']],
    ['Do you often go to the cinema?', ['Yes, I do. I go with …', 'No, I don’t. I usually watch films …']],
    ['Do you like reading? What do you read?', ['Yes, I do. I read …', 'Not really. I prefer …']],
    ['What does your best friend do in his or her free time?', ['He / She often …', 'He / She enjoys …, but he / she doesn’t …']],
    ['What do people in your town do in the evening?', ['They often … in the park.', 'Young people …, and old people …']],
    ['How do you relax after a hard day?', ['I usually … because …', 'First I …, and then I …']],
    ['What new hobby do you want to try?', ['I want to try … because …', 'I don’t play …, but I want to learn.']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. You go swimming on Sunday morning, you love reading and old films, you are terrible at the guitar, your daughter is seven and draws on everything, your husband plays football with the other nurses, and your family sometimes goes to the cinema on Friday.',
    lesson: 'free time and hobbies, with present simple questions (Do you …? Does she …? What do you …?), often, sometimes, never, and like, love, enjoy + -ing.',
    first: 'Hi! It’s Emma. It’s Friday, so I’m happy! What do you like doing in your free time?',
    hints: ['In my free time I …', 'I love … because …', 'I often …, but I never …'], words: ['hobby', 'enjoy', 'relax', 'favourite'],
    goals: ['the learner’s favourite hobby and why he or she likes it', 'how often the learner does it and with whom', 'music, films or books the learner likes', 'sport: does the learner play in a team or watch it', 'something the learner doesn’t enjoy doing', 'what a friend or a person in the family does in his or her free time', 'how the learner relaxes after a hard day', 'the learner asks Emma one question with Do you …? or What do you …? (invite them to ask it)'] },
  react: ['And you? What do you like doing?', 'Really? How often do you do that?', 'Me too! I love it.', 'I don’t. It’s too difficult for me!', 'That sounds fun!'],
  extra: [['once a week', '/ˌwʌns ə ˈwiːk/', 'A1*', 'I go swimming once a week.'], ['good at', '/ˈɡʊd ət/', 'A1*', 'My brother is good at drawing.'], ['interested in', '/ˈɪntrəstɪd ɪn/', 'A1*', 'I’m interested in old films.']],
  model: 'I work in the afternoon, so I don’t have a lot of free time. My favourite hobby is reading. I read every night before going to bed because it helps me relax. I often go to the cinema with my friend Thao, but we don’t like sad films. I play badminton once a week. I’m not very good at it, but I enjoy it! At the weekend I love cooking for my friends.'
};
LESSON.sample = ['What do you do in your free time?', 'I play football, and I listen to music.'];      // the two examples in the Start tab
// What you see and hear when you press a part of the big picture.
LESSON.spot = ([, n, s, h]) => `What does ${n} do in ${h} free time? ${s}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/iː/', '/ɪ/'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['guitar', 'team', 'cinema', 'reading'], ['swimming', 'chess', 'music', 'hobby'], ['chess', 'reading', 'relax', 'cinema'], ['cinema', 'team', 'swimming', 'creative'], ['team', 'guitar', 'reading', 'chess'], ['relax', 'swimming', 'team', 'music'], ['reading', 'cinema', 'guitar', 'enjoy'], ['creative', 'chess', 'swimming', 'music'], ['music', 'reading', 'team', 'chess'], ['sometimes', 'swimming', 'guitar', 'cinema']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Which verb goes with it? Choose play, go, watch or listen.', items: [['_ the guitar', 'play'], ['_ swimming', 'go'], ['_ a film', 'watch'], ['_ to music', 'listen'], ['_ chess with a friend', 'play'], ['_ to the cinema', 'go'], ['_ TV', 'watch'], ['_ in a football team', 'play'], ['_ dancing', 'go'], ['_ to the radio', 'listen']].map(([q, a]) => ({ q, a, o: ['play', 'go', 'watch', 'listen'], hint: 'Games and instruments: play. Activities with -ing: go. With your eyes: watch. With your ears: listen to.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“It’s very hot today!” “Let’s _. The pool is open.”', 'go swimming', 'swimming'], ['“There’s a new film this week.” “Great! Let’s _ on Friday.”', 'go to the cinema', 'cinema'], ['“Do you go out on Sunday?” “No, I usually _ with a good book.”', 'relax at home', 'relax'], ['“I’m bored. I only watch TV.” “Then _. Try drawing or cooking!”', 'start a new hobby', 'hobby'], ['“Is your brother good at music?” “Yes, he can sing and _.”', 'play the guitar', 'guitar'], ['“What’s that board for?” “My uncles _ in the evening.”', 'play chess', 'chess'], ['“She makes all these bags.” “Wow, she’s _!”', 'a creative person', 'creative'], ['“How many players are there in _?” “Eleven.”', 'a football team', 'team'], ['“I want to feel better. What can I do?” “Walk every day. It’s _, and it’s free.”', 'a healthy activity', 'activity'], ['“What can people do at the new centre?” “A lot! There are ten _, for example dancing and chess.”', 'leisure activities', 'leisure']].map(([q, a, w]) => ({ q, a, o: ['a creative person', 'a football team', 'a healthy activity', 'go swimming', 'go to the cinema', 'leisure activities', 'play chess', 'play the guitar', 'relax at home', 'start a new hobby'], after: 'c-' + w })) },
  e3: { title: 'Exercise 3', say: 'Which sound does the word have: long /iː/ or short /ɪ/? Say the word, then choose. After your answer you hear the word.', items: [['team', 0], ['swim', 1], ['film', 1], ['read', 0], ['sing', 1], ['free', 0], ['week', 0], ['win', 1], ['quick', 1], ['meet', 0]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], ipa: 1, after: 'x-' + w, hint: 'The letters ee and ea are usually long: /iː/. One letter i between consonants is usually short: /ɪ/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['eat', 'it', 1], ['leave', 'live', 0], ['seat', 'sit', 1], ['feel', 'fill', 0], ['sheep', 'ship', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['_ you like swimming?', 'Do', ['Do', 'Does', 'Are']], ['_ your father play chess?', 'Does', ['Do', 'Does', 'Is']], ['Does Linh _ reading?', 'enjoy', ['enjoys', 'enjoy', 'enjoying']], ['Where _ they play football?', 'do', ['do', 'does', 'are']], ['“Does she sing?” “Yes, she _.”', 'does', ['sings', 'is', 'does']], ['“Do you dance?” “No, I _.”', 'don’t', ['don’t', 'doesn’t', 'am not']], ['What _ Min-ho do on Sunday?', 'does', ['do', 'does', 'is']], ['_ you free this evening?', 'Are', ['Do', 'Does', 'Are']], ['How often _ your friends go to the cinema?', 'do', ['does', 'do', 'are']], ['I love _ to music.', 'listening', ['listen', 'listening', 'listens']]].map(([q, a, o]) => ({ q, a, o, hint: 'Look for the person: he, she, it and one person take does. Then look for the verb. No verb, only an adjective? Use am, is or are.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['Do your sister play the guitar?', 'Does your sister play the guitar?', 'One person: Do or Does?'], ['Does he likes football?', 'Does he like football?', 'Does the verb take -s after does?'], ['Are you go swimming on Sunday?', 'Do you go swimming on Sunday?', 'There is a verb: be or do?'], ['What you do in the evening?', 'What do you do in the evening?', 'Which word is missing after what?'], ['Does they enjoy the film?', 'Do they enjoy the film?', 'They: Do or Does?'], ['I enjoy to read.', 'I enjoy reading.', 'Which form comes after enjoy?'], ['We go often to the cinema.', 'We often go to the cinema.', 'Where does often go?'], ['Where does Linh works?', 'Where does Linh work?', 'Does the verb take -s after does?'], ['Do you like music? Yes, I like.', 'Do you like music? Yes, I do.', 'Which word do you need in a short answer?'], ['How often you play chess?', 'How often do you play chess?', 'Which word is missing after how often?']].map(([big, a, hint]) => ({ big, a: [a], long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Write a question in the present simple. Example: Linh / like / music → Does Linh like music?', items: [
    ['you / play / the guitar', 'Do you play the guitar?'], ['your brother / enjoy / swimming', 'Does your brother enjoy swimming?'], ['what / you / do / at the weekend', 'What do you do at the weekend?'], ['they / often / go / to the cinema', 'Do they often go to the cinema?'], ['where / she / play / football', 'Where does she play football?'], ['your parents / like / dancing', 'Do your parents like dancing?'], ['when / the film / start', 'When does the film start?'], ['Emma / have / a hobby', 'Does Emma have a hobby?'], ['how often / you / read', 'How often do you read?'], ['how / your friends / relax', 'How do your friends relax?']].map(([big, a]) => ({ big, a: [a], long: 1, hint: 'Question word first, then do or does, then the person, then the verb without -s.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: Do she sing? → Does she sing?', items: [
    ['Do Mr Loc play chess every day?', 'Does Mr Loc play chess every day?', 'One person: Do or Does?'], ['Does your friend plays in a team?', 'Does your friend play in a team?', 'Does the verb take -s after does?'], ['You like this film?', 'Do you like this film?', 'Which word starts the question?'], ['When you go swimming?', 'When do you go swimming?', 'Which word is missing after when?'], ['Is he play the guitar?', 'Does he play the guitar?', 'There is a verb: be or do?'],
    ['I sometimes am late.', 'I am sometimes late.', 'With am, is and are, where does sometimes go?'], ['She loves to reading.', 'She loves reading.', 'Do you need to?'], ['Do you creative?', 'Are you creative?', 'Creative is an adjective: be or do?'], ['Does they dance? No, they don’t.', 'Do they dance? No, they don’t.', 'They: Do or Does?'], ['My team never doesn’t win.', 'My team never wins.', 'Never is negative. Do you need doesn’t?']].map(([big, a, hint]) => ({ big, a: [a, ...(a == 'I am sometimes late.' ? ['Sometimes I am late.'] : [])], long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['Something you like doing in your free time.', 'hobby', ['team', 'hobby', 'cinema', 'sometimes']], ['A group of people who play a game together.', 'team', ['team', 'chess', 'music', 'leisure']], ['A place where you watch films.', 'cinema', ['guitar', 'reading', 'cinema', 'activity']], ['A quiet game for two people on a board.', 'chess', ['swimming', 'music', 'team', 'chess']], ['The time when you don’t work or study.', 'leisure', ['creative', 'leisure', 'enjoy', 'favourite']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['guitar', 'music', 'favourite', 'creative', 'swimming'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: w == 'favourite' ? ['favourite', 'favorite'] : [w] })),
    ...[['The students _ the game. They want to play it again!', 'enjoy'], ['After a hard day, I _ in the garden with a cup of tea.', 'relax'], ['I usually walk to school, but I _ go by bus.', 'sometimes'], ['She has two hundred books, because she loves _.', 'reading'], ['Running is a healthy _ for young and old people.', 'activity']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['play …', 'swimming', ['chess', 'the guitar', 'football', 'swimming'], 'swimming'], ['listen to …', 'a picture', ['music', 'the radio', 'a picture', 'a song'], 'music'], ['go …', 'football', ['swimming', 'dancing', 'to the cinema', 'football'], 'cinema'], ['enjoy …', 'to swim', ['the film', 'to swim', 'reading', 'cooking'], 'enjoy'], ['relax …', 'a cup of tea', ['at home', 'in the garden', 'a cup of tea', 'with a book'], 'relax']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Linh and Min-ho. Write one word.', items: [['Linh has a _ about free time.', 'survey'], ['Min-ho is in a football _.', 'team'], ['They play every _ evening.', 'Tuesday'], ['He sometimes watches films at _.', 'home'], ['He plays the _, but he isn’t very good.', 'guitar'], ['His _ don’t like it.', 'neighbours', 'neighbors'], ['He goes swimming on _ morning.', 'Sunday'], ['Linh reads for an _ every night.', 'hour']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Min-ho doesn’t want to answer questions.', 1], ['Football is his favourite activity.', 0], ['He often goes to the cinema.', 1], ['The pool is quiet on Sunday morning.', 0], ['Linh’s favourite activity is swimming.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
