let jobTimer = null;
let healAnimFrame = null;
let phoneStayTimer = null;
let randomMsgTimer = null;
let phoneStaySeconds = 0;
let gunOfferState = 'none';
const playerBag = [];
let activeMessages = [];

window.addEventListener('DOMContentLoaded', () => {
  const openPhoneBtn = document.getElementById('openPhoneBtn');
  const closePhoneBtn = document.getElementById('closePhoneBtn');
  const phoneModal = document.getElementById('phoneModal');

  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagModal = document.getElementById('bagModal');

  openPhoneBtn.addEventListener('click', () => {
    renderShop();
    renderFoodMenu();
    renderMessages();
    updateNotiDot();
    phoneModal.classList.remove('hidden');
    startPhoneHiddenTimer();
  });

  closePhoneBtn.addEventListener('click', () => {
    stopPhoneGames();
    stopPhoneHiddenTimer();
    phoneModal.classList.add('hidden');
  });

  phoneModal.addEventListener('click', (e) => {
    if (e.target === phoneModal) {
      stopPhoneGames();
      stopPhoneHiddenTimer();
      phoneModal.classList.add('hidden');
    }
  });

  openBagBtn.addEventListener('click', () => {
    renderBag();
    bagModal.classList.remove('hidden');
  });

  closeBagBtn.addEventListener('click', () => bagModal.classList.add('hidden'));
  bagModal.addEventListener('click', (e) => {
    if (e.target === bagModal) bagModal.classList.add('hidden');
  });

  document.querySelectorAll('.phone-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      stopPhoneGames();
      document.querySelectorAll('.phone-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.phone-content').forEach((c) => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
      if (tab.dataset.tab === 'shopTab') renderShop();
      if (tab.dataset.tab === 'foodTab') renderFoodMenu();
      if (tab.dataset.tab === 'msgTab') renderMessages();
    });
  });

  document.getElementById('startJobBtn').addEventListener('click', startJobMiniGame);
  document.getElementById('startHealBtn').addEventListener('click', startHealMiniGame);
});

