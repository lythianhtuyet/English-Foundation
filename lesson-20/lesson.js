// The content of Lesson 20. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l20',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['dictionary', '/ˈdɪkʃənri/', 'A1', 'You can use a dictionary, but not in the exam.', 'từ điển', 'Bạn có thể dùng từ điển, nhưng không phải trong kỳ thi.', 'n'],
    ['grammar', '/ˈɡræmə/', 'A1*', 'There’s a grammar rule for this, and I always forget it.', 'ngữ pháp', 'Có một quy tắc ngữ pháp cho điều này, và tôi luôn quên nó.', 'n'],
    ['mistake', '/mɪˈsteɪk/', 'A1', 'Don’t be afraid to make a mistake.', 'lỗi', 'Đừng sợ mắc lỗi.', 'n'],
    ['sentence', '/ˈsentəns/', 'A1', '“Sleeping” is not a complete sentence.', 'câu', '“Sleeping” không phải là một câu hoàn chỉnh.', 'n'],
    ['spell', '/spel/', 'A1', 'Can you spell your name for me, please?', 'đánh vần', 'Bạn đánh vần tên của bạn cho tôi được không?', 'v'],
    ['meaning', '/ˈmiːnɪŋ/', 'A1', 'Look at the picture and guess the meaning.', 'nghĩa', 'Hãy nhìn vào bức tranh và đoán nghĩa.', 'n'],
    ['practise', '/ˈpræktɪs/', 'A1', 'I practise every day with my dog.', 'luyện tập', 'Tôi luyện tập mỗi ngày với con chó của tôi.', 'v'],
    ['explain', '/ɪkˈspleɪn/', 'A1', 'Can you explain the difference between “been” and “gone”?', 'giải thích', 'Bạn có thể giải thích sự khác nhau giữa “been” và “gone” không?', 'v'],
    ['vocabulary', '/vəˈkæbjələri/', 'A2*', 'Reading is a great way to build your vocabulary.', 'từ vựng', 'Đọc là một cách tuyệt vời để mở rộng vốn từ vựng của bạn.', 'n'],
    ['pronounce', '/prəˈnaʊns/', 'A2', 'How do you pronounce this word?', 'phát âm', 'Bạn phát âm từ này như thế nào?', 'v'],
    ['communicate', '/kəˈmjuːnɪkeɪt/', 'A2', 'You can communicate with people without perfect grammar.', 'giao tiếp', 'Bạn có thể giao tiếp với mọi người mà không cần ngữ pháp hoàn hảo.', 'v'],
    ['progress', '/ˈprəʊɡres/', 'A2', 'You’ve made a lot of progress this year.', 'sự tiến bộ', 'Năm nay bạn đã tiến bộ rất nhiều.', 'n'],
    ['memory', '/ˈmeməri/', 'A2', 'My grandmother has a good memory for names.', 'trí nhớ', 'Bà tôi nhớ tên rất tốt.', 'n'],
    ['translate', '/trænzˈleɪt/', 'B1', 'I love this song. Can you translate it into English?', 'dịch', 'Tôi thích bài hát này. Bạn dịch nó sang tiếng Anh được không?', 'v'],
    ['fluent', '/ˈfluːənt/', 'B1*', 'She speaks fluent English and terrible French.', 'trôi chảy', 'Cô ấy nói tiếng Anh trôi chảy và tiếng Pháp rất tệ.', 'adj']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'dictionary': ['use a dictionary', 'dùng từ điển'],
    'grammar': ['a grammar rule', 'một quy tắc ngữ pháp'],
    'mistake': ['make a mistake', 'mắc lỗi'],
    'sentence': ['a complete sentence', 'một câu hoàn chỉnh'],
    'spell': ['spell your name', 'đánh vần tên của bạn'],
    'meaning': ['guess the meaning', 'đoán nghĩa'],
    'practise': ['practise every day', 'luyện tập mỗi ngày'],
    'explain': ['explain the difference', 'giải thích sự khác nhau'],
    'vocabulary': ['build your vocabulary', 'mở rộng vốn từ vựng'],
    'pronounce': ['pronounce this word', 'phát âm từ này'],
    'communicate': ['communicate with people', 'giao tiếp với mọi người'],
    'progress': ['make a lot of progress', 'tiến bộ rất nhiều'],
    'memory': ['have a good memory', 'có trí nhớ tốt'],
    'translate': ['translate it into English', 'dịch nó sang tiếng Anh'],
    'fluent': ['speak fluent English', 'nói tiếng Anh trôi chảy'] },
  // Easier words for the English lesson. They count as words of the lesson too.
  more: [
    ['word', '/wɜːd/', 'A1', '“Rhythm” is a difficult word to spell.', 'từ', '“Rhythm” là một từ khó đánh vần.', 'n'],
    ['page', '/peɪdʒ/', 'A1', 'Open your books at page twenty.', 'trang', 'Hãy mở sách trang hai mươi.', 'n'],
    ['question', '/ˈkwestʃən/', 'A1', 'Can I ask you a question?', 'câu hỏi', 'Tôi có thể hỏi bạn một câu không?', 'n'],
    ['answer', '/ˈɑːnsə/', 'A1', 'I know the answer, but I’m too shy to say it.', 'câu trả lời', 'Tôi biết câu trả lời, nhưng tôi quá ngại để nói ra.', 'n'],
    ['correct', '/kəˈrekt/', 'A1', 'Is this sentence correct?', 'đúng', 'Câu này có đúng không?', 'adj'],
    ['wrong', '/rɒŋ/', 'A1', 'I pressed the wrong button.', 'sai, nhầm', 'Tôi đã bấm nhầm nút.', 'adj'],
    ['conversation', '/ˌkɒnvəˈseɪʃn/', 'A1', 'We had a long conversation about ducks.', 'cuộc trò chuyện', 'Chúng tôi đã có một cuộc trò chuyện dài về vịt.', 'n'],
    ['repeat', '/rɪˈpiːt/', 'A2', 'Listen and repeat after me.', 'lặp lại', 'Hãy nghe và lặp lại theo tôi.', 'v']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { dictionary: 'dictionar(?:y|ies)', mistake: 'mistakes?', sentence: 'sentences?', spell: 'spel(?:l|ls|led|ling|t)', meaning: 'meanings?', practise: 'practi[sc](?:e|es|ed|ing)', explain: 'explain(?:s|ed|ing)?', pronounce: 'pronounc(?:e|es|ed|ing)', communicate: 'communicat(?:e|es|ed|ing)', memory: 'memor(?:y|ies)', translate: 'translat(?:e|es|ed|ing)', vocabulary: 'vocabular(?:y|ies)' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Window', 'He’s broken the window.'], ['t2', 'Board', 'She’s written three sentences.'], ['t3', 'Cat', 'It’s eaten the teacher’s lunch.'], ['t4', 'Back desk', 'He’s fallen asleep.'], ['t5', 'Teacher', 'He’s lost his glasses.'], ['t6', 'Front desk', 'She’s finished the exercise.'], ['t7', 'Door', 'They’ve gone home.'], ['t8', 'Floor', 'He’s dropped all his books.']],
  pairs: [['tell', 'ten'], ['well', 'when'], ['while', 'wine'], ['bowl', 'bone'], ['call', 'corn']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/l/', w: 'spell', pose: 'ridge', air: 'mouth', voice: 1, v: 'CwWLgmMk0Z0', vs: 'A lesson on YouTube', how: ['Say spe and keep your voice on.', 'Lift the tip of your tongue. It touches the place behind your top teeth.', 'Stay there for a moment. Do not say spen, and do not stop before the l.'] },
    { s: '/n/', w: 'learn', pose: 'nose', air: 'nose', voice: 1, v: 'qkgucMjv4T0', vs: 'A lesson on YouTube', how: ['Your tongue is in the same place as for /l/.', 'But now the air goes out through your nose.', 'Hold your nose. If you can’t say the sound, it is /n/. If you can, it is /l/.'] },
    { s: '/əl/', w: 'people', pose: 'uh', then: 'ridge', air: 'mouth', voice: 1, how: ['Many words end like this: people, example, little.', 'Make a very short, quiet sound, as in the first part of about.', 'Then lift your tongue for /l/. Do not say peopo.'] },
    { s: '/ns/', w: 'sentence', pose: 'nose', then: 'near', air: 'nose', voice: 1, how: ['Say n through your nose.', 'Then let the air go out between your teeth for /s/, without your voice.', 'You need both sounds: sentence, pronounce, difference.'] },
    { s: '/ɡr/', w: 'grammar', pose: 'velar', then: 'curl', air: 'mouth', voice: 1, how: ['The back of your tongue goes up and stops the air.', 'Open quickly and move to /r/. The tip of your tongue touches nothing.', 'Do not put a small sound in the middle: grammar, not guh-rammar.'] }],
  aloud: ['Can you spell your name?', 'I’ve never been to England.', 'She’s learned a lot of new words.', 'Have you ever made a funny mistake?', 'I feel well when I speak English.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'The present perfect with ever and never, and the past simple', lead: 'Use the <b>present perfect</b> to talk about your life until now, when you do not say the time: <b>I’ve been to Hue.</b> Use <b>ever</b> to ask and <b>never</b> to say no. When you say the time, change to the <b>past simple</b>: <b>I went there last year.</b>',
    // [form, when, example, clip]
    own: [['I, you, we, they + have + past participle', 'use have', 'We {have learned} a lot.', 8], ['he, she, it + has + past participle', 'use has', 'She {has made} a mistake.', 9], ['short forms', '’ve = have, ’s = has', 'I{’ve finished}. / She{’s finished}.', 10], ['have … ever + past participle?', 'at any time in your life', '{Have} you {ever spoken} to a tourist?', 11], ['have never + past participle', 'not at any time', 'I{’ve never seen} a tiger.', 12], ['once, twice, many times', 'how many times, but not when', 'He{’s visited} Hue [twice].', 13]],
    names: [['practised, learned, explained', 'regular: -ed, the same as the past simple', 'I’ve {practised} this word.', 14], ['made, said, met, lost, read', 'irregular: the same as the past simple', 'I’ve {lost} my dictionary.', 15], ['been, spoken, written, forgotten, seen, eaten', 'irregular: a new form. Learn these by heart', 'She’s {written} ten sentences.', 20], ['been to', 'you went, and you came back', 'Emma has {been} to Hue. She’s home now.', 22], ['gone to', 'the person is still there', 'Emma has {gone} to Hue. She isn’t here.', 23], ['yesterday, last year, in 2020, ago', 'a finished time: past simple', 'I {met} her two years [ago].', 21]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {have / has + past participle}', 'I {have learned} fifty words.', 'g-5'],
      ['Negative (–)', 'subject + {haven’t / hasn’t + past participle}', 'He {hasn’t finished} his homework.', 'g-7'],
      ['Question (?)', '{Have / Has} + subject + {ever + past participle}?', '{Have} you {ever met} a famous person?', 'g-6'],
      ['When?', 'subject + {past simple} + [time]', 'I {met} a singer [last week].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Talk about your life until now', 'linh', 'I {have lived} in two cities.', 'g-1', 'Your life isn’t finished, so use the present perfect.'],
      ['Ask about experiences', 'daniel', '{Have} you {ever eaten} snake soup?', 'g-2', 'Short answers: Yes, I have. / No, I haven’t.'],
      ['Say that something didn’t happen in your life', 'trang', 'We {have never been} to England.', 'g-3', 'Never is already negative. Do not use haven’t with never.'],
      ['Show the result now', 'minho', 'Oh no! I {have forgotten} her name.', 'g-4', 'I don’t know her name now.'],
      ['Say when it happened', 'emma', 'I {forgot} my homework [yesterday].', 'g-17', 'With yesterday, last week or ago, use the past simple.'],
      ['Start a conversation, then give details', 'nam', 'I{’ve been} to Da Lat. I {went} there [in May].', 'g-18', 'First the present perfect, then the past simple for the time, the place and the weather.']],
    notes: [
      ['Been or gone', 'Where have you <b>been</b>? (You are back.) · Where has he <b>gone</b>? (He is not here.)'],
      ['Today or yesterday', 'I<b>’ve learned</b> five words <b>today</b>. (Today isn’t finished.) · I <b>learned</b> ten words <b>yesterday</b>. (Yesterday is finished.)'],
      ['’s = is or has', 'She<b>’s</b> tired = she <b>is</b> tired. · She<b>’s</b> finished her homework = she <b>has</b> finished it.']],
    // [wrong, right, why]
    careful: [
      ['I have seen her yesterday.', 'I saw her yesterday.', 'Yesterday is a finished time: past simple.'],
      ['Have you ever went to Hue?', 'Have you ever been to Hue?', 'Have + past participle.'],
      ['I haven’t never tried it.', 'I’ve never tried it.', 'Never is already negative.'],
      ['She have made a mistake.', 'She has made a mistake.', 'She + has.'],
      ['Did you ever been to Japan?', 'Have you ever been to Japan?', 'Been needs have, not did.'],
      ['I’ve started this course two years ago.', 'I started this course two years ago.', 'Ago = past simple.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    have: ['have or has', 'We <b>have</b> finished. She <b>has</b> finished.'],
    part: ['past participles', 'speak, spoke, <b>spoken</b> · make, made, <b>made</b>'],
    ever: ['ever and never', 'Have you <b>ever</b> been there? No, I’ve <b>never</b> been there.'],
    when: ['present perfect or past simple', 'I<b>’ve met</b> her. I <b>met</b> her <b>yesterday</b>.'],
    been: ['been or gone', 'She’s <b>been</b> to Hue. (She’s back.) He’s <b>gone</b> to Hue. (He’s there.)'],
    ask: ['questions, short answers and negatives', '<b>Have you seen</b> it? No, I <b>haven’t</b>.'] },
  items: [
    { t: 'pick', q: 'My sister _ learned three languages.', o: ['has', 'have', 'is'], a: 'has', p: 'have' },
    { t: 'pick', q: 'We _ made a lot of progress.', o: ['has', 'have', 'are'], a: 'have', p: 'have' },
    { t: 'pick', q: 'I’ve _ to a lot of tourists.', o: ['speak', 'spoke', 'spoken'], a: 'spoken', p: 'part' },
    { t: 'pick', q: 'She’s _ a long letter.', o: ['written', 'wrote', 'write'], a: 'written', p: 'part' },
    { t: 'pick', q: 'Oh no! I’ve _ my keys.', o: ['lose', 'lost', 'losing'], a: 'lost', p: 'part' },
    { t: 'pick', q: 'Have you _ eaten a snake?', o: ['never', 'once', 'ever'], a: 'ever', p: 'ever' },
    { t: 'pick', q: 'No, I’ve _ seen the sea.', o: ['ever', 'never', 'not never'], a: 'never', p: 'ever' },
    { t: 'pick', q: 'I _ her at a party last year.', o: ['met', 'have met', 'meet'], a: 'met', p: 'when' },
    { t: 'pick', q: 'They _ to Hue three times in their lives.', o: ['went yesterday', 'have been', 'are being'], a: 'have been', p: 'when' },
    { t: 'pick', q: 'He _ this course two weeks ago.', o: ['has started', 'starts', 'started'], a: 'started', p: 'when' },
    { t: 'pick', q: '“Where’s Dad?” “He’s _ to the market.”', o: ['gone', 'been', 'went'], a: 'gone', p: 'been' },
    { t: 'pick', q: 'I’m back! I’ve _ to the dentist.', o: ['gone', 'went', 'been'], a: 'been', p: 'been' },
    { t: 'pick', q: '_ you ever made a cake?', o: ['Did', 'Have', 'Are'], a: 'Have', p: 'ask' },
    { t: 'pick', q: '“Has he finished?” “No, he _.”', o: ['hasn’t', 'didn’t', 'haven’t'], a: 'hasn’t', p: 'ask' },
    { t: 'pick', q: 'Sorry, I _ your message.', o: ['don’t read', 'haven’t read', 'hasn’t read'], a: 'haven’t read', p: 'ask' },
    { t: 'judge', q: 'She have forgotten my name.', fix: 'She has forgotten my name.', p: 'have' },
    { t: 'judge', q: 'My parents have bought a boat.', p: 'have' },
    { t: 'judge', q: 'I’ve never saw a tiger.', fix: 'I’ve never seen a tiger.', p: 'part' },
    { t: 'judge', q: 'He’s taught English in five countries.', p: 'part' },
    { t: 'judge', q: 'I haven’t never been there.', fix: 'I’ve never been there.', p: 'ever' },
    { t: 'judge', q: 'Has she ever ridden a horse?', p: 'ever' },
    { t: 'judge', q: 'I have lost my phone yesterday.', fix: 'I lost my phone yesterday.', p: 'when' },
    { t: 'judge', q: 'I’ve read this book twice.', p: 'when' },
    { t: 'judge', q: 'Mum isn’t here. She’s been to work.', fix: 'Mum isn’t here. She’s gone to work.', p: 'been' },
    { t: 'judge', q: 'Did you ever been to Hue?', fix: 'Have you ever been to Hue?', p: 'ask' },
    { t: 'judge', q: 'Have they finished lunch?', p: 'ask' },
    { t: 'order', a: 'He|has|made|a|mistake|.', p: 'have' },
    { t: 'order', a: 'She|has|spoken|to|the|teacher|.', p: 'part' },
    { t: 'order', a: 'I|have|never|eaten|crocodile|.', p: 'ever' },
    { t: 'order', a: 'We|met|two|years|ago|.', p: 'when' },
    { t: 'order', a: 'Have|you|been|to|Da Lat|?', p: 'been' },
    { t: 'order', a: 'Have|you|ever|won|a|prize|?', p: 'ask' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['Can', 'k:K|G ə:AH|AE|EH|IH n:N'], ['you', 'j:Y uː:UW|UH|AH|IH'], ['spell', 'ˈs:S p:P|B e:EH|AE l:L|OW'], ['your', 'j:Y ɔː:AO|UH|ER|OW|AA'], ['name?', 'ˈn:N eɪ:EY|EH m:M|N']],
    [['I’ve', 'aɪ:AY|AA v:V|F|B?'], ['never', 'ˈn:N e:EH|AE v:V|B|F ə:ER|AH|AA'], ['been', 'b:B|P iː:IY|IH n:N'], ['to', 't:T|D ə:AH|UW|IH|UH?'], ['England.', 'ˈɪ:IH|IY? ŋ:NG|N ɡ:G|K l:L ə:AH|IH|AE n:N d:D|T?']],
    [['She’s', 'ʃ:SH|S|CH iː:IY|IH z:Z|S?'], ['learned', 'ˈl:L ɜː:ER|AH|AA n:N d:D|T?'], ['a', 'ə:AH|EH|EY|IH|AA?'], ['lot', 'ˈl:L ɒ:AA|AO|AH|OW t:T|D?'], ['of', 'ə:AH|AO|AA|IH v:V|F?'], ['new', 'ˈn:N j:Y|IY|UW|UH uː:UW|UH?'], ['words.', 'ˈw:W ɜː:ER|AH|AA d:D|T? z:Z|S']],
    [['Have', 'h:HH|AE æ:AE|EH|AH v:V|F?'], ['you', 'j:Y uː:UW|UH|AH|IH'], ['ever', 'ˈe:EH|AE v:V|B|F ə:ER|AH|AA'], ['made', 'ˈm:M eɪ:EY|EH d:D|T?'], ['a', 'ə:AH|EH|EY|IH|ER?'], ['funny', 'ˈf:F ʌ:AH|AA n:N i:IY|IH'], ['mistake?', 'm:M ɪ:IH|IY|AH ˈs:S t:T|D eɪ:EY|EH k:K|G?']],
    [['I', 'aɪ:AY|AA'], ['feel', 'ˈf:F iː:IY|IH l:L|OW'], ['well', 'ˈw:W e:EH|AE|AH l:L|OW'], ['when', 'w:W e:EH|AE|AH|IH n:N'], ['I', 'aɪ:AY|AA'], ['speak', 'ˈs:S p:P|B iː:IY|IH k:K|G?'], ['English.', 'ˈɪ:IH|IY ŋ:NG|N ɡ:G|K? l:L ɪ:IH|IY|AH ʃ:SH|S|CH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['phrase book', '/ˈfreɪz bʊk/', 'a small book of useful sentences for travellers'], ['captain', '/ˈkæptɪn/', 'the person who controls a ship'], ['madam', '/ˈmædəm/', 'a very polite word for a woman'], ['point to', '/ˈpɔɪnt tə/', 'show something with your finger']],
    dialogue: [['Daniel', 'Lucy, why are you laughing?'], ['Lucy', 'I’ve bought a wonderful old phrase book at the market! It’s more than eighty years old, and I’ve learned three pages.'], ['Daniel', 'Eighty years? Are you sure that it’s useful?'], ['Lucy', 'Listen to these. “Where can I leave my horse?” “My hat has fallen into the river.” “The captain has eaten my breakfast.”'], ['Daniel', 'Have you ever had a horse, Lucy?'], ['Lucy', 'No, never. But yesterday I used a Vietnamese sentence from the book in a café. I pronounced every word perfectly.'], ['Daniel', 'Which sentence?'], ['Lucy', 'I wanted some hot tea. So I pointed to my cup and said, “My tea has died.”'], ['Daniel', 'Oh dear. What did the waiter do?'], ['Lucy', 'He took the cup away very slowly. Then an old man at the next table stood up. He looked at me and said in English, “Do not worry, madam. The doctor is coming by boat.”'], ['Daniel', 'What? Why did he say that?'], ['Lucy', 'Because it’s the next sentence in the book! He learned English from the same book when he was a boy. He’s ninety-one, and he’s never met another person who knows it.'], ['Daniel', 'That’s amazing! Are you going to see him again?'], ['Lucy', 'Yes, he’s invited me to dinner tomorrow at six. His whole family is coming.'], ['Daniel', 'Have you practised something nice to say at the door?'], ['Lucy', 'Of course. “Good evening. Where can I leave my horse?”']],
  times: [[0.05,0.57,0.8,0.9,1.02,1.43],[0.05,0.25,0.52,0.68,1.2,1.5,1.9,2.12,2.2,2.3,3.2,3.4,3.6,3.82,4.2,4.5,4.88,5.0,5.2,5.58,5.85,6.69],[0.05,0.48,1.38,1.48,1.65,1.92,2.05,2.28,2.69],[0.05,0.4,0.52,1.0,1.23,1.35,1.5,1.75,2.0,2.6,2.8,3.0,3.2,3.52,3.72,3.85,4.42,4.55,5.0,5.22,5.55,5.75,6.29],[0.05,0.18,0.3,0.55,0.72,0.88,1.32,1.67],[0.05,0.38,0.8,0.95,1.55,1.7,1.98,2.1,2.85,3.35,3.5,3.62,3.92,4.03,4.15,5.25,5.4,6.0,6.3,6.6,7.22],[0.05,0.3,0.81],[0.05,0.18,0.52,0.75,1.02,1.65,1.8,1.95,2.33,2.4,2.6,2.88,3.0,3.3,3.52,3.78,4.0,4.57],[0.05,0.32,1.0,1.15,1.27,1.42,1.88,2.11],[0.05,0.18,0.4,0.5,0.78,1.18,1.55,2.33,2.5,2.62,2.92,3.18,3.25,3.38,3.68,4.05,4.3,4.82,4.95,5.2,5.32,5.55,5.72,6.0,6.15,6.65,6.81,7.02,7.35,8.1,8.22,8.6,8.75,9.07,9.3,9.66],[0.05,0.6,0.75,0.88,1.02,1.27,1.51],[0.04,0.36,0.56,0.71,1.01,1.54,1.63,1.79,2.46,2.59,2.94,3.34,3.49,3.66,3.96,4.24,4.34,4.44,4.54,4.69,5.31,5.54,6.26,6.36,6.59,6.86,7.09,7.44,7.89,8.04,8.44,8.83],[0.05,0.32,1.37,1.47,1.6,1.8,1.95,2.12,2.27,2.59],[0.05,0.4,0.6,1.12,1.27,1.4,1.65,2.12,2.33,3.12,3.32,3.65,4.1,4.25,4.58],[0.05,0.15,0.28,0.7,1.08,1.42,1.58,1.8,1.9,2.05,2.39],[0.05,0.22,0.75,0.98,1.5,1.72,1.88,2.02,2.28,2.52,2.88]],
  items: [
    { q: 'What does Daniel think about the book at first?', o: ['It’s probably too old to be useful.', 'It’s too expensive.', 'It has beautiful pictures.', 'It’s too difficult for Lucy.'], a: 0, why: '“Eighty years? Are you sure that it’s useful?”' },
    { q: 'What did Lucy want in the café?', o: ['A doctor', 'A new cup', 'The menu', 'Some hot tea'], a: 3, why: '“I wanted some hot tea.”' },
    { q: 'Why did the old man talk about a doctor?', o: ['Lucy was ill.', 'He gave the next sentence in the book.', 'He was a doctor.', 'He didn’t hear her well.'], a: 1, why: '“It’s the next sentence in the book!”' },
    { q: 'What do we learn about the old man?', o: ['He sold the book to Lucy.', 'He has a boat and a horse.', 'He used this book as a child.', 'He works in the café.'], a: 2, why: '“He learned English from the same book when he was a boy.”' },
    { q: 'What is Lucy going to do tomorrow?', o: ['Buy a horse', 'Have dinner with a family', 'Return the book', 'Take a boat trip'], a: 1, why: '“He’s invited me to dinner tomorrow at six. His whole family is coming.”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.48,0.55,0.7,1.08,1.42,1.78,2.58,2.7,2.92,3.5,3.6,3.8,3.88,4.0,4.37],[0.05,0.42,0.82,1.9,2.15,2.8,3.02,3.5,3.65,4.62,4.82,5.2,5.4,5.8,6.05,6.25,6.63],[0.05,0.18,0.38,0.6,1.2,1.32,1.45,2.01],[0.05,0.25,0.75,1.7,1.82,1.98,2.17,2.85,3.0,3.5],[0.05,0.75,0.88,1.0,1.25,1.52,1.68,1.88],[0.05,0.22,1.1,1.42,1.7,1.82,2.05,2.2,2.58,2.75,3.78,3.92,4.42,4.6,5.42,5.55,5.75,6.22,6.4,7.27],[0.05,0.25,0.52,0.68,1.1,1.35,1.99],[0.05,0.38,0.52,0.88,1.0,1.18,2.02,2.22,2.88,3.1,3.45,3.9,4.18,4.75,5.2],[0.05,0.2,0.45,0.57,0.85,1.08,1.2,1.38,1.45,2.09],[0.05,0.25,0.32,0.5,0.62,1.78,1.98,2.3,3.35,3.48,3.82,3.98,4.5,4.8,5.6,5.78,6.12,6.22,6.5,6.94],[0.05,0.25,1.0,1.2,1.32,1.55,1.75,2.23],[0.05,0.25,0.68,1.15,2.2,2.88,3.0,3.2,3.32,3.7,4.25,4.34,4.53,5.25,5.35,5.45,5.98,6.17]],
  dialogue: [['Linh', 'Welcome to our English club, Dr Reed! How many languages are there in the world?'], ['Dr Reed', 'About seven thousand. Some languages have millions of speakers, but others have only two or three.'], ['Linh', 'And how many languages do you speak?'], ['Dr Reed', 'I’ve studied fourteen, and I can communicate in nine.'], ['Linh', 'Nine! Have you ever mixed them up?'], ['Dr Reed', 'Of course! Last year I gave a talk in Spain. I started in Spanish, and I finished in Portuguese.'], ['Linh', 'Oh no! Did anybody say anything?'], ['Dr Reed', 'Only the woman who was translating for me. She’s never answered my emails again.'], ['Linh', 'So what’s the best way to learn a language?'], ['Dr Reed', 'Make a lot of mistakes. I’ve made thousands! And speak to somebody every day. I speak to my parrot.'], ['Linh', 'Your parrot? Has it learned any English?'], ['Dr Reed', 'It’s learned sixty words. Yesterday I made a grammar mistake on the phone, and it corrected me!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['How many languages do you speak? When do you use them?', ['I speak …. I use … when …', 'At home we speak …, but …']],
    ['When did you start learning English? Who was your first teacher?', ['I started … ago.', 'My first teacher was …. She …']],
    ['Have you ever spoken to a tourist? What happened?', ['Yes, I have. Last … I …', 'No, I’ve never …, but I’d like to …']],
    ['What’s the funniest mistake that you’ve made in English?', ['I wanted to say …, but I said …', 'Everybody laughed, because …']],
    ['What’s the most difficult thing about English for you?', ['For me, … is the most difficult, because …', 'I often forget …']],
    ['How do you find the meaning of a new word?', ['First I try to guess …. Then I …', 'I use …, because …']],
    ['Have you ever watched a film or read a book in English?', ['I’ve watched …. It was about …', 'I’ve never …, because …']],
    ['How do you practise speaking?', ['I practise with …. We talk about …', 'I talk to …, and nobody …']],
    ['What have you learned in this course so far?', ['So far, I’ve learned …', 'I can … now. In the past I …']],
    ['Why is English useful for people in the Mekong Delta?', ['It’s useful for people who …', 'For example, a farmer can …']]],
  chat: { who: 'Nora, a 26-year-old woman from Ireland. You are making a radio show about the funny mistakes that people make in new languages, and you want to hear the story of a real student in Vietnam. You are warm, curious and a little funny. You are learning Vietnamese yourself, and you once told your boss that you were a banana.',
    lesson: 'the present perfect for experiences (Have you ever …? I’ve never …, I’ve been to …), the past simple for the details (when, where, what happened); The first time …, Since then, In fact, so far; and words for language learning: dictionary, grammar, mistake, sentence, spell, meaning, practise, explain, vocabulary, pronounce, communicate, progress, memory, translate, fluent.',
    first: 'Hi! I’m Nora, and I make a radio show about language mistakes. Don’t worry, I’ve made hundreds! First, can you tell me your name, and spell it for me, please?',
    hints: ['I’ve never …', 'The first time I …', 'I wanted to say …, but …'], words: ['make a mistake', 'practise every day', 'guess the meaning', 'make a lot of progress'],
    goals: ['the learner’s name and how to spell it', 'which languages the learner speaks, and with whom', 'if the learner has ever spoken to a foreign visitor, and what happened', 'a funny or embarrassing language mistake', 'how the learner practises and learns new words', 'what is difficult: grammar, pronunciation, listening …', 'what progress the learner has made so far', 'the learner asks Nora a question about her Vietnamese or her radio show (invite them to ask it)'] },
  react: ['No way! What did you say?', 'Have you really?', 'What does that word mean?', 'I’ve done that too!', 'How do you spell it?'],
  extra: [['How do you say … in English?', '/haʊ də jə ˈseɪ … ɪn ˈɪŋɡlɪʃ/', 'A2*', 'How do you say “xe đạp” in English?'], ['look up a word', '/ˌlʊk ʌp ə ˈwɜːd/', 'B1*', 'I looked up the word in a dictionary.'], ['mother tongue', '/ˌmʌðə ˈtʌŋ/', 'B1*', 'Vietnamese is my mother tongue.']],
  model: 'There are eighteen people in my English class. We speak Vietnamese, Khmer and Korean at home, but in class we communicate only in English. The first time I came, I sat at the back and didn’t say a word. Since then, I’ve made a lot of progress and some very good friends. We’ve learned more than six hundred words so far, and we’ve made thousands of mistakes. In fact, our teacher writes the best mistakes in a gold notebook. Mine is on page one: “I eat kitchen every Sunday.” I practise with Min-ho after every lesson, and he explains the grammar to me. We’ve never missed a class, because we always want to hear the next mistake. One day I hope to speak fluent English, but I don’t want to lose my page in the notebook!'
};
LESSON.sample = ['Have you ever spoken to a tourist?', 'Yes, I have. I met one last week.'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['dictionary', 'memory', 'mistake', 'sentence'], ['mistake', 'fluent', 'meaning', 'progress'], ['spell', 'explain', 'practise', 'translate'], ['pronounce', 'grammar', 'spell', 'vocabulary'], ['translate', 'communicate', 'dictionary', 'practise'], ['memory', 'grammar', 'mistake', 'progress'], ['progress', 'dictionary', 'memory', 'sentence'], ['sentence', 'fluent', 'meaning', 'mistake'], ['explain', 'spell', 'translate', 'progress'], ['communicate', 'memory', 'pronounce', 'sentence']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ a mistake', 'make', ['do', 'make', 'say', 'take']], ['_ a dictionary', 'use', ['do', 'say', 'use', 'work']], ['translate _ English', 'into', ['at', 'into', 'on', 'with']], ['communicate _ people', 'with', ['at', 'for', 'on', 'with']], ['a grammar _', 'rule', ['letter', 'memory', 'rule', 'speaker']], ['guess the _', 'meaning', ['dictionary', 'meaning', 'mistake', 'page']], ['_ a good memory', 'have', ['be', 'do', 'have', 'make']], ['_ your vocabulary', 'build', ['build', 'do', 'say', 'speak']], ['speak _ English', 'fluent', ['complete', 'fluent', 'meaning', 'quickly']], ['a _ sentence', 'complete', ['complete', 'correctly', 'practise', 'quickly']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“It’s Nguyen.” “Sorry, can you _, please?”', 'spell your name', 'spell'], ['“I don’t know this word.” “Look at the picture and _.”', 'guess the meaning', 'meaning'], ['“Your English is much better!” “Thanks. I _.”', 'practise every day', 'practise'], ['“Nobody understood me.” “How did you _? Say it slowly.”', 'pronounce this word', 'pronounce'], ['“This song is only in Vietnamese.” “Wait, I can _ for you.”', 'translate it into English', 'translate'], ['“Is this correct: In the garden?” “No, it isn’t _. There’s no verb.”', 'a complete sentence', 'sentence'], ['“How do you remember all our birthdays?” “I _.”', 'have a good memory', 'memory'], ['“Should I say much or many?” “There’s _ for that.”', 'a grammar rule', 'grammar'], ['“Been and gone look the same to me.” “Let me _.”', 'explain the difference', 'explain'], ['“I don’t want to speak. My grammar is bad.” “Relax! Everybody can _.”', 'make a mistake', 'mistake']].map(([q, a, w]) => ({ q, a, o: ['a complete sentence', 'a grammar rule', 'explain the difference', 'guess the meaning', 'have a good memory', 'make a mistake', 'practise every day', 'pronounce this word', 'spell your name', 'translate it into English'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Listen to the word. What is its last sound: /l/ or /n/?', items: [['skill', 0], ['explain', 1], ['school', 0], ['question', 1], ['example', 0], ['people', 0], ['listen', 1], ['spell', 0], ['learn', 1], ['conversation', 1]].map(([w, k]) => ({ big: w, audio: 'x-' + w, a: ['/l/', '/n/'][k], o: ['/l/', '/n/'], ipa: 1, hint: 'Listen again. For /n/ the air goes out through your nose.' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['tell', 'ten', 0], ['well', 'when', 1], ['while', 'wine', 0], ['bowl', 'bone', 0], ['call', 'corn', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct words.', items: [['Have you ever _ a horse?', 'ridden', ['ride', 'ridden', 'rode']], ['I _ this film last night.', 'saw', ['have seen', 'saw', 'seen']], ['My uncle _ been to nine countries.', 'has', ['did', 'has', 'have']], ['They’ve _ eaten Korean food.', 'never', ['ever', 'never', 'yesterday']], ['“Where’s Lan?” “She’s _ to the shop.”', 'gone', ['been', 'go', 'gone']], ['When _ to England?', 'did you go', ['did you go', 'have you gone', 'you went']], ['We _ any homework today.', 'haven’t done', ['haven’t did', 'haven’t done', 'not done']], ['She _ her first book in 2020.', 'wrote', ['has written', 'writes', 'wrote']], ['“Have you met Lucy?” “Yes, I _.”', 'have', ['did', 'have', 'met']], ['I’ve been to Da Lat. It _ very cold there.', 'was', ['has been', 'is being', 'was']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is there a finished time, such as last night or in 2020? Then use the past simple. If not, use have or has + past participle.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['I have saw this film.', ['I have seen this film.', 'I’ve seen this film.'], 'You need the past participle of see.'], ['She have learned ten words.', ['She has learned ten words.', 'She’s learned ten words.'], 'She + have or has?'], ['I have met him last week.', ['I met him last week.'], 'Last week is a finished time.'], ['Have you ever eat snake?', ['Have you ever eaten snake?'], 'Eat, ate, …?'], ['I haven’t never been there.', ['I have never been there.', 'I’ve never been there.', 'I haven’t been there.'], 'Never is already negative.'], ['Did you ever been to Hue?', ['Have you ever been to Hue?'], 'Which word goes with been?'], ['He has wrote a letter.', ['He has written a letter.', 'He’s written a letter.'], 'Write, wrote, …?'], ['We have moved here in 2021.', ['We moved here in 2021.'], 'In 2021 is a finished time.'], ['Mum is out. She’s been to work.', ['Mum is out. She’s gone to work.', 'Mum is out. She has gone to work.', 'Mum’s out. She’s gone to work.'], 'She is still there: been or gone?'], ['They hasn’t finished lunch.', ['They haven’t finished lunch.', 'They have not finished lunch.'], 'They + …?']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Look at the answer. Write the question with Have you ever …? Example: “No, I haven’t. Horses are too tall for me.” (ride a horse) → Have you ever ridden a horse?', items: [
    ['“Yes, twice. The first time I cried.” (eat snake)', 'Have you ever eaten snake?'], ['“No, I haven’t. I’m afraid of planes.” (fly to Hanoi)', 'Have you ever flown to Hanoi?'], ['“Yes! She was in our café last month.” (meet a singer)', 'Have you ever met a singer?'], ['“Yes, I have. A dog ate it.” (lose your homework)', 'Have you ever lost your homework?'], ['“No, never. I always count my money.” (forget your bag)', 'Have you ever forgotten your bag?'], ['“Yes, many times. I love the sea there.” (be to Phu Quoc)', 'Have you ever been to Phu Quoc?'], ['“No, but I’ve written an email in English.” (write a poem)', 'Have you ever written a poem?'], ['“Yes, once. It was a very old bus.” (drive a bus)', 'Have you ever driven a bus?'], ['“No! I can’t sing.” (sing in public)', 'Have you ever sung in public?'], ['“Yes, I have. I helped a tourist yesterday.” (speak to a tourist)', 'Have you ever spoken to a tourist?', 'Have you ever talked to a tourist?']].map(([big, ...a]) => ({ big, a, long: 1, hint: 'Have you ever + past participle. For example: eat, ate, eaten.' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Read the story and complete it. Use the present perfect or the past simple of the verb in brackets. Example: “I _ to Hue twice. (be)” → have been', items: [
    ['Khoi works in a restaurant now, and he _ a lot of strange customers this year. (meet)', ['has met'], 'This year isn’t finished. He + has + past participle.'], ['Last Friday an old woman _ in and asked for the menu. (come)', ['came'], 'Last Friday is a finished time.'], ['“I _ everything on this menu,” she said. “It’s all delicious.” (eat)', ['have eaten', '’ve eaten', "'ve eaten"], 'In her life, without a time: have + past participle.'], ['“I first _ here when I was seven years old.” (eat)', ['ate'], 'When I was seven is a finished time.'], ['“But my favourite soup _ from the menu!” (disappear)', ['has disappeared'], 'You can see the result now. The soup = it.'],
    ['“I’m very sorry,” said Khoi. “I _ of this soup.” (never hear)', ['have never heard', '’ve never heard', "'ve never heard"], 'Have + never + past participle.'], ['He went into the kitchen and _ his mother. (call)', ['called', 'phoned'], 'The next action in the story: past simple.'], ['“I know that soup,” she said. “I _ it hundreds of times!” (make)', ['have made', '’ve made', "'ve made"], 'How many times, but not when.'], ['She told him everything, and he _ for two hours. (cook)', ['cooked'], 'The story is in the past.'], ['The old woman tasted the soup and smiled. “Perfect! But I _ my mind. Can I have noodles?” (change)', ['have changed', '’ve changed', "'ve changed"], 'The result is important now.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A book or an app that explains words.', 'dictionary', ['dictionary', 'grammar', 'memory', 'sentence']], ['Say or write the letters of a word in the correct order.', 'spell', ['explain', 'pronounce', 'spell', 'translate']], ['All the words that you know in a language.', 'vocabulary', ['grammar', 'meaning', 'progress', 'vocabulary']], ['Do something again and again to get better.', 'practise', ['communicate', 'explain', 'practise', 'translate']], ['Able to speak a language easily and well.', 'fluent', ['complete', 'correct', 'fluent', 'wrong']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['grammar', 'meaning', 'pronounce', 'memory', 'sentence'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I always make the same _.', 'mistake'], ['Can you _ this rule to me again?', 'explain'], ['You’ve made a lot of _ this year.', 'progress'], ['We use our hands to _ with the baby.', 'communicate'], ['Can you _ this letter into Vietnamese?', 'translate']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… a mistake', 'do', ['correct', 'do', 'find', 'make'], 'mistake'], ['a … memory', 'high', ['bad', 'good', 'high', 'terrible'], 'memory'], ['… a word', 'communicate', ['communicate', 'pronounce', 'spell', 'translate'], 'pronounce'], ['… progress', 'learn', ['learn', 'make', 'see', 'show'], 'progress'], ['a … sentence', 'tall', ['complete', 'long', 'short', 'tall'], 'sentence']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Linh and Dr Reed. Write one word or one number.', items: [['There are about seven _ languages in the world.', 'thousand', '1000', '1,000'], ['Some languages have only two or _ speakers.', 'three', '3'], ['Dr Reed has studied _ languages.', 'fourteen', '14'], ['He gave his talk in _.', 'Spain'], ['He finished the talk in _.', 'Portuguese'], ['Dr Reed says that you should speak to somebody every _.', 'day'], ['His parrot has learned _ words.', 'sixty', '60'], ['The parrot corrected his _.', 'grammar', 'mistake', 'grammar mistake']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Some languages have only a few speakers.', 0], ['Dr Reed can communicate in fourteen languages.', 1], ['The translator has answered all his emails.', 1], ['Dr Reed has made a lot of mistakes.', 0], ['The parrot doesn’t know any English.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
