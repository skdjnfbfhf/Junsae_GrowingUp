const storyTurns = [];
storyTurns.push(
  {
    text: "{name}, 내 방금 거울 보다가 깨달았는데... 내 왼쪽 날개 깃털 하나가 삐져나왔제?! 신경 쓰여 죽겠다!",
    choices: [
      { text: "족집게로 조심스럽게 삐져나온 잔털만 정리해 준다.", reply: "오오~ 이제야 완벽한 대칭이 맞네! 역시 꼼꼼하다!", moodAnim: "happy", effect: { mood: +5, health: +3, menhera: -6 } },
      { text: "귀찮다며 가위로 삐져나온 부분을 싹둑 잘라버린다.", reply: "끼야악!! 내 황금 비율 깃털을 땜빵으로 만들어놨나?!", moodAnim: "angry", effect: { mood: -8, health: -4, affection: -5 } },
      { text: "지금도 충분히 멋있으니까 신경 쓰지 말라고 다독인다.", reply: "니가 그렇게 말해주니까 왠지 신경이 덜 쓰이네...", moodAnim: "happy", effect: { affection: +4, menhera: -7 } }
    ]
  },
  {
    text: "어이, 오늘 저녁 메뉴는 뭐꼬? 내 입맛이 오늘따라 매콤한 게 땡기는데 말이제!",
    choices: [
      { text: "불닭볶음면 한 그릇을 야무지게 비벼서 대령한다.", reply: "후하후하!! 맵다 매워!! 근데 중독성 미쳤네 크으~!", moodAnim: "happy", effect: { temp: +8, mood: +6, health: -3, money: -4 } },
      { text: "새한테 매운 거 먹이면 큰일 난다며 맹물만 준다.", reply: "뭐꼬, 나도 매운맛 즐길 줄 아는 성인 까마귀다 이말이야!", moodAnim: "angry", effect: { mood: -6, menhera: +4, affection: -4 } },
      { text: "매운 거 대신 달콤짭짤한 떡갈비 정식을 차려준다.", reply: "육즙이 팡팡 터지네! 매운 거 안 먹어도 만족스럽다!", moodAnim: "happy", effect: { health: +4, mood: +5, affection: +4, money: -7 } }
    ]
  },
  {
    text: "{name}, 니 내일 혹시 약속 있나? 나 혼자 둥지에 놔두고 어디 나가는 건 아니제?",
    choices: [
      { text: "약속 전부 취소하고 하루 종일 준새 옆에만 있겠다고 한다.", reply: "진심이제?! 크흐~ 역시 니는 내 전담 집사가 천직이다!", moodAnim: "happy", effect: { menhera: -9, affection: +6, mental: -4 } },
      { text: "친구 만나러 나가야 하니 얌전히 집 지키고 있으라고 한다.", reply: "친구?! 나보다 그 친구가 더 중요하다는 말이가 지금?!", moodAnim: "angry", effect: { menhera: +7, affection: -6, mood: -5 } },
      { text: "잠깐 볼일만 보고 올 때 맛있는 간식 사 오겠다고 약속한다.", reply: "간식 사 온다면... 딱 2시간만 외출 허가해 주마!", moodAnim: "bounce", effect: { menhera: -5, affection: +3, money: -5 } }
    ]
  },
  {
    text: "아따, 스마트폰 충전기 선이 왜 이리 꼬여 있노? 내가 부리로 쫙 펴줄까?",
    choices: [
      { text: "감전된다며 황급히 빼앗고 내가 직접 선을 정리한다.", reply: "흥, 도와주려고 한 건데 뭘 그리 놀라고 그러노!", moodAnim: "bounce", effect: { health: +3, menhera: -4, hp: -2 } },
      { text: "고맙다며 고장 난 멀티탭까지 같이 물어뜯으라고 준다.", reply: "찌릿-!! 파지직!! 아악 내 부리에서 연기 난다 {name}아!!", moodAnim: "angry", effect: { health: -8, temp: +6, mood: -7 } },
      { text: "선 정리 대신 준새 전용 장난감 공을 굴려준다.", reply: "오오! 이 공 탄력 죽이네! 오늘 밤새 갖고 놀아야지!", moodAnim: "happy", effect: { mood: +6, menhera: -6, money: -4 } }
    ]
  },
  {
    text: "크하하! 내가 오늘 로보토미 코퍼레이션 '징벌새' 성대모사 한번 해볼까?! 짹짹!",
    choices: [
      { text: "진짜 징벌새보다 훨씬 귀엽고 위엄 있다고 극찬한다.", reply: "크흐흐! 역시 내 연기력은 대상을 줘야 한다 이말이야!", moodAnim: "happy", effect: { mood: +7, affection: +5, menhera: -5 } },
      { text: "징벌새는 하얀색인데 넌 시커먼 까마귀라며 팩트 폭력을 날린다.", reply: "색깔이 뭐가 중요하노!! 영혼이 중요한 거다 영혼이!!", moodAnim: "angry", effect: { mood: -6, affection: -5, menhera: +4 } },
      { text: "나도 옆에서 '큰 새' 흉내를 내며 합동 공연을 펼친다.", reply: "푸하하! 니 제법인데?! 우리 이대로 환상체 극단 차릴까?!", moodAnim: "happy", effect: { mood: +6, affection: +6, menhera: -7, hp: -3 } }
    ]
  },
  {
    text: "스읍... 요즘 왠지 기운이 쭉 빠지는 게... 내가 날개를 너무 많이 썼나?",
    choices: [
      { text: "날개 근육을 조물조물 30분 동안 정성껏 마사지해 준다.", reply: "어어~ 거기 딱 뭉친 데다! 시원하이 잠이 솔솔 오네...", moodAnim: "happy", effect: { health: +5, affection: +5, menhera: -6, hp: -4 } },
      { text: "기운 없을 땐 냉수마찰이라며 찬물을 끼얹는다.", reply: "푸하악!! 심장 멎는 줄 알았다 {name}!! 제정신이가?!", moodAnim: "angry", effect: { temp: -9, health: -5, mood: -7 } },
      { text: "푹신한 극세사 쿠션을 새로 깔아주고 낮잠을 재운다.", reply: "드르렁... 쿨... (기분 좋게 낮잠에 빠졌다)", moodAnim: "happy", effect: { health: +4, mood: +4, menhera: -5, money: -5 } }
    ]
  },
  {
    text: "어이 {name}, 길 가다가 반짝이는 은박지 주웠는데 니 가질래? 특별히 주는 거다!",
    choices: [
      { text: "보물 1호로 간직하겠다며 감동받은 표정으로 받는다.", reply: "흐뭇~ 역시 니는 물건의 진정한 가치를 알아보는구나!", moodAnim: "happy", effect: { affection: +7, mood: +6, menhera: -6 } },
      { text: "쓰레기 주워 오지 말라며 바로 휴지통에 던져버린다.", reply: "뭐, 뭐꼬?! 내가 고르고 골라서 가져온 건데 너무하네 진짜...", moodAnim: "angry", effect: { affection: -8, mood: -7, menhera: +6 } },
      { text: "고맙다고 받은 뒤 답례로 반짝이는 유리구슬을 건넨다.", reply: "허억?! 이게 그 전설의 구슬 아이가!! 오늘부터 내 보물이다!", moodAnim: "happy", effect: { affection: +6, mood: +5, menhera: -7, money: -3 } }
    ]
  },
  {
    text: "{name}, 만약에 내가 갑자기 사람으로 변하면 니 나 알아볼 수 있겠나?",
    choices: [
      { text: "눈빛이랑 사투리만 들어도 1초 만에 바로 알아본다고 한다.", reply: "크하하! 당연하지! 내 카리스마는 숨길 수가 없으니까!", moodAnim: "happy", effect: { affection: +6, menhera: -8 } },
      { text: "글쎄, 그냥 평범한 아저씨처럼 생기지 않았을까?", reply: "아저씨?! 나 아직 팔팔한 청춘 까마귀다 이말이야!!", moodAnim: "angry", effect: { mood: -6, menhera: +5, affection: -4 } },
      { text: "새든 사람이든 상관없이 평생 같이 살 거라고 말해준다.", reply: "어, 어이... 그런 말을 아무렇지 않게 하지 마라 심장 뛴다...", moodAnim: "happy", effect: { affection: +7, menhera: -9, mental: -3 } }
    ]
  },
  {
    text: "아따, 창밖에 비둘기 떼들이 구구거리면서 시끄럽게 구네. 내가 나가서 쫓아줄까?",
    choices: [
      { text: "위험하니까 창문만 닫고 안에서 맛있는 간식이나 먹자고 한다.", reply: "그래, 내가 나서면 비둘기들 다 기절할 테니 참아주마!", moodAnim: "happy", effect: { health: +3, menhera: -5, money: -4 } },
      { text: "한판 붙고 오라며 창문을 활짝 열어준다.", reply: "이 구역의 왕은 나다!! 구구구구!! (깃털이 사방에 날린다)", moodAnim: "angry", effect: { health: -5, mood: +5, temp: +4 } },
      { text: "비둘기들보다 준새가 백 배는 더 멋있다고 귓속말한다.", reply: "크흐~ 그건 말할 필요도 없는 사실이지! 기분 최고다!", moodAnim: "happy", effect: { mood: +6, affection: +4, menhera: -6 } }
    ]
  },
  {
    text: "어이, 오늘 밤에 공포 영화 한 편 볼까? 나는 무서운 거 봐도 눈 하나 깜짝 안 한다!",
    choices: [
      { text: "귀신 나올 때마다 준새 눈을 살짝 가려주며 같이 본다.", reply: "안, 안 무서웠거든?! 니가 괜히 손으로 가려서 안 보인 거다!", moodAnim: "happy", effect: { affection: +6, menhera: -7, mental: -3 } },
      { text: "무서운 장면에서 뒤에서 '왁!' 하고 놀래킨다.", reply: "끼야아악!! 심장 떨어질 뻔했잖아 {name}!! 죽을래?!", moodAnim: "angry", effect: { mood: -8, affection: -6, menhera: +5 } },
      { text: "무서운 거 말고 신나는 액션 영화를 보자고 제안한다.", reply: "오오! 폭발 씬 팡팡 터지는 거 좋지! 팝콘도 튀겨와라!", moodAnim: "happy", effect: { mood: +5, menhera: -5, money: -4 } }
    ]
  }
);
storyTurns.push(
  {
    text: "{name}, 내 방금 기가 막힌 시 한 편을 지었다. 들어볼래? '까악, 까악, 모이 내놔라...'",
    choices: [
      { text: "문학적 깊이가 느껴진다며 진지하게 감상평을 읊어준다.", reply: "크하하! 역시 니는 예술을 이해할 줄 아는 지식인이네!", moodAnim: "happy", effect: { mood: +6, affection: +5, menhera: -5 } },
      { text: "그게 무슨 시냐며 초등학생 일기보다 못하다고 평가한다.", reply: "뭐라카노?! 내 천재적인 시상을 몰라보다니 실망이다!", moodAnim: "angry", effect: { mood: -7, affection: -5, menhera: +4 } },
      { text: "다음 구절은 내가 이어서 지어보겠다며 같이 장난친다.", reply: "오호, 꽤 어울리는데? 우리 둘이 시집 한 권 내자!", moodAnim: "happy", effect: { affection: +5, mood: +4, menhera: -6 } }
    ]
  },
  {
    text: "아따, 오늘따라 햇살이 쨍쨍하네. 일광욕 좀 하면 깃털이 뽀송뽀송해질 것 같은데!",
    choices: [
      { text: "베란다 양지바른 곳에 수건을 깔아주고 햇빛을 쬐게 해준다.", reply: "어어~ 햇살이 따사로우니 온몸에 비타민이 충전된다!", moodAnim: "happy", effect: { temp: +6, health: +5, mood: +4 } },
      { text: "자외선은 노화의 주범이라며 암막 커튼을 꽉 쳐버린다.", reply: "어두컴컴해서 아무것도 안 보이잖아!! 커튼 걷어라!!", moodAnim: "angry", effect: { temp: -5, mood: -6, menhera: +4 } },
      { text: "선글라스를 씌워주고 옆에서 시원한 주스를 대령한다.", reply: "크으~ 휴양지 온 기분이네! 폼 좀 나나 {name}?!", moodAnim: "happy", effect: { mood: +6, affection: +4, menhera: -5, money: -4 } }
    ]
  },
  {
    text: "{name}, 솔직히 말해봐라. 나 키우면서 힘들어서 포기하고 싶었던 적 있제?",
    choices: [
      { text: "힘든 적 단 한 번도 없었고 매일매일이 즐겁다고 대답한다.", reply: "거짓말이라도 고맙다... 나도 니 덕분에 하루하루가 재밌다.", moodAnim: "happy", effect: { menhera: -9, affection: +7 } },
      { text: "솔직히 밥값도 많이 들고 시끄러워서 가끔 힘들다고 한다.", reply: "하... 그래, 내가 민폐 덩어리였제... 조용히 찌그러져 있을게...", moodAnim: "angry", effect: { menhera: +7, mood: -6, affection: -5 } },
      { text: "조금 힘들 때도 있지만 니가 귀여워서 다 참을 수 있다고 한다.", reply: "귀, 귀엽다고 하지 마라! 나는 카리스마 넘치는 까마귀다!", moodAnim: "happy", effect: { menhera: -8, affection: +6, mood: +4 } }
    ]
  },
  {
    text: "어이, 내 둥지 밑에 비상금 숨겨둔 거 없제? 왠지 수상한 냄새가 나는데...",
    choices: [
      { text: "들켰다며 비상금 중 절반을 준새 간식비로 상납한다.", reply: "크하하! 역시 솔직한 게 제일이지! 맛있는 거 사 먹자!", moodAnim: "happy", effect: { mood: +6, affection: +4, money: -7 } },
      { text: "내 돈 내가 숨기는데 무슨 상관이냐며 정색한다.", reply: "치사하게 혼자 몰래 쓰려고 했제?! 나 삐졌다!", moodAnim: "angry", effect: { mood: -6, affection: -5, menhera: +4 } },
      { text: "비상금이 아니라 준새 생일 선물 사려고 모으던 돈이라고 둘러댄다.", reply: "허억?! 내 생일 선물?! 감동이다 {name}... 기대하고 있을게!", moodAnim: "happy", effect: { affection: +6, menhera: -7, mood: +4 } }
    ]
  },
  {
    text: "스읍... 요즘 밤에 잠이 잘 안 오네. 머릿속에 생각이 너무 많아서 그런가...",
    choices: [
      { text: "불을 끄고 자장가를 흥얼거리며 잠들 때까지 토닥여 준다.", reply: "음... 니 목소리 들으니까 마음이 편해져서 눈이 감기네...", moodAnim: "happy", effect: { health: +4, menhera: -8, affection: +5, hp: -3 } },
      { text: "잠 안 올 땐 팔굽혀펴기 500개가 최고라며 기합을 넣는다.", reply: "새벽 3시에 운동을 시키나?! 잠 다 깼다 {name}아!!", moodAnim: "angry", effect: { health: +2, mood: -7, temp: +5 } },
      { text: "따뜻한 우유 한 잔을 데워주며 고민을 들어준다.", reply: "고민이라고 해봤자 니가 나 버릴까 봐 걱정된 것뿐이다...", moodAnim: "happy", effect: { menhera: -9, affection: +5, money: -3 } }
    ]
  },
  {
    text: "크하하! 내가 오늘 보드게임 한 판 뜰까? 지는 사람이 설거지 전부 다 하는 거다!",
    choices: [
      { text: "전력을 다해 승부해서 깔끔하게 이긴 뒤 준새를 놀린다.", reply: "으악!! 이건 반칙이다!! 한 판 더 해, 한 판 더!!", moodAnim: "angry", effect: { mood: -4, mental: +5, hp: +3 } },
      { text: "적당히 봐주면서 져주고 기분 좋게 설거지를 해준다.", reply: "크하하! 역시 두뇌 싸움은 내가 한 수 위지! 잘 닦아라!", moodAnim: "happy", effect: { mood: +6, affection: +4, menhera: -5, hp: -4 } },
      { text: "내기 없이 협동 보드게임을 같이 즐기자고 제안한다.", reply: "오, 둘이 힘 합쳐서 깨는 게임도 꽤 재밌네! 나이스 콤비다!", moodAnim: "happy", effect: { affection: +5, mood: +4, menhera: -6 } }
    ]
  },
  {
    text: "{name}, 니 스마트폰에 내 사진 몇 장이나 저장돼 있나? 검사 좀 해보자!",
    choices: [
      { text: "준새 전용 앨범에 100장 넘게 꽉 채워둔 걸 보여준다.", reply: "허억, 이 각도 예술인데?! 역시 내 전속 사진작가답네!", moodAnim: "happy", effect: { menhera: -9, affection: +6, mood: +5 } },
      { text: "프라이버시 침해라며 스마트폰을 숨긴다.", reply: "숨기는 걸 보니 딴 새 사진이 잔뜩 들어있는 게 분명하다!!", moodAnim: "angry", effect: { menhera: +7, affection: -6, mood: -5 } },
      { text: "지금 당장 같이 셀카 10장 더 찍자며 카메라를 켠다.", reply: "크흠, 내 황금 각도는 왼쪽 45도다! 멋있게 찍어라!", moodAnim: "happy", effect: { menhera: -8, affection: +5, mood: +4 } }
    ]
  },
  {
    text: "아따, 배에서 꼬르륵 소리가 천둥처럼 울리네. 간단하게 간식 좀 챙겨줘라!",
    choices: [
      { text: "달콤한 고구마 맛탕을 직접 만들어서 식혀준다.", reply: "바삭바삭하고 달달하니 예술이네! 입천장도 안 데이고 딱 좋다!", moodAnim: "happy", effect: { health: +4, mood: +5, affection: +5, hp: -3 } },
      { text: "다이어트해야 한다며 오이 스틱 3조각만 던져준다.", reply: "나 지금 깃털 무게밖에 안 나가는데 무슨 다이어트냐고!!", moodAnim: "angry", effect: { mood: -7, health: +2, affection: -4 } },
      { text: "편의점에서 갓 구운 군고구마를 사다 준다.", reply: "뜨끈뜨끈하니 속이 든든하네! 역시 간식은 군고구마지!", moodAnim: "happy", effect: { temp: +4, mood: +4, money: -4 } }
    ]
  },
  {
    text: "어이 {name}, 만약 로또 1등 당첨되면 나한테 제일 먼저 뭐 사줄 기가?",
    choices: [
      { text: "준새 전용 100평짜리 대저택 둥지를 지어주겠다고 한다.", reply: "크하하! 100평이면 날개 펼치고 축구도 하겠다! 약속했다?!", moodAnim: "happy", effect: { mood: +7, affection: +6, menhera: -5 } },
      { text: "당첨되면 조용히 잠적해서 혼자 호의호식할 거라고 농담한다.", reply: "잠적?! 어디로 도망가든 내 레이더망은 못 벗어난다!!", moodAnim: "angry", effect: { menhera: +6, affection: -5, mood: -4 } },
      { text: "평생 먹을 최고급 잣이랑 림버스 굿즈를 싹 다 사주겠다고 한다.", reply: "캬~ 니는 역시 내 취향을 100% 꿰뚫고 있구나! 최고다!", moodAnim: "happy", effect: { affection: +7, mood: +6, menhera: -7 } }
    ]
  },
  {
    text: "{name}, 벌써 우리가 함께 보낸 시간이 꽤 쌓였네... 앞으로도 내 곁에 있을 거제?",
    choices: [
      { text: "당연하지, 끝까지 책임지고 잘 모실 거라고 대답한다.", reply: "크흐... 든든하네. 나도 니 믿고 끝까지 함께 가겠다!", moodAnim: "happy", effect: { affection: +6, menhera: -8, mood: +4 } },
      { text: "앞일이란 건 아무도 모르는 거라며 애매하게 대답한다.", reply: "애매하게 말하지 마라! 확신을 줘야 내가 안심을 하지!!", moodAnim: "angry", effect: { menhera: +6, affection: -5, mood: -4 } },
      { text: "말없이 따뜻한 차를 건네며 미소로 대답을 대신한다.", reply: "말 안 해도 다 안다 이말이야. 고맙다, 내 집사!", moodAnim: "happy", effect: { affection: +5, menhera: -7, mental: +3 } }
    ]
  }
);