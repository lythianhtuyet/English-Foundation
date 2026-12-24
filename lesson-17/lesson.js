// The content of Lesson 17. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l17',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['rain', '/reɪn/', 'A1', 'We walked home in the rain.', 'mưa', 'Chúng tôi đã đi bộ về nhà dưới mưa.', 'n'],
    ['island', '/ˈaɪlənd/', 'A1', 'They spent a week on an island.', 'hòn đảo', 'Họ đã ở một tuần trên một hòn đảo.', 'n'],
    ['mountain', '/ˈmaʊntən/', 'A1', 'It takes five hours to climb this mountain.', 'núi', 'Mất năm tiếng để leo ngọn núi này.', 'n'],
    ['storm', '/stɔːm/', 'A2', 'There was a big storm last night.', 'cơn bão', 'Tối qua đã có một cơn bão lớn.', 'n'],
    ['cloudy', '/ˈklaʊdi/', 'A2*', 'I looked up at the cloudy sky.', 'nhiều mây', 'Tôi đã ngước nhìn bầu trời nhiều mây.', 'adj'],
    ['suddenly', '/ˈsʌdənli/', 'A2', 'The bus stopped suddenly, and we all fell.', 'đột nhiên', 'Xe buýt dừng đột ngột và tất cả chúng tôi đều ngã.', 'adv'],
    ['lost', '/lɒst/', 'A2', 'It’s easy to get lost in this forest.', 'bị lạc', 'Rất dễ bị lạc trong khu rừng này.', 'adj'],
    ['adventure', '/ədˈventʃə/', 'A2', 'My grandmother still wants to have an adventure.', 'cuộc phiêu lưu', 'Bà tôi vẫn muốn có một cuộc phiêu lưu.', 'n'],
    ['wind', '/wɪnd/', 'A2', 'A strong wind took my umbrella.', 'gió', 'Một cơn gió mạnh đã cuốn mất chiếc dù của tôi.', 'n'],
    ['camp', '/kæmp/', 'A2', 'You can camp by the river for free.', 'cắm trại', 'Bạn có thể cắm trại bên bờ sông miễn phí.', 'v'],
    ['luckily', '/ˈlʌkɪli/', 'B1*', 'Luckily for us, the last boat was late.', 'may mắn thay', 'May cho chúng tôi, chuyến thuyền cuối đã đến trễ.', 'adv'],
    ['frightened', '/ˈfraɪtnd/', 'B1', 'My brother is frightened of the dark.', 'sợ hãi', 'Em trai tôi sợ bóng tối.', 'adj'],
    ['in the end', '/ɪn ði ˈend/', 'B1*', 'We got lost twice, but we were fine in the end.', 'cuối cùng', 'Chúng tôi bị lạc hai lần, nhưng cuối cùng vẫn ổn.', 'adv'],
    ['unforgettable', '/ˌʌnfəˈɡetəbl/', 'B1*', 'It was an unforgettable trip.', 'không thể quên', 'Đó là một chuyến đi không thể quên.', 'adj'],
    ['explore', '/ɪkˈsplɔː/', 'B1', 'We took a torch to explore the cave.', 'khám phá', 'Chúng tôi đã mang đèn pin để khám phá hang động.', 'v']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'rain': ['in the rain', 'dưới mưa'],
    'island': ['on an island', 'trên một hòn đảo'],
    'mountain': ['climb a mountain', 'leo núi'],
    'storm': ['a big storm', 'một cơn bão lớn'],
    'cloudy': ['a cloudy sky', 'bầu trời nhiều mây'],
    'suddenly': ['stop suddenly', 'dừng đột ngột'],
    'lost': ['get lost', 'bị lạc'],
    'adventure': ['have an adventure', 'có một cuộc phiêu lưu'],
    'wind': ['a strong wind', 'một cơn gió mạnh'],
    'camp': ['camp by the river', 'cắm trại bên bờ sông'],
    'luckily': ['luckily for us', 'may cho chúng tôi'],
    'frightened': ['frightened of the dark', 'sợ bóng tối'],
    'in the end': ['be fine in the end', 'cuối cùng vẫn ổn'],
    'unforgettable': ['an unforgettable trip', 'một chuyến đi không thể quên'],
    'explore': ['explore a cave', 'khám phá hang động'] },
  // Easier words for a trip. They count as words of the lesson too.
  more: [
    ['fire', '/ˈfaɪə/', 'A1', 'We cooked our fish on the fire.', 'lửa', 'Chúng tôi đã nướng cá trên lửa.', 'n'],
    ['snow', '/snəʊ/', 'A1', 'There’s snow on the mountain in January.', 'tuyết', 'Vào tháng Một có tuyết trên núi.', 'n'],
    ['sky', '/skaɪ/', 'A2', 'The sky was black before the storm.', 'bầu trời', 'Bầu trời đen kịt trước cơn bão.', 'n'],
    ['cloud', '/klaʊd/', 'A2', 'That cloud looks like a duck.', 'đám mây', 'Đám mây đó trông giống con vịt.', 'n'],
    ['forest', '/ˈfɒrɪst/', 'A2', 'A lot of birds live in the forest.', 'khu rừng', 'Nhiều loài chim sống trong khu rừng.', 'n'],
    ['tent', '/tent/', 'A2*', 'Four people can sleep in this tent.', 'lều', 'Bốn người có thể ngủ trong chiếc lều này.', 'n'],
    ['torch', '/tɔːtʃ/', 'A2*', 'It’s dark. Where’s the torch?', 'đèn pin', 'Tối quá. Đèn pin ở đâu?', 'n'],
    ['rainbow', '/ˈreɪnbəʊ/', 'A2*', 'After the rain we saw a rainbow.', 'cầu vồng', 'Sau cơn mưa chúng tôi đã thấy cầu vồng.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { rain: 'rain(?:s|ed|ing)?', camp: 'camp(?:s|ed|ing)?', explore: 'explor(?:e|es|ed|ing)', mountain: 'mountains?', storm: 'storms?', adventure: 'adventures?', 'in the end': 'in the end' },
  // The big picture. [key, thing, sentence]
  towns: [['t1', 'Father', 'The father was putting up the tent.'], ['t2', 'Mother', 'The mother was cooking noodles.'], ['t3', 'Boy', 'The boy was climbing a tree.'], ['t4', 'Girl', 'The girl was taking a photo of a crab.'], ['t5', 'Monkey', 'The monkey was eating their bananas.'], ['t6', 'Dog', 'The dog was running after a duck.'], ['t7', 'Grandfather', 'The grandfather was sleeping in a chair.'], ['t8', 'Weather', 'It was getting cloudy.']],
  pairs: [['wind', 'win'], ['tent', 'ten'], ['lost', 'loss'], ['camp', 'cap'], ['guest', 'guess']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/nd/', w: 'wind', pose: 'nose', then: 'ridge', air: 'nose', voice: 1, v: 'WIk7HPcIxcE', vs: 'A lesson on YouTube', how: ['Put your tongue behind your top teeth. The air goes through your nose: nnn.', 'Keep your tongue there and stop the air for a short, soft /d/.', 'Say the two sounds: wind, island, frightened. Win is a different word.'] },
    { s: '/st/', w: 'lost', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Say a long s: ssss.', 'Then your tongue goes up and stops the air for /t/.', 'Say lost, forest, coast. Do not say “lót”.'] },
    { s: '/nt/', w: 'tent', pose: 'nose', then: 'ridge', air: 'nose', voice: 1, v: 'MkYgVAnO9CU', vs: 'A lesson on YouTube', how: ['Say n through your nose. This n is short.', 'Then stop the air and the voice for /t/.', 'You need both sounds: tent, went, wasn’t.'] },
    { s: '/mp/', w: 'camp', pose: 'hum', then: 'lips', air: 'nose', voice: 1, how: ['Close your lips. The air goes through your nose: mmm.', 'Keep your lips closed and stop the air for /p/.', 'Your lips do the work, not your tongue: camp, jump.'] },
    { s: '/stɔː/', w: 'storm', pose: 'near', then: 'ridge', air: 'mouth', voice: 0, how: ['Say a long s, but no vowel before it: not “ơ-storm”.', 'Your tongue goes up for /t/. No extra air here.', 'Open to a long, round vowel and close your lips for /m/: storm.'] }],
  aloud: ['We camped on an island.', 'I was sleeping in the tent.', 'The wind was very strong.', 'When the storm started, we ran.', 'We were lost, but nobody was frightened.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'Past continuous: was and were + -ing, when and while', lead: 'A story needs two kinds of past. The <b>past continuous</b> (<b>was</b> or <b>were</b> + <b>-ing</b>) paints the picture: what was in progress at that moment. The <b>past simple</b> tells what happened: We <b>were sleeping</b> when the storm <b>started</b>.',
    // [form, when, example, clip]
    own: [['I, he, she, it: was + -ing', 'in progress at that time', 'At nine o’clock I {was sleeping}.', 8], ['you, we, they: were + -ing', 'in progress at that time', 'We {were camping} by the river.', 9], ['wasn’t, weren’t + -ing', 'the negative', 'It {wasn’t raining} then.', 10], ['Was, Were … + -ing?', 'the question', '{Were} you {sleeping}?', 11], ['short answers', 'was or were, without -ing', '{Yes, I was}. / {No, I wasn’t}.', 12], ['What … doing?', 'ask about a moment', 'What {were} you {doing} at ten?', 13]],
    names: [['long action + when + short action', 'the short action stops or cuts the long one', 'I was reading [when] the lights went out.', 14], ['When + short action, …', 'put a comma in the middle', '[When] the storm started, we were swimming.', 15], ['While + long action, …', 'while + past continuous', '[While] we were walking, it began to rain.', 20], ['two long actions', 'while in the middle', 'Dad was cooking [while] Mum was sleeping.', 21], ['first one, then the other', 'past simple + past simple', 'When I [heard] the noise, I [ran].', 22], ['know, want, like, need', 'no -ing with these verbs', 'Luckily, I [knew] the way.', 23]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks other important words
    patterns: [
      ['Positive (+)', 'subject + {was / were} + {verb + -ing}', 'The children {were playing} in the rain.', 'g-5'],
      ['Negative (–)', 'subject + {wasn’t / weren’t} + {verb + -ing}', 'The driver {wasn’t looking} at the road.', 'g-7'],
      ['Question (?)', '{Was / Were} + subject + {verb + -ing}?', '{Was} it {snowing} on the mountain?', 'g-6'],
      ['Two actions', 'past continuous + [when] + past simple', 'I {was having} a shower [when] you {called}.', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Say what was in progress', 'linh', 'At midnight we {were} still {looking} for the hotel.', 'g-1', 'Still means that it was not finished.'],
      ['Start a story', 'minho', 'The sun {was shining}, and the birds {were singing}.', 'g-2', 'First paint the picture. Then something happens.'],
      ['Tell what happened', 'trang', 'I {was climbing} a tree when I {saw} the snake.', 'g-3', 'Long action: was climbing. Short action: saw.'],
      ['Ask about a moment', 'daniel', 'What {were} you {doing} when it {happened}?', 'g-4', 'The police often ask this question!'],
      ['Explain a problem', 'emma', 'Sorry, I {wasn’t listening}. What did you say?', 'g-17', 'This is more polite than “What?”'],
      ['Say why you didn’t answer', 'nam', 'I didn’t hear you, because I {was sleeping}.', 'g-18', 'The past simple and the past continuous go together.']],
    notes: [
      ['One finished action', 'For one short finished action, use the past simple: I <b>broke</b> my phone yesterday, not “I was breaking my phone”.'],
      ['when or while', '<b>when</b> + short action: when the phone <b>rang</b> · <b>while</b> + long action: while I <b>was cooking</b>'],
      ['Spelling of -ing', 'swim → <b>swimming</b>, run → <b>running</b> · make → <b>making</b>, have → <b>having</b> · lie → <b>lying</b>']],
    // [wrong, right, why]
    careful: [
      ['I sleeping when he called.', 'I was sleeping when he called.', 'You need was or were.'],
      ['They was camping.', 'They were camping.', 'Use were with they.'],
      ['What you were doing?', 'What were you doing?', 'Were goes before you.'],
      ['While we were walk, it rained.', 'While we were walking, it rained.', 'Use verb + -ing after were.'],
      ['I was knowing the way.', 'I knew the way.', 'Know has no -ing form here.'],
      ['When I was arriving, I called you.', 'When I arrived, I called you.', 'Two short actions, one after the other.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Lucy', 'Khoi', 'Phong'], points: {
    be: ['was and were + -ing', 'I <b>was sleeping</b>. · They <b>were sleeping</b>.'],
    neg: ['wasn’t and weren’t + -ing', 'It <b>wasn’t raining</b>.'],
    ask: ['Were you … + -ing?', '<b>Were</b> you <b>sleeping</b>? · What <b>was</b> she <b>doing</b>?'],
    when: ['when + short action', 'We were eating <b>when</b> the lights <b>went</b> out.'],
    whi: ['while + long action', '<b>While</b> I <b>was reading</b>, the dog ate my lunch.'],
    sim: ['one after the other', 'When I <b>saw</b> the snake, I <b>ran</b>.'] },
  items: [
    { t: 'pick', q: 'At six o’clock I _ a mountain.', o: ['was climbing', 'were climbing', 'climbing'], a: 'was climbing', p: 'be' },
    { t: 'pick', q: 'They _ on the beach at midnight.', o: ['was dancing', 'were dancing', 'were dance'], a: 'were dancing', p: 'be' },
    { t: 'pick', q: 'My brother and I _ a tent.', o: ['were looking for', 'was looking for', 'looking for'], a: 'were looking for', p: 'be' },
    { t: 'pick', q: 'We didn’t need an umbrella, because it _.', o: ['didn’t raining', 'wasn’t raining', 'weren’t raining'], a: 'wasn’t raining', p: 'neg' },
    { t: 'pick', q: 'You _ to me! What did I say?', o: ['wasn’t listening', 'weren’t listen', 'weren’t listening'], a: 'weren’t listening', p: 'neg' },
    { t: 'pick', q: '_ sleeping at ten o’clock?', o: ['Did you', 'Were you', 'Was you'], a: 'Were you', p: 'ask' },
    { t: 'pick', q: 'What _ in the forest?', o: ['was he doing', 'he was doing', 'did he doing'], a: 'was he doing', p: 'ask' },
    { t: 'pick', q: 'Was it snowing? No, it _.', o: ['didn’t', 'wasn’t', 'weren’t'], a: 'wasn’t', p: 'ask' },
    { t: 'pick', q: 'I was cooking _ the storm started.', o: ['while', 'during', 'when'], a: 'when', p: 'when' },
    { t: 'pick', q: 'We were swimming when we _ a big fish.', o: ['were seeing', 'saw', 'see'], a: 'saw', p: 'when' },
    { t: 'pick', q: 'He was driving home when his phone _.', o: ['rang', 'was ringing', 'rings'], a: 'rang', p: 'when' },
    { t: 'pick', q: '_ we were sleeping, a monkey took the bread.', o: ['During', 'While', 'Then'], a: 'While', p: 'whi' },
    { t: 'pick', q: 'While Mum _, Dad was reading the map.', o: ['drove', 'was driving', 'were driving'], a: 'was driving', p: 'whi' },
    { t: 'pick', q: 'When I saw the dog, I _.', o: ['was running', 'running', 'ran'], a: 'ran', p: 'sim' },
    { t: 'pick', q: 'She fell and _ her leg.', o: ['was breaking', 'broke', 'breaks'], a: 'broke', p: 'sim' },
    { t: 'judge', q: 'The wind was getting stronger.', p: 'be' },
    { t: 'judge', q: 'The tourists was waiting for the boat.', fix: 'The tourists were waiting for the boat.', p: 'be' },
    { t: 'judge', q: 'I wasn’t sleep.', fix: 'I wasn’t sleeping.', p: 'neg' },
    { t: 'judge', q: 'They weren’t looking at the sky.', p: 'neg' },
    { t: 'judge', q: 'Where you were going?', fix: 'Where were you going?', p: 'ask' },
    { t: 'judge', q: 'Was the baby crying?', p: 'ask' },
    { t: 'judge', q: 'We were eating when the lights went out.', p: 'when' },
    { t: 'judge', q: 'I was walking home when I was finding ten dollars.', fix: 'I was walking home when I found ten dollars.', p: 'when' },
    { t: 'judge', q: 'While she was having a shower, the phone rang.', p: 'whi' },
    { t: 'judge', q: 'While we waiting, it began to rain.', fix: 'While we were waiting, it began to rain.', p: 'whi' },
    { t: 'judge', q: 'When the rain stopped, we went out.', p: 'sim' },
    { t: 'order', a: 'We|were|camping|by|the|river|.', p: 'be' },
    { t: 'order', a: 'It|wasn’t|raining|in|the|morning|.', p: 'neg' },
    { t: 'order', a: 'What|were|you|doing|at|nine|?', p: 'ask' },
    { t: 'order', a: 'I|was|reading|when|he|called|.', p: 'when' },
    { t: 'order', a: 'While|I|was|sleeping|,|it|rained|.', p: 'whi' },
    { t: 'order', a: 'When|she|saw|me|,|she|laughed|.', p: 'sim' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs. The optional sign ? stands at the end.
  say: [
    [['We', 'w:W iː:IY|IH'], ['camped', 'ˈk:K æ:AE|EH|AA m:M p:P|B? t:T|D?'], ['on', 'ɒ:AO|AA|AH n:N'], ['an', 'ə:AH|AE|EH n:N'], ['island.', 'ˈaɪ:AY l:L ə:AH|IH|AE n:N d:D|T?']],
    [['I', 'aɪ:AY|AA'], ['was', 'w:W ə:AH|AA|AO z:Z|S'], ['sleeping', 'ˈs:S l:L iː:IY|IH p:P|B ɪ:IH|IY ŋ:NG|N'], ['in', 'ɪ:IH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['tent.', 'ˈt:T e:EH|AE n:N t:T|D?']],
    [['The', 'ð:DH|D ə:AH|IY|IH'], ['wind', 'ˈw:W ɪ:IH|IY n:N d:D|T?'], ['was', 'w:W ə:AH|AA|AO z:Z|S'], ['very', 'ˈv:V e:EH|AE r:R i:IY|IH'], ['strong.', 'ˈs:S t:T|D|CH r:R ɒ:AO|AA ŋ:NG|N']],
    [['When', 'w:W e:EH|IH n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['storm', 'ˈs:S t:T|D ɔː:AO|AA|OW m:M'], ['started,', 'ˈs:S t:T|D ɑː:AA|AO t:T|D ɪ:IH|AH|IY d:D|T?'], ['we', 'w:W iː:IY|IH'], ['ran.', 'ˈr:R æ:AE|EH n:N']],
    [['We', 'w:W iː:IY|IH'], ['were', 'w:W ə:ER|AH'], ['lost,', 'ˈl:L ɒ:AO|AA s:S t:T|D?'], ['but', 'b:B ə:AH|AA t:T|D?'], ['nobody', 'ˈn:N əʊ:OW|AO|AH b:B ə:AH|AA|AO d:D i:IY|IH'], ['was', 'w:W ə:AH|AA|AO z:Z|S'], ['frightened.', 'ˈf:F r:R aɪ:AY t:T|D ə:AH|IH? n:N d:D|T?']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['path', '/pɑːθ/', 'a small road for walking'], ['follow', '/ˈfɒləʊ/', 'walk behind somebody'], ['temple', '/ˈtempl/', 'a building where people pray'], ['view', '/vjuː/', 'what you can see from a place']],
    dialogue: [['Emma', 'Lucy! You’re back! How was Cam Mountain? Did you get to the top?'], ['Lucy', 'Yes, in the end. But I got lost first.'], ['Emma', 'Lost? Were you walking alone?'], ['Lucy', 'Yes. It was cloudy, and I couldn’t see the path. While I was looking at my map, a small white dog came out of the forest.'], ['Emma', 'Weren’t you frightened?'], ['Lucy', 'No, he was very friendly. He walked in front of me, and every few minutes he stopped and waited. I thought that he was showing me the way to the temple.'], ['Emma', 'What a clever dog! So he took you to the top.'], ['Lucy', 'Not really. He took me to his kitchen!'], ['Emma', 'His kitchen?'], ['Lucy', 'Yes. An old woman was cooking lunch there. The dog sat down in front of his bowl. He was just going home to eat!'], ['Emma', 'Oh no! What did the woman say?'], ['Lucy', 'She laughed until she cried. She said that I was the third tourist that week. Then she gave me a bowl of rice soup.'], ['Emma', 'How kind! And how did you get to the top?'], ['Lucy', 'Her son took me on his motorbike. While we were standing at the temple, the clouds opened, and there was a rainbow. The view was unforgettable.'], ['Emma', 'And the dog?'], ['Lucy', 'He was sitting on the motorbike between us, of course. I think he does it for the ride!']],
  times: [[0.05,0.55,0.72,1.08,1.25,1.42,1.7,2.35,2.48,2.6,2.78,2.85,3.0,3.3],[0.05,0.42,0.52,0.68,1.12,1.25,1.35,1.55,1.88,2.28],[0.05,0.6,0.72,0.85,1.23,1.62],[0.05,0.48,0.57,0.78,1.27,1.4,1.55,1.9,2.08,2.22,3.02,3.2,3.32,3.5,3.78,3.85,4.05,4.4,4.55,4.97,5.32,5.65,5.9,6.02,6.12,6.3,7.0],[0.05,0.25,0.4,0.98],[0.05,0.38,0.48,0.65,0.95,1.68,1.82,2.1,2.25,2.48,2.55,2.75,2.9,3.22,3.4,3.7,3.9,4.4,4.6,5.55,5.75,6.02,6.12,6.22,6.42,6.75,6.88,6.98,7.2,7.32,7.48,8.06],[0.05,0.2,0.3,0.65,1.12,1.25,1.38,1.62,1.75,1.85,2.0,2.32],[0.05,0.28,0.82,0.95,1.15,1.3,1.42,1.62,2.11],[0.05,0.28,0.81],[0.05,0.5,0.62,0.9,1.23,1.42,1.82,2.15,2.68,2.82,3.22,3.5,3.78,3.92,4.15,4.22,4.42,5.12,5.22,5.35,5.58,5.88,6.15,6.32,6.66],[0.05,0.25,0.65,0.8,0.92,1.02,1.38,1.65],[0.05,0.22,0.62,0.98,1.12,1.85,1.98,2.17,2.3,2.45,2.58,2.8,3.2,3.65,3.88,4.5,4.72,4.85,5.08,5.2,5.32,5.72,5.9,6.3,6.67],[0.05,0.3,0.98,1.1,1.32,1.45,1.58,1.75,1.85,2.0,2.33],[0.05,0.22,0.57,0.78,0.9,1.0,1.2,2.22,2.38,2.48,2.6,3.02,3.1,3.25,3.7,3.82,4.3,4.8,4.9,5.05,5.25,5.38,6.22,6.38,6.72,7.0,7.88],[0.05,0.15,0.3,0.69],[0.05,0.15,0.28,0.62,0.71,0.88,1.48,1.85,2.05,2.2,2.98,3.15,3.32,3.45,3.68,3.8,3.92,4.08,4.48]],
  items: [
    { q: 'Why did Lucy get lost?', o: ['She forgot her map.', 'It was dark.', 'The clouds were in the way.', 'The dog took her map.'], a: 2, why: '“It was cloudy, and I couldn’t see the path.”' },
    { q: 'What did Lucy think about the dog at first?', o: ['That he was her guide', 'That he was dangerous', 'That he was lost too', 'That he was hungry'], a: 0, why: '“I thought that he was showing me the way to the temple.”' },
    { q: 'Where was the dog going?', o: ['To the temple', 'To another tourist', 'To the bus station', 'To his lunch'], a: 3, why: 'He sat down in front of his bowl. “He was just going home to eat!”' },
    { q: 'What did Lucy learn from the old woman?', o: ['The temple was closed.', 'The dog did the same with other people.', 'The dog was not hers.', 'Tourists often buy her soup.'], a: 1, why: '“She said that I was the third tourist that week.”' },
    { q: 'What does Lucy say at the end, as a joke?', o: ['The dog drives well.', 'The dog wants money.', 'The dog likes the motorbike.', 'The dog knows the weather.'], a: 2, why: '“I think he does it for the ride!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.18,0.38,0.75,1.45,1.6,1.7,1.88,2.33,2.62],[0.05,1.27,1.38,1.55,2.02,2.11,2.25,2.82,3.15,3.4,4.3,4.39,4.58,4.9,5.18,5.3,5.5,5.62,6.1,6.65,6.9,7.19],[0.05,0.22,0.52,0.75,0.96],[0.05,0.12,0.35,0.6,0.69,0.82,1.7,1.82,2.02,2.68,2.82,3.4,3.62,4.03,4.15,4.3,4.75],[0.05,0.22,0.45,0.9,1.02,1.39],[0.05,0.6,1.02,1.25,2.1,2.62,2.82,2.92,3.0,3.12,3.3,3.65],[0.05,0.15,0.75,0.88,1.0,1.12,1.36],[0.05,0.78,0.88,1.02,1.3,2.28,2.48,2.75,2.84,3.0,3.35,3.5,3.65,4.42,4.53,4.68,4.92,5.12,5.62,5.72,5.88,6.22,6.38,6.69],[0.05,0.3],[0.05,0.2,0.72,1.02,1.9,2.08,2.22,2.42,2.6,3.05,3.7,3.92,4.25,4.45,4.71],[0.05,0.18,0.25,0.48,0.87],[0.05,0.32,0.5,0.7,1.52,1.65,1.75,1.92,2.28,2.45,2.6,2.95,3.08,3.4,4.35,4.45,4.62,4.95,5.08,5.4,6.3,6.72,6.98,7.36]],
  dialogue: [['Trang', 'You look tired, Daniel. How was your camping trip?'], ['Daniel', 'Unforgettable! We were camping in the mountains near Da Lat. On the first night I heard a noise outside my tent.'], ['Trang', 'What time was it?'], ['Daniel', 'It was two in the morning. I was sleeping, but Min-ho was reading with a torch.'], ['Trang', 'What was it? The wind?'], ['Daniel', 'No. Something was eating! Min-ho said that it was a bear.'], ['Trang', 'A bear? What did you do?'], ['Daniel', 'Nothing. We were too frightened. We sat in the tent for an hour. In the end it stopped, and we opened the tent.'], ['Trang', 'And?'], ['Daniel', 'The biscuits weren’t there! Then I looked at Khoi’s tent. His light was on.'], ['Trang', 'So it was Khoi!'], ['Daniel', 'That’s what we thought. But when we asked him, he said, “I wasn’t eating. I was looking for my shoes. Something took them!”']],
  // Speaking: question, ways to start the answer
  ask: [
    ['What was the weather like on your last trip?', ['It was … and …', 'When we arrived, it was raining, but …']],
    ['What were you doing at nine o’clock last night?', ['I was …', 'My family were …, and I was …']],
    ['Did you ever get lost? What happened?', ['Yes. I was going to … when …', 'No, but my friend once …']],
    ['Tell me about a big storm. Where were you?', ['I was at home when …', 'While we were …, the wind …']],
    ['Would you like to camp in a forest? Why?', ['Yes, I’d love to, because …', 'No, because I’m frightened of …']],
    ['What are you frightened of?', ['I’m frightened of …, because …', 'I’m not frightened of …, but …']],
    ['What do you take with you on a trip?', ['I always take …', 'I never travel without …']],
    ['Do you prefer the mountains or the islands? Why?', ['I prefer …, because …', 'The mountains aren’t as … as …']],
    ['Who is the best person to travel with?', ['My …, because …', 'Not my …! Last time …']],
    ['Tell me about an unforgettable trip.', ['Two years ago I …', 'We were … when suddenly …']]],
  chat: { who: 'Rosie, a 28-year-old writer from Ireland, who makes a radio programme called “Trips that went wrong”. You are sitting in a café in Can Tho because it is raining. Yesterday you explored a floating market and fell into the river while you were taking a photo. You are funny and curious, and you want a good story for your programme.',
    lesson: 'the past continuous (was / were + -ing) with when and while next to the past simple; Just then, Luckily and In the end; and words for a trip: rain, island, mountain, storm, cloudy, suddenly, lost, adventure, wind, camp, luckily, frightened, in the end, unforgettable, explore.',
    first: 'Hi! I’m Rosie. Listen to that rain! I make a radio programme about trips that went wrong. Yesterday I was taking a photo of a duck when I fell into the river. Did you ever have a trip like that?',
    hints: ['I was …ing when …', 'While we were …ing, …', 'In the end …'], words: ['get lost', 'a big storm', 'luckily', 'frightened'],
    goals: ['the learner’s trip: where, when and with whom', 'what the weather was like', 'what the learner was doing when something happened', 'what happened, step by step', 'how the learner felt', 'who or what helped, and how it ended', 'what the learner takes on every trip now, with a reason', 'the learner asks Rosie a question about her trip with was or were (invite them to ask it)'] },
  react: ['Oh no! What were you doing there?', 'Were you frightened?', 'And what happened in the end?', 'That was lucky!', 'What an adventure!'],
  extra: [['It was pouring with rain.', '/ɪt wəz ˌpɔːrɪŋ wɪð ˈreɪn/', 'B1*', 'It was pouring with rain when we arrived.'], ['out of nowhere', '/ˌaʊt əv ˈnəʊweə/', 'B1*', 'A boat appeared out of nowhere.'], ['look back on', '/ˌlʊk ˈbæk ɒn/', 'B1*', 'When I look back on that trip, I always laugh.']],
  model: 'Last April I went to Nam Du with three friends. We wanted to explore a small island, so we took an old boat. The sun was shining, and everybody was singing. We were eating lunch on the beach when the sky went black. Just then, a strong wind took our tent! We were running after it when we saw something worse: our boat was going home without us. Luckily, a woman was working in her garden near the beach. She gave us dry clothes and hot soup. In the end, we stayed for two days, because the storm didn’t stop. We were wearing her husband’s pyjamas in all the photos. It was an unforgettable trip!'
};
LESSON.sample = ['What were you doing at six o’clock yesterday?', 'I was cooking dinner in the rain!'];      // the two examples in the Start tab
// What you see and hear when you press a thing in the big picture.
LESSON.spot = ([, , s]) => s;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const VSET = ['/nd/, as in wind', '/nt/, as in tent', '/st/, as in lost', '/mp/, as in camp'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['island', 'mountain', 'storm', 'forest'], ['mountain', 'island', 'wind', 'beach'], ['storm', 'rainbow', 'cloudy', 'camp'], ['cloudy', 'lost', 'frightened', 'sunny'], ['lost', 'cloudy', 'unforgettable', 'late'], ['wind', 'rain', 'snow', 'fire'], ['camp', 'explore', 'swim', 'climb'], ['frightened', 'happy', 'lost', 'cloudy'], ['explore', 'camp', 'sleep', 'cook'], ['rain', 'wind', 'snow', 'sky']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0].replace(/ /g, '-') })) },
  e1: { title: 'Exercise 1', say: 'Which word goes with these words? Complete the phrase.', items: [['_ lost', 'get', ['do', 'get', 'go', 'make']], ['_ an adventure', 'have', ['do', 'go', 'have', 'play']], ['a _ wind', 'strong', ['heavy', 'long', 'strong', 'tall']], ['_ an island', 'on', ['at', 'in', 'on', 'to']], ['frightened _ the dark', 'of', ['at', 'for', 'of', 'with']], ['_ a mountain', 'climb', ['camp', 'climb', 'get', 'rain']], ['walk _ the rain', 'in', ['at', 'in', 'on', 'under']], ['camp _ the river', 'by', ['by', 'of', 'to', 'with']], ['explore a _', 'cave', ['cave', 'cloud', 'storm', 'wind']], ['luckily _ us', 'for', ['at', 'for', 'of', 'to']]].map(([q, a, o]) => ({ q, a, o, hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Why are your shoes so wet?” “I walked home _.”', 'in the rain', 'rain'], ['“Did you have a map?” “No, so we _ three times.”', 'got lost', 'lost'], ['“Why did the lights go out?” “There was _ last night.”', 'a big storm', 'storm'], ['“You can only get there by boat.” “Of course. They live _!”', 'on an island', 'island'], ['“Shall we sleep in a hotel?” “No, let’s _ and look at the stars.”', 'camp by the river', 'camp'], ['“Where’s your hat?” “_ took it. Now a fish is wearing it.”', 'A strong wind', 'wind'], ['“Why does he sleep with the light on?” “He’s _.”', 'frightened of the dark', 'frightened'], ['“We missed the last bus.” “_, my uncle has a car.”', 'Luckily for us', 'luckily'], ['“How was your honeymoon?” “It was _. We fell into the river twice!”', 'an unforgettable trip', 'unforgettable'], ['“Bring a torch. We want to _.” “Are there any snakes in there?”', 'explore a cave', 'explore']].map(([q, a, w]) => ({ q, a, o: ['a big storm', 'A strong wind', 'an unforgettable trip', 'camp by the river', 'explore a cave', 'frightened of the dark', 'got lost', 'in the rain', 'Luckily for us', 'on an island'], after: 'c-' + w.replace(/ /g, '-') })) },
  e3: { title: 'Exercise 3', say: 'Which two sounds are at the end of the word? Say the word, then choose. After your answer you hear the word.', items: [['island', 0], ['lost', 2], ['tent', 1], ['camp', 3], ['wind', 0], ['forest', 2], ['went', 1], ['jump', 3], ['frightened', 0], ['coast', 2]].map(([w, k]) => ({ big: w, o: VSET, a: VSET[k], after: 'x-' + w, hint: 'Say the end slowly. Do your lips close? Then it is /mp/. Do you hear s? Then it is /st/. After n, is the last sound soft with voice, /d/, or without voice, /t/?' })) },
  e4: { title: 'Exercise 4', say: 'Listen and choose the word that you hear.', items: [['wind', 'win', 1], ['tent', 'ten', 0], ['lost', 'loss', 0], ['camp', 'cap', 1], ['guest', 'guess', 0]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['We _ on the beach when it began to rain.', 'were lying', ['lay', 'was lying', 'were lying']], ['I was having dinner when somebody _ at the door.', 'knocked', ['knocked', 'knocks', 'was knocking']], ['_ you driving when I called?', 'Were', ['Did', 'Was', 'Were']], ['It _, so we didn’t take our coats.', 'wasn’t raining', ['didn’t raining', 'wasn’t raining', 'weren’t raining']], ['_ they were climbing the mountain, they met a monkey.', 'While', ['During', 'Then', 'While']], ['What _ at five in the morning?', 'was Dad doing', ['Dad was doing', 'did Dad doing', 'was Dad doing']], ['When the boat arrived, everybody _.', 'cheered', ['cheered', 'cheering', 'was cheer']], ['She wasn’t looking, and she _ into the river.', 'fell', ['falling', 'fell', 'was falling']], ['I was reading _ my sister was playing the guitar.', 'while', ['during', 'suddenly', 'while']], ['Luckily, my friend _ the way home.', 'knew', ['knew', 'was knowing', 'were knowing']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it a long action in progress? Then use was or were + -ing. Is it short and finished? Then use the past simple.' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['I sleeping when the phone rang.', ['I was sleeping when the phone rang.'], 'One small word is missing.'], ['The children was playing in the sand.', ['The children were playing in the sand.'], 'Children is plural.'], ['What you were doing at midnight?', ['What were you doing at midnight?'], 'Look at the word order in the question.'], ['It wasn’t rain on Sunday morning.', ['It wasn’t raining on Sunday morning.', 'It was not raining on Sunday morning.'], 'Which form of the verb goes after wasn’t?'], ['During we were eating, a bird took the bread.', ['While we were eating, a bird took the bread.'], 'There is a person and a verb after the first word.'], ['I was walking home when I was finding a key.', ['I was walking home when I found a key.'], 'The second action is short.'], ['She was wanting to go home.', ['She wanted to go home.'], 'Want has no -ing form here.'], ['They were swiming in the river.', ['They were swimming in the river.'], 'Look at the spelling.'], ['Did you sleeping at ten?', ['Were you sleeping at ten?'], 'Use be with -ing.'], ['When the storm was starting, we ran home.', ['When the storm started, we ran home.'], 'First one short action, then the other.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'What happened on the camping trip? Make one sentence with when. Put the long action first. Example: we / sleep · a dog / come in → We were sleeping when a dog came in.', items: [
    ['I / cook · the storm / start', 'I was cooking when the storm started.'], ['we / climb a mountain · Khoi / lose his shoe', 'We were climbing a mountain when Khoi lost his shoe.'], ['they / sing · the lights / go out', 'They were singing when the lights went out.'], ['Linh / swim · she / see a snake', 'Linh was swimming when she saw a snake.'], ['Dad / sleep · a monkey / take his glasses', 'Dad was sleeping when a monkey took his glasses.'], ['the girls / run · it / begin to rain', 'The girls were running when it began to rain.'], ['he / take a photo · he / fall into the river', 'He was taking a photo when he fell into the river.'], ['you / drive home · I / call you', 'You were driving home when I called you.'], ['we / look for the path · a farmer / find us', 'We were looking for the path when a farmer found us.'], ['I / write a postcard · the boat / leave', 'I was writing a postcard when the boat left.']].map(([big, ...a]) => ({ big, a, long: 1, hint: 'First: person + was or were + -ing. Then: when + person + past simple.' })) },
  // Home exercise for the grammar. The coursebook has the same questions, so change both.
  home: { title: 'Home exercise', say: 'Do this at home. Read the story and complete it. Use the past continuous (was, were + -ing) or the past simple of the verb in brackets. Example: “It _ when we left. (rain)” → was raining', items: [
    ['Last Saturday Phong and his sister _ along the river by bicycle. (ride)', ['were riding'], 'A long action in progress. Two people: were. Ride loses its e.'], ['The sun _, and there were no clouds. (shine)', ['was shining'], 'Paint the picture with was + -ing.'], ['Suddenly, Phong _ a small bag next to the road. (see)', ['saw'], 'A short action after Suddenly.'], ['While he _ the bag, a dog ran out of a house. (open)', ['was opening'], 'While + long action.'], ['The dog _ the bag in its mouth and ran away. (take)', ['took'], 'Two short actions, one after the other.'],
    ['“Stop!” shouted Phong, but the dog _. (not / listen)', ['wasn’t listening', 'was not listening', 'didn’t listen', 'did not listen'], 'A negative with wasn’t.'], ['They were following the dog when they _ an old man at a table. (find)', ['found'], 'when + short action.'], ['He _ for his lunch. (wait)', ['was waiting'], 'In progress when they came.'], ['The dog _ the bag to him: it was full of hot rice and fish! (give)', ['gave'], 'A short action. Give is irregular.'], ['“What _ with my lunch?” the old man asked Phong. (you / do)', ['were you doing'], 'A question: were + you + -ing.']].map(([q, a, hint]) => ({ q, a, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A very exciting trip or experience.', 'adventure', ['adventure', 'island', 'storm', 'wind']], ['When you cannot find your way, you are …', 'lost', ['cloudy', 'frightened', 'lost', 'unforgettable']], ['So special that you will always remember it.', 'unforgettable', ['cloudy', 'frightened', 'lost', 'unforgettable']], ['Quickly, when nobody thinks that it will happen.', 'suddenly', ['in the end', 'luckily', 'suddenly', 'usually']], ['Finally, after some time or some problems.', 'in the end', ['at first', 'in the end', 'luckily', 'suddenly']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a.replace(/ /g, '-') })),
    ...['mountain', 'cloudy', 'explore', 'frightened', 'island'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['Take an umbrella. The _ starts at four every afternoon.', 'rain'], ['We lost the key, but _ the window was open.', 'luckily'], ['The _ was so strong that we couldn’t open the door.', 'wind'], ['You can’t _ here. Please move your tent.', 'camp'], ['After the _ there were trees across the road.', 'storm']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['… lost', 'have', ['be', 'feel', 'get', 'have'], 'lost'], ['… a mountain', 'rain', ['climb', 'explore', 'rain', 'see'], 'mountain'], ['a … storm', 'tall', ['bad', 'big', 'tall', 'terrible'], 'storm'], ['frightened of …', 'happy', ['dogs', 'happy', 'snakes', 'the dark'], 'frightened'], ['explore …', 'the wind', ['a cave', 'the city', 'the island', 'the wind'], 'explore']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w.replace(/ /g, '-'), hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Trang and Daniel. Write one word or one number.', items: [['They were camping in the _ near Da Lat.', 'mountains'], ['Daniel heard a _ outside his tent.', 'noise'], ['It was _ in the morning.', 'two', '2'], ['Min-ho was _ with a torch.', 'reading'], ['Min-ho said that it was a _.', 'bear'], ['They sat in the tent for an _.', 'hour'], ['The _ weren’t there.', 'biscuits'], ['Khoi was looking for his _.', 'shoes']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Daniel was reading when he heard the noise.', 1], ['Daniel and Min-ho were frightened.', 0], ['They opened the tent at once.', 1], ['Khoi’s light was on.', 0], ['Khoi said that he was eating the biscuits.', 1]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
