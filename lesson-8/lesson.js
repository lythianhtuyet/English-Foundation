// The content of Lesson 8. To make another lesson, change this file, page.js, pictures.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l8',
  // [word, IPA, level, example, Vietnamese, example in Vietnamese, word class]
  words: [
    ['kitchen', '/ˈkɪtʃɪn/', 'A1', 'My father often cooks in the kitchen.', 'nhà bếp', 'Ba tôi thường nấu ăn trong bếp.', 'n'],
    ['bathroom', '/ˈbɑːθruːm/', 'A1', 'Four of us share a bathroom.', 'phòng tắm', 'Bốn người chúng tôi dùng chung một phòng tắm.', 'n'],
    ['bedroom', '/ˈbedruːm/', 'A1', 'There’s a spare bedroom for guests.', 'phòng ngủ', 'Có một phòng ngủ trống cho khách.', 'n'],
    ['upstairs', '/ˌʌpˈsteəz/', 'A1', 'Go upstairs and open the window.', 'ở tầng trên, trên lầu', 'Con lên lầu mở cửa sổ đi.', 'adv'],
    ['garden', '/ˈɡɑːdn/', 'A1', 'My grandmother waters the garden every morning.', 'khu vườn', 'Bà tôi tưới vườn mỗi sáng.', 'n'],
    ['flat', '/flæt/', 'A1', 'I share a flat with two friends.', 'căn hộ', 'Tôi ở chung căn hộ với hai người bạn.', 'n'],
    ['living room', '/ˈlɪvɪŋ ruːm/', 'A1*', 'Can you tidy the living room, please?', 'phòng khách', 'Bạn dọn phòng khách giúp mình nhé?', 'n'],
    ['chair', '/tʃeə/', 'A1', 'Sit on a chair, not on the floor.', 'cái ghế', 'Ngồi trên ghế đi, đừng ngồi dưới sàn.', 'n'],
    ['neighbour', '/ˈneɪbə/', 'A1', 'Our next-door neighbour has got a noisy dog.', 'hàng xóm', 'Hàng xóm sát vách nhà tôi có một con chó ồn ào.', 'n'],
    ['furniture', '/ˈfɜːnɪtʃə/', 'A2', 'This table is my favourite piece of furniture.', 'đồ đạc, nội thất', 'Cái bàn này là món đồ nội thất tôi thích nhất.', 'n'],
    ['cupboard', '/ˈkʌbəd/', 'A2', 'The plates are in the kitchen cupboard.', 'tủ (đựng chén, đồ dùng)', 'Mấy cái đĩa ở trong tủ bếp.', 'n'],
    ['fridge', '/frɪdʒ/', 'A2', 'Please put the food in the fridge.', 'tủ lạnh', 'Làm ơn cất đồ ăn vào tủ lạnh.', 'n'],
    ['comfortable', '/ˈkʌmftəbl/', 'A2', 'I can’t sleep without a comfortable bed.', 'thoải mái, êm ái', 'Tôi không ngủ được nếu không có giường êm.', 'adj'],
    ['balcony', '/ˈbælkəni/', 'B1*', 'We often sit on the balcony in the evening.', 'ban công', 'Buổi tối chúng tôi thường ngồi ngoài ban công.', 'n'],
    ['rent', '/rent/', 'B1', 'They rent a room near the university.', 'thuê (nhà, phòng)', 'Họ thuê một phòng gần trường đại học.', 'v']],
  // One common phrase for each word: [phrase, Vietnamese]. The example above uses it; the clip is sound/c-<word>.mp3.
  phrases: {
    'kitchen': ['cook in the kitchen', 'nấu ăn trong bếp'],
    'bathroom': ['share a bathroom', 'dùng chung phòng tắm'],
    'bedroom': ['a spare bedroom', 'phòng ngủ trống (cho khách)'],
    'upstairs': ['go upstairs', 'đi lên lầu'],
    'garden': ['water the garden', 'tưới vườn'],
    'flat': ['share a flat', 'ở chung căn hộ'],
    'living room': ['tidy the living room', 'dọn phòng khách'],
    'chair': ['sit on a chair', 'ngồi trên ghế'],
    'neighbour': ['a next-door neighbour', 'hàng xóm sát vách'],
    'furniture': ['a piece of furniture', 'một món đồ nội thất'],
    'cupboard': ['a kitchen cupboard', 'tủ bếp'],
    'fridge': ['put food in the fridge', 'cất đồ ăn vào tủ lạnh'],
    'comfortable': ['a comfortable bed', 'cái giường êm'],
    'balcony': ['sit on the balcony', 'ngồi ngoài ban công'],
    'rent': ['rent a room', 'thuê phòng'] },
  // Easier words for the home. They count as words of the lesson too.
  more: [
    ['bed', '/bed/', 'A1', 'The cat is sleeping on my bed.', 'cái giường', 'Con mèo đang ngủ trên giường của tôi.', 'n'],
    ['table', '/ˈteɪbl/', 'A1', 'Your keys are on the table.', 'cái bàn', 'Chìa khóa của bạn ở trên bàn.', 'n'],
    ['window', '/ˈwɪndəʊ/', 'A1', 'There are three windows in this room.', 'cửa sổ', 'Có ba cửa sổ trong phòng này.', 'n'],
    ['door', '/dɔː/', 'A1', 'There’s somebody at the door.', 'cửa ra vào', 'Có ai đó ở ngoài cửa.', 'n'],
    ['sofa', '/ˈsəʊfə/', 'A2*', 'Three people are sitting on the sofa.', 'ghế sofa', 'Ba người đang ngồi trên ghế sofa.', 'n'],
    ['lamp', '/læmp/', 'A2', 'There’s a lamp next to my bed.', 'cái đèn', 'Có một cái đèn cạnh giường tôi.', 'n'],
    ['shelf', '/ʃelf/', 'A2', 'Put the books on the shelf, please.', 'cái kệ', 'Làm ơn đặt sách lên kệ.', 'n'],
    ['mirror', '/ˈmɪrə/', 'A2', 'She’s looking in the mirror.', 'cái gương', 'Cô ấy đang soi gương.', 'n']],
  // Other forms of the words, for the colours in the reading texts and for the word count in Writing.
  forms: { kitchen: 'kitchens?', bathroom: 'bathrooms?', bedroom: 'bedrooms?', garden: 'gardens?', flat: 'flats?', 'living room': 'living rooms?', chair: 'chairs?', neighbour: 'neighbours?', cupboard: 'cupboards?', fridge: 'fridges?', balcony: 'balcon(?:y|ies)', rent: 'rent(?:s|ed|ing)?', bed: 'beds?', table: 'tables?', window: 'windows?', door: 'doors?', sofa: 'sofas?', lamp: 'lamps?', shelf: 'shel(?:f|ves)', mirror: 'mirrors?' },
  // Where is the cat? Eight pictures. [key, name, sentence]
  towns: [['t1', 'Picture 1', 'It’s on the sofa.'], ['t2', 'Picture 2', 'It’s under the bed.'], ['t3', 'Picture 3', 'It’s in the fridge!'], ['t4', 'Picture 4', 'It’s next to the lamp.'], ['t5', 'Picture 5', 'It’s between two chairs.'], ['t6', 'Picture 6', 'It’s behind the door.'], ['t7', 'Picture 7', 'It’s in front of the mirror.'], ['t8', 'Picture 8', 'It’s at the window.']],
  pairs: [['cheap', 'jeep'], ['chin', 'gin'], ['chain', 'Jane'], ['rich', 'ridge'], ['batch', 'badge']],
  // How to make each sound. stop = the air stops first; then = the second sound of a pair, or the position after the air is let go.
  sounds: [
    { s: '/tʃ/', w: 'chair', pose: 'backstop', then: 'back', air: 'mouth', voice: 0, stop: 1, v: 'PykxZ5kkrjs', how: ['Put your tongue behind your top teeth and stop the air.', 'Make your lips round. Let the air go: ch! Do not use your voice.', 'Say it with a strong push of air. Do not say “chair” like Vietnamese “che”.'] },
    { s: '/dʒ/', w: 'fridge', pose: 'backstop', then: 'back', air: 'mouth', voice: 1, stop: 1, v: '0IeQmGdo7gQ', how: ['Your tongue is in the same place as for /tʃ/. Stop the air.', 'Now use your voice and let the air go. Put your hand on your neck. You can feel it.', 'Keep the sound at the end: fridge. Do not say “frit”.'] },
    { s: '/ʃ/', w: 'shelf', pose: 'back', air: 'mouth', voice: 0, v: 'NF92RdZC6wE', how: ['Pull your tongue back a little. Make your lips round.', 'Push the air out: shhhh. The air does not stop.', 'Can you hear it? /ʃ/ is long, but /tʃ/ is short.'] },
    { s: '/θ/', w: 'bathroom', pose: 'teeth', air: 'mouth', voice: 0, v: 'b4Aj3k65HSo', how: ['Put the tip of your tongue between your teeth.', 'Push the air out. Do not use your voice.', 'Say bath, then room. Do not say “bat room”.'] },
    { s: '/d/', w: 'bed', pose: 'ridge', then: 'near', air: 'mouth', voice: 1, stop: 1, v: 'qA5ZYC89oso', how: ['Put the tip of your tongue behind your top teeth and stop the air.', 'Use your voice.', 'At the end of bed, keep your tongue there. Make the vowel a little longer than in bet.'] }],
  aloud: ['There’s a chair in the kitchen.', 'Is there a fridge in your flat?', 'There are two orange chairs upstairs.', 'My neighbour has got a large garden.', 'We watch TV in the living room.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'There is, there are; in, on, at', lead: 'Use <b>there is</b> and <b>there are</b> to say what is in a place. Use <b>in</b>, <b>on</b> and <b>at</b> to say where it is.',
    // [subject, type, example, clip]
    own: [['One thing', 'Positive', 'There{’s} a chair in the kitchen.', 8], ['Two or more', 'Positive', 'There {are} two chairs in the kitchen.', 9], ['One thing', 'Negative', 'There {isn’t} a balcony.', 10], ['Two or more', 'Negative', 'There {aren’t} any shelves.', 11], ['One thing', 'Question', '{Is there} a garden? Yes, {there is}.', 12], ['Two or more', 'Question', '{Are there} any chairs? No, {there aren’t}.', 13]],
    names: [['in', 'inside a room, a box, a city', 'The milk is [in] the fridge.', 14], ['on', 'on the floor, a table, a wall', 'There’s a photo [on] the wall.', 15], ['at', 'at a point: the door, the window', 'There’s a man [at] the door.', 20], ['Other words', '[under], [next to], [between], [behind], [in front of]', 'The cat is [under] the sofa.', 21]],
    // [name, pattern, example, clip]; {} marks the grammar, [] marks the words for where
    patterns: [
      ['One thing', '{There’s} + {a / an} + noun + place', '{There’s a} lamp [on the table].', 'g-5'],
      ['Two or more', '{There are} + number / {some} + noun + -s + place', '{There are some} books [on the shelf].', 'g-6'],
      ['Question', '{Is there a} …? / {Are there any} …?', '{Are there any} shops [near your flat]?', 'g-7'],
      ['Negative', '{There isn’t a} … / {There aren’t any} …', '{There aren’t any} chairs [in the bedroom].', 'g-16']],
    // [use, face, example, clip, note]
    uses: [
      ['Say what is in a place', 'trang', '{There are} two bedrooms and a small kitchen.', 'g-1', 'Start with there is or there are when you describe a home.'],
      ['First there is, then it is', 'linh', '{There’s} a sofa in my room. {It’s} very comfortable.', 'g-2', 'Use there’s the first time. After that, use it’s or they’re.'],
      ['Ask about a room or a flat', 'minho', '{Is there} a fridge? {Are there} any chairs?', 'g-3', 'Use any in questions with two or more things.'],
      ['A list of things', 'emma', '{There’s} a bed, a table and two chairs.', 'g-4', 'Look at the first thing in the list. A bed is one thing, so say there’s.'],
      ['Home, work, school', 'daniel', 'I’m [at] home. She’s [at] work.', 'g-17', 'Say at home, at work, at school. There is no the.'],
      ['Cities and streets', 'nam', 'My flat is [in] Can Tho, [on] the second floor.', 'g-18', 'In a city, in a street, on the second floor.']],
    notes: [
      ['a, some or any?', '<b>There’s a</b> chair. · <b>There are some</b> chairs. · <b>There aren’t any</b> chairs. · <b>Are there any</b> chairs?'],
      ['Short answers', 'Is there a balcony? <b>Yes, there is.</b> / <b>No, there isn’t.</b> · Are there any shops? <b>Yes, there are.</b> / <b>No, there aren’t.</b> Do not say Yes, there’s.'],
      ['Furniture', '<b>Furniture</b> has no -s and no a: <b>There’s some</b> old furniture upstairs. For one thing, say <b>a piece of</b> furniture.']],
    // [wrong, right, why]
    careful: [
      ['In my room has a bed.', 'There’s a bed in my room.', 'In Vietnamese you say “có”. In English, use there is or there are.'],
      ['Have two chairs in the kitchen.', 'There are two chairs in the kitchen.', 'An English sentence needs there are here, not have.'],
      ['There is three bedrooms.', 'There are three bedrooms.', 'Two or more things: there are.'],
      ['There are any plates.', 'There are some plates.', 'Use any in questions and negatives.'],
      ['The clock is in the wall.', 'The clock is on the wall.', 'On a wall, on a floor, on a table.'],
      ['There are many furnitures.', 'There’s a lot of furniture.', 'Furniture has no -s. Use there’s.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Linh', 'Min-ho', 'Trang', 'Daniel', 'Emma', 'Thu', 'Khoi', 'Phong'], points: {
    is: ['there is or there are', 'One thing: <b>there is</b>. Two or more things: <b>there are</b>.'],
    have: ['there is, not have', 'To say what is in a place, use <b>there is</b> or <b>there are</b>, not have.'],
    any: ['a, some, any', '<b>a</b> chair, <b>some</b> chairs, not <b>any</b> chairs, <b>any</b> chairs?'],
    neg: ['Negative sentences', 'There <b>isn’t a</b> lamp. There <b>aren’t any</b> lamps.'],
    q: ['Questions and short answers', '<b>Is there</b> a lamp? Yes, <b>there is</b>. <b>Are there</b> any lamps? No, <b>there aren’t</b>.'],
    prep: ['in, on, at', '<b>in</b> a room, <b>on</b> a table, <b>at</b> the door, <b>at</b> home.'],
    it: ['there is, then it is', '<b>There’s</b> a sofa. <b>It’s</b> comfortable.'] },
  items: [
    { t: 'pick', q: 'There _ two bedrooms in our flat.', o: ['is', 'are', 'have'], a: 'are', p: 'is' },
    { t: 'pick', q: 'There _ a mirror in the bathroom.', o: ['is', 'are', 'has'], a: 'is', p: 'is' },
    { t: 'pick', q: 'There _ some cups in the cupboard.', o: ['is', 'has', 'are'], a: 'are', p: 'is' },
    { t: 'pick', q: '_ a big garden behind the house.', o: ['Has', 'There’s', 'Have'], a: 'There’s', p: 'have' },
    { t: 'pick', q: 'In my room, _ a bed and a lamp.', o: ['there’s', 'has', 'have'], a: 'there’s', p: 'have' },
    { t: 'pick', q: 'There aren’t _ chairs upstairs.', o: ['some', 'any', 'a'], a: 'any', p: 'any' },
    { t: 'pick', q: 'There are _ books on the shelf.', o: ['some', 'any', 'a'], a: 'some', p: 'any' },
    { t: 'pick', q: 'There _ a fridge in this room.', o: ['aren’t', 'isn’t', 'don’t'], a: 'isn’t', p: 'neg' },
    { t: 'pick', q: 'There _ any windows in the bathroom.', o: ['aren’t', 'isn’t', 'haven’t'], a: 'aren’t', p: 'neg' },
    { t: 'pick', q: '_ there a balcony in your flat?', o: ['Are', 'Has', 'Is'], a: 'Is', p: 'q' },
    { t: 'pick', q: 'Are there any shops near here? Yes, there _.', o: ['are', 'is', 'have'], a: 'are', p: 'q' },
    { t: 'pick', q: 'The photo is _ the wall.', o: ['in', 'on', 'at'], a: 'on', p: 'prep' },
    { t: 'pick', q: 'My neighbours aren’t _ home.', o: ['in', 'on', 'at'], a: 'at', p: 'prep' },
    { t: 'pick', q: 'Your phone is _ my bag.', o: ['in', 'at', 'between'], a: 'in', p: 'prep' },
    { t: 'pick', q: 'There’s a new sofa. _ very comfortable.', o: ['There’s', 'It’s', 'They’re'], a: 'It’s', p: 'it' },
    { t: 'judge', q: 'In my house has three rooms.', fix: 'There are three rooms in my house.', p: 'have' },
    { t: 'judge', q: 'There are four chairs in the kitchen.', p: 'is' },
    { t: 'judge', q: 'There is two lamps in my room.', fix: 'There are two lamps in my room.', p: 'is' },
    { t: 'judge', q: 'There isn’t a garden.', p: 'neg' },
    { t: 'judge', q: 'Are there any neighbours upstairs?', p: 'q' },
    { t: 'judge', q: 'Have a fridge in your room?', fix: 'Is there a fridge in your room?', p: 'q' },
    { t: 'judge', q: 'The cat is on the sofa.', p: 'prep' },
    { t: 'judge', q: 'She’s at the home now.', fix: 'She’s at home now.', p: 'prep' },
    { t: 'judge', q: 'There are any plates on the table.', fix: 'There are some plates on the table.', p: 'any' },
    { t: 'judge', q: 'There are two beds. They’re very old.', p: 'it' },
    { t: 'judge', q: 'Is there a lamp? Yes, there’s.', fix: 'Is there a lamp? Yes, there is.', p: 'q' },
    { t: 'order', a: 'There|is|a|lamp|on|the|table|.', p: 'is' },
    { t: 'order', a: 'Are|there|any|chairs|upstairs|?', p: 'q' },
    { t: 'order', a: 'There|aren’t|any|shelves|in|the|kitchen|.', p: 'neg' },
    { t: 'order', a: 'Is|there|a|bathroom|next|to|your|room|?', p: 'q' },
    { t: 'order', a: 'The|cat|is|sleeping|under|the|bed|.', p: 'prep' },
    { t: 'order', a: 'There|are|some|flowers|in|the|garden|.', p: 'any' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['There’s', 'ð:DH? eə:EH|EY|AE|IH|ER? z:Z'], ['a', 'ə:AH|EY|IH|ER?'], ['chair', 'ˈtʃ:CH eə:EH|EY|AE|IH|ER r:R?'], ['in', 'ɪ:IH|AH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['kitchen.', 'ˈk:K ɪ:IH|IY tʃ:CH ɪ:IH|AH|EH|IY? n:N']],
    [['Is', 'ɪ:IH|IY|AH z:Z'], ['there', 'ð:DH? eə:EH|EY|AE|IH|ER|AH r:R?'], ['a', 'ə:AH|EY|IH|ER?'], ['fridge', 'ˈf:F r:R ɪ:IH|IY dʒ:JH'], ['in', 'ɪ:IH|AH|IY n:N'], ['your', 'j:Y ɔː:AO|UH|ER|OW|AH?'], ['flat?', 'ˈf:F l:L æ:AE|EH|AH|AA t:T?']],
    [['There', 'ð:DH? eə:EH|EY|AE|IH|ER|AH r:R?'], ['are', 'ə:AA|ER|AH|AE?'], ['two', 't:T uː:UW|UH|AH'], ['orange', 'ˈɒ:AO|AA|AH|OW r:R ɪ:IH|AH|EH|IY? n:N dʒ:JH'], ['chairs', 'ˈtʃ:CH eə:EH|EY|AE|IH|ER z:Z'], ['upstairs.', 'ʌ:AH|AA|AE p:P s:S ˈt:T eə:EH|EY|AE|IH|ER? z:Z|S']],
    [['My', 'm:M aɪ:AY|AA|AH'], ['neighbour', 'ˈn:N eɪ:EY|EH b:B ə:ER|AH|EH|AA'], ['has', 'h:HH? ə:AE|EH|AH|IH z:Z'], ['got', 'ˈɡ:G ɒ:AA|AO|AH t:T?'], ['a', 'ə:AH|EY|IH|ER?'], ['large', 'ˈl:L ɑː:AA|AO|AH|AE dʒ:JH'], ['garden.', 'ˈɡ:G ɑː:AA|AO|AH|AE d:D ə:AH|IH? n:N']],
    [['We', 'w:W iː:IY|IH'], ['watch', 'ˈw:W ɒ:AA|AO|AH tʃ:CH'], ['TV', 't:T iː:IY|IH ˈv:V iː:IY|IH'], ['in', 'ɪ:IH|AH|IY n:N'], ['the', 'ð:DH? ə:AH|IY|IH?'], ['living', 'ˈl:L ɪ:IH|IY v:V ɪ:IH|IY|AH ŋ:NG'], ['room.', 'r:R uː:UW|UH m:M']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['advert', '/ˈædvɜːt/', 'words and pictures that want to sell or rent something'], ['noise', '/nɔɪz/', 'a loud sound'], ['share', '/ʃeə/', 'use the same thing as another person'], ['move', '/muːv/', 'go and live in a different home']],
  dialogue: [['Thu', 'Good afternoon. My name’s Thu. I’m calling about the room on your advert. Is it still free?'], ['Mr Minh', 'Yes, it is. It’s upstairs, on the second floor. Do you want to come and see it?'], ['Thu', 'Can I ask some questions first? Is there any furniture in it?'], ['Mr Minh', 'There’s a bed, a table and a cupboard. There aren’t any chairs, but I can give you two from my kitchen.'], ['Thu', 'Good. And is there a bathroom in the room?'], ['Mr Minh', 'No, but there’s one next to it. You share it with one student. She’s very quiet.'], ['Thu', 'That’s important for me. I’m a nurse, and I work at night, so I sleep in the morning. Is the street noisy?'], ['Mr Minh', 'Well, there’s a school opposite the house. But your window isn’t on the street. It’s at the back, and there’s a garden there.'], ['Thu', 'Oh, that sounds perfect. What about the kitchen?'], ['Mr Minh', 'You can use ours downstairs. My wife cooks a lot, and she always makes too much soup. The last student was very happy here!'], ['Thu', 'Ha! I love soup. And how much is it?'], ['Mr Minh', 'Two million dong a month. The advert says two and a half, but that’s the price of the room with the balcony.'], ['Thu', 'So there isn’t a balcony in this one?'], ['Mr Minh', 'No, I’m sorry. That room isn’t free. But there’s a table in the garden, and everybody uses it.'], ['Thu', 'That’s fine. Can I come tomorrow, after work? At about eight in the morning?'], ['Mr Minh', 'Of course. My wife and I are always at home. Is anybody helping you to move? There are a lot of stairs, and I’m seventy!']],
  times: [[0.05,0.22,0.88,1.08,1.48,1.95,2.15,2.48,2.7,2.82,3.05,3.15,3.38,4.1,4.22,4.35,4.7,4.98],[0.05,0.55,0.72,1.6,1.8,2.5,2.59,2.75,3.15,3.82,3.95,4.05,4.2,4.3,4.5,4.68,4.9,5.02],[0.05,0.2,0.35,0.62,0.78,1.35,1.98,2.12,2.28,2.55,3.1,3.28,3.6],[0.04,0.29,0.41,0.99,1.11,1.59,1.69,1.81,2.66,2.81,2.99,3.26,3.99,4.14,4.26,4.46,4.69,4.89,5.14,5.31,5.54,6.03],[0.05,0.5,0.62,0.77,0.97,1.1,1.6,1.69,1.85,2.14],[0.05,0.48,0.62,0.88,1.1,1.38,1.55,2.02,2.22,2.55,2.68,2.85,3.2,4.15,4.38,4.72,5.28],[0.05,0.32,0.9,1.02,1.58,1.75,1.85,2.3,2.42,2.58,2.78,2.9,3.22,3.38,3.58,3.88,3.96,4.1,4.9,5.05,5.2,5.62,6.13],[0.05,0.38,0.62,0.75,1.15,1.58,1.7,2.58,2.72,2.95,3.48,3.9,3.99,4.15,5.0,5.18,5.3,5.45,6.05,6.15,6.42,6.55,7.0,7.29],[0.05,0.25,0.48,0.82,1.52,1.65,1.88,2.0,2.5],[0.05,0.18,0.35,0.62,0.88,2.12,2.33,2.65,2.95,3.05,3.68,3.8,3.95,4.35,4.7,4.9,5.18,5.98,6.1,6.5,7.0,7.22,7.52,7.88,8.2],[0.05,0.42,0.6,0.95,1.38,1.5,1.72,2.0,2.17,2.3],[0.05,0.28,0.68,0.88,0.98,1.75,1.9,2.42,2.8,3.05,3.15,3.25,4.03,4.18,4.45,4.6,5.0,5.09,5.25,5.6,5.72,5.88,6.43],[0.05,0.18,0.32,0.55,0.68,1.23,1.35,1.65,1.94],[0.05,0.42,0.7,1.35,1.6,1.92,2.35,3.2,3.35,3.6,3.72,4.15,4.24,4.38,5.03,5.15,5.72,6.15,6.29],[0.05,0.32,0.82,0.98,1.12,1.35,1.82,2.15,2.7,2.8,3.18,3.45,3.52,3.65,4.1],[0.05,0.22,1.1,1.3,1.55,1.72,1.98,2.2,2.62,2.75,3.5,3.7,4.2,4.62,4.75,4.88,5.75,5.93,6.08,6.15,6.32,6.48,7.22,7.35,7.6,8.15]],
  items: [
    { q: 'What does Mr Minh offer to give Thu?', o: ['A cupboard', 'A table', 'Two chairs', 'A bed'], a: 2, why: '“There aren’t any chairs, but I can give you two from my kitchen.”' },
    { q: 'Why is this a good room for Thu?', o: ['It is next to her hospital.', 'It is quiet in the morning.', 'It has its own bathroom.', 'It has a big balcony.'], a: 1, why: 'She sleeps in the morning. Her window is at the back, near the garden, and the student is quiet.' },
    { q: 'What do we understand about the kitchen?', o: ['Thu cannot use it.', 'It is upstairs.', 'The student cleans it.', 'Mr Minh’s wife shares her food.'], a: 3, why: '“She always makes too much soup. The last student was very happy here!”' },
    { q: 'How much is the room that Thu wants?', o: ['Two million dong a month', 'Two and a half million dong a month', 'Two million dong a week', 'We do not know.'], a: 0, why: '“Two million dong a month. The advert says two and a half, but that’s the price of the room with the balcony.”' },
    { q: 'What is Mr Minh worried about at the end?', o: ['Thu’s job', 'Who can carry Thu’s things', 'The time of the visit', 'The noise from the school'], a: 1, why: '“Is anybody helping you to move? There are a lot of stairs, and I’m seventy!”' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.05,0.42,1.05,1.27,1.4,1.62,2.02],[0.05,0.2,0.4,0.52,1.35,1.55,1.95,2.08,2.25,2.52,3.28,3.38,3.5,3.7,4.18,4.25,4.55,4.8,4.9,4.97,5.39],[0.05,0.3,1.4,1.52,1.8,2.33],[0.05,0.2,0.52,0.65,0.8,0.9,1.1,1.68,1.8,2.12,2.4,2.52,2.72,3.19],[0.05,0.32,1.18,1.32,1.52,1.65,2.26],[0.05,0.38,0.68,0.95,1.15,1.4,1.48,1.58,1.9,2.75,2.88,3.05,3.22,3.32,3.6,3.82,4.1],[0.05,0.9,1.02,1.18,1.38,1.65,2.29],[0.04,0.24,0.37,0.64,0.72,0.84,1.34,1.44,1.64,1.74,2.04,3.17,3.29,3.47,3.67,3.87,4.37,4.49,4.67,4.97,5.04,5.19,5.47,5.54,5.64,6.17],[0.05,0.25,0.52,0.92,1.35,2.02,2.12,2.25,2.55,2.87,3.52,3.65,3.77,4.02,4.27],[0.05,0.65,0.95,1.72,1.88,2.08,2.33,2.45,3.02,3.1,3.22,3.5,3.8],[0.05,0.3,1.08,1.23,1.45,1.6,2.03],[0.05,0.32,0.48,1.35,1.5,1.78,2.17,2.45,2.52,2.68,3.06]],
  dialogue: [['Min-ho', 'Hi, Trang! How’s your new flat?'], ['Trang', 'I love it, Min-ho! It’s small, but it’s very light. There are two bedrooms, a living room and a kitchen.'], ['Min-ho', 'Two bedrooms? For one person?'], ['Trang', 'The second one is for my parents. They often visit me on Sunday.'], ['Min-ho', 'That’s nice. Is there a balcony?'], ['Trang', 'Yes, there is. It’s next to the living room. I can see the river from there!'], ['Min-ho', 'Great! And is there any furniture?'], ['Trang', 'There’s a fridge in the kitchen, and there’s an old sofa. But there aren’t any chairs, so I’m sitting on the floor at the moment.'], ['Min-ho', 'We’ve got four orange chairs, and we never use them. Do you want them?'], ['Trang', 'Really? Yes, please! But my flat is upstairs, on the fifth floor.'], ['Min-ho', 'No problem. Is there a lift?'], ['Trang', 'No, there isn’t. But there’s cold juice in the fridge!']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Do you live in a house or a flat? Where is it?', ['I live in a … in …', 'It’s near …, and there’s a …']],
    ['How many rooms are there in your home? What are they?', ['There are … rooms: …', 'There’s a …, and there are two …']],
    ['What is there in your bedroom?', ['There’s a … next to …', 'There are some … on the …']],
    ['Which room do you like best? Why?', ['My favourite room is … because …', 'I like the … because it’s …']],
    ['What furniture is there in your living room?', ['There’s a … and there are …', 'There isn’t a …, but there’s a …']],
    ['Is there a garden or a balcony? What do you do there?', ['Yes, there is. I usually … there.', 'No, there isn’t, but …']],
    ['Where do you usually study at home? Is it comfortable?', ['I usually study in …', 'It’s comfortable because …']],
    ['Tell me about your neighbours.', ['My neighbours are …', 'There’s a family next to us. They …']],
    ['What do you want to change in your home? Why?', ['I want a new … because …', 'There isn’t a …, so I want …']],
    ['Is it better to rent a room or to live with your family? Why?', ['I think it’s better to … because …', 'When you rent a room, you …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. You live in a small old house with your husband and your daughter, who is seven. There are two bedrooms upstairs, there is a tiny balcony with a lot of plants, the fridge is very old and noisy, there is no garden, and your neighbour, Mrs Hoa, often gives you fruit.',
    lesson: 'homes, rooms and furniture, with there is / there are (There’s a sofa, There aren’t any chairs, Is there a balcony?) and in, on, at, next to, under.',
    first: 'Hi! It’s Emma. I’m sitting on my balcony with a cup of tea. I love this place! Tell me about your home. Is it a house or a flat?',
    hints: ['I live in a … in …', 'There’s a … in my …', 'There aren’t any …, but …'], words: ['furniture', 'comfortable', 'balcony', 'neighbour'],
    goals: ['if the learner lives in a house, a flat or a rented room, and where', 'how many rooms there are and which ones', 'what there is in the learner’s bedroom, with places such as next to or on', 'the learner’s favourite room and the reason', 'something that there isn’t in the home and the learner wants', 'who the neighbours are and what they are like', 'if it is better to rent a room or live with family, and why', 'the learner asks Emma one question with Is there …? or Are there …? (invite them to ask it)'] },
  react: ['Oh, is it big?', 'And where do you study?', 'Me too! I love that room.', 'Really? There isn’t one in my house!', 'Do you like your neighbours?'],
  extra: [['downstairs', '/ˌdaʊnˈsteəz/', 'A1', 'The kitchen is downstairs.'], ['a view of', '/ə ˈvjuː əv/', 'A2*', 'There’s a view of the river.'], ['at the back of', '/ət ðə ˈbæk əv/', 'A2*', 'There’s a garden at the back of the house.']],
  model: 'I’m from Ca Mau, but I rent a room in Can Tho. It’s upstairs in an old house near the university. There isn’t much space, but it’s comfortable. There’s a bed next to the window, and there’s also a small table where I study. There aren’t any chairs, so I sit on my bed. My favourite place is the balcony because there’s a view of the river. My neighbours are friendly, and we often have dinner there, too.'
};
LESSON.sample = ['Is there a balcony in your flat?', 'Yes, there is. It’s next to the kitchen.'];      // the two examples in the Start tab
// What you see and hear when you press a part of the big picture.
LESSON.spot = ([, , s]) => `Where’s the cat? ${s}`;

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const END3 = ['/tʃ/', '/dʒ/'];
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Choose the best word.', items: [['kitchen', 'bathroom', 'garden', 'flat'], ['bathroom', 'bedroom', 'balcony', 'fridge'], ['fridge', 'cupboard', 'chair', 'flat'], ['balcony', 'garden', 'living room', 'upstairs'], ['chair', 'fridge', 'neighbour', 'cupboard'], ['bedroom', 'kitchen', 'garden', 'bathroom'], ['garden', 'balcony', 'bedroom', 'flat'], ['cupboard', 'fridge', 'chair', 'comfortable'], ['living room', 'kitchen', 'bathroom', 'garden'], ['neighbour', 'furniture', 'upstairs', 'rent']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Which verb goes with these words? Choose the verb.', items: [['_ a room for two million dong a month', 'rent'], ['_ one fridge with four other people', 'share'], ['_ the garden on hot days', 'water'], ['_ upstairs to bed', 'go'], ['_ the living room before the guests come', 'tidy'], ['_ the food in the fridge', 'put'], ['_ on the balcony with a book', 'sit'], ['_ dinner in the kitchen', 'cook'], ['_ a small bathroom with your brother', 'share'], ['_ a house from Mr Minh', 'rent']].map(([q, a]) => ({ q, a, o: ['cook', 'go', 'put', 'rent', 'share', 'sit', 'tidy', 'water'], hint: 'Say the whole phrase. Think of the phrases on the cards.' })) },
  e2: { title: 'Exercise 2', say: 'Complete the conversation with a phrase from the box.', items: [
    ['“Can I stay with you this weekend?” “Of course. We’ve got _.”', 'a spare bedroom', 'bedroom'], ['“Do you live in a house?” “No, I _ in an old building.”', 'rent a room', 'rent'], ['“Who gives you all these mangoes?” “Mrs Hanh. She’s _.”', 'a next-door neighbour', 'neighbour'], ['“Where do you keep the plates?” “In _, next to the window.”', 'a kitchen cupboard', 'cupboard'], ['“It’s too hot inside.” “Let’s _. It’s cool there.”', 'sit on the balcony', 'balcony'], ['“Have you got your own shower?” “No, I _ with two students.”', 'share a bathroom', 'bathroom'], ['“The flowers look dry.” “You’re right. Can you _, please?”', 'water the garden', 'garden'], ['“Where’s my phone?” “It isn’t down here. Can you _ and look in your room?”', 'go upstairs', 'upstairs'], ['“I never sleep well here.” “Then you need _.”', 'a comfortable bed', 'comfortable'], ['“My room is empty. There’s only a bed.” “Then buy _ every month!”', 'a piece of furniture', 'furniture']].map(([q, a, w]) => ({ q, a, o: ['a comfortable bed', 'a kitchen cupboard', 'a next-door neighbour', 'a piece of furniture', 'a spare bedroom', 'go upstairs', 'rent a room', 'share a bathroom', 'sit on the balcony', 'water the garden'], after: 'c-' + w })) },
  e3: { title: 'Exercise 3', say: 'Which sound does the word have: /tʃ/ or /dʒ/? Say the word, then choose. After your answer you hear the word.', items: [['chair', 0], ['fridge', 1], ['kitchen', 0], ['orange', 1], ['large', 1], ['watch', 0], ['furniture', 0], ['village', 1], ['picture', 0], ['juice', 1]].map(([w, k]) => ({ big: w, o: END3, a: END3[k], ipa: 1, after: 'x-' + w, hint: 'Put your hand on your neck. With /dʒ/ you use your voice. The letters ch and tch are often /tʃ/. The letters j, ge and dge are often /dʒ/.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['cheap', 'jeep', 1], ['chin', 'gin', 0], ['chain', 'Jane', 1], ['rich', 'ridge', 0], ['batch', 'badge', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k].toLowerCase(), auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose the correct word.', items: [['There _ three rooms upstairs.', 'are', ['is', 'are', 'have']], ['_ a sofa in the living room.', 'There’s', ['Has', 'There’s', 'It has']], ['There aren’t _ plates in the cupboard.', 'any', ['some', 'any', 'a']], ['_ there a mirror in the bathroom?', 'Is', ['Is', 'Are', 'Has']], ['There’s a clock _ the wall.', 'on', ['in', 'at', 'on']], ['“Are there any eggs?” “Yes, there _.”', 'are', ['is', 'are', 'have']], ['My sister isn’t _ home now.', 'at', ['at', 'in', 'on']], ['There’s a new lamp. _ next to my bed.', 'It’s', ['There’s', 'It’s', 'They’re']], ['There _ a lift in our building.', 'isn’t', ['isn’t', 'aren’t', 'hasn’t']], ['There’s _ old furniture in the garden.', 'some', ['an', 'some', 'many']]].map(([q, a, o]) => ({ q, a, o, hint: 'Is it one thing, or two or more? Is the sentence positive, negative or a question?' })) },
  e6: { title: 'Exercise 6', say: 'Each sentence has one mistake. Write the correct sentence.', items: [
    ['There is two beds in this room.', ['There are two beds in this room.'], 'One bed or two beds?'], ['There are a balcony in my flat.', ['There is a balcony in my flat.'], 'How many balconies are there?'], ['There aren’t some chairs in the kitchen.', ['There aren’t any chairs in the kitchen.'], 'Which word do you use after aren’t?'], ['Have a fridge in the kitchen.', ['There is a fridge in the kitchen.'], 'Do not start with have. Which two words do you need?'], ['The books are in the table.', ['The books are on the table.'], 'In or on a table?'], ['There is a cat? Yes, there is.', ['Is there a cat? Yes, there is.'], 'Look at the order of the words in the question.'], ['There’s a sofa. There’s very comfortable.', ['There’s a sofa. It’s very comfortable.'], 'You talk about the same sofa again. Which word do you use?'], ['My room is in the third floor.', ['My room is on the third floor.'], 'Which word goes before floor?'], ['There are many furnitures here.', ['There is a lot of furniture here.', 'There is some furniture here.', 'There’s lots of furniture here.', 'There is much furniture here.'], 'Furniture has no -s. Start with There’s a lot of …'], ['Is there a garden? No, there aren’t.', ['Is there a garden? No, there isn’t.'], 'The question has is. Look at the short answer.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  e7: { title: 'Exercise 7', say: 'Write a sentence or a question with there is or there are. Example: a lamp / on the table → There is a lamp on the table.', items: [
    ['a mirror / in the bathroom', ['There is a mirror in the bathroom.']], ['two windows / in my bedroom', ['There are two windows in my bedroom.']], ['not / a garden', ['There isn’t a garden.']], ['a fridge / in your room?', ['Is there a fridge in your room?']], ['some flowers / on the balcony', ['There are some flowers on the balcony.']], ['not / any shelves / in the kitchen', ['There aren’t any shelves in the kitchen.']], ['any shops / near your flat?', ['Are there any shops near your flat?']], ['a dog / under the table', ['There is a dog under the table.']], ['a bed and two chairs / upstairs', ['There is a bed and two chairs upstairs.', 'There are a bed and two chairs upstairs.']], ['how many rooms / in your house?', ['How many rooms are there in your house?']]].map(([big, a]) => ({ big, a, long: 1, hint: 'One thing: there is. Two or more: there are. In a question, is or are goes before there.' })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: There is four rooms. → There are four rooms.', items: [
    ['There is some chairs in the garden.', ['There are some chairs in the garden.'], 'Is it one chair?'], ['Has a big tree behind my house.', ['There is a big tree behind my house.'], 'Do not start with has. Which two words do you need?'], ['Are there a bathroom upstairs?', ['Is there a bathroom upstairs?'], 'How many bathrooms does the question ask about?'], ['There isn’t any lamps in this room.', ['There aren’t any lamps in this room.'], 'Isn’t or aren’t?'], ['The milk is at the fridge.', ['The milk is in the fridge.'], 'The milk is inside. Which word do you need?'],
    ['Is there a lift? Yes, there’s.', ['Is there a lift? Yes, there is.'], 'Can you use the short form at the end?'], ['There are two sofas. There are very old.', ['There are two sofas. They’re very old.'], 'You talk about the same sofas again. Which word do you use?'], ['My mother is in home today.', ['My mother is at home today.'], 'Which word goes before home?'], ['There’s a man on the door.', ['There’s a man at the door.'], 'The man is not on the door. Which word do you need?'], ['How many bedrooms there are?', ['How many bedrooms are there?'], 'Look at the order of the words.']].map(([big, a, hint]) => ({ big, a, long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['A cold cupboard for food and drinks.', 'fridge', ['kitchen', 'fridge', 'flat', 'chair']], ['The room with a sofa and a TV. Guests usually sit there.', 'living room', ['balcony', 'living room', 'furniture', 'upstairs']], ['A room with a shower.', 'bathroom', ['bathroom', 'bedroom', 'balcony', 'garden']], ['A small place outside, on the wall of a building. You can stand or sit there.', 'balcony', ['garden', 'upstairs', 'flat', 'balcony']], ['You put cups, plates or clothes in it. It has doors.', 'cupboard', ['chair', 'cupboard', 'fridge', 'bathroom']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['chair', 'flat', 'neighbour', 'kitchen', 'garden'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['I’m tired. I’m going to my _ to sleep.', 'bedroom'], ['The kitchen is on the first floor, and my room is _.', 'upstairs'], ['I love this old sofa. It’s so _.', 'comfortable'], ['We don’t want to buy a house now. We want to _ one for a year.', 'rent'], ['Our flat is empty. We need _: a table, some chairs and two beds.', 'furniture']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['share …', 'a neighbour', ['a room', 'a neighbour', 'a flat', 'a bathroom'], 'flat'], ['a comfortable …', 'fridge', ['bed', 'sofa', 'chair', 'fridge'], 'comfortable'], ['rent …', 'dinner', ['dinner', 'a house', 'a room', 'a flat'], 'rent'], ['a piece of …', 'chair', ['furniture', 'paper', 'chair', 'cake'], 'furniture'], ['go …', 'kitchen', ['upstairs', 'home', 'to bed', 'kitchen'], 'upstairs']].map(([big, a, o, w]) => ({ note: 'Three answers are correct phrases. Which one is <b>not</b> correct?', big, a, o, w, after: 'c-' + w, hint: 'Look for the wrong phrase. Say each phrase aloud.' }))] },
  e8: { title: 'Exercise 8', say: 'Listen to Min-ho and Trang. Write one word.', items: [['There are two _ in Trang’s flat.', 'bedrooms'], ['Her _ often visit her on Sunday.', 'parents'], ['The balcony is next to the _ room.', 'living'], ['From the balcony she can see the _.', 'river'], ['There’s a _ in the kitchen.', 'fridge'], ['Trang is sitting on the _ at the moment.', 'floor'], ['Min-ho has got four _ chairs.', 'orange'], ['Trang’s flat is on the _ floor.', 'fifth', '5th']].map(([q, ...a]) => ({ q, a, hint: 'Listen again. Look at the words before the gap.' })) },
  e9: { title: 'Exercise 9', say: 'Listen again. True or false?', items: [['Trang’s flat is big.', 1], ['Trang lives alone.', 0], ['The sofa is new.', 1], ['Min-ho uses his orange chairs every day.', 1], ['Min-ho has to carry the chairs up the stairs.', 0]].map(([big, k]) => ({ big, o: ['True', 'False'], a: ['True', 'False'][k], hint: 'Listen again.' })) }
};
