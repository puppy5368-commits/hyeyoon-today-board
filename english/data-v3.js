(() => {
  'use strict';
  const q=(text,options,answer,hint,prompt='문장을 읽고 알맞은 뜻이나 상황을 찾아요.')=>({text,options,answer,hint,prompt});
  const s=(text,scene,stage='solo',choices=null)=>({text,scene,stage,prompt:stage==='repeat'?'🔊 듣고 한 번 따라 말해봐요.':stage==='choose'?'상황에 맞는 말을 골라 말해봐요.':'상황을 보고 스스로 말해봐요.',...(choices?{text:'{choice}',choices}:{})});
  const week=(title,lesson,A,B,C)=>({title,lesson,A:{icon:'👀',title:'읽기',items:A},B:{icon:'👂',title:'듣기',items:B},C:{icon:'🗣️',title:'말하기',items:C}});
  const yesNo=['Yes, I do.','No, I don’t.'];
  window.ENGLISH_V3_WEEKS={
    1:week('🧩 작은 단어를 문장 속에서 찾아요','V2 연결 · this / my / your / is / it',
      [
        q('This is my book.',['내 책을 보여줘요','친구 책을 찾아요','책의 가격을 물어요'],0,'my는 말하는 사람의 것을 가리켜요.'),
        q('Is this your bag?',['네 가방인지 물어요','내 가방이라고 말해요','가방 위치를 물어요'],0,'your가 들어간 질문이에요.'),
        q('Yes, it is.',['맞다고 대답해요','아니라고 대답해요','가격을 말해요'],0,'Yes에 주목해요.'),
        q("No, it isn't.",['아니라고 대답해요','맞다고 대답해요','시간을 말해요'],0,'No에 주목해요.'),
        q('This is my pencil.',['🙋 연필','🫵 가방','🏷️ 가격표'],0,'pencil과 my를 함께 봐요.'),
        q('Is this your book?',['책 주인을 물어요','책을 읽고 있다고 말해요','책이 어디 있는지 물어요'],0,'Is this your ___?는 네 것인지 묻는 틀이에요.'),
        q('This is my bag. It is blue.',['내 가방은 파란색이에요','네 책은 파란색이에요','내 가방은 빨간색이에요'],0,'두 문장을 차례로 읽어요.'),
        q('This is your cap. It is on the chair.',['네 모자 · 의자 위','내 모자 · 의자 아래','네 가방 · 책상 위'],0,'누구의 무엇인지, 어디 있는지 차례로 봐요.')
      ],
      [
        q('This is my book.',['📕 내 책','🎒 네 가방','🧢 모자'],0,'my book을 들어봐요.','🔊 듣고 맞는 장면을 골라요.'),
        q('Is this your bag?',['🎒 주인을 물어요','🏷️ 가격을 물어요','⏰ 시간을 물어요'],0,'your bag을 들어봐요.','🔊 듣고 맞는 장면을 골라요.'),
        q('Yes, it is.',['맞아요','아니에요','모르겠어요'],0,'Yes 소리를 들어봐요.','🔊 대답을 들어봐요.'),
        q("No, it isn't.",['아니에요','맞아요','여기 있어요'],0,'No 소리를 들어봐요.','🔊 대답을 들어봐요.'),
        q('This is my bag. It is blue.',['파란 내 가방','빨간 네 가방','파란 내 책'],0,'두 문장을 함께 들어봐요.','🔊 두 문장을 들어봐요.'),
        q('This is your cap.',['🫵🧢','🙋🎒','🙋📕'],0,'your cap을 들어봐요.','🔊 듣고 맞는 그림을 골라요.'),
        q('It is on the chair.',['의자 위','의자 아래','가방 안'],0,'on the chair를 들어봐요.','🔊 위치를 들어봐요.')
      ],
      [
        s('This is my book.','📕 내 책을 보여줘요.','repeat'),
        s('Is this your bag?','🎒 친구에게 가방 주인을 물어요.','choose',[['네 가방이니? · Is this your bag?','Is this your bag?'],['내 가방이야 · This is my bag.','This is my bag.']]),
        s('Yes, it is.','🙂 맞다고 대답해요.','choose',[['맞아요 · Yes, it is.','Yes, it is.'],["아니에요 · No, it isn't.","No, it isn't."]]),
        s('This is my pencil.','✏️ 내 연필을 보여줘요.'),
        s('Is this your book?','📕 친구에게 책 주인을 물어요.'),
        s('This is my bag. It is blue.','🎒 파란 내 가방을 두 문장으로 말해요.')
      ]),
    2:week('💪 내가 할 수 있는 일을 말해요','I can + 동작',
      [
        q('I can swim.',['나는 수영할 수 있어요','나는 수영하고 있어요','나는 수영을 좋아하지 않아요'],0,'can은 할 수 있음을 말해요.'),
        q('I can run.',['달릴 수 있어요','읽을 수 있어요','그릴 수 있어요'],0,'run은 달리다예요.'),
        q('I can draw.',['그릴 수 있어요','노래할 수 있어요','먹을 수 있어요'],0,'draw는 그리다예요.'),
        q('I can read.',['읽을 수 있어요','달릴 수 있어요','수영할 수 있어요'],0,'read를 찾아요.'),
        q('Can you swim?',['수영할 수 있니?','수영하고 있니?','수영을 좋아하니?'],0,'Can you ___?는 할 수 있는지 물어요.'),
        q('Yes, I can.',['응, 할 수 있어','응, 좋아해','아니, 못 해'],0,'can으로 받은 질문에 can으로 답해요.'),
        q("No, I can't.",['아니, 못 해','응, 할 수 있어','아니, 싫어'],0,"can't는 할 수 없다는 뜻이에요."),
        q('I can read and draw.',['읽고 그릴 수 있어요','읽지만 그릴 수 없어요','책을 그리고 있어요'],0,'and는 두 가지를 이어줘요.')
      ],
      [
        q('I can swim.',['🏊','📖','🎨'],0,'swim을 들어봐요.','🔊 할 수 있는 일을 들어봐요.'),
        q('I can draw.',['🎨','🏃','📖'],0,'draw를 들어봐요.','🔊 할 수 있는 일을 들어봐요.'),
        q('Can you run?',['달릴 수 있니?','읽고 있니?','뭘 좋아하니?'],0,'Can you를 들어봐요.','🔊 질문의 뜻을 골라요.'),
        q('Yes, I can.',['할 수 있어요','못 해요','좋아해요'],0,'Yes와 can을 함께 들어봐요.','🔊 대답을 들어봐요.'),
        q("No, I can't.",['못 해요','할 수 있어요','하고 있어요'],0,"can't를 들어봐요.",'🔊 대답을 들어봐요.'),
        q('I can read and draw.',['📖+🎨','🏊+🏃','🍎+⚽'],0,'두 행동을 들어봐요.','🔊 두 가지 행동을 찾아요.'),
        q('Can you swim? Yes, I can.',['수영 가능','수영 불가','수영 위치'],0,'질문과 대답을 같이 들어봐요.','🔊 짧은 대화를 들어봐요.')
      ],
      [
        s('I can swim.','🏊 수영할 수 있어요.','repeat'),
        s('I can draw.','🎨 그릴 수 있어요.','choose',[['그릴 수 있어요 · I can draw.','I can draw.'],['달릴 수 있어요 · I can run.','I can run.']]),
        s('Yes, I can.','🙂 할 수 있다고 대답해요.','choose',[['할 수 있어요 · Yes, I can.','Yes, I can.'],["못 해요 · No, I can't.","No, I can't."]]),
        s('Can you run?','🏃 친구에게 달릴 수 있는지 물어요.'),
        s('I can read.','📖 읽을 수 있다고 말해요.'),
        s('I can read and draw.','📖🎨 두 가지 할 수 있는 일을 말해요.')
      ]),
    3:week('❤️ 좋아하는 것을 묻고 답해요','I like / Do you like',
      [
        q('I like apples.',['나는 사과를 좋아해요','나는 사과를 먹고 있어요','나는 사과를 살 수 있어요'],0,'like는 좋아한다는 말이에요.'),
        q('I like music.',['음악을 좋아해요','음악을 그리고 있어요','음악이 어디 있냐고 물어요'],0,'like 뒤의 대상을 찾아요.'),
        q('Do you like pizza?',['피자를 좋아하니?','피자를 먹고 있니?','피자를 살 수 있니?'],0,'Do you like ___?는 좋아하는지 물어요.'),
        q('Yes, I do.',['응, 좋아해','응, 할 수 있어','아니, 안 좋아해'],0,'Do로 물으면 do로 답해요.'),
        q("No, I don't.",['아니, 안 좋아해','응, 좋아해','아니, 못 해'],0,"don't를 찾아요."),
        q('I like books and music.',['책과 음악을 좋아해요','책은 좋아하지만 음악은 싫어요','책과 음악을 읽어요'],0,'and가 두 대상을 이어줘요.'),
        q('Do you like soccer? Yes, I do.',['축구를 좋아해요','축구를 못 해요','축구가 어디 있는지 몰라요'],0,'질문 뒤의 대답까지 읽어요.'),
        q("Do you like milk? No, I don't.",['우유를 좋아하지 않아요','우유를 좋아해요','우유를 마실 수 있어요'],0,'No와 don’t를 함께 봐요.')
      ],
      [
        q('I like pizza.',['🍕','🍎','📕'],0,'pizza를 들어봐요.','🔊 좋아하는 것을 들어봐요.'),
        q('Do you like music?',['음악을 좋아하니?','음악을 할 수 있니?','음악이 어디 있니?'],0,'Do you like를 들어봐요.','🔊 질문을 들어봐요.'),
        q('Yes, I do.',['좋아해요','할 수 있어요','안 좋아해요'],0,'Yes, I do를 들어봐요.','🔊 대답을 들어봐요.'),
        q("No, I don't.",['안 좋아해요','좋아해요','못 해요'],0,"No, I don't를 들어봐요.",'🔊 대답을 들어봐요.'),
        q('I like books and music.',['📚+🎵','⚽+🍎','🎨+🏊'],0,'두 대상을 들어봐요.','🔊 두 가지를 찾아요.'),
        q('Do you like soccer? Yes, I do.',['축구 좋아함','축구 싫어함','축구 못함'],0,'짧은 대화를 들어봐요.','🔊 대화를 들어봐요.'),
        q("Do you like milk? No, I don't.",['우유 안 좋아함','우유 좋아함','우유 가격'],0,'마지막 대답을 들어봐요.','🔊 대화를 들어봐요.')
      ],
      [
        s('I like apples.','🍎 사과를 좋아해요.','repeat'),
        s('Do you like pizza?','🍕 친구에게 피자를 좋아하는지 물어요.','choose',[['좋아하니? · Do you like pizza?','Do you like pizza?'],['먹고 있니? · Are you eating pizza?','Are you eating pizza?']]),
        s('Yes, I do.','🙂 좋아한다고 대답해요.','choose',[['좋아해요 · Yes, I do.','Yes, I do.'],["안 좋아해요 · No, I don't.","No, I don't."]]),
        s('I like music.','🎵 음악을 좋아한다고 말해요.'),
        s('Do you like books?','📚 책을 좋아하는지 물어요.'),
        s("No, I don't.",'🙅 좋아하지 않는다고 대답해요.')
      ]),
    4:week('🌞 하루에 하는 일을 읽어요','짧은 일상 문장',
      [
        q('I get up at seven.',['나는 7시에 일어나요','나는 7시에 자요','나는 7개를 세요'],0,'get up은 일어나다예요.'),
        q('I eat breakfast.',['아침을 먹어요','책을 읽어요','학교에 가요'],0,'breakfast는 아침 식사예요.'),
        q('I go to school.',['학교에 가요','학교에서 자요','학교를 좋아하니?'],0,'go to school을 한 덩어리로 봐요.'),
        q('I play after school.',['학교 후에 놀아요','학교 전에 자요','학교에서 아침을 먹어요'],0,'after school은 방과 후예요.'),
        q('I read at home.',['집에서 읽어요','집에 갈 수 있어요','집이 어디 있는지 물어요'],0,'at home을 함께 봐요.'),
        q('I get up and eat breakfast.',['일어나서 아침을 먹어요','일어나서 학교에 가요','아침을 먹고 자요'],0,'and 앞뒤 행동을 연결해요.'),
        q('I go to school. I read at home.',['학교에 가고 집에서 읽어요','집에 가고 학교에서 읽어요','학교를 좋아하고 집을 싫어해요'],0,'두 문장을 순서대로 읽어요.'),
        q('I get up at seven. I go to school.',['7시에 일어나 학교에 가요','7시에 학교에서 자요','7시에 학교를 읽어요'],0,'시간과 행동을 함께 연결해요.')
      ],
      [
        q('I get up at seven.',['7시에 일어나요','7시에 자요','7시에 먹어요'],0,'get up을 들어봐요.','🔊 하루 일을 들어봐요.'),
        q('I eat breakfast.',['아침 먹기','책 읽기','학교 가기'],0,'breakfast를 들어봐요.','🔊 하루 일을 들어봐요.'),
        q('I go to school.',['학교 가기','집에서 읽기','운동하기'],0,'go to school을 들어봐요.','🔊 하루 일을 들어봐요.'),
        q('I read at home.',['집에서 읽기','학교에서 먹기','집에서 자기'],0,'at home을 들어봐요.','🔊 장소와 행동을 들어봐요.'),
        q('I get up and eat breakfast.',['일어나기+아침 먹기','학교 가기+읽기','놀기+자기'],0,'두 행동을 들어봐요.','🔊 두 행동을 찾아요.'),
        q('I go to school. I read at home.',['학교→집에서 읽기','집→학교에서 먹기','학교→공놀이'],0,'두 문장을 순서대로 들어봐요.','🔊 두 문장을 들어봐요.'),
        q('I get up at seven. I go to school.',['7시 기상→학교','7시 취침→집','7시 식사→공원'],0,'시간과 행동을 함께 들어봐요.','🔊 짧은 이야기를 들어봐요.')
      ],
      [
        s('I get up at seven.','7:00 🌞 일어나요.','repeat'),
        s('I go to school.','🏫 학교에 가요.','choose',[['학교에 가요 · I go to school.','I go to school.'],['집에서 읽어요 · I read at home.','I read at home.']]),
        s('I read at home.','🏠📖 집에서 읽어요.','choose',[['집에서 읽어요 · I read at home.','I read at home.'],['아침을 먹어요 · I eat breakfast.','I eat breakfast.']]),
        s('I eat breakfast.','🍳 아침을 먹어요.'),
        s('I play after school.','⚽ 방과 후에 놀아요.'),
        s('I get up and eat breakfast.','🌞🍳 두 행동을 이어 말해요.')
      ]),
    5:week('🎨 지금 하는 일을 말해요','I’m ~ing 다시 확장',
      [
        q("I'm reading a book.",['책을 읽고 있어요','책을 읽을 수 있어요','책을 좋아해요'],0,'지금 하고 있는 행동이에요.'),
        q("I'm drawing a picture.",['그림을 그리고 있어요','그림을 좋아해요','그림을 그릴 수 있어요'],0,'drawing을 찾아요.'),
        q("I'm eating an apple.",['사과를 먹고 있어요','사과를 좋아해요','사과를 살 수 있어요'],0,'eating은 먹는 중이에요.'),
        q("I'm playing soccer.",['축구하고 있어요','축구를 좋아해요','축구할 수 있니?'],0,'playing soccer를 함께 봐요.'),
        q('What are you doing?',['지금 뭐 하고 있어?','뭘 좋아해?','뭘 할 수 있어?'],0,'doing은 행동을 묻는 데 쓰여요.'),
        q("I'm reading. I'm at home.",['집에서 읽고 있어요','학교에서 먹고 있어요','집에서 잘 수 있어요'],0,'행동과 장소를 함께 봐요.'),
        q("I'm drawing and listening to music.",['그림을 그리고 음악을 들어요','그림을 좋아하고 음악을 싫어해요','그림과 음악을 살 수 있어요'],0,'두 행동을 and로 이어요.'),
        q("What are you doing? I'm reading.",['뭐 하니? → 읽고 있어','뭘 좋아해? → 책 좋아해','할 수 있니? → 읽을 수 있어'],0,'질문과 답을 연결해요.')
      ],
      [
        q("I'm reading a book.",['📖','🎨','🍎'],0,'reading을 들어봐요.','🔊 지금 하는 일을 들어봐요.'),
        q("I'm drawing a picture.",['🎨','⚽','📖'],0,'drawing을 들어봐요.','🔊 지금 하는 일을 들어봐요.'),
        q('What are you doing?',['지금 뭐 하니?','어디 있니?','몇 시니?'],0,'doing을 들어봐요.','🔊 질문을 들어봐요.'),
        q("I'm eating an apple.",['🍎','📚','🏊'],0,'eating을 들어봐요.','🔊 행동을 들어봐요.'),
        q("I'm reading. I'm at home.",['🏠📖','🏫🍎','🏠⚽'],0,'두 문장을 들어봐요.','🔊 행동과 장소를 찾아요.'),
        q("I'm drawing and listening to music.",['🎨+🎵','📖+⚽','🍎+🏊'],0,'두 행동을 들어봐요.','🔊 두 행동을 찾아요.'),
        q("What are you doing? I'm reading.",['질문→읽는 중','질문→책 좋아함','질문→읽을 수 있음'],0,'대답의 형태를 들어봐요.','🔊 짧은 대화를 들어봐요.')
      ],
      [
        s("I'm reading a book.",'📖 책을 읽고 있어요.','repeat'),
        s("I'm drawing a picture.",'🎨 그림을 그리고 있어요.','choose',[['그리는 중 · I’m drawing a picture.',"I'm drawing a picture."],['읽는 중 · I’m reading a book.',"I'm reading a book."]]),
        s('What are you doing?','👀 친구가 지금 하는 일을 물어요.','choose',[['뭐 하고 있어? · What are you doing?','What are you doing?'],['뭘 좋아해? · What do you like?','What do you like?']]),
        s("I'm eating an apple.",'🍎 사과를 먹고 있어요.'),
        s("I'm playing soccer.",'⚽ 축구하고 있어요.'),
        s("I'm reading. I'm at home.",'🏠📖 두 문장으로 말해요.')
      ]),
    6:week('📍 어디에 있는지 더 정확히 말해요','Where / in / on / under + 두 문장',
      [
        q("Where's my book?",['내 책 어디 있어?','내 책 좋아해?','내 책 읽을 수 있어?'],0,'Where는 어디인지 물어요.'),
        q('It is on the desk.',['책상 위에 있어요','책상 아래에 있어요','가방 안에 있어요'],0,'on은 위에 닿아 있는 모습이에요.'),
        q('It is under the chair.',['의자 아래에 있어요','의자 위에 있어요','의자 안에 있어요'],0,'under는 아래예요.'),
        q('It is in the bag.',['가방 안에 있어요','가방 위에 있어요','가방 아래에 있어요'],0,'in은 안이에요.'),
        q("Where's my pencil? It is in the bag.",['연필을 묻고 → 가방 안','연필을 묻고 → 의자 위','가방을 묻고 → 연필 안'],0,'질문과 위치 답을 이어 읽어요.'),
        q('The book is on the desk. The bag is under the chair.',['책=책상 위 · 가방=의자 아래','책=의자 아래 · 가방=책상 위','책=가방 안 · 가방=책상 위'],0,'두 물건의 위치를 각각 찾아요.'),
        q('My cap is in the bag.',['내 모자=가방 안','네 모자=가방 위','내 책=가방 안'],0,'my cap과 in the bag을 봐요.'),
        q("Where's your bag? It is under the desk.",['네 가방 어디? → 책상 아래','내 책 어디? → 의자 위','네 모자 어디? → 가방 안'],0,'your와 under를 함께 봐요.')
      ],
      [
        q("Where's my book?",['책 위치 질문','책 가격 질문','책 취향 질문'],0,'Where를 들어봐요.','🔊 무엇을 묻는지 들어봐요.'),
        q('It is on the desk.',['책상 위','책상 아래','가방 안'],0,'on the desk를 들어봐요.','🔊 위치를 들어봐요.'),
        q('It is under the chair.',['의자 아래','의자 위','가방 안'],0,'under를 들어봐요.','🔊 위치를 들어봐요.'),
        q('It is in the bag.',['가방 안','가방 위','의자 아래'],0,'in the bag을 들어봐요.','🔊 위치를 들어봐요.'),
        q("Where's my pencil? It is in the bag.",['연필→가방 안','책→책상 위','가방→의자 아래'],0,'질문과 답을 함께 들어봐요.','🔊 짧은 대화를 들어봐요.'),
        q('The book is on the desk. The bag is under the chair.',['📕책상 위 + 🎒의자 아래','📕의자 아래 + 🎒책상 위','📕가방 안 + 🎒책상 위'],0,'두 위치를 순서대로 들어봐요.','🔊 두 문장을 들어봐요.'),
        q("Where's your bag? It is under the desk.",['네 가방→책상 아래','내 가방→책상 위','네 책→가방 안'],0,'your bag과 under the desk를 들어봐요.','🔊 질문과 답을 들어봐요.')
      ],
      [
        s("Where's my book?",'📕 내 책 위치를 물어요.','repeat'),
        s('It is on the desk.','📕 책상 위에 있어요.','choose',[['책상 위 · It is on the desk.','It is on the desk.'],['책상 아래 · It is under the desk.','It is under the desk.']]),
        s('It is in the bag.','🎒 가방 안에 있어요.','choose',[['가방 안 · It is in the bag.','It is in the bag.'],['의자 아래 · It is under the chair.','It is under the chair.']]),
        s("Where's my pencil?",'✏️ 내 연필 위치를 물어요.'),
        s('It is under the chair.','🪑 의자 아래라고 답해요.'),
        s('My cap is in the bag.','🧢🎒 내 모자 위치를 한 문장으로 말해요.')
      ]),
    7:week('❓ 질문의 첫말을 알아봐요','What / Where / How / Can / Do',
      [
        q('What time is it?',['시간을 물어요','장소를 물어요','가능한지 물어요'],0,'What time을 한 덩어리로 봐요.'),
        q("Where's my bag?",['장소를 물어요','시간을 물어요','취향을 물어요'],0,'Where는 어디예요.'),
        q('How much is it?',['가격을 물어요','시간을 물어요','행동을 물어요'],0,'How much는 얼마인지 물어요.'),
        q('Can you swim?',['할 수 있는지 물어요','좋아하는지 물어요','하는 중인지 물어요'],0,'Can you는 가능 여부를 물어요.'),
        q('Do you like music?',['좋아하는지 물어요','할 수 있는지 물어요','어디 있는지 물어요'],0,'Do you like는 취향을 물어요.'),
        q('What are you doing?',['지금 하는 일을 물어요','가격을 물어요','장소를 물어요'],0,'What + doing을 함께 봐요.'),
        q('Where is the book? It is on the desk.',['책 위치 질문과 답','책 가격 질문과 답','책 취향 질문과 답'],0,'질문 첫말이 답의 종류를 알려줘요.'),
        q('Can you read? Yes, I can.',['읽을 수 있는지 묻고 긍정','읽는 중인지 묻고 긍정','읽기를 좋아하는지 묻고 긍정'],0,'Can 질문과 can 답을 연결해요.')
      ],
      [
        q('What time is it?',['시간','장소','가격'],0,'What time을 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q("Where's my bag?",['장소','취향','가능'],0,'Where를 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q('How much is it?',['가격','행동','장소'],0,'How much를 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q('Can you swim?',['가능 여부','취향','시간'],0,'Can you를 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q('Do you like music?',['취향','장소','가격'],0,'Do you like를 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q('What are you doing?',['현재 행동','가격','가능 여부'],0,'doing을 들어봐요.','🔊 무엇을 묻는 말인지 골라요.'),
        q('Can you read? Yes, I can.',['가능 질문→할 수 있음','취향 질문→좋아함','행동 질문→읽는 중'],0,'질문과 답의 can을 들어봐요.','🔊 짧은 대화를 들어봐요.')
      ],
      [
        s('What time is it?','⏰ 시간을 물어요.','repeat'),
        s("Where's my bag?",'🎒 위치를 물어요.','choose',[['어디? · Where’s my bag?',"Where's my bag?"],['얼마? · How much is it?','How much is it?']]),
        s('Can you swim?','🏊 할 수 있는지 물어요.','choose',[['할 수 있니? · Can you swim?','Can you swim?'],['좋아하니? · Do you like swimming?','Do you like swimming?']]),
        s('How much is it?','🏷️ 가격을 물어요.'),
        s('Do you like music?','🎵 취향을 물어요.'),
        s('What are you doing?','👀 지금 하는 일을 물어요.')
      ]),
    8:week('🔗 두 문장을 이어 읽어요','and / but 없이 의미 연결 먼저',
      [
        q('I like books. I read every day.',['책을 좋아하고 매일 읽어요','책을 싫어하지만 매일 읽어요','매일 책을 그려요'],0,'두 문장의 같은 대상을 연결해요.'),
        q('I can swim. I like swimming.',['수영할 수 있고 좋아해요','수영 못 하지만 좋아해요','수영 중이에요'],0,'can과 like의 뜻을 구분해요.'),
        q("I'm drawing. The picture is blue.",['그림을 그리고 있고 그림은 파래요','파란 그림을 좋아해요','그림을 그릴 수 있어요'],0,'행동과 결과를 이어 읽어요.'),
        q('My bag is under the desk. It is blue.',['내 파란 가방이 책상 아래','네 파란 책이 책상 위','내 빨간 가방이 의자 아래'],0,'It이 앞의 bag을 가리켜요.'),
        q('I get up at seven. I eat breakfast.',['7시에 일어나 아침 먹어요','7시에 자고 학교 가요','7시에 책을 읽어요'],0,'시간과 다음 행동을 연결해요.'),
        q('I like music. I can sing.',['음악을 좋아하고 노래할 수 있어요','음악을 듣는 중이에요','노래를 좋아하지 않아요'],0,'like와 can을 각각 읽어요.'),
        q('The book is on the desk. I read it at home.',['책은 책상 위, 집에서 그 책을 읽어요','책은 가방 안, 학교에서 읽어요','책 가격을 묻고 있어요'],0,'it이 앞의 book을 가리켜요.'),
        q("I'm eating an apple. I like apples.",['사과를 먹는 중이고 사과를 좋아해요','사과를 먹을 수 없어요','사과 위치를 물어요'],0,'doing과 like를 구분해요.')
      ],
      [
        q('I like books. I read every day.',['📚❤️ + 📖매일','📚🙅 + 🎨','🏊 + ⚽'],0,'두 문장을 함께 들어봐요.','🔊 두 문장을 듣고 골라요.'),
        q('I can swim. I like swimming.',['🏊 가능+좋아함','🏊 불가+싫어함','🏊 하는 중'],0,'can과 like를 들어봐요.','🔊 두 뜻을 연결해요.'),
        q("I'm drawing. The picture is blue.",['🎨 중 + 파란 그림','📖 중 + 빨간 책','🍎 중 + 파란 가방'],0,'행동과 색을 들어봐요.','🔊 두 문장을 들어봐요.'),
        q('My bag is under the desk. It is blue.',['파란 가방·책상 아래','빨간 책·책상 위','파란 모자·가방 안'],0,'It이 bag을 이어 받아요.','🔊 두 문장을 들어봐요.'),
        q('I get up at seven. I eat breakfast.',['7시 기상→아침','7시 취침→학교','7시 독서→공놀이'],0,'순서를 들어봐요.','🔊 두 행동을 들어봐요.'),
        q('I like music. I can sing.',['음악 좋아함+노래 가능','음악 싫음+노래 중','음악 가격+노래 위치'],0,'like와 can을 구분해요.','🔊 두 문장을 들어봐요.'),
        q("I'm eating an apple. I like apples.",['먹는 중+좋아함','먹기 가능+싫어함','위치+가격'],0,'doing과 like를 구분해요.','🔊 두 문장을 들어봐요.')
      ],
      [
        s('I like books. I read every day.','📚 책을 좋아하고 매일 읽어요.','repeat'),
        s('I can swim. I like swimming.','🏊 할 수 있고 좋아해요.','choose',[['가능+좋아함 · I can swim. I like swimming.','I can swim. I like swimming.'],["하는 중 · I'm swimming.","I'm swimming."]]),
        s('My bag is under the desk. It is blue.','🎒 파란 가방이 책상 아래 있어요.','choose',[['가방 위치+색 · My bag is under the desk. It is blue.','My bag is under the desk. It is blue.'],['책 위치 · My book is on the desk.','My book is on the desk.']]),
        s('I like music. I can sing.','🎵 음악을 좋아하고 노래할 수 있어요.'),
        s("I'm drawing. The picture is blue.",'🎨 그림을 그리고 있고 그림은 파래요.'),
        s("I'm eating an apple. I like apples.",'🍎 먹는 중과 좋아함을 두 문장으로 말해요.')
      ]),
    9:week('🏫 학교에서 만나는 짧은 영어','표지·안내·교실 표현',
      [
        q('Open your book.',['책을 펴세요','책을 닫으세요','책을 사세요'],0,'open은 열다예요.'),
        q('Close the door.',['문을 닫으세요','문을 여세요','문 아래에 있어요'],0,'close는 닫다예요.'),
        q('Sit down, please.',['앉아 주세요','일어나 주세요','읽어 주세요'],0,'sit down을 한 덩어리로 봐요.'),
        q('Look at the picture.',['그림을 보세요','그림을 그리세요','그림을 좋아하세요'],0,'look at은 ~을 보다예요.'),
        q('Read the sentence.',['문장을 읽으세요','문장을 말할 수 있니?','문장을 좋아하니?'],0,'read와 sentence를 연결해요.'),
        q('No running.',['뛰지 마세요','수영하지 마세요','읽지 마세요'],0,'No + 행동은 하지 말라는 안내가 될 수 있어요.'),
        q('Open your book and read.',['책을 펴고 읽으세요','책을 닫고 그리세요','책을 사고 뛰세요'],0,'두 행동을 순서대로 읽어요.'),
        q('Look at the picture. What is it?',['그림을 보고 무엇인지 물어요','그림 가격을 물어요','그림 위치를 물어요'],0,'안내 뒤에 질문이 이어져요.')
      ],
      [
        q('Open your book.',['📖 펴기','📕 닫기','🏃 뛰기'],0,'open을 들어봐요.','🔊 교실 말을 들어봐요.'),
        q('Close the door.',['🚪 닫기','🚪 열기','🪑 앉기'],0,'close를 들어봐요.','🔊 교실 말을 들어봐요.'),
        q('Sit down, please.',['앉기','일어나기','읽기'],0,'sit down을 들어봐요.','🔊 교실 말을 들어봐요.'),
        q('Look at the picture.',['그림 보기','그림 그리기','책 읽기'],0,'look at을 들어봐요.','🔊 교실 말을 들어봐요.'),
        q('Read the sentence.',['문장 읽기','문 닫기','공놀이'],0,'read를 들어봐요.','🔊 교실 말을 들어봐요.'),
        q('No running.',['뛰지 않기','수영하기','책 펴기'],0,'No running을 들어봐요.','🔊 안내를 들어봐요.'),
        q('Open your book and read.',['책 펴기→읽기','문 닫기→앉기','그림 보기→뛰기'],0,'두 행동을 순서대로 들어봐요.','🔊 두 행동을 들어봐요.')
      ],
      [
        s('Open your book.','📖 책을 펴 달라고 말해요.','repeat'),
        s('Sit down, please.','🪑 앉아 달라고 말해요.','choose',[['앉아 주세요 · Sit down, please.','Sit down, please.'],['책을 펴세요 · Open your book.','Open your book.']]),
        s('Look at the picture.','🖼️ 그림을 보라고 말해요.','choose',[['그림을 보세요 · Look at the picture.','Look at the picture.'],['문을 닫으세요 · Close the door.','Close the door.']]),
        s('Close the door.','🚪 문을 닫으라고 말해요.'),
        s('Read the sentence.','📝 문장을 읽으라고 말해요.'),
        s('Open your book and read.','📖 책을 펴고 읽으라고 두 행동을 말해요.')
      ]),
    10:week('💬 그림 없이 짧은 대화를 읽어요','2턴 대화 이해',
      [
        q('A: Do you like books? B: Yes, I do.',['B는 책을 좋아해요','B는 책을 싫어해요','B는 책을 읽을 수 없어요'],0,'질문과 대답을 함께 읽어요.'),
        q("A: Can you swim? B: No, I can't.",['B는 수영을 못 해요','B는 수영을 좋아해요','B는 수영 중이에요'],0,'Can 질문에 can’t로 답했어요.'),
        q("A: Where's my cap? B: It's on the chair.",['모자는 의자 위','모자는 의자 아래','모자는 가방 안'],0,'두 번째 사람이 위치를 알려줘요.'),
        q("A: What are you doing? B: I'm reading.",['B는 읽는 중','B는 책을 좋아함','B는 읽을 수 있음'],0,'doing 질문에 현재 행동으로 답해요.'),
        q("A: What time is it? B: It's eight o'clock.",['8시','6시','10시'],0,'시간 답을 읽어요.'),
        q('A: How much is it? B: It is five thousand won.',['5,000원','3,000원','8,000원'],0,'가격 답을 읽어요.'),
        q('A: Is this your book? B: Yes, it is.',['B의 책이 맞아요','B의 책이 아니에요','책 가격을 몰라요'],0,'Yes, it is를 봐요.'),
        q("A: Do you like music? B: No, I don't.",['B는 음악을 좋아하지 않아요','B는 음악을 좋아해요','B는 음악을 할 수 없어요'],0,'No, I don’t를 봐요.')
      ],
      [
        q('Do you like books? Yes, I do.',['책 좋아함','책 싫어함','책 위치'],0,'질문과 답을 이어 들어봐요.','🔊 대화를 듣고 뜻을 골라요.'),
        q("Can you swim? No, I can't.",['수영 못함','수영 좋아함','수영 중'],0,'can과 can’t를 들어봐요.','🔊 대화를 듣고 뜻을 골라요.'),
        q("Where's my cap? It's on the chair.",['모자=의자 위','모자=가방 안','가방=책상 아래'],0,'위치 답을 들어봐요.','🔊 대화를 듣고 뜻을 골라요.'),
        q("What are you doing? I'm reading.",['읽는 중','읽기 좋아함','읽기 가능'],0,'doing 질문을 들어봐요.','🔊 대화를 듣고 뜻을 골라요.'),
        q("What time is it? It's eight o'clock.",['8:00','6:00','10:00'],0,'eight를 들어봐요.','🔊 대화를 듣고 시간을 골라요.'),
        q('How much is it? It is five thousand won.',['5,000원','3,000원','8,000원'],0,'five thousand를 들어봐요.','🔊 대화를 듣고 가격을 골라요.'),
        q("Do you like music? No, I don't.",['음악 안 좋아함','음악 좋아함','음악 가능'],0,'마지막 대답을 들어봐요.','🔊 대화를 듣고 뜻을 골라요.')
      ],
      [
        s('Do you like books?','📚 책을 좋아하는지 물어요.','repeat'),
        s('Yes, I do.','🙂 좋아한다고 답해요.','choose',[['좋아해요 · Yes, I do.','Yes, I do.'],["안 좋아해요 · No, I don't.","No, I don't."]]),
        s("It's on the chair.",'🧢 의자 위라고 위치를 답해요.','choose',[['의자 위 · It’s on the chair.',"It's on the chair."],['가방 안 · It’s in the bag.',"It's in the bag."]]),
        s('Can you swim?','🏊 할 수 있는지 물어요.'),
        s("I'm reading.",'📖 지금 읽고 있다고 답해요.'),
        s("It's eight o'clock.",'8:00 ⏰ 시간을 답해요.')
      ]),
    11:week('📖 세 문장 짧은 이야기를 읽어요','3문장 연결',
      [
        q('I get up at seven. I eat breakfast. I go to school.',['7시 기상→아침→학교','7시 취침→책→집','7시 학교→아침→기상'],0,'세 행동의 순서를 따라가요.'),
        q('I like books. I read at home. My book is on the desk.',['책 좋아함→집에서 읽음→책상 위','책 싫음→학교에서 읽음→가방 안','책 가능→집에서 그림→의자 아래'],0,'같은 book이 이어져요.'),
        q("I'm drawing a picture. It is blue. I like blue.",['그림 그리는 중→파란 그림→파란색 좋아함','그림 가능→빨간 그림→빨강 싫음','그림 위치→가격→시간'],0,'It이 앞의 picture를 가리켜요.'),
        q('I can swim. I like swimming. I swim on Saturday.',['수영 가능→수영 좋아함→토요일 수영','수영 못함→수영 싫음→월요일 독서','수영 중→가격→장소'],0,'세 문장에서 같은 주제를 찾아요.'),
        q('My bag is blue. It is under the desk. This is my book.',['파란 내 가방=책상 아래 + 내 책','파란 네 책=의자 위 + 내 가방','빨간 내 가방=가방 안 + 네 책'],0,'It이 bag을 가리키는지 확인해요.'),
        q('I like music. I can sing. I sing at home.',['음악 좋아함→노래 가능→집에서 노래','음악 싫음→노래 못함→학교에서 독서','음악 중→노래 가격→집 위치'],0,'like, can, 행동 문장을 구분해요.'),
        q("Where's my cap? It is in the bag. The bag is on the chair.",['모자=가방 안, 가방=의자 위','모자=의자 아래, 가방=책상 위','모자=책상 위, 가방=가방 안'],0,'위치를 두 단계로 연결해요.'),
        q("What are you doing? I'm eating an apple. I like apples.",['사과 먹는 중 + 사과 좋아함','사과 가능 + 사과 싫음','사과 가격 + 사과 위치'],0,'현재 행동과 취향을 구분해요.')
      ],
      [
        q('I get up at seven. I eat breakfast. I go to school.',['기상→아침→학교','취침→독서→집','학교→공놀이→아침'],0,'세 문장의 순서를 들어봐요.','🔊 짧은 이야기를 들어봐요.'),
        q('I like books. I read at home. My book is on the desk.',['책 좋아함·집 독서·책상 위','책 싫음·학교 독서·가방 안','책 가능·집 그림·의자 아래'],0,'book이 이어지는지 들어봐요.','🔊 짧은 이야기를 들어봐요.'),
        q("I'm drawing a picture. It is blue. I like blue.",['그림 중·파랑·파랑 좋아함','독서 중·빨강·빨강 싫음','먹는 중·초록·가격'],0,'세 문장을 이어 들어봐요.','🔊 짧은 이야기를 들어봐요.'),
        q('I can swim. I like swimming. I swim on Saturday.',['수영 가능·좋아함·토요일','수영 불가·싫어함·월요일','수영 중·가격·장소'],0,'can과 like와 행동을 구분해요.','🔊 짧은 이야기를 들어봐요.'),
        q("Where's my cap? It is in the bag. The bag is on the chair.",['모자→가방 안→가방은 의자 위','모자→의자 아래→책상 위','가방→모자 안→의자 아래'],0,'두 위치를 이어 들어봐요.','🔊 짧은 이야기를 들어봐요.'),
        q("What are you doing? I'm eating an apple. I like apples.",['먹는 중+좋아함','먹기 가능+싫어함','가격+위치'],0,'질문과 두 답을 들어봐요.','🔊 세 문장을 들어봐요.'),
        q('I like music. I can sing. I sing at home.',['음악 좋아함·노래 가능·집에서 노래','음악 싫음·노래 못함·학교에서 읽기','음악 가격·노래 위치·집 시간'],0,'세 문장의 뜻을 연결해요.','🔊 짧은 이야기를 들어봐요.')
      ],
      [
        s('I get up at seven. I eat breakfast.','🌞🍳 두 문장으로 하루를 말해요.','repeat'),
        s('I like books. I read at home.','📚🏠 책에 대한 두 문장을 말해요.','choose',[['책 좋아함+집 독서 · I like books. I read at home.','I like books. I read at home.'],['책 가능 · I can read.','I can read.']]),
        s("I'm drawing a picture. It is blue.",'🎨🔵 행동과 그림 색을 말해요.','choose',[['그림 중+파랑 · I’m drawing a picture. It is blue.',"I'm drawing a picture. It is blue."],['그림 가능 · I can draw.','I can draw.']]),
        s('I can swim. I like swimming.','🏊 가능과 좋아함을 두 문장으로 말해요.'),
        s("Where's my cap? It is in the bag.",'🧢🎒 질문하고 위치를 답해요.'),
        s("I'm eating an apple. I like apples.",'🍎 현재 행동과 취향을 두 문장으로 말해요.')
      ]),
    12:week('🌟 내가 아는 영어를 연결해요','V3 재확인 · 읽기/듣기/말하기',
      [
        q('This is my book. It is on the desk.',['내 책=책상 위','네 가방=의자 아래','내 모자=가방 안'],0,'주인과 위치를 함께 읽어요.'),
        q('Can you swim? Yes, I can.',['수영 가능','수영 불가','수영 취향'],0,'Can 질문과 답을 연결해요.'),
        q("Do you like music? No, I don't.",['음악 안 좋아함','음악 좋아함','음악 가능'],0,'Do you like 질문과 답을 연결해요.'),
        q("What are you doing? I'm reading.",['읽는 중','읽기 좋아함','읽기 가능'],0,'doing 질문에 현재 행동으로 답해요.'),
        q("Where's my bag? It's under the desk.",['가방=책상 아래','가방=책상 위','책=가방 안'],0,'위치 질문과 답을 연결해요.'),
        q('I get up at seven. I eat breakfast.',['7시 기상→아침','7시 취침→독서','7시 학교→공놀이'],0,'두 행동의 순서를 읽어요.'),
        q('I like books. I can read.',['책 좋아함+읽기 가능','책 싫음+읽는 중','책 위치+가격'],0,'like와 can을 구분해요.'),
        q("I'm drawing a picture. It is blue. I like blue.",['그림 중→파랑→파랑 좋아함','그림 가능→빨강→빨강 싫음','그림 위치→가격→시간'],0,'세 문장을 이어 읽어요.')
      ],
      [
        q('This is my book. It is on the desk.',['내 책·책상 위','네 책·가방 안','내 가방·의자 아래'],0,'두 정보를 들어봐요.','🔊 듣고 맞는 뜻을 골라요.'),
        q('Can you swim? Yes, I can.',['수영 가능','수영 불가','수영 좋아함'],0,'can 질문과 답을 들어봐요.','🔊 대화를 들어봐요.'),
        q("Do you like music? No, I don't.",['음악 안 좋아함','음악 좋아함','음악 가능'],0,'like 질문과 답을 들어봐요.','🔊 대화를 들어봐요.'),
        q("What are you doing? I'm reading.",['읽는 중','읽기 가능','읽기 좋아함'],0,'doing을 들어봐요.','🔊 대화를 들어봐요.'),
        q("Where's my bag? It's under the desk.",['가방=책상 아래','가방=책상 위','책=의자 아래'],0,'under the desk를 들어봐요.','🔊 위치 대화를 들어봐요.'),
        q('I get up at seven. I eat breakfast.',['기상→아침','취침→학교','독서→공놀이'],0,'두 행동을 들어봐요.','🔊 두 문장을 들어봐요.'),
        q("I'm drawing a picture. It is blue. I like blue.",['그림 중·파랑·파랑 좋아함','독서 중·빨강·빨강 싫음','먹는 중·초록·가격'],0,'세 문장을 연결해요.','🔊 짧은 이야기를 들어봐요.')
      ],
      [
        s('This is my book.','📕 내 책을 말해요.','repeat'),
        s('Can you swim?','🏊 할 수 있는지 물어요.','choose',[['할 수 있니? · Can you swim?','Can you swim?'],['좋아하니? · Do you like swimming?','Do you like swimming?']]),
        s('Do you like music?','🎵 좋아하는지 물어요.','choose',[['좋아하니? · Do you like music?','Do you like music?'],['할 수 있니? · Can you play music?','Can you play music?']]),
        s("I'm reading.",'📖 지금 읽고 있다고 말해요.'),
        s("It's under the desk.",'🎒 책상 아래 위치를 답해요.'),
        s('I like books. I can read.','📚 좋아함과 할 수 있음을 두 문장으로 말해요.')
      ])
  };
})();