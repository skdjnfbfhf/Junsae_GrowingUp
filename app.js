const WAIT_SECONDS = 10;
const MAX_TURNS = 30;
const IDLE_IMG_PATH = 'images/idle_bird.png';

const ALL_ENDINGS = [
  { id: 'Cold_bird', title: '냉새 엔딩', hint: '온도 0 도달', img: 'images/Cold_bird.png' },
  { id: 'Hot_bird', title: '뜨거운 새 엔딩', hint: '온도 100 도달', img: 'images/Hot_bird.png' },
  { id: 'unlike_bird', title: '무장 퇴거 엔딩', hint: '준새에게 총을 준 뒤 호감도 0', img: 'images/unlike_bird.png' },
  { id: 'gun_unlike_ending', title: 'NAGA (히든)', hint: '내가 총을 가진 채 호감도 0', img: 'images/gun_unlike_ending.png' },
  { id: 'like_bird', title: '림뽜쓰 전도사', hint: '호감도 100 도달', img: 'images/like_bird.png' },
  { id: 'angry_bird', title: '극대노 엔딩', hint: '기분 0 도달', img: 'images/angry_bird.png' },
  { id: 'happy_bird', title: '따봉 준새 엔딩', hint: '기분 100 도달', img: 'images/happy_bird.png' },
  { id: 'hurt_bird', title: '오바이트 엔딩', hint: '건강 0 도달', img: 'images/hurt_bird.png' },
  { id: 'healthy_bird', title: '진정한 나의 몸', hint: '건강 100 도달', img: 'images/healthy_bird.png' },
  { id: 'menhaeRa_bird', title: '삐짐 농담 엔딩', hint: '멘헤라 0 도달', img: 'images/menhaeRa_bird.png' },
  { id: 'menhaeRa_bird100', title: '집착 100% 엔딩', hint: '멘헤라 100 도달', img: 'images/menhaeRa_bird100.png' },
  { id: 'nomal_endingBird', title: '77ㅓ억 / 균형의 수호자', hint: '30턴 생존, 무소유 호감도 0, 또는 5스탯 모두 50', img: 'images/nomal_endingBird.png' },
  { id: 'Mind0_ending', title: '개화 준새날다', hint: '플레이어 정신력 0', img: 'images/Mind0_ending.png' },
  { id: 'Hp0_ending', title: '흥 돋우기 엔딩', hint: '플레이어 체력 0', img: 'images/Hp0_ending.png' },
  { id: 'Money0_ending', title: '흙퍼먹어라 엔딩', hint: '플레이어 돈 0', img: 'images/Money0_ending.png' },
  { id: 'jong_jun', title: '종새 물리다!', hint: '소개팅에서 종새와 끝까지 성공', img: 'images/jong_jun.png' },
  { id: 'sung_jun', title: 'Do you know python?', hint: '소개팅에서 성새와 끝까지 성공', img: 'images/sung_jun.png' }
];

function getUnlockedEndings() {
  try {
    return JSON.parse(localStorage.getItem('junbird_endings') || '[]');
  } catch {
    return [];
  }
}

function unlockEnding(badgeId) {
  const list = getUnlockedEndings();
  if (!list.includes(badgeId)) {
    list.push(badgeId);
    localStorage.setItem('junbird_endings', JSON.stringify(list));
  }
  updateDexProgressUI();
}

function updateDexProgressUI() {
  const unlocked = getUnlockedEndings();
  document.querySelectorAll('.dex-progress').forEach((el) => {
    el.textContent = `${unlocked.length}/${ALL_ENDINGS.length}`;
  });
}

function openEndingDex() {
  const unlocked = getUnlockedEndings();
  const grid = document.getElementById('dexGrid');
  grid.innerHTML = ALL_ENDINGS.map((end) => {
    const isDone = unlocked.includes(end.id);
    if (isDone) {
      return `
        <div class="dex-card">
          <img src="${end.img}" alt="${end.title}" onerror="this.style.display='none'" />
          <b>${end.title}</b>
          <span>${end.hint}</span>
        </div>
      `;
    }
    return `
      <div class="dex-card locked">
        <div class="dex-lock-icon">🔒</div>
        <b>???</b>
        <span>힌트: ${end.hint}</span>
      </div>
    `;
  }).join('');

  updateDexProgressUI();
  document.getElementById('dexModal').classList.remove('hidden');
}

