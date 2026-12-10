// story.js 다음에 로드하세요. (index.html에서 story.js 바로 아래 줄)
// 기존 15턴 + 새 14턴 + 마지막 밤(30턴) = 총 30턴, 반복 없이 진행됩니다.
(function () {
  const lastNight = storyTurns.pop(); // "마지막 밤이다" 턴은 항상 맨 끝에 유지

  storyTurns.push(
    {
      text: "{name}!! 문 앞에 택배 왔다! 내가 시킨 림버스 굿즈 맞제?! 빨리 뜯어봐라!",
      choices: [
        {
          text: "칼 대신 가위로 조심조심 개봉해서 대령한다.",
          reply: "오오! 포장 상태 완벽하네! 역시 믿음직한 집사다!",
          moodAnim: "happy",
          effect: { mood: +8, affection: +5, hp: -2 }
        },
        {
          text: "사실 그거 내가 시킨 건데...",
          reply: "뭐라꼬?! 내 택배 아이었나?! 괜히 설레발쳤네 부끄럽게!",
          moodAnim: "angry",
          effect: { mood: -8, affection: -4, menhera: +4 }
        },
        {
          text: "빈 택배 상자를 바닥에 놓아 준다.",
          reply: "오... 이 아늑한 박스 안... 나가기 싫다 이말이야.",
          moodAnim: "happy",
          effect: { mood: +6, menhera: -5, temp: +3 }
        }
      ]
    },
    {
      text: "창밖에 비 쏟아지네... 이런 날은 깃털이 눅눅해서 기분도 눅눅하다 이말이야.",
      choices: [
        {
          text: "드라이기로 깃털을 보송보송하게 말려준다.",
          reply: "으으~ 따뜻한 바람 좋다... 졸리네.",
          moodAnim: "happy",
          effect: { temp: +5, health: +4, affection: +5, hp: -4 }
        },
        {
          text: "비 맞으며 같이 산책 나간다.",
          reply: "에취! 야 이 미친... 근데 빗속 산책도 나름 낭만 있네.",
          moodAnim: "happy",
          effect: { health: -7, mood: +5, temp: -6 }
        },
        {
          text: "편의점에서 따끈한 붕어빵을 사 온다.",
          reply: "팥 붕어빵이가! 눅눅한 기분 싹 날아갔다!",
          moodAnim: "happy",
          effect: { mood: +7, temp: +4, money: -5 }
        }
      ]
    },
    {
      text: "거울 보니까 내 부리가 오늘따라 반짝반짝하네. {name}, 솔직히 잘생겼제?",
      choices: [
        {
          text: "세상에서 제일 잘생긴 까마귀라고 극찬한다.",
          reply: "크하하! 거울아 거울아, 내가 제일 잘생겼제?!",
          moodAnim: "happy",
          effect: { mood: +7, menhera: -5, mental: -3 }
        },
        {
          text: "어제랑 똑같은데?",
          reply: "뭐꼬?! 이 미적 감각 제로 집사 같으니라고!",
          moodAnim: "angry",
          effect: { mood: -6, menhera: +5, affection: -3 }
        },
        {
          text: "깃털 윤기 크림을 사서 정성껏 발라준다.",
          reply: "오오 반들반들해졌네! 후광이 비치는 기분이다!",
          moodAnim: "happy",
          effect: { mood: +8, affection: +4, money: -6 }
        }
      ]
    },
    {
      text: "...{name}, 자나? 새벽 3시인데 이상하게 잠이 안 온다. 그냥 말 좀 시켜봐라.",
      choices: [
        {
          text: "졸린 눈을 비비며 새벽 수다를 받아준다.",
          reply: "...고맙다. 니가 있어서 밤이 덜 길다 이말이야.",
          moodAnim: "happy",
          effect: { hp: -7, menhera: -8, affection: +7, mental: -3 }
        },
        {
          text: "내일 얘기하자며 이불을 뒤집어쓴다.",
          reply: "...그래. 잘 자라. 내는 혼자 천장이나 보고 있을란다.",
          moodAnim: "angry",
          effect: { menhera: +9, affection: -5, hp: +3 }
        },
        {
          text: "따뜻한 우유를 데워 와서 건넨다.",
          reply: "후르릅... 따뜻하네. 이제 좀 졸린 것 같다.",
          moodAnim: "happy",
          effect: { menhera: -5, health: +3, money: -4 }
        }
      ]
    },
    {
      text: "오늘은 코인노래방 간다! 내 십팔번 뽑아주마! {name}, 니는 관객 해라!",
      choices: [
        {
          text: "같이 마이크 잡고 듀엣으로 열창한다.",
          reply: "캬~ 화음 좀 맞네! 목청 터지게 불렀다 이말이야!",
          moodAnim: "happy",
          effect: { mood: +9, hp: -5, money: -5, mental: +3 }
        },
        {
          text: "귀를 틀어막고 무표정으로 앉아 있는다.",
          reply: "야!! 그 표정 뭐고?! 노래 부르는 사람 앞에서!!",
          moodAnim: "angry",
          effect: { mood: -7, affection: -5, menhera: +4 }
        },
        {
          text: "탬버린 흔들며 앙코르를 외친다.",
          reply: "앙코르?! 좋다 한 곡 더 간다 이말이야!!",
          moodAnim: "happy",
          effect: { mood: +7, affection: +5, hp: -3 }
        }
      ]
    },
    {
      text: "{name}, 내 폰 보지 마라! 아무것도 안 했다! 소개팅 앱 같은 거 깐 적 없다 이말이야!!",
      choices: [
        {
          text: "다 안다며 소개팅 코칭을 도와주겠다고 한다.",
          reply: "...진짜가? 대신 이상한 멘트는 내가 알아서 칠 끼다! (폰의 소개팅 앱에서 내 답장을 봐줘도 된다)",
          moodAnim: "happy",
          effect: { affection: +6, menhera: -4, mental: -4 }
        },
        {
          text: "앱 이름을 큰 소리로 읽어준다.",
          reply: "으아악!! 읽지 마라!! 얼굴에서 불 난다!!",
          moodAnim: "angry",
          effect: { mood: -8, menhera: +7, affection: -3 }
        },
        {
          text: "모른 척 눈을 감아준다.",
          reply: "...눈치는 있네. 고맙다 이말이야.",
          moodAnim: "happy",
          effect: { mood: +4, affection: +3 }
        }
      ]
    },
    {
      text: "...{name}, 옛날에 내 단짝 까치가 있었다. 어느 날 말도 없이 훌쩍 날아가 버렸지.",
      choices: [
        {
          text: "아무 말 없이 곁에서 끝까지 들어준다.",
          reply: "...이런 얘기 처음 해본다. 들어줘서 고맙다.",
          moodAnim: "happy",
          effect: { affection: +8, menhera: -8, mental: -4 }
        },
        {
          text: "SNS에서 그 까치를 같이 찾아본다.",
          reply: "찾았다...! 근데 프로필 사진에 연인이... 하하...",
          moodAnim: "angry",
          effect: { menhera: +6, affection: +3, hp: -5 }
        },
        {
          text: "까치랑 까마귀가 친구가 되나?",
          reply: "뭐라카노?! 종은 달라도 우정은 진짜였다 이말이야!!",
          moodAnim: "angry",
          effect: { mood: -6, affection: -4 }
        }
      ]
    },
    {
      text: "다음 주에 림버스 퀴즈 대회 나간다! {name}, 니가 연습 상대 해라!",
      choices: [
        {
          text: "문제를 직접 만들어 밤새 같이 연습한다.",
          reply: "정답!! 우승 트로피는 내 꺼다 이말이야!!",
          moodAnim: "happy",
          effect: { affection: +7, mood: +6, mental: -6, hp: -6 }
        },
        {
          text: "난 그쪽 잘 몰라서 못 도와준다고 한다.",
          reply: "...됐다. 내 혼자 벽 보고 연습하면 된다.",
          moodAnim: "angry",
          effect: { affection: -5, mood: -4 }
        },
        {
          text: "인터넷에서 족보를 찾아다 인쇄해 준다.",
          reply: "오오 이건 레어템이다! 센스 굿이네!",
          moodAnim: "happy",
          effect: { mental: -3, affection: +5, money: -3 }
        }
      ]
    },
    {
      text: "{name}, 지금 몇 시고? 내 배꼽시계가 치킨 시간이라고 알린다!",
      choices: [
        {
          text: "바로 치킨을 시켜서 대령한다.",
          reply: "크으~ 이 바삭함! 밤에 먹는 치킨이 진리 아이가!",
          moodAnim: "happy",
          effect: { money: -9, mood: +8, health: -4 }
        },
        {
          text: "다이어트해야 하니 참으라고 한다.",
          reply: "배고픈 새한테 다이어트가 웬 말이고!! 서럽다!!",
          moodAnim: "angry",
          effect: { mood: -6, health: +3, menhera: +5 }
        },
        {
          text: "에어프라이어로 직접 닭다리를 구워 준다.",
          reply: "집에서 만든 건데 가게 맛이 나네? 인정한다!",
          moodAnim: "happy",
          effect: { hp: -4, health: +2, affection: +6 }
        }
      ]
    },
    {
      text: "둥지가 꾸질꾸질하다 이말이야. {name}, 오늘 대청소 함 하자!",
      choices: [
        {
          text: "같이 팔 걷어붙이고 구석구석 쓴다.",
          reply: "먼지 한 톨도 용서 없다! 깨끗하니까 속이 시원하네!",
          moodAnim: "happy",
          effect: { hp: -8, health: +5, mood: +6 }
        },
        {
          text: "준새가 혼자 하라며 눕는다.",
          reply: "뭐?! 내 날개로 빗자루를 들란 말이가?!",
          moodAnim: "angry",
          effect: { mood: -6, affection: -4, menhera: +4 }
        },
        {
          text: "로봇청소기를 큰맘 먹고 지른다.",
          reply: "저 동그란 녀석 대박이네! 내 부하로 삼겠다!",
          moodAnim: "happy",
          effect: { money: -12, mood: +8, hp: +3 }
        }
      ]
    },
    {
      text: "인터넷에서 보니까 까마귀가 불길하다 카던데... {name}, 내가 재수 없는 새가?",
      choices: [
        {
          text: "까마귀는 원래 행운의 새라고 확신하며 말한다.",
          reply: "진짜제? 그 말 믿는다? 거짓말이면 쪼아버린다!",
          moodAnim: "happy",
          effect: { menhera: -9, affection: +6, mood: +5 }
        },
        {
          text: "...솔직히 좀 불길하긴 하다.",
          reply: "...역시 그렇나. 니도 속으로 그렇게 생각했구나...",
          moodAnim: "angry",
          effect: { menhera: +10, mood: -8, affection: -3 }
        },
        {
          text: "불길한 게 아니라 포스가 있는 거라고 한다.",
          reply: "포스?! 크하하! 그거 마음에 든다 이말이야!",
          moodAnim: "happy",
          effect: { mood: +6, affection: +4, menhera: -4 }
        }
      ]
    },
    {
      text: "오늘이 내 부화일이다. 뭐, 챙겨달라는 건 아니고... 그냥 말해두는 기다.",
      choices: [
        {
          text: "초코 케이크에 초를 꽂고 노래를 불러준다.",
          reply: "...눈물 날 뻔했다. 올해 소원은 비밀이다 이말이야!",
          moodAnim: "happy",
          effect: { money: -10, mood: +10, affection: +7 }
        },
        {
          text: "어, 오늘이었나? 깜빡했다고 한다.",
          reply: "...괜찮다. 어차피 기대도 안 했다... (부리가 떨린다)",
          moodAnim: "angry",
          effect: { affection: -9, menhera: +10, mood: -7 }
        },
        {
          text: "직접 쓴 손편지를 건넨다.",
          reply: "이게 뭐꼬... 글씨는 못났어도... 소중히 간직하마.",
          moodAnim: "happy",
          effect: { affection: +8, menhera: -6, mental: -3 }
        }
      ]
    },
    {
      text: "어젯밤에 꿈꿨는데 내가 엄청 큰 고래가 돼서 하늘을 날더라. {name}, 해몽 좀 해봐라.",
      choices: [
        {
          text: "로또 번호부터 사러 가자고 한다.",
          reply: "오오 대박 꿈이가! 당첨되면 반띵이다 이말이야!",
          moodAnim: "happy",
          effect: { mood: +6, money: -5 }
        },
        {
          text: "개꿈이니까 신경 쓰지 말라고 한다.",
          reply: "개꿈이라꼬?! 내 무의식을 무시하나!",
          moodAnim: "angry",
          effect: { mood: -4, menhera: +4, affection: -3 }
        },
        {
          text: "진지하게 심리학 해몽 사이트를 뒤져 풀이해 준다.",
          reply: "자유롭고 싶다는 뜻이라꼬? ...소름 돋게 맞네.",
          moodAnim: "happy",
          effect: { mental: -4, affection: +6, menhera: -4 }
        }
      ]
    },
    {
      text: "{name}, 처음 왔을 때 폼이 어설프다고 했던 거 기억나제? 지금은 어떤 것 같노?",
      choices: [
        {
          text: "이제는 준새 전담 집사 폼이 완벽하다고 말한다.",
          reply: "크하하! 건방지긴... 근데 틀린 말은 아니다!",
          moodAnim: "happy",
          effect: { affection: +8, mood: +6, menhera: -5 }
        },
        {
          text: "솔직히 아직도 어설프긴 하다고 웃으며 말한다.",
          reply: "...맞다 아직 멀었다. 그래도 그 어설픔이 싫진 않다.",
          moodAnim: "happy",
          effect: { affection: +3, mood: +3, menhera: -2 }
        },
        {
          text: "기념사진을 같이 찍자고 한다.",
          reply: "찍어라 찍어! 내 얼굴이 제일 잘 나오게 찍어야 한다!",
          moodAnim: "happy",
          effect: { mood: +7, affection: +5, money: -3 }
        }
      ]
    },
    lastNight
  );
})();