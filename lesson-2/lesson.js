// The content of Lesson 2. To make another lesson, change this file, page.js, reading.js, writing.js and the sound files.
const LESSON = {
  id: 'l2',
  words: [
    ['parents', '/ˈpeərənts/', 'A1', 'My parents are from Vinh Long.', 'cha mẹ', 'Cha mẹ tôi quê ở Vĩnh Long.', 'n'],
    ['husband', '/ˈhʌzbənd/', 'A1', 'Her husband is a boat driver.', 'chồng', 'Chồng của cô ấy là người lái thuyền.', 'n'],
    ['wife', '/waɪf/', 'A1', 'His wife is a teacher.', 'vợ', 'Vợ của anh ấy là giáo viên.', 'n'],
    ['son', '/sʌn/', 'A1', 'Nam is his parents’ son.', 'con trai', 'Nam là con trai của cha mẹ anh ấy.', 'n'],
    ['daughter', '/ˈdɔːtə/', 'A1', 'Mai is her parents’ daughter.', 'con gái', 'Mai là con gái của cha mẹ cô ấy.', 'n'],
    ['uncle', '/ˈʌŋkl/', 'A1', 'My uncle is my father’s brother.', 'chú, bác, cậu, dượng', 'Chú tôi là em trai của cha tôi.', 'n'],
    ['aunt', '/ɑːnt/', 'A1', 'My aunt is my mother’s sister.', 'cô, dì, bác, thím, mợ', 'Dì tôi là em gái của mẹ tôi.', 'n'],
    ['cousin', '/ˈkʌzn/', 'A1', 'My cousin is my aunt’s son.', 'anh, chị, em họ', 'Em họ tôi là con trai của dì tôi.', 'n'],
    ['grandmother', '/ˈɡrænmʌðə/', 'A1', 'My grandmother is my mother’s mother.', 'bà nội, bà ngoại', 'Bà ngoại tôi là mẹ của mẹ tôi.', 'n'],
    ['nephew', '/ˈnefjuː/', 'A2*', 'My nephew is my brother’s son.', 'cháu trai (con của anh, chị, em)', 'Cháu trai tôi là con trai của anh tôi.', 'n'],
    ['niece', '/niːs/', 'A2*', 'My niece is my sister’s daughter.', 'cháu gái (con của anh, chị, em)', 'Cháu gái tôi là con gái của chị tôi.', 'n'],
    ['twin', '/twɪn/', 'A2', 'They have the same birthday. They’re twins.', 'người sinh đôi', 'Họ có cùng ngày sinh. Họ là cặp sinh đôi.', 'n'],
    ['couple', '/ˈkʌpl/', 'A2', 'A husband and wife are a couple.', 'cặp đôi, cặp vợ chồng', 'Một người chồng và một người vợ là một cặp vợ chồng.', 'n'],
    ['relative', '/ˈrelətɪv/', 'B1', 'My aunts, uncles and cousins are my relatives.', 'họ hàng, bà con', 'Cô, dì, chú, bác và anh chị em họ là bà con của tôi.', 'n'],
    ['generation', '/ˌdʒenəˈreɪʃn/', 'B1', 'My grandmother, my mother and I are three generations.', 'thế hệ', 'Bà tôi, mẹ tôi và tôi là ba thế hệ.', 'n']],
  // Easier family words. They count as words of the lesson too.
  // Easier words. [word, IPA, level, example, Vietnamese, example in Vietnamese]
  more: [
    ['father', '/ˈfɑːðə/', 'A1', 'My father is a farmer.', 'cha, ba', 'Cha tôi là nông dân.', 'n'],
    ['mother', '/ˈmʌðə/', 'A1', 'Her mother is a nurse.', 'mẹ, má', 'Mẹ của cô ấy là y tá.', 'n'],
    ['brother', '/ˈbrʌðə/', 'A1', 'His brother is a student.', 'anh trai, em trai', 'Em trai của anh ấy là sinh viên.', 'n'],
    ['sister', '/ˈsɪstə/', 'A1', 'Our sister is married.', 'chị gái, em gái', 'Chị của chúng tôi đã có chồng.', 'n'],
    ['grandfather', '/ˈɡrænfɑːðə/', 'A1', 'Their grandfather is from Ca Mau.', 'ông (nội, ngoại)', 'Ông của họ quê ở Cà Mau.', 'n']],
  // Mai's family. [key, name, who he or she is, more]
  towns: [['lan', 'Lan', 'grandmother', 'She’s seventy-five.'], ['hung', 'Hung', 'father', 'He’s a boat driver.'], ['thu', 'Thu', 'mother', 'She’s a nurse.'], ['hoa', 'Hoa', 'aunt', 'She’s a fruit farmer.'], ['phuc', 'Phuc', 'uncle', 'He’s Hoa’s husband.'], ['vy', 'Vy', 'brother’s wife', 'She’s a teacher.'], ['nam', 'Nam', 'brother', 'He’s married.'], ['an', 'An', 'cousin', 'She’s Binh’s twin sister.'], ['binh', 'Binh', 'cousin', 'He’s An’s twin brother.'], ['bong', 'Bong', 'niece', 'She’s Nam and Vy’s daughter.']],
  pairs: [['tree', 'three'], ['boat', 'both'], ['tank', 'thank'], ['day', 'they'], ['den', 'then']],
  // How to make each sound. stop = the air stops first; then = the position after the air is let go.
  sounds: [
    { s: '/θ/', w: 'three', pose: 'teeth', air: 'mouth', voice: 0, v: 'b4Aj3k65HSo', how: ['Put the tip of your tongue between your teeth. You can see it in a mirror.', 'Push the air out over your tongue: thhhh.', 'Do not use your voice.'] },
    { s: '/ð/', w: 'father', pose: 'teeth', air: 'mouth', voice: 1, v: 'tu1t3Fn5Lw8', how: ['Put the tip of your tongue between your teeth, the same as for /θ/.', 'Push the air out over your tongue.', 'Use your voice. Put a hand on your throat: it moves.'] },
    { s: '/t/', w: 'tree', pose: 'ridge', then: 'near', air: 'mouth', voice: 0, stop: 1, v: '0T1QYByMxrs', how: ['Put the tip of your tongue behind your top teeth, not between your teeth. Stop the air.', 'Let the air go quickly.', 'Do not use your voice. This is not /θ/.'] },
    { s: '/d/', w: 'day', pose: 'ridge', then: 'near', air: 'mouth', voice: 1, stop: 1, v: 'qA5ZYC89oso', how: ['Put the tip of your tongue behind your top teeth. Stop the air.', 'Let the air go quickly.', 'Use your voice. This is not /ð/.'] }],
  aloud: ['This is my father and that’s my mother.', 'My brother is thirty-three.', 'They’re my cousins. Their names are An and Binh.', 'My grandmother’s birthday is on the third of May.', 'My aunt and uncle are both thirty.'],
  // Grammar notes. The coursebook has the same text, so change both. sound/g-1.mp3 … are the examples.
  theory: { title: 'My, your, his … and ’s', lead: 'In English, you say who a person or thing belongs to <b>before</b> the noun. Use a possessive word (<b>my, your, his …</b>) or a name with <b>’s</b>.',
    own: [['I', 'my', '{My} name is Mai.', 8], ['you', 'your', 'What’s {your} name?', 9], ['he', 'his', 'He’s a nurse. {His} wife is a teacher.', 10], ['she', 'her', 'She’s a teacher. {Her} husband is a nurse.', 11], ['it', 'its', 'Can Tho is famous for {its} floating market.', 12], ['we', 'our', 'We’re from Can Tho. {Our} home is near the river.', 13], ['they', 'their', 'They’re married. {Their} son is five.', 14]],
    names: [['One person', 'name or noun + {’s}', '{Mai’s} brother, {my teacher’s} name', 15], ['Two or more people, the word ends in -s', 'noun + {’}', '{my grandparents’} home', 16], ['Two or more people, the word does not end in -s', 'noun + {’s}', '{the children’s} school', 17], ['Two names together', '{’s} after the second name', '{An and Binh’s} mother', 18]],
    // [name, pattern, example, clip]; {} marks who it belongs to, [] marks the noun
    patterns: [
      ['With a possessive word', '{my / your / his …} + [noun]', '{Her} [brother] is tall.', 'g-5'],
      ['With a name', '{name + ’s} + [noun]', '{Mai’s} [brother] is tall.', 'g-6'],
      ['Question', 'Who + is / are + {possessive} + [noun]?', 'Who is {your} [teacher]?', 'g-7']],
    // [use, face, example, clip, note]
    uses: [
      ['Family', 'mai', '{My} aunt is a doctor. {Hoa’s} cousins are twins.', 'g-1', 'Look at the person, not at the next word: a man → his, a woman → her.'],
      ['Names and personal details', 'linh', '{His} surname is Pham. What’s {your} address?', 'g-2', 'Use the possessive word again for each new detail.'],
      ['Things people have', 'nam', '{Our} boat is new. This is {Nam’s} phone.', 'g-3', 'Do not put a, an or the before my, your or Nam’s.'],
      ['Homes and towns', 'trang', '{My parents’} home is in Vinh Long.', 'g-4', 'One parent: my father’s home. Two parents: my parents’ home.']],
    notes: [
      ['Possessive ’s', '<b>Mai’s brother</b> = the brother of Mai.'],
      ['Short form of is', '<b>Mai’s a student</b> = Mai is a student.'],
      ['its and it’s', '<b>its</b> is possessive: The city is famous for its market. <b>It’s</b> means it is.']],
    // [wrong, right, why]
    careful: [
      ['brother Mai', 'Mai’s brother', 'The name comes first, with ’s.'],
      ['Mai brother is tall.', 'Mai’s brother is tall.', 'Do not forget ’s. Say the last sound.'],
      ['Mai is married. His husband is a farmer.', 'Mai is married. Her husband is a farmer.', 'Mai is a woman: her.'],
      ['This is the my sister.', 'This is my sister.', 'Do not use the before my.'],
      ['They are nurses. They home is small.', 'They are nurses. Their home is small.', 'Before a noun: their, not they.'],
      ['theirs parents', 'their parents', 'No -s on their before a noun.']] },
  // Questions for the game River race. points: [name, rule]. game.js explains the types of question.
  game: { names: ['Mai', 'Mai’s', 'Nam', 'Nam’s', 'Hoa', 'Hoa’s', 'Vy'], points: {
    own: ['my, your, our, their', 'I → my. You → your. We → our. They → their. Put it before the noun.'],
    sex: ['his or her', 'A man → <b>his</b>. A woman → <b>her</b>. Look at the person, not at the next word: Nam and <b>his</b> wife, Vy and <b>her</b> husband.'],
    one: ['’s after a name', 'The name comes first, with <b>’s</b>: Mai<b>’s</b> brother, my teacher<b>’s</b> name.'],
    many: ['s’ or ’s', 'One person → <b>’s</b>. Two or more people and an -s at the end → <b>s’</b>: my parents<b>’</b> home. But: the children<b>’s</b> school.'],
    its: ['its and it’s', '<b>its</b> shows who or what has something. <b>it’s</b> means it is.'],
    art: ['No a or the', 'Do not put a or the before my, your, his or Nam’s: This is <b>my</b> sister.'] },
  items: [
    { t: 'pick', q: 'I’m a student. _ name is Mai.', o: ['My', 'I', 'Me'], a: 'My', p: 'own' },
    { t: 'pick', q: 'We’re from Can Tho. _ home is near the river.', o: ['We', 'Our', 'Their'], a: 'Our', p: 'own' },
    { t: 'pick', q: 'My cousins are twins. _ names are An and Binh.', o: ['They', 'Their', 'His'], a: 'Their', p: 'own' },
    { t: 'pick', q: 'Hello! What’s _ name?', o: ['you', 'your', 'you’re'], a: 'your', p: 'own' },
    { t: 'pick', q: 'Nam is married. _ wife is a teacher.', o: ['His', 'Her', 'He'], a: 'His', p: 'sex' },
    { t: 'pick', q: 'Vy is married. _ husband is Nam.', o: ['His', 'Her', 'She'], a: 'Her', p: 'sex' },
    { t: 'pick', q: 'My aunt is a farmer. _ son is Binh.', o: ['His', 'Her', 'Their'], a: 'Her', p: 'sex' },
    { t: 'pick', q: 'My uncle is in Vinh Long. _ children are twins.', o: ['His', 'Her', 'He’s'], a: 'His', p: 'sex' },
    { t: 'pick', q: 'My father has one sister. _ name is Lien.', o: ['His', 'Her', 'Its'], a: 'Her', p: 'sex' },
    { t: 'pick', q: '_ brother is Nam.', o: ['Mai', 'Mai’s', 'Mais’'], a: 'Mai’s', p: 'one' },
    { t: 'pick', q: 'My _ name is Ms Emma.', o: ['teacher', 'teacher’s', 'teachers'], a: 'teacher’s', p: 'one' },
    { t: 'pick', q: 'Mum and Dad are teachers. My _ school is in Soc Trang.', o: ['parents’', 'parent’s', 'parents'], a: 'parents’', p: 'many' },
    { t: 'pick', q: 'The _ school is new.', o: ['childrens’', 'children’s', 'children'], a: 'children’s', p: 'many' },
    { t: 'pick', q: 'Can Tho is famous for _ floating market.', o: ['its', 'it’s', 'it'], a: 'its', p: 'its' },
    { t: 'pick', q: 'This is my home. _ small, but I love it.', o: ['Its', 'It’s', 'His'], a: 'It’s', p: 'its' },
    { t: 'judge', q: 'This is brother Mai.', fix: 'This is Mai’s brother.', p: 'one' },
    { t: 'judge', q: 'Mai mother is a nurse.', fix: 'Mai’s mother is a nurse.', p: 'one' },
    { t: 'judge', q: 'My teacher’s name is Emma.', p: 'one' },
    { t: 'judge', q: 'Hoa is married. His husband is Phuc.', fix: 'Hoa is married. Her husband is Phuc.', p: 'sex' },
    { t: 'judge', q: 'Nam loves his daughter.', p: 'sex' },
    { t: 'judge', q: 'They are farmers. They home is in Vinh Long.', fix: 'They are farmers. Their home is in Vinh Long.', p: 'own' },
    { t: 'judge', q: 'This is the my sister.', fix: 'This is my sister.', p: 'art' },
    { t: 'judge', q: 'That is the Nam’s phone.', fix: 'That is Nam’s phone.', p: 'art' },
    { t: 'judge', q: 'My grandparents’ home is in An Giang.', p: 'many' },
    { t: 'judge', q: 'An and Binh’s mother is my aunt.', p: 'one' },
    { t: 'judge', q: 'The market is famous for it’s fruit.', fix: 'The market is famous for its fruit.', p: 'its' },
    { t: 'order', a: 'Mai’s|brother|is|a|driver|.', p: 'one' },
    { t: 'order', a: 'Who|is|your|teacher|?', p: 'own' },
    { t: 'order', a: 'Our|home|is|near|the|river|.', p: 'own' },
    { t: 'order', a: 'My|uncle’s|children|are|twins|.', p: 'one' },
    { t: 'order', a: 'What|is|your|father’s|name|?', p: 'one' },
    { t: 'order', a: 'Her|husband|is|not|a|nurse|.', p: 'sex' }] },
  // The sounds of each sentence to read aloud. aloud.js explains the signs.
  say: [
    [['This', 'ð:DH ɪ:IH|IY|EH|AH s:S'], ['is', 'ɪ:IH|AH|IY z:Z'], ['my', 'm:M aɪ:AY'], ['father', 'ˈf:F ɑː:AA|AE|AH ð:DH ə:AH|IH|EH|AE|ER|AA|UH?'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['that’s', 'ð:DH æ:AE|EH|AA t:T s:S'], ['my', 'm:M aɪ:AY'], ['mother.', 'ˈm:M ʌ:AH|AA ð:DH ə:AH|IH|EH|AE|ER|AA|UH?']],
    [['My', 'm:M aɪ:AY'], ['brother', 'ˈb:B r:R ʌ:AH|AA ð:DH ə:AH|IH|EH|AE|ER|AA|UH?'], ['is', 'ɪ:IH|AH|IY? z:Z'], ['thirty', 'ˈθ:TH ɜː:ER|AH t:T|D i:IY|IH'], ['three.', 'ˈθ:TH r:R iː:IY|IH']],
    [['They’re', 'ð:DH eə:EH|AE|EY'], ['my', 'm:M aɪ:AY'], ['cousins.', 'ˈk:K ʌ:AH|AA z:Z :AH|IH|ER|EH? n:N z:Z'], ['Their', 'ð:DH eə:EH|AE|EY'], ['names', 'ˈn:N eɪ:EY m:M z:Z'], ['are', 'ɑː:AA|ER|AH|AE'], ['An', ':AA|AH|AE :N', 'name'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['Binh.', ':B :IY|IH :N', 'name']],
    [['My', 'm:M aɪ:AY'], ['grandmother’s', 'ˈɡ:G r:R æ:AE|EH|AA n:N d:D ˌm:M ʌ:AH|AA ð:DH ə:AH|IH|EH|AE|ER|AA|UH? z:Z|S'], ['birthday', 'ˈb:B ɜː:ER|AH θ:TH d:D eɪ:EY'], ['is', 'ɪ:IH|AH|IY z:Z'], ['on', 'ˌɒ:AA|AO|AH n:N'], ['the', 'ð:DH ə:AH|IY|IH?'], ['third', 'ˈθ:TH ɜː:ER|AH d:D'], ['of', 'ə:AH|AA|AO? v:V'], ['May.', 'ˈm:M eɪ:EY']],
    [['My', 'm:M aɪ:AY'], ['aunt', 'ˈɑː:AA|AE|AH n:N t:T'], ['and', 'ə:AE|AH|EH? n:N d:D?'], ['uncle', 'ˈʌ:AH|AA ŋ:NG k:K :AH|IH|ER|EH? l:L'], ['are', 'ɑː:AA|ER|AH|AE'], ['both', 'ˈb:B əʊ:OW θ:TH'], ['thirty.', 'ˈθ:TH ɜː:ER|AH t:T|D i:IY|IH']]],
  // The listening exercise for home: a longer conversation (sound/h-1.mp3 …) and questions with four choices.
  homeListen: { words: [['wedding', '/ˈwedɪŋ/', 'the day when two people get married'], ['guest', '/ɡest/', 'a person who comes to a party or a wedding'], ['bride', '/braɪd/', 'the woman who gets married on this day'], ['groom', '/ɡruːm/', 'the man who gets married on this day']],
  dialogue: [['Trang', 'Hello, Daniel! Welcome to Sa Dec, and welcome to my cousin’s wedding!'], ['Daniel', 'Thank you, Trang. It’s a beautiful place. Are all these people your relatives?'], ['Trang', 'No, they aren’t. Sixty guests are from our family, and forty are from the groom’s family.'], ['Daniel', 'Wow! And who is the bride?'], ['Trang', 'Her name’s Kim. She’s my uncle’s daughter. She’s twenty-six, and she’s a nurse. The groom’s name is Khoa. He’s from Vinh Long.'], ['Daniel', 'Is he a nurse too?'], ['Trang', 'No, he’s an engineer. His parents are flower farmers. The flowers on the tables are from their garden.'], ['Daniel', 'They’re lovely! Who’s the woman in the yellow dress? Is she your mother?'], ['Trang', 'No, that’s my aunt. She’s the bride’s mother. My mother is over there, next to my grandfather. He’s eighty-one!'], ['Daniel', 'He looks very happy today. And the two little girls with him? Are they your sisters?'], ['Trang', 'No, they’re my brother’s daughters, so they’re my nieces. They’re twins, but their dresses are different today.'], ['Daniel', 'Good! Now I know who is who. Is your brother here too?'], ['Trang', 'No, he’s abroad. His job is in Japan at the moment. His wife is here with the girls.'], ['Daniel', 'Your family is so big! My family in England is only my parents, my sister and me.'], ['Trang', 'Well, today you’re part of our family. Come and meet the happy couple!']],
  times: [[0.05,0.45,1.35,1.78,1.9,2.15,2.48,2.6,3.02,3.1,3.3,3.7,4.03],[0.05,0.35,0.6,1.42,1.58,1.7,2.22,2.88,3,3.22,3.5,3.88,4.1,4.67],[0.05,0.35,0.55,1.5,1.85,2.17,2.28,2.4,2.55,3,3.15,3.55,3.65,3.78,3.9,4.25,4.67],[0.05,0.68,0.8,0.95,1.1,1.25,1.67],[0.05,0.18,0.5,0.92,1.05,1.23,1.58,2.12,2.33,3.05,3.18,3.35,3.42,4.47,4.58,4.92,5.18,5.32,5.82,6,6.18,6.38,6.71],[0.05,0.15,0.28,0.4,0.8,1.04],[0.05,0.38,0.52,0.6,1.68,1.88,2.35,2.48,2.82,3.88,4,4.45,4.53,4.65,5.12,5.22,5.38,5.58,6.01],[0.05,0.35,1.15,1.4,1.55,1.87,1.96,2.15,2.52,3.37,3.5,3.65,3.85,4.09],[0.05,0.25,0.5,0.72,1.15,1.32,1.42,1.82,2.85,3.05,3.32,3.42,3.68,4,4.25,4.32,4.5,5.5,5.68,6.21],[0.05,0.17,0.45,0.8,1.2,2.1,2.2,2.32,2.52,2.85,3.27,3.45,4.02,4.17,4.37,4.65,5.13],[0.05,0.32,0.48,0.68,1.02,1.55,1.68,1.9,2.1,3.18,3.42,3.88,4.03,4.22,4.68,4.78,5.08,5.46],[0.05,0.52,0.75,0.9,1.12,1.27,1.42,2.05,2.17,2.4,2.72,3.05,3.29],[0.05,0.35,0.52,1.2,1.4,1.75,1.88,1.98,2.35,2.42,2.52,3.52,3.72,4.03,4.18,4.4,4.5,4.62,5.03],[0.05,0.3,0.75,0.9,1.2,2.05,2.28,2.7,2.82,3.25,3.38,3.68,3.95,4.55,4.8,5.18,5.3,5.46],[0.05,0.35,0.68,0.85,1.12,1.2,1.35,2.3,2.5,2.62,2.82,2.92,3.22,3.6]],
  items: [
    { q: 'Why is Daniel in Sa Dec today?', o: ['To buy flowers', 'To visit his sister', 'To start a new job', 'To go to a wedding'], a: 3, why: 'Trang says “Welcome to my cousin’s wedding!”' },
    { q: 'Who is Kim?', o: ['Trang’s niece', 'Trang’s sister', 'Trang’s cousin', 'Trang’s aunt'], a: 2, why: '“She’s my uncle’s daughter.” Your uncle’s daughter is your cousin.' },
    { q: 'What is the groom’s job?', o: ['He is a nurse.', 'He is an engineer.', 'He is a flower farmer.', 'He is a driver.'], a: 1, why: 'The bride is a nurse, and his parents are flower farmers. “No, he’s an engineer.”' },
    { q: 'Who is the woman in the yellow dress?', o: ['The bride’s mother', 'Trang’s mother', 'The groom’s mother', 'Daniel’s wife'], a: 0, why: '“That’s my aunt. She’s the bride’s mother.”' },
    { q: 'Which sentence is true about the two little girls?', o: ['They are Trang’s sisters.', 'Their father is in Japan.', 'Their dresses are the same.', 'They are from the groom’s family.'], a: 1, why: 'They are Trang’s brother’s daughters, and his job is in Japan at the moment.' }] },
  // When each word of the conversation starts, in seconds, and when the last one ends. Made with tools/make-audio.py.
  times: [[0.04,0.16,0.26,0.64,1.16,1.89,2.04,2.24,2.49,3.03],[0.05,0.35,0.48,0.92,1.15,1.3,1.5,2.1,3,3.22,3.78],[0.05,0.3,0.42,0.75,1.05,1.17,1.41],[0.05,0.32,0.55,1.4,1.6,1.92,2.28,2.38,2.52,2.65,3.03],[0.05,0.2,0.35,0.6,0.8,1.15],[0.05,0.28,0.52,0.75,1.05,1.72,1.95,2.17,2.58,3.52,3.72,4,4.28,4.36,4.53,5.08,5.22,5.4,5.75],[0.05,0.27,0.4,0.57,0.85,1.36],[0.04,0.21,0.41,0.76,1.21,1.46,1.61,2.09,2.34,2.81,2.91,3.16,3.6],[0.05,0.82,1.02,1.48,1.6,2.08,2.75,2.92,3.35,3.5,4.1,4.22,4.85],[0.05,0.18,0.38,0.55,1.25],[0.05,0.55,0.8,1.25,1.45,1.8,1.95,2.17,2.42,2.92,3.33]],
  dialogue: [['Min-ho', 'What a nice photo, Linh! Is this your family?'], ['Linh', 'Yes, it is. This is my grandmother’s birthday. She’s seventy.'], ['Min-ho', 'Who’s the man next to her?'], ['Linh', 'That’s my father. His name’s Hai, and he’s a farmer.'], ['Min-ho', 'And is this your mother?'], ['Linh', 'No, that’s my aunt, Lien. She’s my father’s sister. My mother isn’t in the photo. It’s her phone!'], ['Min-ho', 'Who are the two boys?'], ['Linh', 'They’re my aunt’s sons, Tin and Tai. They’re twins, and they’re ten.'], ['Min-ho', 'Really? My cousins are twins too! Their names are Ji-ho and Jun-ho.'], ['Linh', 'Are they in Busan?'], ['Min-ho', 'Yes, they are. Their home is near my parents’ home.']],
  // Speaking: question, ways to start the answer
  ask: [
    ['Is your family big or small?', ['My family is …', 'It’s big / small. There are … people.']],
    ['Who are the people in your family?', ['There are my parents, my … and me.', 'My family is my …, my … and my ….']],
    ['Are they in Can Tho?', ['Yes, they are. Our home is …', 'No, they aren’t. My parents are in …', 'My … is in …, but my … is in …']],
    ['What’s your father’s name?', ['His name’s …', 'My father’s name is …, and he’s …']],
    ['How old is your mother?', ['She’s … years old.', 'My mother is …, and my father is …']],
    ['What’s your father’s or mother’s job?', ['He’s a … / She’s a …', 'My father is a …, and my mother is a …']],
    ['Are your parents from the same town?', ['Yes, they are. They’re from …', 'No, they aren’t. My father’s hometown is …']],
    ['Is your brother, sister or cousin married?', ['Yes. My … is married. His wife is … / Her husband is …', 'No, he isn’t. / No, she isn’t.']],
    ['Where are your grandparents from? Who is the youngest person in your family?', ['My grandparents are from …', 'The youngest person is … He’s / She’s …']],
    ['Who is your favourite relative? Why?', ['My favourite relative is my …', 'I love my … because he’s / she’s …', 'I’m close to my …']]],
  chat: { who: 'Emma, a friendly English teacher from Australia who now lives in Can Tho. Your husband is a nurse, your daughter is seven, and your parents are in England.',
    lesson: 'talking about your family, with my, your, his, her, our, their and ’s (Mai’s brother, my parents’ home).',
    first: 'Hi! It’s Emma. Today I want to know about your family. Is your family big or small?',
    hints: ['My family is …', 'It’s … There are … people.', 'My family is big, and …'], words: ['parents', 'brother', 'sister', 'people'],
    goals: ['if the learner’s family is big or small, and who is in it', 'the learner’s mother or father: name and job (they may leave out any real detail)', 'where the learner’s parents or grandparents are from', 'a brother, a sister or a cousin of the learner: name, age, married or single', 'an uncle or an aunt of the learner and his or her children', 'the learner’s favourite relative, and why', 'what the learner’s family does together at Tet or on a birthday', 'the learner asks Emma one question about her family (invite them to ask it)'] },
  react: ['And your family?', 'Really? My aunt is a nurse too!', 'That’s a big family!', 'How old is she?', 'You’re lucky!'],
  extra: [['There are … people in my family.', '/ðeər ɑː/', 'A1*', 'There are five people in my family.'], ['close to', '/ˈkləʊs tə/', 'A2', 'I’m close to my grandmother.'], ['get on well with', '/ˌɡet ɒn ˈwel wɪð/', 'B1*', 'I get on well with my cousins.']],
  model: 'There are five people in my family. My father’s name is Hai and he’s a farmer. My mother is a cook. My brother is a student, and his name is Duc. My grandmother is seventy, and I’m close to her. My aunt is a teacher in Ca Mau. Her sons are twins, and I get on well with them.'
};

// Exercises. "_" is the gap. Choice: o (options) and a (answer). Typing: a is a list of correct answers.
const BOX = ['aunt', 'couple', 'cousin', 'grandmother', 'nephew', 'niece', 'parents', 'relatives', 'twins', 'uncle'];
const others = (w, n) => { const L = LESSON.words.map(x => x[0]), i = L.indexOf(w); return [2, 5, 9].slice(0, n).map(k => L[(i + k) % L.length]).concat(w).sort(); };
const QUIZ = {
  pic: { title: 'Look and choose', say: 'Look at the picture. Who has the yellow ring? Choose the word.', items: [['twin', 'uncle', 'couple', 'son'], ['wife', 'aunt', 'daughter', 'niece'], ['grandmother', 'aunt', 'mother', 'cousin'], ['cousin', 'uncle', 'niece', 'parents'], ['parents', 'twin', 'cousin', 'nephew'], ['nephew', 'uncle', 'husband', 'niece'], ['aunt', 'grandmother', 'wife', 'niece'], ['generation', 'couple', 'parents', 'twin'], ['niece', 'nephew', 'aunt', 'wife'], ['uncle', 'son', 'cousin', 'grandmother']].map(o => ({ pic: o[0], a: o[0], o: [...o].sort(), after: 'w-' + o[0] })) },
  e1: { title: 'Exercise 1', say: 'Write the word for the woman. Example: father → mother.', items: [['husband', 'wife'], ['son', 'daughter'], ['brother', 'sister'], ['uncle', 'aunt'], ['nephew', 'niece'], ['grandfather', 'grandmother']].map(([m, w]) => ({ q: `${m} → _`, a: [w], after: 'w-' + w })) },
  e2: { title: 'Exercise 2', say: 'Complete the sentence. Choose a word from the box.', items: [
    ['Your mother’s sister is your _.', 'aunt'], ['Your father’s brother is your _.', 'uncle'], ['Your uncle’s son is your _.', 'cousin'], ['Your father’s mother is your _.', 'grandmother'], ['Your mother and father are your _.', 'parents'], ['Your brother’s daughter is your _.', 'niece'], ['Your sister’s son is your _.', 'nephew'], ['Aunts, uncles and cousins are your _.', 'relatives'], ['Two brothers with the same birthday are _.', 'twins'], ['A husband and wife are a _.', 'couple']].map(([q, a]) => ({ q, a, o: BOX })) },
  e3: { title: 'Exercise 3', say: 'Listen to the word. Does it have /θ/ or /ð/?', items: [['thirty', 0], ['father', 1], ['three', 0], ['mother', 1], ['both', 0], ['brother', 1], ['birthday', 0], ['their', 1], ['third', 0], ['this', 1]].map(([w, k]) => ({ big: w, audio: 'x-' + w, a: ['/θ/', '/ð/'][k], o: ['/θ/', '/ð/'], ipa: 1, hint: 'Say the word with a hand on your throat. For /ð/ your throat moves. For /θ/ it does not.' })) },
  e4: { title: 'Exercise 4', say: 'Listen. Which word do you hear?', items: [['three', 'tree', 0], ['both', 'boat', 1], ['thank', 'tank', 0], ['they', 'day', 1], ['then', 'den', 1]].map(([x, y, k]) => ({ audio: 'p-' + [x, y][k], auto: 1, o: [x, y], a: [x, y][k] })) },
  e5: { title: 'Exercise 5', say: 'Choose my, your, his, her, our or their.', items: [['I’m a student. _ name’s Mai.', 'My'], ['This is Nam. _ wife is Vy.', 'His'], ['That’s Vy. _ husband is Nam.', 'Her'], ['We’re from Can Tho. _ home is small.', 'Our'], ['My cousins are twins. _ names are An and Binh.', 'Their'], ['Hello! You’re new. What’s _ name?', 'your'], ['My uncle is a fruit farmer. _ name is Phuc.', 'His'], ['My grandmother is seventy-five. _ name is Lan.', 'Her'], ['Tom and I are married. _ daughter is two.', 'Our'], ['Mr and Mrs Le are teachers. _ son is a nurse.', 'Their']].map(([q, a]) => ({ q, a, o: ['my', 'your', 'his', 'her', 'our', 'their'].map(w => a[0] == a[0].toUpperCase() ? w[0].toUpperCase() + w.slice(1) : w), hint: 'Who is it about? Look at the first sentence again.' })) },
  e6: { title: 'Exercise 6', say: 'Write it with ’s or ’. Example: the wife of my uncle → my uncle’s wife.', items: [
    ['the wife of Nam', 'Nam’s wife'], ['the name of my father', 'my father’s name'], ['the sister of my mother', 'my mother’s sister'], ['the home of my parents', 'my parents’ home', 1], ['the daughter of my aunt', 'my aunt’s daughter'], ['the husband of Hoa', 'Hoa’s husband'], ['the names of my cousins', 'my cousins’ names', 1], ['the son of my uncle', 'my uncle’s son'], ['the age of her brother', 'her brother’s age'], ['the hometown of his parents', 'his parents’ hometown', 1]].map(([big, a, many]) => ({ big, a: [a], long: 1, hint: many ? 'Two or more people: write the -s first, then ’. The person comes first.' : 'One person: use ’s. The person comes first.' })) },
  e7: { title: 'Exercise 7', say: 'Write a sentence or a question with be. Example: Mai / brother / Nam → Mai’s brother is Nam.', items: [
    ['Nam / wife / Vy', 'Nam’s wife is Vy.'], ['my father / a driver', 'My father is a driver.'], ['my mother / name / Thu', 'My mother’s name is Thu.'], ['his daughter / two years old', 'His daughter is two years old.'], ['our home / small', 'Our home is small.'], ['their children / twins', 'Their children are twins.'], ['her husband / not / a teacher', 'Her husband isn’t a teacher.'], ['my parents / home / in Can Tho', 'My parents’ home is in Can Tho.'], ['who / your uncle / ?', 'Who is your uncle?'], ['how old / your cousin / ?', 'How old is your cousin?']].map(([b, a]) => ({ big: b, a: [a], long: 1 })) },
  home: { title: 'Home exercise', say: 'Do this at home. Each sentence has one mistake. Write the correct sentence. Example: This is the my sister. → This is my sister.', items: [
    ['Hoa sister is a nurse.', 'Hoa’s sister is a nurse.', 'After a name, use ’s.'], ['My brother is married. Her wife is a cook.', 'My brother is married. His wife is a cook.', 'Your brother is a man.'], ['My aunt is a teacher. His school is in Can Tho.', 'My aunt is a teacher. Her school is in Can Tho.', 'Your aunt is a woman.'], ['We are in Vinh Long. We home is near the market.', 'We are in Vinh Long. Our home is near the market.', 'Which word goes with we, before a noun?'], ['They are twins. Theirs birthday is in May.', 'They are twins. Their birthday is in May.', 'Before a noun there is no -s.'],
    ['What’s you surname?', 'What’s your surname?', 'Which word goes with you, before a noun?'], ['Is this the your phone?', 'Is this your phone?', 'You do not need the here.'], ['Name my father is Tuan.', 'My father’s name is Tuan.', 'The person comes first, with ’s.'], ['My grandparents home is in An Giang.', 'My grandparents’ home is in An Giang.', 'Two people. Where is the ’?'], ['Can Tho is famous for it food.', 'Can Tho is famous for its food.', 'Which word goes with it, before a noun?']].map(([big, a, hint]) => ({ big, a: [a], long: 1, hint })) },
  // Home exercise of the Vocabulary tab: 20 questions, all 15 words. The coursebook has the same questions, so change both.
  vhome: { title: 'Home exercise: 20 questions', words: 1, say: 'Do this at home, without looking at the cards. It checks all 15 words of the lesson.', items: [
    ...[['Your mother’s or father’s sister.', 'aunt', ['niece', 'aunt', 'cousin', 'wife']], ['Your mother and father.', 'parents', ['parents', 'couple', 'relative', 'twin']], ['One of two children with the same mother and the same birthday.', 'twin', ['son', 'cousin', 'twin', 'nephew']], ['Your father’s mother.', 'grandmother', ['aunt', 'daughter', 'wife', 'grandmother']], ['The man a woman is married to.', 'husband', ['uncle', 'husband', 'son', 'nephew']]].map(([big, a, o]) => ({ note: 'Read the meaning. Choose the word.', big, a, o, after: 'w-' + a })),
    ...['daughter', 'cousin', 'nephew', 'relative', 'generation'].map(w => ({ note: 'Listen and read the sounds. Write the word.', big: `<span class="ipa">${LESSON.words.find(x => x[0] == w)[1]}</span>`, audio: 'w-' + w, a: [w] })),
    ...[['My parents have two children: my sister and me. I’m a boy, so I’m their _.', 'son'], ['Nam is married. His _ is a teacher.', 'wife'], ['My mother’s brother is my _.', 'uncle'], ['My brother’s daughter is two. She’s my _.', 'niece'], ['They are husband and wife. They’re a happy _.', 'couple']].map(([q, ...a]) => ({ note: `Complete the sentence. The word starts with <b>${a[0][0]}</b> and has ${a[0].length} letters.`, q, a, after: 'w-' + a[0] })),
    ...[['My aunt’s son is my _.', 'cousin', ['nephew', 'cousin', 'uncle']], ['My sister’s son is my _.', 'nephew', ['nephew', 'niece', 'cousin']], ['Hung and Thu have a girl and a boy. The girl is their _.', 'daughter', ['niece', 'daughter', 'wife']], ['Uncle Phuc is my _, but he isn’t my brother or my father.', 'relative', ['couple', 'twin', 'relative']], ['My parents and their brothers and sisters are one _. My cousins and I are the next.', 'generation', ['generation', 'relative', 'couple']]].map(([q, a, o]) => ({ note: 'Be careful with these words. Choose the right one.', q, a, o, after: 'w-' + a }))] },
  e8: { title: 'Exercise 8', say: 'Listen to the conversation. Choose the answer.', items: [
    ['It is Linh’s … birthday.', 'grandmother’s', ['mother’s', 'grandmother’s', 'aunt’s']], ['Linh’s father is …', 'a farmer', ['a farmer', 'a driver', 'a teacher']], ['Lien is Linh’s …', 'aunt', ['mother', 'sister', 'aunt']], ['The two boys are …', 'ten years old', ['two years old', 'ten years old', 'seven years old']]].map(([big, a, o]) => ({ big, a, o })) },
  e9: { title: 'Exercise 9', say: 'Listen again. Write one word.', items: [['Who’s the man _ to her?', 'next'], ['My mother isn’t in the _.', 'photo'], ['They’re my aunt’s _, Tin and Tai.', 'sons'], ['_ home is near my parents’ home.', 'Their']].map(([q, a]) => ({ q, a: [a] })) }
};