let nickname = '';
let currentTurn = 1;
let unusedStoryIndices = [];
let historyLogs = [];
let typingTimer = null;
let waitTimer = null;
let deltaClearTimer = null;
let chaosTimer = null;
let isGameEnded = false;

let hasBirdGun = false;
let hasPlayerGun = false;

let currentTurnDialogue = '';
let isTempDialogueActive = false;

window.addEventListener('DOMContentLoaded', () => {
  updateDexProgressUI();
  if (window.twemoji) {
    twemoji.parse(document.body, { folder: 'svg', ext: '.svg' });
  }
  document.getElementById('startDexBtn').addEventListener('click', openEndingDex);
  document.getElementById('gameDexBtn').addEventListener('click', openEndingDex);
  const dexModal = document.getElementById('dexModal');
  document.getElementById('closeDexBtn').addEventListener('click', () => dexModal.classList.add('hidden'));
  dexModal.addEventListener('click', (e) => {
    if (e.target === dexModal) dexModal.classList.add('hidden');
  });
});

const stats = {
  temp: 50,
  affection: 50,
  mood: 50,
  health: 50,
  menhera: 50,
  mental: 60,
  hp: 60,
  money: 60
};

const startScreen = document.getElementById('startScreen');
const gameScreen = document.getElementById('gameScreen');
const endingScreen = document.getElementById('endingScreen');

const nicknameInput = document.getElementById('nicknameInput');
const startBtn = document.getElementById('startBtn');

const turnBadge = document.getElementById('turnBadge');
const dialogueBox = document.getElementById('dialogueBox');
const dialogueText = document.getElementById('dialogueText');
const dialogueClickHint = document.getElementById('dialogueClickHint');
const birdStageBox = document.getElementById('birdStageBox');
const birdStageImg = document.getElementById('birdStageImg');
const birdFallbackEmoji = document.getElementById('birdFallbackEmoji');

const openHistoryBtn = document.getElementById('openHistoryBtn');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');
const historyModal = document.getElementById('historyModal');
const historyList = document.getElementById('historyList');

const waitTimerBox = document.getElementById('waitTimerBox');
const waitStatusMsg = document.getElementById('waitStatusMsg');
const countdownNum = document.getElementById('countdownNum');
const choiceBox = document.getElementById('choiceBox');

openHistoryBtn.addEventListener('click', () => historyModal.classList.remove('hidden'));
closeHistoryBtn.addEventListener('click', () => historyModal.classList.add('hidden'));
historyModal.addEventListener('click', (e) => {
  if (e.target === historyModal) historyModal.classList.add('hidden');
});

document.getElementById('napBtn').addEventListener('click', () => {
  if (isGameEnded) return;
  if (window.sfx) sfx.pop();
  const napMsg = `어이 ${nickname}, 지금 내 앞에서 코 골고 자는 기가?! 심심해 죽겠다 이말이야!!`;
  setBirdAction('angry');
  showTemporaryDialogue(napMsg);
  applyDirectEffect(
    { hp: +15, menhera: +8, affection: -4 },
    `💤 잠깐 쪽잠을 자서 체력을 회복했다! (체력 +15 / 준새 멘헤라 +8, 호감도 -4)`
  );
});

dialogueBox.addEventListener('click', () => {
  if (!isTempDialogueActive) return;
  isTempDialogueActive = false;
  dialogueBox.style.cursor = 'default';
  dialogueClickHint.classList.add('hidden');
  setBirdAction('bounce');
  typeParagraphs(dialogueText, currentTurnDialogue.split('\n'));
});

