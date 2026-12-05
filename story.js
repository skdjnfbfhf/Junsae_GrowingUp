const storyTurns = [
  {
    text: "준새가 등장했다-!!\n어이, {name}! 니가 내 새 집사가 맞나? 폼이 영 어설픈데?",
    choices: [
      {
        text: "깍듯하게 90도 폴더 인사를 박는다.",
        reply: "크하하! 예절 바른 녀석이네. 마음에 들었다 이말이야!",
        moodAnim: "happy",
        effect: { affection: +6, mood: +5, menhera: -4, mental: -3 }
      },
      {
        text: "뭐꼬, 까마귀가 말을 다 하네? 부리를 톡 건드린다.",
        reply: "아야! 마, 니 지금 내 자존심 건드렸나?! 확 쪼아버릴라!",
        moodAnim: "angry",
        effect: { mood: -8, health: -5, affection: -6, menhera: +5, hp: -4 }
      },
      {
        text: "무시하고 스마트폰만 뚫어져라 쳐다본다.",
        reply: "야!! {name}!! 니 지금 내 앞에 두고 딴 데 보나?! 나 삐진다 진짜!",
        moodAnim: "angry",
        effect: { menhera: +10, affection: -5, mood: -5 }
      }
    ]
  },
  {
    text: "마! 내 깃털 윤기 좀 봐라. 오늘따라 날씨가 좀 쌀쌀한 기분이 드는데 말이제...",
    choices: [
      {
        text: "보일러를 풀가동하고 핫팩을 3개나 대준다.",
        reply: "어어~ 뜨끈하이 노곤노곤해지네. 극락이 따로 없다!",
        moodAnim: "happy",
        effect: { temp: +9, health: +4, money: -6 }
      },
      {
        text: "창문 활짝 열고 찬바람으로 환기부터 시킨다.",
        reply: "에취!! 미쳤나 {name}! 내 얼어 죽일 작정이가?!",
        moodAnim: "angry",
        effect: { temp: -10, health: -6, mood: -5 }
      },
      {
        text: "내 외투를 벗어 덮어주며 꼭 껴안아 준다.",
        reply: "뭐, 뭐꼬 갑자기... 심장 쿵쾅거리게 하지 마라 바보야!",
        moodAnim: "happy",
        effect: { temp: +6, affection: +7, menhera: -7, hp: -4 }
      }
    ]
  },
  {
    text: "{name}, 니 혹시 '림뽜쓰 껌퍼니'라고 아나? 내 요즘 거기에 푹 빠졌는데 말이야.",
    choices: [
      {
        text: "단테랑 수감자들 스토리 밤새 열정적으로 토론한다.",
        reply: "오오! 니 쫌 치네?! 역시 내 사람이다 이말이야!",
        moodAnim: "happy",
        effect: { affection: +9, mood: +7, menhera: -5, hp: -6, mental: -5 }
      },
      {
        text: "그게 뭔데 씹덕아... 시큰둥하게 반응한다.",
        reply: "뭐라카노?! 이 명작을 몰라보다니 니랑은 대화가 안 통한다!",
        moodAnim: "angry",
        effect: { affection: -9, mood: -8, menhera: +7 }
      },
      {
        text: "구글링해서 대충 아는 척 맞장구만 쳐준다.",
        reply: "흥, 영혼 없는 대답 다 티 난다 {name}... 나한테 관심 없제?",
        moodAnim: "angry",
        effect: { menhera: +9, affection: -4, mood: -4 }
      }
    ]
  },
  {
    text: "꼬르륵... 아, 배고파서 현기증 난다. 내 입맛이 좀 까다로운 거 알제?",
    choices: [
      {
        text: "최고급 한우 육회와 특제 모이를 대령한다.",
        reply: "크으~ 입에서 살살 녹는다! 역시 돈 쓰는 보람이 있제?",
        moodAnim: "happy",
        effect: { health: +8, mood: +7, affection: +6, money: -10 }
      },
      {
        text: "길바닥에 떨어진 식빵 조각을 주워 준다.",
        reply: "우욱... 니 지금 나 비둘기 취급하나?! 속 뒤집어진다!",
        moodAnim: "angry",
        effect: { health: -10, mood: -8, affection: -7 }
      },
      {
        text: "직접 주방에서 정성껏 계란말이를 만들어 준다.",
        reply: "쪼끔 짰지만... 날 위해 직접 만든 거니까 다 먹어주마!",
        moodAnim: "happy",
        effect: { health: +5, affection: +7, menhera: -6, hp: -5 }
      }
    ]
  },
  {
    text: "{name}, 니 방금 스마트폰으로 다른 새 사진 봤제?! 내 눈은 못 속인다!",
    choices: [
      {
        text: "아니다! 세상에서 준새 니가 제일 잘생겼다!",
        reply: "진심이제? 거짓말이면 날개로 싸대기 맞는다 진짜!",
        moodAnim: "happy",
        effect: { menhera: -9, affection: +5, mental: -4 }
      },
      {
        text: "앵무새 영상 좀 봤기로서니 왜 난리고?",
        reply: "뭐?! 앵무새?! 그 알록달록한 녀석한테 가버려라 끄지라!!",
        moodAnim: "angry",
        effect: { menhera: +11, mood: -7, affection: -6 }
      },
      {
        text: "스마트폰 배경화면을 즉시 준새 사진으로 바꾼다.",
        reply: "흐뭇~ 이제야 좀 집사답네. 딴 눈 팔면 가만 안 둔다!",
        moodAnim: "happy",
        effect: { menhera: -10, affection: +7, mood: +4 }
      }
    ]
  },
  {
    text: "아따, 오늘따라 날씨가 푹푹 찌네. 날개 겨드랑이에 땀 차겠다 이말이야.",
    choices: [
      {
        text: "에어컨 18도 풀가동하고 얼음물을 끼얹어 준다.",
        reply: "으아악 차가워! 근데 속까지 뻥 뚫리네 캬~!",
        moodAnim: "happy",
        effect: { temp: -10, mood: +5, money: -7 }
      },
      {
        text: "이열치열! 펄펄 끓는 삼계탕을 먹인다.",
        reply: "헉헉... 열 받아서 깃털 다 빠지겠다 {name}아!!",
        moodAnim: "angry",
        effect: { temp: +10, health: +4, hp: -5 }
      },
      {
        text: "옆에서 부채질을 1시간 동안 쉬지 않고 해준다.",
        reply: "니 팔 떨어지겠다 야... 고맙긴 한데 좀 미안하네.",
        moodAnim: "happy",
        effect: { temp: -6, affection: +6, hp: -7 }
      }
    ]
  },
  {
    text: "내 오늘은 몸이 찌뿌둥한 게... 근손실 올 것 같다. 헬스장 함 땡길까?",
    choices: [
      {
        text: "같이 스쿼트랑 날갯짓 1000회 지옥 특훈을 한다.",
        reply: "하나! 둘! 우오옷 근육이 불타오른다!!",
        moodAnim: "happy",
        effect: { health: +10, temp: +6, hp: -8 }
      },
      {
        text: "운동은 무슨, 그냥 누워서 감자칩이나 먹자.",
        reply: "크흐~ 역시 이불 밖은 위험하제. 바삭바삭 맛있네!",
        moodAnim: "happy",
        effect: { health: -8, mood: +7, money: -5 }
      },
      {
        text: "가볍게 공원 산책이나 한 바퀴 돌고 오자.",
        reply: "바람 쐬니까 기분도 상쾌하고 적당히 운동 되네!",
        moodAnim: "happy",
        effect: { health: +5, mood: +4, menhera: -4, hp: -3 }
      }
    ]
  }
];
storyTurns.push(
  {
    text: "{name}... 내가 만약 날개가 부러져서 못 날게 되면 니 나 버릴 기가?",
    choices: [
      {
        text: "평생 내 머리 위에 얹고 다닐 거니까 걱정 마라.",
        reply: "약속했다... 도망가면 지구 끝까지 쫓아갈 기다.",
        moodAnim: "happy",
        effect: { affection: +8, menhera: -7, mental: -5 }
      },
      {
        text: "자연의 섭리대로 야생에 풀어줘야지...",
        reply: "하... 역시 니도 똑같구나. 날 버릴 생각만 하고 있었제?!",
        moodAnim: "angry",
        effect: { menhera: +12, affection: -9, mood: -7 }
      },
      {
        text: "쓸데없는 소리 말고 영양제나 하나 더 먹어라.",
        reply: "쳇, 무뚝뚝하기는... 그래도 챙겨주는 건 니밖에 없네.",
        moodAnim: "happy",
        effect: { health: +5, menhera: -4, money: -5 }
      }
    ]
  },
  {
    text: "크하하! 내가 오늘 로보토미 코퍼레이션 환상체 관리하는 법 알려줄까?!",
    choices: [
      {
        text: "눈을 반짝이며 필기구까지 꺼내서 경청한다.",
        reply: "자, 먼저 백야가 뜨면 말이제... (3시간째 열강 중)",
        moodAnim: "happy",
        effect: { affection: +9, mood: +8, mental: -7 }
      },
      {
        text: "졸리다고 하품하면서 이불 뒤집어쓴다.",
        reply: "야!! 내 말 안 끝나따!! 이불 걷어라 확 마!!",
        moodAnim: "angry",
        effect: { mood: -10, affection: -7, menhera: +6, hp: +5 }
      },
      {
        text: "난 라오루(라이브러리 오브 루이나) 얘기가 더 듣고 싶어!",
        reply: "오오! 롤랑이랑 앤젤라 얘기 꺼내면 밤새도 모자라제!",
        moodAnim: "happy",
        effect: { affection: +7, mood: +7, menhera: -5, mental: -5 }
      }
    ]
  },
  {
    text: "어이 {name}, 지갑 좀 열어봐라. 내 둥지 인테리어 좀 삐까뻔쩍하게 바꾸게.",
    choices: [
      {
        text: "황금 횃대와 최고급 샹들리에를 질러준다.",
        reply: "삐까뻔쩍하네! 이제야 내 급에 맞는 둥지가 완성됐다!",
        moodAnim: "happy",
        effect: { mood: +10, affection: +7, money: -12 }
      },
      {
        text: "나도 이번 달 카드값 막막하다며 거절한다.",
        reply: "치사한 놈... 알았다 내 혼자 칙칙하게 살면 되지 뭐!",
        moodAnim: "angry",
        effect: { mood: -8, menhera: +7, affection: -5 }
      },
      {
        text: "다이소에서 아기자기한 소품 몇 개만 사다 준다.",
        reply: "소박하지만 나름 귀엽네? 센스 인정해 주마!",
        moodAnim: "happy",
        effect: { mood: +4, affection: +4, money: -4 }
      }
    ]
  },
  {
    text: "갑자기 집 안이 너무 조용하네... {name}, 니 지금 내 생각 안 하고 딴 생각 했제?",
    choices: [
      {
        text: "24시간 니 생각뿐이라고 영혼 없이 대답한다.",
        reply: "영혼이 1도 안 실렸는데?! 다시 눈 마주치고 말해봐라!",
        moodAnim: "angry",
        effect: { menhera: +6, mood: -5, mental: -4 }
      },
      {
        text: "집착 좀 그만하라고 정색하고 한마디 한다.",
        reply: "뭐... 집착?! 내가 니 좋아서 그런 건데 너무하네 진짜!!",
        moodAnim: "angry",
        effect: { menhera: +11, affection: -7, mood: -7 }
      },
      {
        text: "다가가서 머리 쓰다듬으며 간식 하나 물려준다.",
        reply: "음... 간식 주니까 봐준다. 다음엔 먼저 말 걸어라!",
        moodAnim: "happy",
        effect: { menhera: -10, affection: +6, money: -5 }
      }
    ]
  },
  {
    text: "콜록, 콜록! 목이 좀 칼칼한데... 내 몸 상태가 심상치 않다.",
    choices: [
      {
        text: "비싼 조류 전문 병원에 데려가 정밀검진을 받는다.",
        reply: "주사는 좀 따끔했지만 몸이 한결 가벼워졌다! 고맙다 {name}.",
        moodAnim: "happy",
        effect: { health: +10, affection: +5, money: -10, hp: -4 }
      },
      {
        text: "물 많이 마시고 자면 낫는다며 방치한다.",
        reply: "콜록... 니는 내가 아파도 신경도 안 쓰제... 서럽다...",
        moodAnim: "angry",
        effect: { health: -10, temp: -5, menhera: +7, affection: -6 }
      },
      {
        text: "따뜻한 배도라지차를 끓여서 정성껏 먹여준다.",
        reply: "달달하고 따뜻하네... 목이 싹 풀리는 기분이다!",
        moodAnim: "happy",
        effect: { health: +7, temp: +5, menhera: -5, hp: -3 }
      }
    ]
  },
  {
    text: "마! 내 기분 지금 롤러코스터 탄다. 니가 내 기분 좀 맞춰봐라!",
    choices: [
      {
        text: "온몸으로 막춤을 추며 재롱을 부린다.",
        reply: "푸하하하!! 니 춤사위 진짜 웃기네! 기분 확 풀렸다!",
        moodAnim: "happy",
        effect: { mood: +10, affection: +6, menhera: -6, hp: -7, mental: -5 }
      },
      {
        text: "가만히 팔짱 끼고 지켜만 본다.",
        reply: "뭐꼬, 성의가 없네... 내 기분 더 바닥으로 꽂혔다!",
        moodAnim: "angry",
        effect: { mood: -10, menhera: +7 }
      },
      {
        text: "유튜브에서 웃긴 고양이 영상을 같이 틀어준다.",
        reply: "크크, 저 녀석 헛발질하는 거 봐라! 쫌 재밌네.",
        moodAnim: "happy",
        effect: { mood: +6, affection: +3, mental: +3 }
      }
    ]
  },
  {
    text: "이제 곧 보름째가 다가오네... {name}, 나랑 같이 지낸 거 후회 안 하나?",
    choices: [
      {
        text: "인생에서 제일 스펙터클한 2주였다고 말한다.",
        reply: "크흐~ 나도 니 덕분에 심심할 틈이 없었다 이말이야!",
        moodAnim: "happy",
        effect: { affection: +7, mood: +6, menhera: -7 }
      },
      {
        text: "솔직히 내 정신과 지갑이 남아나질 않는다.",
        reply: "뭐라꼬?! 그럼 지금까지 억지로 참고 있었단 말이가?!",
        moodAnim: "angry",
        effect: { affection: -8, menhera: +10, mood: -6 }
      },
      {
        text: "앞으로도 계속 내 옆에 있어 달라고 말한다.",
        reply: "당연한 소리를! 니가 쫓아내도 안 갈 기다!",
        moodAnim: "happy",
        effect: { affection: +9, menhera: -5, mood: +5 }
      }
    ]
  },
  {
    text: "마지막 밤이다 {name}! 오늘 밤 니 선택에 따라 우리 사이가 결정된다 이말이야!",
    choices: [
      {
        text: "진심을 담아 준새의 깃털을 쓰다듬어 준다.",
        reply: "손길 따뜻하네... 고마웠다, {name}.",
        moodAnim: "happy",
        effect: { affection: +5, mood: +5, temp: +3, menhera: -4 }
      },
      {
        text: "쿨하게 잘 자라고 인사하고 불을 끈다.",
        reply: "어, 어어... 잘 자라! 내일 아침에 보자!",
        moodAnim: "bounce",
        effect: { menhera: -5, health: +3, temp: -3 }
      },
      {
        text: "마지막 기념으로 거하게 야식 파티를 연다!",
        reply: "마지막까지 화끈하네! 오늘 밤 불태워 보자고!!",
        moodAnim: "happy",
        effect: { mood: +8, health: -4, money: -6 }
      }
    ]
  }
);