function updateNotiDot() {
  const badge = document.getElementById('phoneNotiBadge');
  if (activeMessages.length > 0) {
    badge.textContent = activeMessages.length;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function startRandomMessages() {
  clearInterval(randomMsgTimer);
  randomMsgTimer = setInterval(() => {
    if (isGameEnded || activeMessages.length >= 4) return;
    if (Math.random() < 0.45) {
      spawnRandomMessage();
    }
  }, 16000);
}

function spawnRandomMessage(forceType) {
  const roll = Math.random();
  const type = forceType || (roll < 0.22 ? 'allowance' : roll < 0.62 ? 'merchant' : 'spam');
  const id = Date.now() + Math.random();

  if (type === 'allowance') {
    const isParent = Math.random() < 0.5;
    if (isParent) {
      activeMessages.push({
        id,
        kind: 'allowance',
        sender: '👨‍👩‍👧 엄마',
        bubble: `우리 ${nickname}, 밥은 잘 챙겨 먹고 다니니? 맛있는 거 사 먹으라고 용돈 보낸다~ ❤️`,
        amount: 25
      });
    } else {
      activeMessages.push({
        id,
        kind: 'allowance',
        sender: '🧑 대학 동기 민수',
        bubble: `야 ${nickname}!! 미안 내가 지난번에 빌린 돈 까먹고 있었네;; 지금 바로 계좌로 갚는다!!`,
        amount: 20
      });
    }
  } else if (type === 'merchant') {
    const targetItem = shopItems[Math.floor(Math.random() * shopItems.length)];
    const discountPrice = Math.max(5, Math.floor(targetItem.cost * 0.5));
    activeMessages.push({
      id,
      kind: 'merchant',
      sender: '🕵️ 떠돌이 보부상',
      bubble: `쉿! 오늘만 특별 반값 덤핑이다. [${targetItem.name}] 원래 ${targetItem.cost}원인데 딱 ${discountPrice}원에 넘기지!`,
      item: targetItem,
      price: discountPrice
    });
  } else {
    const spams = [
      { sender: '🚨 [국외발신] 김미영 팀장', bubble: '[긴급] 무직자·집사님도 최저금리 5000만원 즉시 승인! 아래 링크 클릭하여 한도조회☞' },
      { sender: '🚨 [택배사칭] 반송안내', bubble: '고객님 댁 새 모이 택배가 주소 불명으로 보관 중입니다. 본인확인 링크 클릭☞' }
    ];
    const picked = spams[Math.floor(Math.random() * spams.length)];
    activeMessages.push({ id, kind: 'spam', sender: picked.sender, bubble: picked.bubble });
  }

  if (window.sfx) sfx.ding();
  updateNotiDot();
  if (!document.getElementById('phoneModal').classList.contains('hidden')) {
    renderMessages();
  }
}

function startPhoneHiddenTimer() {
  if (gunOfferState !== 'none') return;
  clearInterval(phoneStayTimer);
  phoneStayTimer = setInterval(() => {
    if (isGameEnded) {
      clearInterval(phoneStayTimer);
      return;
    }
    phoneStaySeconds++;
    if (phoneStaySeconds >= 300) {
      clearInterval(phoneStayTimer);
      triggerHiddenGunMessage();
    }
  }, 1000);
}

function triggerHiddenGunMessage() {
  if (gunOfferState !== 'none') return;
  gunOfferState = 'arrived';
  activeMessages.unshift({
    id: 'hidden-gun',
    kind: 'gun',
    sender: '🕶️ 발신자 불명 (암시장)',
    bubble: '총 살래? (비용: 돈 100)'
  });
  if (window.sfx) sfx.shock();
  updateNotiDot();
  renderMessages();
  alert('📩 [새 문자 도착!] 스마트폰의 [문자] 탭을 확인해 보세요.');
}

function stopPhoneHiddenTimer() {
  clearInterval(phoneStayTimer);
}

function stopPhoneGames() {
  clearInterval(jobTimer);
  cancelAnimationFrame(healAnimFrame);
}
function renderMessages() {
  const area = document.getElementById('msgArea');
  if (activeMessages.length === 0) {
    area.innerHTML = `<p class="empty-bag">수신된 문자가 없습니다.</p>`;
    return;
  }

  area.innerHTML = activeMessages
    .map((m, idx) => {
      if (m.kind === 'gun') {
        return `
          <div class="chat-card" style="border-color:#dc2626; background:#fef2f2;">
            <div class="chat-sender">${m.sender}</div>
            <img src="images/gun_offer.png" alt="의문의 총 사진" onerror="this.style.display='none'" />
            <div class="chat-bubble"><b>${m.bubble}</b><br><span style="color:#dc2626; font-size:12px;">보유 돈: ${stats.money}원</span></div>
            <div class="msg-actions">
              <button type="button" style="background:#dc2626;" onclick="respondGunOffer(true)">살게</button>
              <button type="button" style="background:#555;" onclick="respondGunOffer(false)">안 사!</button>
            </div>
          </div>
        `;
      }
      if (m.kind === 'allowance') {
        return `
          <div class="chat-card" style="border-color:#16a34a; background:#f0fdf4;">
            <div class="chat-sender">${m.sender}</div>
            <div class="chat-bubble">${m.bubble}<br><b style="color:#16a34a;">(+${m.amount}원 송금 대기 중)</b></div>
            <div class="msg-actions">
              <button type="button" style="background:#16a34a;" onclick="handleAllowanceMsg(${idx}, true)">받기</button>
              <button type="button" style="background:#64748b;" onclick="handleAllowanceMsg(${idx}, false)">거절</button>
            </div>
          </div>
        `;
      }
      if (m.kind === 'merchant') {
        return `
          <div class="chat-card" style="border-color:#2563eb; background:#eff6ff;">
            <div class="chat-sender">${m.sender}</div>
            <div class="chat-bubble">${m.bubble}</div>
            <div class="msg-actions">
              <button type="button" style="background:#2563eb;" onclick="handleMerchantMsg(${idx}, true)">구매 (${m.price}원)</button>
              <button type="button" style="background:#64748b;" onclick="handleMerchantMsg(${idx}, false)">닫기</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="chat-card" style="border-color:#f59e0b; background:#fffbeb;">
          <div class="chat-sender">${m.sender}</div>
          <div class="chat-bubble">${m.bubble}</div>
          <div class="msg-actions">
            <button type="button" style="background:#dc2626;" onclick="handleSpamMsg(${idx}, true)">차단</button>
            <button type="button" style="background:#64748b;" onclick="handleSpamMsg(${idx}, false)">링크 클릭</button>
          </div>
        </div>
      `;
    })
    .join('');
}

window.respondGunOffer = function (isBuy) {
  if (isBuy) {
    if (stats.money < 100) {
      alert(`돈이 부족합니다! (필요: 100원 / 현재: ${stats.money}원)`);
      return;
    }
    gunOfferState = 'resolved';
    activeMessages = activeMessages.filter((m) => m.kind !== 'gun');
    updateNotiDot();
    playerBag.push({ name: '🔫 리볼버 권총', desc: '준새에게 주거나 내가 가질 수 있다.', isGun: true });
    updateBagCount();
    renderMessages();
    applyDirectEffect({ money: -100 }, '📩 암시장 거래 완료! 가방에 [🔫 리볼버 권총]이 들어왔습니다.');
  } else {
    gunOfferState = 'resolved';
    activeMessages = activeMessages.filter((m) => m.kind !== 'gun');
    updateNotiDot();
    renderMessages();
    historyLogs.push({ type: 'choice', text: '📩 의문의 총 판매 제안을 거절했습니다.' });
    renderHistory();
  }
};

window.handleAllowanceMsg = function (idx, isAccept) {
  const m = activeMessages.splice(idx, 1)[0];
  updateNotiDot();
  renderMessages();

  if (isAccept) {
    if (window.sfx) sfx.ding();
    applyDirectEffect({ money: +m.amount }, `💬 ${m.sender}의 송금 수락! (돈 +${m.amount})`);
  } else {
    document.getElementById('phoneModal').classList.add('hidden');
    setBirdAction('angry');
    const birdLine = '그걸 거절하냐? (한심한 표정)';
    showTemporaryDialogue(birdLine);
    applyDirectEffect({ mood: -5 }, `💬 ${m.sender}의 송금 거절 → 🐦‍⬛ "${birdLine}" (기분 -5)`);
  }
};

window.handleMerchantMsg = function (idx, isBuy) {
  const m = activeMessages[idx];
  if (isBuy) {
    if (stats.money < m.price) {
      alert(`돈이 부족합니다! (필요: ${m.price}원 / 현재: ${stats.money}원)`);
      return;
    }
    activeMessages.splice(idx, 1);
    updateNotiDot();
    renderMessages();
    playerBag.push({ ...m.item });
    updateBagCount();
    applyDirectEffect({ money: -m.price }, `🕵️ 잡상인 특가 구매! [${m.item.name}] 가방 저장 (돈 -${m.price})`);
  } else {
    activeMessages.splice(idx, 1);
    updateNotiDot();
    renderMessages();
  }
};

window.handleSpamMsg = function (idx, isBlock) {
  activeMessages.splice(idx, 1);
  updateNotiDot();
  renderMessages();

  if (isBlock) {
    if (window.sfx) sfx.pop();
    applyDirectEffect({ mental: +3 }, '🚫 스팸 번호 차단 완료! 마음이 편안해집니다. (정신력 +3)');
  } else {
    if (window.sfx) sfx.buzz();
    applyDirectEffect({ money: -10, mental: -4 }, '💥 스미싱 링크 클릭! 소액결제로 돈이 빠져나갔습니다! (돈 -10, 정신력 -4)');
  }
};

function startJobMiniGame() {
  const area = document.getElementById('jobGameArea');
  let caught = 0;
  let timeLeft = 6.0;

  area.innerHTML = `
    <div style="position:absolute; top:8px; left:12px; font-size:13px; font-weight:bold;">
      수확: <span id="cornCount">0</span> / 8 | 남은시간: <span id="cornTime">6.0</span>초
    </div>
  `;

  function spawnCorn() {
    const corn = document.createElement('div');
    corn.className = 'corn-target';
    corn.textContent = '🌽';
    corn.style.left = `${15 + Math.random() * 70}%`;
    corn.style.top = `${28 + Math.random() * 55}%`;
    corn.onclick = () => {
      if (window.sfx) sfx.pop();
      caught++;
      document.getElementById('cornCount').textContent = caught;
      corn.remove();
      if (caught >= 8) {
        clearInterval(jobTimer);
        if (window.sfx) sfx.fanfare();
        area.innerHTML = `<p style="color:#16a34a; font-weight:bold;">🎉 알바 성공! 돈 +15 / 체력 -8</p><button onclick="startJobMiniGame()">한 번 더 하기</button>`;
        applyDirectEffect({ money: +15, hp: -8 }, '💼 모이 포장 알바 성공!');
      } else {
        spawnCorn();
      }
    };
    area.appendChild(corn);
  }

  spawnCorn();

  clearInterval(jobTimer);
  jobTimer = setInterval(() => {
    timeLeft -= 0.1;
    const tEl = document.getElementById('cornTime');
    if (tEl) tEl.textContent = Math.max(0, timeLeft).toFixed(1);

    if (timeLeft <= 0) {
      clearInterval(jobTimer);
      if (window.sfx) sfx.buzz();
      area.innerHTML = `<p style="color:#dc2626; font-weight:bold;">⏰ 시간 초과! 알바 실패로 체력 -4</p><button onclick="startJobMiniGame()">다시 도전</button>`;
      applyDirectEffect({ hp: -4 }, '💼 알바 실패... (체력 -4)');
    }
  }, 100);
}

function startHealMiniGame() {
  const area = document.getElementById('healGameArea');
  let hits = 0;
  let pos = 0;
  let dir = 1.6;

  area.innerHTML = `
    <div style="font-size:13px; font-weight:bold;">성공 횟수: <span id="healHits">0</span> / 3</div>
    <div class="timing-track">
      <div class="timing-zone"></div>
      <div id="timingCursor" class="timing-cursor" style="left:0%;"></div>
    </div>
    <button id="stopTimingBtn" type="button">정지!</button>
  `;

  const cursor = document.getElementById('timingCursor');
  const stopBtn = document.getElementById('stopTimingBtn');

  function loop() {
    pos += dir;
    if (pos >= 96 || pos <= 0) dir *= -1;
    cursor.style.left = `${pos}%`;
    healAnimFrame = requestAnimationFrame(loop);
  }
  loop();

  stopBtn.onclick = () => {
    if (pos >= 35 && pos <= 63) {
      hits++;
      if (window.sfx) sfx.ding();
      document.getElementById('healHits').textContent = hits;
      if (hits >= 3) {
        cancelAnimationFrame(healAnimFrame);
        if (window.sfx) sfx.fanfare();
        area.innerHTML = `<p style="color:#16a34a; font-weight:bold;">✨ 멘탈 치유 완료! 정신력 +15</p><button onclick="startHealMiniGame()">한 번 더 하기</button>`;
        applyDirectEffect({ mental: +15 }, '🎮 힐링 게임 성공! (정신력 +15)');
      }
    } else {
      cancelAnimationFrame(healAnimFrame);
      if (window.sfx) sfx.buzz();
      area.innerHTML = `<p style="color:#dc2626; font-weight:bold;">💥 타이밍 실패! (정신력 -6, 체력 -5)</p><button onclick="startHealMiniGame()">다시 도전</button>`;
      applyDirectEffect({ mental: -6, hp: -5 }, '🎮 힐링 게임 실패... (정신력 -6, 체력 -5)');
    }
  };
}
const foodMenu = [
  { name: '☕ 아이스 아메리카노', desc: '체력 +8, 정신력 +6', cost: 8, effect: { hp: +8, mental: +6 } },
  { name: '🍲 뜨끈한 돼지국밥', desc: '체력 +22, 정신력 +5', cost: 15, effect: { hp: +22, mental: +5 } },
  { name: '🍗 반반 치킨 세트', desc: '체력 +30, 정신력 +12', cost: 24, effect: { hp: +30, mental: +12 } }
];

function renderFoodMenu() {
  const list = document.getElementById('foodItemList');
  list.innerHTML = foodMenu
    .map(
      (f, idx) => `
      <div class="shop-item">
        <div class="shop-item-info">
          <b>${f.name} (${f.cost}원)</b>
          <span>${f.desc}</span>
        </div>
        <button class="buy-btn" style="background:#16a34a;" type="button" onclick="orderFood(${idx})">주문</button>
      </div>
    `
    )
    .join('');
}

window.orderFood = function (idx) {
  const f = foodMenu[idx];
  if (stats.money < f.cost) {
    alert(`배달비가 부족합니다! (필요: ${f.cost}원 / 현재: ${stats.money}원)`);
    return;
  }
  if (window.sfx) sfx.ding();
  applyDirectEffect({ ...f.effect, money: -f.cost }, `🍔 [${f.name}] 배달 주문 완료! (${f.desc})`);
};

const shopItems = [
  { name: '🔥 핫팩 & 온열방석', desc: '온도 +15, 건강 +5', useMsg: '따끈따끈한 온열방석에 몸을 지지는 중이라~ 좋구만!', cost: 15, effect: { temp: +15, health: +5 } },
  { name: '🧊 미니 선풍기 & 빙수', desc: '온도 -15, 기분 +10', useMsg: '크으~ 빙수 한 입에 머리까지 띵하네! 시원하다!', cost: 15, effect: { temp: -15, mood: +10 } },
  { name: '💊 조류 종합 비타민', desc: '건강 +15', useMsg: '꿀꺽! 깃털에 윤기가 촤르르 흐르는 기분이다 이말이야!', cost: 18, effect: { health: +15 } },
  { name: '🎀 멘헤라 진정 인형', desc: '멘헤라 -15, 호감도 +10', useMsg: '폭신폭신한 인형 안고 있으니까 마음이 좀 차분해지네...', cost: 20, effect: { menhera: -15, affection: +10 } },
  { name: '🎁 림버스 한정판 굿즈', desc: '호감도 +15, 기분 +15', useMsg: '허억?! 이게 그 한정판 굿즈 아이가!! 니 최고다 집사야!!', cost: 25, effect: { affection: +15, mood: +15 } },
  { name: '☕ 자양강장제 박카스', desc: '플레이어 체력 +20', useMsg: '니가 마시는 기가? 한 병 들이켜고 힘내서 내 수발 들어라!', cost: 15, effect: { hp: +20 } }
];

function renderShop() {
  const list = document.getElementById('shopItemList');
  list.innerHTML = shopItems
    .map(
      (item, idx) => `
      <div class="shop-item">
        <div class="shop-item-info">
          <b>${item.name} (${item.cost}원)</b>
          <span>${item.desc}</span>
        </div>
        <button class="buy-btn" type="button" onclick="buyShopItem(${idx})">구매</button>
      </div>
    `
    )
    .join('');
}

window.buyShopItem = function (idx) {
  const item = shopItems[idx];
  if (stats.money < item.cost) {
    alert(`돈이 부족합니다! (현재 보유 돈: ${stats.money}원)`);
    return;
  }
  playerBag.push({ ...item });
  updateBagCount();
  applyDirectEffect({ money: -item.cost }, `🛒 [${item.name}] 구매하여 가방에 넣었습니다!`);
};

function updateBagCount() {
  document.getElementById('bagCount').textContent = playerBag.length;
}

function renderBag() {
  const list = document.getElementById('bagList');
  if (playerBag.length === 0) {
    list.innerHTML = `<p class="empty-bag">가방이 비어 있습니다. 스마트폰 상점에서 아이템을 구매하세요!</p>`;
    return;
  }

  list.innerHTML = playerBag
    .map((item, idx) => {
      if (item.isGun) {
        return `
          <div class="bag-item" style="border-color:#dc2626; background:#fef2f2;">
            <div class="bag-item-info">
              <b>${item.name}</b>
              <span>${item.desc}</span>
            </div>
            <div class="bag-actions">
              <button class="give-btn" type="button" onclick="giveGunToBird(${idx})">준새에게 준다</button>
              <button class="trash-btn" type="button" onclick="keepGunSelf(${idx})">내가 가진다</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="bag-item">
          <div class="bag-item-info">
            <b>${item.name}</b>
            <span>효과: ${item.desc}</span>
          </div>
          <div class="bag-actions">
            <button class="use-btn" type="button" onclick="useBagItem(${idx})">사용한다</button>
            <button class="trash-btn" type="button" onclick="discardBagItem(${idx})">버린다</button>
          </div>
        </div>
      `;
    })
    .join('');
}

window.giveGunToBird = function (idx) {
  playerBag.splice(idx, 1);
  updateBagCount();
  renderBag();
  document.getElementById('bagModal').classList.add('hidden');

  hasBirdGun = true;
  hasPlayerGun = false;
  const birdReply = '이걸 준다고? (사악한 웃음) 그래 좋아';
  setBirdAction('happy');
  showTemporaryDialogue(birdReply);
  applyDirectEffect({ menhera: +15, mood: +30 }, `🔫 권총을 준새에게 건넸다 → 🐦‍⬛ "${birdReply}" (멘헤라 +15, 기분 +30)`);
};

window.keepGunSelf = function (idx) {
  playerBag.splice(idx, 1);
  updateBagCount();
  renderBag();
  document.getElementById('bagModal').classList.add('hidden');

  hasPlayerGun = true;
  hasBirdGun = false;
  const birdReaction = `어이 ${nickname}, 방금 가방에서 번쩍거리는 거 주머니에 넣었제? 수상한 녀석...`;
  setBirdAction('angry');
  showTemporaryDialogue(birdReaction);
  applyDirectEffect({ affection: -5 }, `🔫 리볼버 권총을 내가 챙겼다! (호감도 0 도달 시 전용 엔딩 발동)`);
};

window.useBagItem = function (idx) {
  const item = playerBag.splice(idx, 1)[0];
  updateBagCount();
  renderBag();

  document.getElementById('bagModal').classList.add('hidden');
  setBirdAction('happy');
  showTemporaryDialogue(item.useMsg);
  applyDirectEffect(item.effect, `🎒 [${item.name}] 사용 → 🐦‍⬛ "${item.useMsg}"`);
};

window.discardBagItem = function (idx) {
  const item = playerBag.splice(idx, 1)[0];
  updateBagCount();
  renderBag();

  const discardEffect = { mood: -8 };
  Object.entries(item.effect).forEach(([key, val]) => {
    const twentyPercent = Math.round(val * 0.2);
    if (twentyPercent !== 0) discardEffect[key] = (discardEffect[key] || 0) + twentyPercent;
  });

  let penaltyMsg = '';
  if (Math.random() < 0.5) {
    discardEffect.mental = (discardEffect.mental || 0) - 10;
    discardEffect.hp = (discardEffect.hp || 0) - 10;
    discardEffect.money = (discardEffect.money || 0) - 10;
    penaltyMsg = ' (추가 피해: 정신력 -10, 체력 -10, 돈 -10!)';
  }

  document.getElementById('bagModal').classList.add('hidden');
  setBirdAction('angry');
  const birdShout = '이걸 버린다고? 내 입에 버려라!';
  showTemporaryDialogue(birdShout);
  applyDirectEffect(discardEffect, `🗑️ [${item.name}] 버림 → 🐦‍⬛ "${birdShout}"${penaltyMsg}`);
};

function applyDirectEffect(eff, logTitle) {
  showStatDeltas(eff);

  if (eff.temp) stats.temp = clamp(stats.temp + eff.temp);
  if (eff.affection) stats.affection = clamp(stats.affection + eff.affection);
  if (eff.mood) stats.mood = clamp(stats.mood + eff.mood);
  if (eff.health) stats.health = clamp(stats.health + eff.health);
  if (eff.menhera) stats.menhera = clamp(stats.menhera + eff.menhera);
  if (eff.mental) stats.mental += eff.mental;
  if (eff.hp) stats.hp += eff.hp;
  if (eff.money) stats.money += eff.money;

  historyLogs.push({ type: 'choice', text: logTitle });
  renderHistory();
  updateStatusUI();

  checkImmediateEndings();
}