function showTemporaryDialogue(msg) {
  isTempDialogueActive = true;
  dialogueBox.style.cursor = 'pointer';
  dialogueClickHint.classList.remove('hidden');
  typeParagraphs(dialogueText, [msg]);
}

startBtn.addEventListener('click', () => {
  const inputVal = nicknameInput.value.trim();
  if (!inputVal) {
    alert('닉네임을 입력해야 준새를 만날 수 있습니다!');
    return;
  }
  if (inputVal.includes('준새')) {
    alert('내 이름을 감히 사칭하지 마라! 다른 닉네임을 입력해라.');
    nicknameInput.value = '';
    nicknameInput.focus();
    return;
  }

  nickname = inputVal;
  document.getElementById('playerNameLabel').textContent = nickname;

  startScreen.classList.remove('active');
  gameScreen.classList.add('active');

  updateStatusUI();
  startChaosEvents();
  startRandomMessages();
  loadTurn(currentTurn);
});
function resetGame() {
  clearInterval(typingTimer);
  clearInterval(waitTimer);
  clearInterval(chaosTimer);
  clearInterval(randomMsgTimer);
  stopAllPhoneTimers();
  stopPhoneHiddenTimer();
  if (typeof resetDatingState === 'function') resetDatingState();

  isGameEnded = false;
  hasBirdGun = false;
  hasPlayerGun = false;
  isTempDialogueActive = false;
  currentTurn = 1;
  historyLogs = [];
  phoneStaySeconds = 0;
  gunOfferState = 'none';
  activeMessages = [];
  playerBag.length = 0;
  updateBagCount();
  updateNotiDot();

  stats.temp = 50;
  stats.affection = 50;
  stats.mood = 50;
  stats.health = 50;
  stats.menhera = 50;
  stats.mental = 60;
  stats.hp = 60;
  stats.money = 60;

  nicknameInput.value = '';
  endingScreen.classList.remove('active');
  gameScreen.classList.remove('active');
  startScreen.classList.add('active');
}

function startChaosEvents() {
  clearInterval(chaosTimer);
  const events = [
    { msg: '⚡ 준새가 부리로 지갑을 쪼아 비상금을 훔쳐갔습니다! (돈 -5)', eff: { money: -5 } },
    { msg: '⚡ 준새가 새벽부터 괴성을 질러 머리가 지끈거립니다! (정신력 -5)', eff: { mental: -5 } },
    { msg: '⚡ 준새가 어지른 깃털을 치우느라 진이 빠집니다! (체력 -5)', eff: { hp: -5 } },
    { msg: '⚡ 준새가 인터넷 유료 결제를 몰래 눌렀습니다! (돈 -6)', eff: { money: -6 } }
  ];

  chaosTimer = setInterval(() => {
    if (isGameEnded || hasBirdGun) return;
    if (Math.random() < 0.35) {
      const picked = events[Math.floor(Math.random() * events.length)];
      const toast = document.getElementById('eventToast');
      toast.textContent = picked.msg;
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 3500);

      showStatDeltas(picked.eff);
      if (picked.eff.money) stats.money += picked.eff.money;
      if (picked.eff.mental) stats.mental += picked.eff.mental;
      if (picked.eff.hp) stats.hp += picked.eff.hp;

      historyLogs.push({ type: 'reply', text: picked.msg });
      renderHistory();
      updateStatusUI();
      checkImmediateEndings();
    }
  }, 14000);
}

function setBirdAction(animName) {
  birdStageBox.classList.remove('anim-bounce', 'anim-happy', 'anim-angry');
  void birdStageBox.offsetWidth;
  birdStageBox.classList.add(`anim-${animName}`);
}

