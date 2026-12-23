// The content of Lesson 3. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l3',
  words: [
    ['tall', '/tɔːl/', 'A1', 'He’s 1 metre 85. He’s tall.', 'cao', 'Anh ấy 1 mét 85. Anh ấy cao.', 'adj'],
    ['short', '/ʃɔːt/', 'A1', 'My grandmother is short.', 'thấp (người), ngắn (tóc)', 'Bà tôi thấp.', 'adj'],
    ['friendly', '/ˈfrendli/', 'A1', 'Our teacher is friendly.', 'thân thiện', 'Giáo viên của chúng tôi thân thiện.', 'adj'],
    ['funny', '/ˈfʌni/', 'A1', 'Dad is funny. We laugh a lot.', 'vui tính, hài hước', 'Ba tôi vui tính. Chúng tôi cười rất nhiều.', 'adj'],
    ['quiet', '/ˈkwaɪət/', 'A1', 'She’s a quiet student.', 'ít nói, trầm tính', 'Cô ấy là một sinh viên ít nói.', 'adj'],
    ['slim', '/slɪm/', 'A2*', 'She’s tall and slim.', 'mảnh mai, thon gọn', 'Cô ấy cao và mảnh mai.', 'adj'],
    ['beard', '/bɪəd/', 'A2*', 'My uncle has got a beard.', 'râu (ở cằm và má)', 'Chú tôi có râu.', 'n'],
    ['curly', '/ˈkɜːli/', 'A2', 'Bong has got curly hair.', 'xoăn, quăn', 'Bông có mái tóc xoăn.', 'adj'],
    ['clever', '/ˈklevə/', 'A2', 'He’s clever and good at maths.', 'thông minh, lanh lợi', 'Anh ấy thông minh và giỏi toán.', 'adj'],
    ['kind', '/kaɪnd/', 'B1', 'Grandma is kind to everyone.', 'tốt bụng, tử tế', 'Bà tốt bụng với mọi người.', 'adj'],
    ['shy', '/ʃaɪ/', 'B1', 'He’s shy with new people.', 'nhút nhát, hay mắc cỡ', 'Anh ấy nhút nhát với người lạ.', 'adj'],
    ['honest', '/ˈɒnɪst/', 'B1', 'She always tells the truth. She’s honest.', 'trung thực, thật thà', 'Cô ấy luôn nói thật. Cô ấy trung thực.', 'adj'],
    ['calm', '/kɑːm/', 'B1', 'She’s never angry. She’s calm.', 'bình tĩnh, điềm tĩnh', 'Cô ấy không bao giờ nổi giận. Cô ấy điềm tĩnh.', 'adj'],
    ['generous', '/ˈdʒenərəs/', 'B1', 'He’s generous with his time and money.', 'rộng rãi, hào phóng', 'Anh ấy rộng rãi cả về thời gian lẫn tiền bạc.', 'adj'],
    ['hard-working', '/ˌhɑːd ˈwɜːkɪŋ/', 'B1*', 'My parents are hard-working.', 'chăm chỉ, siêng năng', 'Cha mẹ tôi chăm chỉ.', 'adj']],
  // Easier words for hair and eyes. They count as words of the lesson too.
  // Easier words. [word, IPA, level, example, Vietnamese, example in Vietnamese]
  more: [
    ['hair', '/heə/', 'A1', 'Her hair is beautiful.', 'tóc', 'Tóc của cô ấy đẹp.', 'n'],
    ['eyes', '/aɪz/', 'A1', 'He’s got big eyes.', 'đôi mắt', 'Anh ấy có đôi mắt to.', 'n pl'],
    ['glasses', '/ˈɡlɑːsɪz/', 'A1*', 'My brother has got glasses.', 'mắt kính', 'Anh trai tôi đeo kính.', 'n pl'],
    ['long', '/lɒŋ/', 'A1', 'She’s got long hair.', 'dài', 'Cô ấy có mái tóc dài.', 'adj'],
    ['straight', '/streɪt/', 'A2', 'My hair is straight.', 'thẳng', 'Tóc tôi thẳng.', 'adj'],
    ['black', '/blæk/', 'A1', 'We’ve got black hair.', 'đen', 'Chúng tôi có tóc đen.', 'adj'],
    ['brown', '/braʊn/', 'A1', 'Emma has got brown hair.', 'nâu', 'Emma có tóc nâu.', 'adj'],
    ['grey', '/ɡreɪ/', 'A1', 'My grandfather’s hair is grey.', 'xám, bạc (tóc)', 'Tóc của ông tôi bạc.', 'adj']],
  // The people in the big picture. [key, name, looks, character]
  towns: [['linh', 'Linh', 'She’s got long black hair.', 'She’s friendly.'], ['minho', 'Min-ho', 'He’s got short black hair and glasses.', 'He’s clever.'], ['trang', 'Trang', 'She’s tall and slim.', 'She’s a little shy.'], ['daniel', 'Daniel', 'He’s very tall, and he’s got brown hair.', 'He’s funny.'], ['emma', 'Emma', 'She’s got long brown hair.', 'She’s calm and kind.'], ['bay', 'Mr Bay', 'He’s short, and he’s got a grey beard.', 'He’s hard-working.'], ['khang', 'Khang', 'He’s got curly black hair.', 'He’s quiet.'], ['bong', 'Bong', 'She’s small, and she’s got curly hair.', 'She’s only two.']],
  pairs: [['back', 'black'], ['go', 'grow'], ['bed', 'bread'], ['side', 'slide'], ['fat', 'flat']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/l/', w: 'long', pose: 'ridge', air: 'mouth', voice: 1, v: 'CwWLgmMk0Z0', how: ['Put the tip of your tongue behind your top teeth. Keep it there.', 'Let the air go out at the sides of your tongue.', 'Use your voice.'] },
    { s: '/r/', w: 'red', pose: 'curl', air: 'mouth', voice: 1, v: 'Lxuo14hjP_8', how: ['Lift the tip of your tongue, but do not touch anything.', 'Make your lips a little round.', 'Use your voice. This is not /l/: for /l/, your tongue touches.'] },
    { s: '/sl/', w: 'slim', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Start with a long /s/: sssss.', 'Now lift the tip of your tongue. It touches behind your top teeth: /l/.', 'Join them: ssslim. Do not say “sə-lim”.'] },
    { s: '/fr/', w: 'friendly', pose: 'bite', then: 'curl', air: 'mouth', voice: 0, how: ['Put your top teeth on your bottom lip and push the air out: fffff.', 'Get your tongue ready for /r/ before you finish /f/.', 'Join them: fffriendly. Do not say “fiendly”.'] },
    { s: '/kl/', w: 'clever', pose: 'velar', then: 'ridge', air: 'mouth', voice: 0, stop: 1, how: ['Lift the back of your tongue and stop the air: /k/.', 'Put the tip of your tongue behind your top teeth at the same time.', 'Let the air go into /l/: clever. Do not say “kə-lever” or “kever”.'] },
    { s: '/ɡr/', w: 'grey', pose: 'velar', then: 'curl', air: 'mouth', voice: 1, stop: 1, how: ['Lift the back of your tongue and stop the air. Use your voice: /ɡ/.', 'Make your lips round for /r/ before you let the air go.', 'Join them: grey. Do not say “gey”.'] }],
  aloud: ['She’s slim and she’s got straight brown hair.', 'My clever friend has got black glasses.', 'My grandfather is quiet, but he’s friendly.', 'He’s got grey hair and brown eyes.', 'The new student is clever and hard-working.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Have got and adjectives', lead: 'Use <b>have got</b> to say what somebody has: hair, eyes, glasses, brothers and sisters. Use <b>adjectives</b> (tall, long, friendly) to say what somebody or something is like.',
    // [subject, type, example, clip]
    own: [['I, you, we, they', 'Positive', '{I’ve got} brown eyes.', 8], ['he, she, it', 'Positive', '{She’s got} brown eyes.', 9], ['I, you, we, they', 'Negative', '{I haven’t got} a beard.', 10], ['he, she, it', 'Negative', '{She hasn’t got} a brother.', 11], ['I, you, we, they', 'Question', '{Have you got} glasses?', 12], ['he, she, it', 'Question', '{Has she got} glasses?', 13], ['I, you, we, they', 'Short answers', 'Yes, I {have}. No, I {haven’t}.', 14], ['he, she, it', 'Short answers', 'Yes, she {has}. No, she {hasn’t}.', 15]],
    names: [['Before a noun', 'adjective + [noun]', 'a {clever} [girl], {short} [hair]', 16], ['After be', 'subject + be + adjective', 'The girl is {clever}. Her hair is {short}.', 17], ['Two adjectives before hair or eyes', 'size + colour + [noun]', '{long black} [hair], {big brown} [eyes]', 18]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the noun
    patterns: [
      ['Positive', 'subject + {have / has got} …', 'My aunt {has got} curly [hair].', 'g-5'],
      ['Negative', 'subject + {haven’t / hasn’t got} …', 'We {haven’t got} a [car].', 'g-6'],
      ['Yes/No question', '{Have / Has} + subject + {got} …?', '{Has} your friend {got} [glasses]?', 'g-7'],
      ['How many …?', 'How many + [noun] + {have / has} + subject + {got}?', 'How many [cousins] {have} you {got}?', 'g-19']],
    // [use, face, example, clip, note]
    uses: [
      ['Age', 'linh', 'She{’s} nineteen.', 'g-1', 'Use be. Do not use have got for age.'],
      ['Height and body', 'daniel', 'My brother {is} tall and slim.', 'g-2', 'Use be. Join two adjectives with and.'],
      ['Character', 'emma', 'Our teacher {is} kind. My cousin {is} shy.', 'g-3', 'Kind, shy and funny are adjectives, so use be.'],
      ['Hair and eyes', 'trang', 'He{’s got} straight hair. She{’s got} brown eyes.', 'g-4', 'Use have got. Do not put a before hair or eyes.'],
      ['Beard and glasses', 'bay', 'My grandfather {has got} a beard. I{’ve got} glasses.', 'g-20', 'Say a beard, but do not put a before glasses.'],
      ['Family and things', 'khang', 'I{’ve got} two sisters. They{’ve got} a boat.', 'g-21', 'With two or more, the noun takes -s: two sisters.']],
    notes: [
      ['Two meanings of ’s', '<b>She’s tall</b> = She is tall. <b>She’s got long hair</b> = She has got long hair.'],
      ['Short answers', 'Say <b>Yes, I have</b> or <b>Yes, she has</b>. Do not say Yes, I’ve or Yes, I have got.'],
      ['have and have got', '<b>I have two sisters</b> and <b>I’ve got two sisters</b> mean the same. In this lesson we use have got.']],
    // [wrong, right, why]
    careful: [
      ['a girl clever', 'a clever girl', 'The adjective goes before the noun.'],
      ['two talls boys', 'two tall boys', 'An adjective has no -s.'],
      ['She have got a sister.', 'She has got a sister.', 'he, she, it: has.'],
      ['You have got a pen?', 'Have you got a pen?', 'In a question, have goes first.'],
      ['He has got shy.', 'He is shy.', 'Use be for character.'],
      ['My father thin.', 'My father is thin.', 'Do not forget be before an adjective.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Mai', 'Nam', 'Linh', 'Trang', 'Yumi', 'Khang', 'Daniel'], points: {
    has: ['have got or has got', 'I, you, we, they → <b>have got</b>. He, she, it and one person → <b>has got</b>.'],
    be: ['be or have got', 'Age, height and character: <b>be</b> (She is kind). Hair, eyes, beard, glasses and family: <b>have got</b>.'],
    order: ['The place of an adjective', 'The adjective goes <b>before</b> the noun: a <b>clever</b> girl, <b>long black</b> hair.'],
    s: ['No -s on adjectives', 'An adjective has no -s: two <b>tall</b> boys, <b>brown</b> eyes.'],
    ask: ['Questions and short answers', '<b>Have / Has</b> goes first: Has she got glasses? The short answer has no got: Yes, she <b>has</b>.'],
    art: ['a or no a', 'Say <b>a</b> beard. Do not put a before hair, eyes or glasses.'] },
  items: [
    { t: 'pick', q: 'My uncle _ got a beard.', o: ['have', 'has', 'is'], a: 'has', p: 'has' },
    { t: 'pick', q: 'I _ got two sisters.', o: ['have', 'has', 'am'], a: 'have', p: 'has' },
    { t: 'pick', q: 'Mai and Nam _ got brown eyes.', o: ['have', 'has', 'are'], a: 'have', p: 'has' },
    { t: 'pick', q: 'Khang _ got straight hair. It’s curly.', o: ['haven’t', 'hasn’t', 'isn’t'], a: 'hasn’t', p: 'has' },
    { t: 'pick', q: 'We _ got a car. We’ve got a boat!', o: ['haven’t', 'hasn’t', 'aren’t'], a: 'haven’t', p: 'has' },
    { t: 'pick', q: 'Emma _ calm and kind.', o: ['has got', 'is', 'have got'], a: 'is', p: 'be' },
    { t: 'pick', q: 'Linh _ nineteen years old.', o: ['has got', 'has', 'is'], a: 'is', p: 'be' },
    { t: 'pick', q: 'Yumi _ short hair.', o: ['has got', 'is', 'is got'], a: 'has got', p: 'be' },
    { t: 'pick', q: 'My parents _ hard-working.', o: ['have got', 'are', 'has got'], a: 'are', p: 'be' },
    { t: 'pick', q: 'Trang has got _.', o: ['hair long', 'long hair', 'longs hair'], a: 'long hair', p: 'order' },
    { t: 'pick', q: 'He’s got _ eyes.', o: ['big brown', 'brown big', 'bigs brown'], a: 'big brown', p: 'order' },
    { t: 'pick', q: 'They’re _ students.', o: ['clevers', 'clever', 'a clever'], a: 'clever', p: 's' },
    { t: 'pick', q: '_ your friend got glasses?', o: ['Is', 'Have', 'Has'], a: 'Has', p: 'ask' },
    { t: 'pick', q: 'Have you got a brother? Yes, I _.', o: ['have', 'have got', '’ve'], a: 'have', p: 'ask' },
    { t: 'pick', q: 'Min-ho has got _.', o: ['a glasses', 'glasses', 'glass'], a: 'glasses', p: 'art' },
    { t: 'judge', q: 'She’s got hair black.', fix: 'She’s got black hair.', p: 'order' },
    { t: 'judge', q: 'Nam is a kind man.', p: 'order' },
    { t: 'judge', q: 'My aunt have got curly hair.', fix: 'My aunt has got curly hair.', p: 'has' },
    { t: 'judge', q: 'They haven’t got any children.', p: 'has' },
    { t: 'judge', q: 'Daniel has got tall.', fix: 'Daniel is tall.', p: 'be' },
    { t: 'judge', q: 'I’ve twenty years old.', fix: 'I’m twenty years old.', p: 'be' },
    { t: 'judge', q: 'My teacher very friendly.', fix: 'My teacher is very friendly.', p: 'be' },
    { t: 'judge', q: 'They’ve got browns eyes.', fix: 'They’ve got brown eyes.', p: 's' },
    { t: 'judge', q: 'Mr Bay has got a beard.', p: 'art' },
    { t: 'judge', q: 'She’s got a long hair.', fix: 'She’s got long hair.', p: 'art' },
    { t: 'judge', q: 'Has got he a sister?', fix: 'Has he got a sister?', p: 'ask' },
    { t: 'order', a: 'Trang|has|got|long|black|hair|.', p: 'order' },
    { t: 'order', a: 'Has|your|teacher|got|glasses|?', p: 'ask' },
    { t: 'order', a: 'How|many|cousins|have|you|got|?', p: 'ask' },
    { t: 'order', a: 'My|grandfather|hasn’t|got|a|beard|.', p: 'has' },
    { t: 'order', a: 'He|is|a|very|honest|man|.', p: 'order' },
    { t: 'order', a: 'She|is|quite|shy|in|class|.', p: 'be' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['She’s', 'ʃ:SH iː:IY|IH z:Z'], ['slim', 'ˈs:S l:L ɪ:IH m:M'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['she’s', 'ʃ:SH iː:IY|IH z:Z'], ['got', 'ɡ:G ɒ:AA|AO|AH t:T'], ['straight', 'ˈs:S t:T|CH r:R eɪ:EY t:T'], ['brown', 'ˈb:B r:R aʊ:AW n:N'], ['hair.', 'ˈh:HH eə:EH|AE|EY|ER|IH?']],
    [['My', 'm:M aɪ:AY'], ['clever', 'ˈk:K l:L e:EH|AE v:V ə:AH|IH|EH|AE|ER|AA|UH?'], ['friend', 'ˈf:F r:R e:EH|AE n:N d:D'], ['has', 'h:HH? æ:AE|EH|AH? z:Z'], ['got', 'ɡ:G ɒ:AA|AO|AH t:T'], ['black', 'ˈb:B l:L æ:AE|EH|AA k:K'], ['glasses.', 'ˈɡ:G l:L ɑː:AA|AE|AH s:S ɪ:IH|AH|IY|EH z:Z']],
    [['My', 'm:M aɪ:AY'], ['grandfather', 'ˈɡ:G r:R æ:AE|EH|AA n:N d:D? ˌf:F ɑː:AA|AE|AH ð:DH ə:AH|IH|EH|AE|ER|AA|UH?'], ['is', 'ɪ:IH|AH|IY? z:Z'], ['quiet,', 'ˈk:K w:W aɪ:AY ə:AH|IH|EH? t:T'], ['but', 'b:B ʌ:AH|AA|UH|IH? t:T'], ['he’s', 'h:HH? iː:IY|IH z:Z'], ['friendly.', 'ˈf:F r:R e:EH|AE n:N d:D? l:L i:IY|IH']],
    [['He’s', 'h:HH? iː:IY|IH z:Z'], ['got', 'ɡ:G ɒ:AA|AO|AH t:T'], ['grey', 'ˈɡ:G r:R eɪ:EY'], ['hair', 'ˈh:HH eə:EH|AE|EY|ER|IH?'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['brown', 'ˈb:B r:R aʊ:AW n:N'], ['eyes.', 'ˈaɪ:AY z:Z']],
    [['The', 'ð:DH ə:AH|IY|IH?'], ['new', 'ˈn:N j:Y? uː:UW|UH'], ['student', 'ˈs:S t:T|CH j:Y? uː:UW|UH d:D|JH ə:AH|IH|EH? n:N t:T'], ['is', 'ɪ:IH|AH|IY z:Z'], ['clever', 'ˈk:K l:L e:EH|AE v:V ə:AH|IH|EH|AE|ER|AA|UH?'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['hard-working.', 'ˌh:HH ɑː:AA|AH|AO|AE d:D ˈw:W ɜː:ER|AH|AO k:K ɪ:IH|IY|AH ŋ:NG']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['bus station', '/ˈbʌs ˌsteɪʃn/', 'the place where buses start and stop'], ['arrive', '/əˈraɪv/', 'come to a place'], ['exam', '/ɪɡˈzæm/', 'an important test'], ['wear', '/weə/', 'have clothes or glasses on your body']],
  dialogue: [['Linh', 'Hi, Min-ho! Are you free this afternoon? I’ve got a small problem.'], ['Min-ho', 'Yes, I am. What’s the problem?'], ['Linh', 'My friend Thao is on the bus from Rach Gia. It arrives at four o’clock, but I’ve got an exam at half past three. Can you meet her at the bus station?'], ['Min-ho', 'Of course. But I don’t know her. What does she look like?'], ['Linh', 'She’s nineteen. She isn’t very tall, and she’s slim. She’s got long, curly hair.'], ['Min-ho', 'Long, curly hair. OK. Is her hair black?'], ['Linh', 'No, it’s brown now. It’s black in all her old photos, so don’t look at those!'], ['Min-ho', 'Has she got glasses?'], ['Linh', 'Yes, she has, but she only wears them when she reads. Look for a yellow bag. It’s very big!'], ['Min-ho', 'A big yellow bag. Good. And what is she like? Is she friendly?'], ['Linh', 'She’s very kind, but she’s shy with new people. Please say hello first. After ten minutes, she talks a lot, and she’s really funny!'], ['Min-ho', 'No problem. I’m a little shy too! How does she know it’s me?'], ['Linh', 'She’s got a photo of you on her phone. In the photo, you’ve got a blue shirt and your black glasses.'], ['Min-ho', 'Oh, but my shirt is green today! Can you tell her?'], ['Linh', 'Sure! Thank you, Min-ho. You’re so generous with your time. Dinner is at my home tonight!']],
  times: [[0.05,0.35,0.85,0.95,1.1,1.3,1.5,2.52,2.68,2.82,2.9,3.2,3.67],[0.05,0.62,0.9,1.3,1.55,1.65,2.15],[0.05,0.25,0.5,0.82,0.98,1.05,1.18,1.48,1.68,1.98,2.75,2.88,3.3,3.42,3.68,4.08,4.22,4.4,4.55,4.65,5.05,5.15,5.45,5.82,6.68,6.85,6.98,7.18,7.3,7.38,7.48,7.68,8.17],[0.05,0.22,0.95,1.08,1.2,1.42,1.68,2.17,2.33,2.48,2.6,2.82,3.08],[0.05,0.25,1.1,1.2,1.42,1.72,2.08,2.2,2.42,3.3,3.45,3.65,4.05,4.4,4.65],[0.05,0.4,0.75,1.23,2.02,2.15,2.3,2.52,2.92],[0.05,0.35,0.55,0.92,1.72,1.92,2.17,2.28,2.48,2.6,2.88,3.48,3.62,3.8,3.95,4.05,4.49],[0.05,0.22,0.35,0.62,1.29],[0.05,0.38,0.5,0.8,0.95,1.08,1.38,1.7,1.85,2.0,2.15,3.1,3.32,3.4,3.5,3.85,4.4,4.6,4.88,5.17],[0.05,0.18,0.4,0.8,1.5,2.12,2.25,2.42,2.55,2.7,3.48,3.6,3.8,4.28],[0.05,0.22,0.52,0.95,1.1,1.35,1.62,1.8,1.98,2.85,3.15,3.4,3.78,4.7,5.0,5.2,5.52,5.65,5.92,6.02,6.38,6.5,6.78,7.1,7.48],[0.05,0.3,1.08,1.23,1.27,1.62,2.02,2.52,2.7,2.85,2.98,3.2,3.4,3.6],[0.05,0.2,0.35,0.45,0.85,0.95,1.05,1.18,1.35,2.22,2.31,2.48,3.02,3.18,3.32,3.4,3.7,4.08,4.18,4.3,4.58,5.24],[0.05,0.35,0.5,0.75,1.08,1.25,1.6,2.42,2.6,2.75,3.05,3.24],[0.05,0.8,1.08,1.2,1.65,1.78,1.98,2.45,2.58,2.78,3.68,3.92,4.05,4.12,4.32,4.6,4.98]],
  items: [
    { q: 'Why can’t Linh go to the bus station at four o’clock?', o: ['She is ill.', 'She has got an exam.', 'She is on the bus.', 'She has got a dinner.'], a: 1, why: '“I’ve got an exam at half past three.” The dinner is tonight.' },
    { q: 'What does Thao look like now?', o: ['She’s got long, curly black hair.', 'She’s got short, curly brown hair.', 'She’s got long, straight brown hair.', 'She’s got long, curly brown hair.'], a: 3, why: '“She’s got long, curly hair.” It is brown now. It is black only in her old photos.' },
    { q: 'What is the best way to find Thao at the bus station?', o: ['Look for her yellow bag.', 'Look for her glasses.', 'Look at her old photos.', 'Look for a blue shirt.'], a: 0, why: '“Look for a yellow bag.” She only wears glasses when she reads.' },
    { q: 'What is Thao like when she meets new people?', o: ['She’s funny.', 'She talks a lot.', 'She’s shy.', 'She’s angry.'], a: 2, why: '“She’s shy with new people.” She talks a lot and is funny only after ten minutes.' },
    { q: 'What does Min-ho want Linh to tell Thao?', o: ['He’s got a green shirt today.', 'He’s got new glasses.', 'He’s got a blue bag.', 'He’s at Linh’s home.'], a: 0, why: 'In the photo his shirt is blue. “My shirt is green today! Can you tell her?”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.28,0.7,0.98,1.18,1.95,2.2,3.32,3.6,4.05,4.3,4.92,5.05,5.22,5.5,5.85,6.2,7.1,7.32,7.68,8.1,8.25,8.4,8.45,8.82,9.39],[0.05,0.25,0.37,0.55,1.27,1.47,1.8,2.27,2.42,3.25,3.47,3.8,3.9,4.05,4.2,4.27,4.55,5.67,5.77,6.05,6.22,6.47,7.0,7.15,7.45,7.82],[0.05,0.25,0.72,1.05,1.23,2.02,2.28,3.42,3.65,3.9,4.25,4.62,4.75,5.85,6.08,6.45,7.05,7.18,7.42,7.92,8.23]],
  dialogue: [['Huy', 'My sister’s name is Trang. She’s twenty-four. She’s tall and slim, and she’s got long black hair. She’s very clever, but she’s a little shy.'], ['Anna', 'This is my grandfather. His name’s George. He’s seventy-eight. He’s short and he’s got a white beard. He hasn’t got much hair! He’s very funny.'], ['Ken', 'My cousin’s name is Yumi. She’s seventeen. She’s got short hair and glasses. She’s very friendly, and she’s kind too.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Who is your best friend?', ['My best friend is …', 'His name’s … / Her name’s …, and we’re both …']],
    ['How old is he or she?', ['He’s … years old, and I’m …', 'She’s …, the same age as me.']],
    ['What does he or she look like?', ['He’s tall / short / slim, and he’s got …', 'She’s got … hair and … eyes.']],
    ['What is he or she like?', ['He’s very … and …', 'She’s a little …, but she’s very …']],
    ['Has he or she got long hair or short hair?', ['He’s got … hair, and it’s …', 'She’s got … hair, but she hasn’t got …']],
    ['Are you tall or short?', ['I’m quite …, but my … is …', 'I’m not very …. I’m 1 metre …']],
    ['Are you quiet or friendly?', ['I’m quite …, and I’m …', 'I’m both! I’m … in class, but I’m … with my friends.']],
    ['Are you shy with new people?', ['Yes, I am. I’m a little shy, but …', 'No, I’m not. I’m friendly because …']],
    ['Who is a funny person in your family?', ['My … is very funny.', 'My …. He’s / She’s got … and he’s / she’s always …']],
    ['What is a good friend like?', ['A good friend is … and …', 'I think a good friend is honest because …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. You have long brown hair, you are calm, your husband is a nurse and very funny, your daughter is seven and quite shy, and your best friend Kate in Australia is tall and very generous.',
    lesson: 'describing people: looks (tall, slim, curly hair, a beard, glasses) and character (kind, shy, honest, hard-working), with be and have got.',
    first: 'Hi! It’s Emma. Today let’s talk about people. Who is your best friend?',
    hints: ['My best friend is …', 'His name’s … / Her name’s …', 'She’s … years old, and she’s …'], words: ['friend', 'friendly', 'kind', 'funny'],
    goals: ['who the learner’s best friend is (a first name is enough) and how old he or she is', 'what this friend looks like: tall or short, hair, eyes, glasses', 'what this friend is like: two words for character', 'why the learner likes this friend', 'what the learner is like: quiet, friendly, shy, hard-working', 'a funny or generous person in the learner’s family, and what he or she looks like', 'what a good teacher or a good friend is like', 'the learner asks Emma one question about her best friend or her family (invite them to ask it)'] },
  react: ['And your best friend?', 'Really? My sister is shy too!', 'He sounds funny!', 'What is she like?', 'You’ve got a great friend!'],
  extra: [['quite', '/kwaɪt/', 'A1', 'He’s quite tall.'], ['both', '/bəʊθ/', 'A1', 'We’re both from Ca Mau.'], ['cheerful', '/ˈtʃɪəfl/', 'B1', 'She’s always cheerful.']],
  model: 'My best friend is Khoi. He’s nineteen and we’re both from Ca Mau. He’s quite tall, and he’s got short black hair and brown eyes. He’s got glasses, too. Khoi is shy with new people, but he’s always cheerful with his friends. He’s hard-working and honest. He’s good at maths, and he’s calm when I’m not! I’m happy because he’s my friend.'
};
LESSON.sample = ['What does she look like?', 'She’s tall, and she’s got long hair.'];      // the two examples in the Start tab
// What you see and hear when you press a person in the big picture.
LESSON.spot = ([, n, looks, like]) => `This is ${n}. ${looks} ${like}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const LOOK = 'What does he or she look like?', LIKE = 'What is he or she like?', GOT = ['have got', 'has got', 'haven’t got', 'hasn’t got'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word for the person with the yellow ring.', items: [['curly', 'beard', 'tall', 'slim'], ['quiet', 'funny', 'short', 'curly'], ['tall', 'short', 'slim', 'shy'], ['generous', 'quiet', 'shy', 'tall'], ['shy', 'funny', 'generous', 'short'], ['clever', 'shy', 'calm', 'curly'], ['hard-working', 'quiet', 'funny', 'short'], ['short', 'tall', 'curly', 'funny'], ['calm', 'funny', 'generous', 'curly'], ['honest', 'shy', 'tall', 'quiet']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Is the word for looks or for character? Choose the question that it answers.', items: ['tall', 'friendly', 'beard', 'shy', 'curly', 'honest', 'short', 'clever', 'slim', 'generous', 'funny', 'calm', 'quiet', 'kind', 'hard-working'].map(w => ({ big: w, o: [LOOK, LIKE], a: ['tall', 'short', 'slim', 'beard', 'curly'].includes(w) ? LOOK : LIKE, after: 'w-' + w, hint: 'Look like: you can see it in a photo. Be like: you know it when you talk to the person.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the sentence. Choose a word from the box.', items: [
    ['My brother is 1 metre 90. He’s very _.', 'tall'], ['My grandfather has got a long white _.', 'beard'], ['She’s afraid to talk to new people. She’s _.', 'shy'], ['His stories are very _. We laugh a lot.', 'funny'], ['She’s very good at maths and English. She’s _.', 'clever'], ['He isn’t big. He’s tall and _.', 'slim'], ['He always tells the truth. He’s _.', 'honest'], ['She often gives money to poor people. She’s _.', 'generous'], ['They work ten hours a day. They’re _.', 'hard-working'], ['Our teacher is never angry with slow students. She’s _.', 'calm']].map(([q, a]) => ({ q, a, o: ['beard', 'calm', 'clever', 'funny', 'generous', 'hard-working', 'honest', 'shy', 'slim', 'tall'], after: 'w-' + a })) },
  e3: { title: 'Exercise 3', say: 'Look at the IPA. Write the missing letters. Then say the word.', items: [['slim', 2], ['friendly', 2], ['clever', 2], ['quiet', 2], ['glasses', 2], ['grey', 2], ['black', 2], ['brown', 2], ['straight', 3], ['student', 2, '/ˈstjuːdnt/']].map(([w, n, i]) => ({ w, note: `Write ${n == 3 ? 'three' : 'two'} letters.`, big: `<span class="ipa">${i || [...LESSON.words, ...LESSON.more].find(x => x[0] == w)[1]}</span>`, q: '_' + w.slice(n), a: [w.slice(0, n), w], letters: 1, after: 'x-' + w, hint: 'Say the sounds at the start slowly. In English, /k/ can be c or k, and /kw/ is qu.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['back', 'black', 1], ['go', 'grow', 1], ['bed', 'bread', 0], ['side', 'slide', 1], ['fat', 'flat', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct form of have got.', items: [['I _ dark hair.', 0], ['My father _ a beard.', 1], ['They _ any children. (not)', 2], ['She _ glasses. (not)', 3], ['_ you got any brothers?', 'Have'], ['We _ a small family.', 0], ['_ your sister got long hair?', 'Has'], ['My grandparents _ grey hair.', 0], ['He _ curly hair. (not)', 3], ['Nam’s daughter _ brown eyes.', 1]].map(([q, a]) => ({ q, a: GOT[a] || a, o: GOT[a] ? GOT : ['Have', 'Has', 'Is', 'Are'], hint: 'Who is it? He, she, it and one person: has. I, you, we, they and two people: have.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['She’s got hair long.', 'She’s got long hair.'], ['He’s a man kind.', 'He’s a kind man.'], ['My sister has got eyes brown.', 'My sister has got brown eyes.'], ['My uncle have got a beard.', 'My uncle has got a beard.'], ['I have twenty years old.', 'I’m twenty years old.'], ['They’ve got browns eyes.', 'They’ve got brown eyes.'], ['She has tall.', 'She is tall.'], ['He hasn’t got a glasses.', 'He hasn’t got glasses.', 'He hasn’t got any glasses.'], ['Has got she a brother?', 'Has she got a brother?'], ['My teacher very friendly.', 'My teacher is very friendly.']].map(([big, ...a], i) => ({ big, a, long: 1, hint: ['Where does the adjective go?', 'Where does the adjective go?', 'Where does the adjective go?', 'One person: have or has?', 'Which verb do you use for age?', 'Can an adjective have an -s?', 'Which verb do you use for height?', 'Do you need a before glasses?', 'Which word comes after has?', 'Where is the verb?'][i] })) },
  e7: { title: 'Exercise 7', say: 'Write a short sentence or question. Use be or have got. Example: Trang / long hair → Trang has got long hair.', items: [
    ['my mother / slim', 'My mother is slim.'], ['my father / short hair', 'My father has got short hair.'], ['my cousins / friendly', 'My cousins are friendly.'], ['I / brown eyes', 'I’ve got brown eyes.'], ['my uncle / not / a beard', 'My uncle hasn’t got a beard.'], ['our teacher / calm and kind', 'Our teacher is calm and kind.'], ['my grandparents / not / tall', 'My grandparents aren’t tall.'], ['Yumi / black glasses', 'Yumi has got black glasses.'], ['your brother / curly hair / ?', 'Has your brother got curly hair?'], ['your best friend / hard-working / ?', 'Is your best friend hard-working?']].map(([b, a]) => ({ big: b, a: [a], long: 1, hint: 'An adjective alone (tall, kind): use be. An adjective and a noun (long hair): use have got.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: He has got shy. → He is shy.', items: [
    ['My brother have got short hair.', 'My brother has got short hair.', 'One person: have or has?'], ['I’ve got a brown eyes.', 'I’ve got brown eyes.', 'Do you need a before eyes?'], ['Her hair is longs and black.', 'Her hair is long and black.', 'Can an adjective have an -s?'], ['My grandmother has got kind.', 'My grandmother is kind.', 'Which verb do you use for character?'], ['Have she got glasses?', 'Has she got glasses?', 'Which form goes with she?'],
    ['Nam is a student clever.', 'Nam is a clever student.', 'Where does the adjective go?'], ['We hasn’t got a car.', 'We haven’t got a car.', 'Which form goes with we?'], ['They’ve got hair black.', 'They’ve got black hair.', 'Where does the adjective go?'], ['My cousin twenty years old.', 'My cousin is twenty years old.', 'Where is the verb?'], ['Has he got a beard? Yes, he got.', 'Has he got a beard? Yes, he has.', 'The short answer needs has, not got. Write the question and the answer.']].map(([big, a, hint]) => ({ big, a: [a], long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['Happy to give time, money or things to other people.', 'generous', ['generous', 'curly', 'calm', 'clever']], ['A person who never tells a lie.', 'honest', ['funny', 'honest', 'shy', 'tall']], ['The hair on a man’s face.', 'beard', ['slim', 'curly', 'beard', 'short']], ['Hair that isn’t straight.', 'curly', ['calm', 'quiet', 'short', 'curly']], ['Good at learning and good at school.', 'clever', ['kind', 'clever', 'slim', 'honest']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['friendly', 'quiet', 'calm', 'slim', 'hard-working'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: w == 'hard-working' ? [w, 'hard working'] : [w] })),
    ...[['Dad’s stories are great. He’s very _, and we laugh a lot.', 'funny'], ['My aunt is always good to old people and children. She’s _.', 'kind'], ['He’s afraid to talk to new people. He’s _.', 'shy'], ['My brother is 1 metre 88. He’s _.', 'tall'], ['My grandmother isn’t tall. She’s _.', 'short']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['The bus is late, but Emma isn’t angry. She’s always _.', 'calm', ['calm', 'shy', 'curly']], ['He likes new people, but he doesn’t talk much. He’s _.', 'quiet', ['funny', 'quiet', 'generous']], ['My sister isn’t big. She’s tall and _.', 'slim', ['short', 'curly', 'slim']], ['Linh smiles and says hello to everyone. She’s very _.', 'friendly', ['friendly', 'shy', 'honest']], ['My mother works from five in the morning to seven in the evening. She’s _.', 'hard-working', ['quiet', 'honest', 'hard-working']]].map(([q, a, o]) => ({ note: 'Be careful with these words. Choose the right one.', q, a, o, after: 'w-' + a }))] },
  e8: { title: 'Exercise 8', say: 'Listen to the three people. Write one word or a number.', items: [['Trang is Huy’s _.', 'sister'], ['She’s tall and slim, and she’s got _ black hair.', 'long'], ['She’s _, and a little shy.', 'clever'], ['George is Anna’s grandfather. He’s _ years old.', '78', 'seventy-eight', 'seventy eight'], ['He’s short, and he’s got a white _.', 'beard'], ['He’s very _.', 'funny'], ['Yumi is Ken’s _. She’s 17.', 'cousin'], ['She’s got short hair and _.', 'glasses']].map(([q, ...a]) => ({ q, a, hint: 'Listen again to this person.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. Who is it?', items: [['This person is tall.', 0], ['This person hasn’t got much hair.', 1], ['This person is seventeen.', 2], ['This person is a little shy.', 0], ['This person is friendly and kind.', 2]].map(([big, k]) => ({ big, o: ['Trang', 'George', 'Yumi'], a: ['Trang', 'George', 'Yumi'][k], hint: 'Listen again.' })) }
};