function loadTurn(turn) {
  isTempDialogueActive = false;
  dialogueBox.style.cursor = 'default';
  dialogueClickHint.classList.add('hidden');

  if (turn === 1) {
    turnBadge.textContent = `1 / ${MAX_TURNS} 턴 (조우!)`;
    birdStageImg.src = 'images/Start_bird.png';
  } else {
    turnBadge.textContent = `${turn} / ${MAX_TURNS} 턴`;
    birdStageImg.src = IDLE_IMG_PATH;
  }
  birdStageImg.style.display = 'block';
  birdFallbackEmoji.classList.add('hidden');
  setBirdAction('bounce');

  choiceBox.classList.add('hidden');
  waitStatusMsg.textContent = '준새가 눈을 굴리며 당신을 관찰합니다...';
  waitTimerBox.classList.remove('hidden');

  // 40개 스토리 중 겹치지 않게 랜덤 선택
  if (unusedStoryIndices.length === 0) {
    unusedStoryIndices = storyTurns.map((_, idx) => idx);
  }
  const randPick = Math.floor(Math.random() * unusedStoryIndices.length);
  const storyIdx = unusedStoryIndices.splice(randPick, 1)[0];
  const data = storyTurns[storyIdx];

  currentTurnDialogue = data.text.replaceAll('{name}', nickname);

  historyLogs.push({ type: 'bird', text: `[${turn}턴] 🐦‍⬛: ${currentTurnDialogue.replace('\n', ' ')}` });
  renderHistory();

  startChoiceCountdown(data);
  if (window.sfx) sfx.bird();
  typeParagraphs(dialogueText, currentTurnDialogue.split('\n'));
}


function typeParagraphs(containerEl, lines, onComplete, onLineStart) {
  clearInterval(typingTimer);
  containerEl.innerHTML = '';
  let lineIdx = 0;

  function nextLine() {
    if (lineIdx >= lines.length) {
      if (onComplete) onComplete();
      return;
    }
    if (onLineStart) onLineStart(lineIdx, lines[lineIdx]);

    const p = document.createElement('p');
    p.className = 'ending-line';
    containerEl.appendChild(p);

    const currentText = lines[lineIdx];
    let charIdx = 0;

    typingTimer = setInterval(() => {
      charIdx++;
      const ch = currentText[charIdx - 1];
      if (ch && ch !== ' ' && ch !== '\n' && window.sfx) sfx.type();
      p.textContent = currentText.slice(0, charIdx);

      if (charIdx >= currentText.length) {
        clearInterval(typingTimer);
        if (currentText.includes('진정한 나의 몸')) {
          p.innerHTML = p.textContent.replace('진정한 나의 몸', '<span class="emphasis-body">진정한 나의 몸</span>');
        }
        if (currentText.includes('NAGA')) {
          p.innerHTML = p.textContent.replace('NAGA', '<span class="emphasis-naga">NAGA</span>');
        }
        lineIdx++;
        setTimeout(nextLine, 450);
      }
    }, 45);
  }
  nextLine();
}

function startChoiceCountdown(turnData) {
  let remain = WAIT_SECONDS;
  countdownNum.textContent = remain;

  clearInterval(waitTimer);
  waitTimer = setInterval(() => {
    remain -= 1;
    countdownNum.textContent = remain;

    if (remain <= 0) {
      clearInterval(waitTimer);
      waitTimerBox.classList.add('hidden');
      renderChoiceButtons(turnData);
    }
  }, 1000);
}

function renderChoiceButtons(turnData) {
  choiceBox.innerHTML = '';
  turnData.choices.forEach((choiceObj) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.type = 'button';
    btn.textContent = choiceObj.text;
    btn.onclick = () => handleChoice(choiceObj);
    choiceBox.appendChild(btn);
  });
  choiceBox.classList.remove('hidden');
}

function clamp(val) {
  return Math.max(0, Math.min(100, val));
}

function showStatDeltas(eff) {
  const map = {
    temp: 'deltaTemp', affection: 'deltaAffection', mood: 'deltaMood',
    health: 'deltaHealth', menhera: 'deltaMenhera',
    mental: 'deltaMental', hp: 'deltaHp', money: 'deltaMoney'
  };

  Object.values(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = ''; el.className = 'delta-badge'; }
  });

  Object.keys(map).forEach((key) => {
    const val = eff[key];
    if (val && val !== 0) {
      const el = document.getElementById(map[key]);
      if (el) {
        el.textContent = val > 0 ? `+${val}` : `${val}`;
        el.classList.add(val > 0 ? 'show-plus' : 'show-minus');
      }
    }
  });

  clearTimeout(deltaClearTimer);
  deltaClearTimer = setTimeout(() => {
    Object.values(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.className = 'delta-badge'; }
    });
  }, 3000);
}

function handleChoice(choiceObj) {
  isTempDialogueActive = false;
  dialogueBox.style.cursor = 'default';
  dialogueClickHint.classList.add('hidden');
  choiceBox.classList.add('hidden');

  const eff = choiceObj.effect;
  const labelMap = {
    temp: '온도', affection: '호감도', mood: '기분', health: '건강',
    menhera: '멘헤라', mental: '정신력', hp: '체력', money: '돈'
  };
  const changeSummary = Object.entries(eff)
    .map(([k, v]) => `${labelMap[k]} ${v > 0 ? '+' + v : v}`)
    .join(', ');

  const replyText = choiceObj.reply.replaceAll('{name}', nickname);

  historyLogs.push({ type: 'choice', text: `${nickname}: "${choiceObj.text}" (${changeSummary})` });
  historyLogs.push({ type: 'reply', text: `   ↳ 🐦‍⬛ 반응: "${replyText}"` });
  renderHistory();

  showStatDeltas(eff);
  setBirdAction(choiceObj.moodAnim || 'bounce');

  if (eff.temp) stats.temp = clamp(stats.temp + eff.temp);
  if (eff.affection) stats.affection = clamp(stats.affection + eff.affection);
  if (eff.mood) stats.mood = clamp(stats.mood + eff.mood);
  if (eff.health) stats.health = clamp(stats.health + eff.health);
  if (eff.menhera) stats.menhera = clamp(stats.menhera + eff.menhera);
  if (eff.mental) stats.mental += eff.mental;
  if (eff.hp) stats.hp += eff.hp;
  if (eff.money) stats.money += eff.money;

  updateStatusUI();

  typeParagraphs(dialogueText, [replyText], () => {
    setTimeout(() => {
      if (checkImmediateEndings()) return;

      if (
        stats.temp === 50 &&
        stats.affection === 50 &&
        stats.mood === 50 &&
        stats.health === 50 &&
        stats.menhera === 50
      ) {
        triggerEnding('nomal_endingBird', 'images/nomal_endingBird.png', [
          `모든 것이 완벽한 균형을 이루었다...`,
          `77ㅓ억 잘 놀다 갑니다잉~?`
        ]);
        return;
      }

      if (currentTurn >= MAX_TURNS) {
        triggerEnding('nomal_endingBird', 'images/nomal_endingBird.png', [`77ㅓ억 잘 놀다 갑니다잉~?`]);
        return;
      }

      currentTurn++;
      loadTurn(currentTurn);
    }, 1100);
  });
}
function checkImmediateEndings() {
  if (isGameEnded) return true;

  if (stats.temp <= 0) { triggerEnding('Cold_bird', 'images/Cold_bird.png', [`${nickname} 너무 춥다..`, `냉새가 되고 말기다..`]); return true; }
  if (stats.temp >= 100) { triggerEnding('Hot_bird', 'images/Hot_bird.png', [`${nickname}, 개새이야. 마 뜨급나.`, `내는 뜨겁다. 식혀도`]); return true; }

  if (stats.affection <= 0) {
    if (hasPlayerGun) {
      triggerEnding('gun_unlike_ending', 'images/gun_unlike_ending.png', [`NAGA`]);
    } else if (hasBirdGun) {
      triggerEnding('unlike_bird', 'images/unlike_bird.png', [
        `마. 여기가 어디라고 들어오노.`,
        `나가라. 끄지라.`
      ]);
    } else {
      triggerEnding('nomal_endingBird', 'images/nomal_endingBird.png', [
        `니 뭐고. 내는 내 갈 길 갈란다.`,
        `그기서 썩어라`
      ]);
    }
    return true;
  }

  if (stats.affection >= 100) {
    triggerEnding('like_bird', 'images/like_bird.png', [
      `그래그래. ${nickname}, 나와 림뽜쓰 껌퍼니를 맛보고 뜯고 즐기기 위해 온것이겠제?`,
      `내 눈이 해마냥 빛나고 있다 이말이야.`,
      `로보토미, 라오루, 림버스 컴퍼니 모든 말해. 다 알려주마`
    ]);
    return true;
  }
  if (stats.mood <= 0) { triggerEnding('angry_bird', 'images/angry_bird.png', [`빠큐 믁고 끄지라. 내 화난거 안 보이나?`, `${nickname}, 니는 그리 살지 마라`]); return true; }
  if (stats.mood >= 100) { triggerEnding('happy_bird', 'images/happy_bird.png', [`${nickname}, 내 기분을 이리 신경썼단 말이가?`, `와! 이거 좀 신나네. 따봉을 주마~`]); return true; }
  if (stats.health <= 0) { triggerEnding('hurt_bird', 'images/hurt_bird.png', [`${nickname}, 니가 으찌 그럴 수 있노..`, `내 이기에 토할기다.. 다 토해낼기다..`]); return true; }
  if (stats.health >= 100) {
    triggerEnding('healthy_bird', 'images/healthy_bird.png', [
      `우오옷-!! 온 몸에 힘이 치솟는다!`,
      `하하! 이것이 진정한 나의 몸.`,
      `이 유연한 자세가 보이나? ${nickname}, 넌 감히 따라하지 못하지. 후후`
    ]);
    return true;
  }
  if (stats.menhera <= 0) { triggerEnding('menhaeRa_bird', 'images/menhaeRa_bird.png', [`${nickname}, 나 어때보여???`, `대답 안 해줄거야? ㅠㅠ 나 삐진다? 농담~!`]); return true; }
  if (stats.menhera >= 100) {
    triggerEnding(
      'menhaeRa_bird100',
      'images/menhaeRa_bird100.png',
      [`${nickname}, 어디 봐?! 날 봐! 날 보라고!!!`, `자꾸 다른 새 보고!!`, `나도 더이상 참을 수 없어..`, `이리와.`]
    );
    return true;
  }
  if (stats.mental <= 0) {
    triggerEnding('Mind0_ending', 'images/Mind0_ending.png', [
      `${nickname}, 이리 폐인이 되다니..`,
      `나라면 차라리 옷을 찢고 개화했을 거야.`,
      `난 날아갈게 준새날다-!`
    ]);
    return true;
  }
  if (stats.hp <= 0) {
    triggerEnding('Hp0_ending', 'images/Hp0_ending.png', [`${nickname}~ 흥좀 돋아봐라.`, `내가 이리 춤을 추는데 넌 가만히 있는게 말이 돼냐?`]);
    return true;
  }
  if (stats.money <= 0) {
    triggerEnding('Money0_ending', 'images/Money0_ending.png', [`돈이 없다고?`, `그럼, 흙퍼먹어라 ㅋ. 거지평`]);
    return true;
  }
  return false;
}

function triggerEnding(badgeName, imgPath, linesArray, onLineChange) {
  isGameEnded = true;
  unlockEnding(badgeName);
  clearInterval(waitTimer);
  clearInterval(chaosTimer);
  clearInterval(randomMsgTimer);
  stopAllPhoneTimers();
  stopPhoneHiddenTimer();

  if (window.sfx) {
    if (badgeName === 'gun_unlike_ending') {
      sfx.gunshot();
    } else if (['like_bird', 'happy_bird', 'healthy_bird', 'nomal_endingBird', 'jong_jun', 'sung_jun'].includes(badgeName)) {
      sfx.fanfare();
    } else {
      sfx.shock();
    }
  }

  document.getElementById('phoneModal').classList.add('hidden');
  document.getElementById('bagModal').classList.add('hidden');
  gameScreen.classList.remove('active');
  endingScreen.classList.add('active');

  document.getElementById('endingBadge').textContent = badgeName;
  const endingImg = document.getElementById('endingImage');
  endingImg.style.display = 'block';
  document.getElementById('imgFallback').style.display = 'none';
  endingImg.src = imgPath;

  const linesContainer = document.getElementById('endingLinesContainer');
  const restartBtn = document.getElementById('restartBtn');
  const endingDexBtn = document.getElementById('endingDexBtn');
  restartBtn.classList.add('hidden');
  endingDexBtn.classList.add('hidden');

  typeParagraphs(
    linesContainer,
    linesArray,
    () => {
      restartBtn.classList.remove('hidden');
      endingDexBtn.classList.remove('hidden');
    },
    onLineChange
  );
}

function updateStatusUI() {
  setBar('Temp', stats.temp);
  setBar('Affection', stats.affection);
  setBar('Mood', stats.mood);
  setBar('Health', stats.health);
  setBar('Menhera', stats.menhera);
  document.getElementById('playerMental').textContent = stats.mental;
  document.getElementById('playerHp').textContent = stats.hp;
  document.getElementById('playerMoney').textContent = stats.money;
}

function setBar(key, val) {
  const bar = document.getElementById(`bar${key}`);
  const label = document.getElementById(`val${key}`);
  bar.style.width = `${val}%`;
  label.textContent = val;
  bar.style.backgroundColor = (val <= 20 || val >= 80) ? '#e63946' : '#3a86ff';
}

function renderHistory() {
  historyList.innerHTML = historyLogs
    .map((item) => `<li class="${item.type}-log">${item.text}</li>`)
    .join('');
  if (window.twemoji) twemoji.parse(historyList, { folder: 'svg', ext: '.svg' });
}

window.cheat = {
  skip: () => {
    clearInterval(waitTimer);
    waitTimerBox.classList.add('hidden');
    renderChoiceButtons(storyTurns[(currentTurn - 1) % storyTurns.length]);
  },
  turn: (n) => {
    if (n >= 1 && n <= MAX_TURNS) {
      currentTurn = n;
      loadTurn(currentTurn);
    }
  },
  stat: (key, value) => {
    if (key in stats) {
      stats[key] = value;
      updateStatusUI();
    }
  },
  msg: () => {
    stats.money += 100;
    updateStatusUI();
    triggerHiddenGunMessage();
  },
  chat: (type) => {
    spawnRandomMessage(type);
  },
  ending: (name) => {
    if (name === 'gun_unlike') { hasPlayerGun = true; stats.affection = 0; }
    else if (name === 'bird_unlike') { hasBirdGun = true; stats.affection = 0; }
    else if (name === 'unlike') { hasPlayerGun = false; hasBirdGun = false; stats.affection = 0; }
    else if (name === 'cold') stats.temp = 0;
    else if (name === 'hot') stats.temp = 100;
    else if (name === 'like') stats.affection = 100;
    else if (name === 'angry') stats.mood = 0;
    else if (name === 'happy') stats.mood = 100;
    else if (name === 'hurt') stats.health = 0;
    else if (name === 'healthy') stats.health = 100;
    else if (name === 'menhera0') stats.menhera = 0;
    else if (name === 'menhera100') stats.menhera = 100;
    else if (name === 'mind0') stats.mental = 0;
    else if (name === 'hp0') stats.hp = 0;
    else if (name === 'money0') stats.money = 0;
    else if (name === 'jong') {
      triggerEnding('jong_jun', 'images/jong_jun.png', ['물지말라고? 명령하지마라라ㅏ!!!!', '와그작']);
      return;
    }
    else if (name === 'sung') {
      triggerEnding('sung_jun', 'images/sung_jun.png', ['아 그마아ㅏㄴ..', '파이썬 15시간이나 했잖아..', '더이상 무리야ㅏ...']);
      return;
    }
    checkImmediateEndings();
  }
};
