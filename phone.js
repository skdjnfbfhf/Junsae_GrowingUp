let jobTimer = null;
let jobEndTime = 0;
let jobCaughtCount = 0;
let isJobRunning = false;

let healAnimFrame = null;
let phoneStayTimer = null;
let randomMsgTimer = null;
let phoneStaySeconds = 0;
let gunOfferState = 'none';
const playerBag = [];
let activeMessages = [];

/* =========================================================
   📱 폰 홈 화면 / 앱 전환
   - 홈(homeApp)에는 3열 앱 아이콘 그리드
   - 아이콘 클릭 → openPhoneApp(앱ID, 제목)
   ========================================================= */
window.openPhoneApp = function (appId, title) {
  if (appId !== 'gameApp') cancelAnimationFrame(healAnimFrame);

  document.querySelectorAll('.phone-app-view').forEach((v) => v.classList.remove('active'));
  const target = document.getElementById(appId);
  if (target) target.classList.add('active');

  const titleEl = document.getElementById('phoneHeaderTitle');
  if (titleEl) titleEl.textContent = title || '📶 5G 준새폰';

  const body = document.querySelector('.phone-screen-body');
  if (body) body.scrollTop = 0;

  if (appId === 'shopApp') renderShop();
  if (appId === 'foodApp') renderFoodMenu();
  if (appId === 'msgApp') renderMessages();
  if (appId === 'datingApp') renderDatingApp();
  if (appId === 'stockApp') renderStockApp();
  if (appId === 'jobApp' && isJobRunning) resumeJobView();
};

window.addEventListener('DOMContentLoaded', () => {
  const openPhoneBtn = document.getElementById('openPhoneBtn');
  const closePhoneBtn = document.getElementById('closePhoneBtn');
  const phoneModal = document.getElementById('phoneModal');

  const openBagBtn = document.getElementById('openBagBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagModal = document.getElementById('bagModal');

  const homeBtn = document.getElementById('phoneHomeBtn');
  if (homeBtn) homeBtn.textContent = '▷';

  openPhoneBtn.addEventListener('click', () => {
    updateNotiDot();
    openPhoneApp('homeApp', '📶 5G 준새폰');
    phoneModal.classList.remove('hidden');
    startPhoneHiddenTimer();
  });

  closePhoneBtn.addEventListener('click', () => {
    cancelAnimationFrame(healAnimFrame);
    stopPhoneHiddenTimer();
    phoneModal.classList.add('hidden');
  });

  phoneModal.addEventListener('click', (e) => {
    if (e.target === phoneModal) {
      cancelAnimationFrame(healAnimFrame);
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

  document.getElementById('startJobBtn').addEventListener('click', startJobMiniGame);
  document.getElementById('startHealBtn').addEventListener('click', startHealMiniGame);

  // 게임 리셋 시 소개팅 진행도도 함께 초기화 (app.js 수정 불필요)
  const originalReset = window.resetGame;
  if (typeof originalReset === 'function') {
    window.resetGame = function () {
      originalReset();
      resetDatingAll();
      resetStocks();
    };
  }
});

function updateNotiDot() {
  const badge = document.getElementById('phoneNotiBadge');
  const appBadge = document.getElementById('appMsgBadge');
  const datingBadge = document.getElementById('appDatingBadge');
  const unread = typeof datingUnreadTotal === 'function' ? datingUnreadTotal() : 0;
  const total = activeMessages.length + unread;

  if (total > 0) {
    badge.textContent = total;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
  if (appBadge) {
    if (activeMessages.length > 0) {
      appBadge.textContent = activeMessages.length;
      appBadge.classList.remove('hidden');
    } else {
      appBadge.classList.add('hidden');
    }
  }
  if (datingBadge) {
    if (unread > 0) {
      datingBadge.textContent = unread;
      datingBadge.classList.remove('hidden');
    } else {
      datingBadge.classList.add('hidden');
    }
  }
}

/* =========================================================
   💬 랜덤 문자 (용돈 / 보부상 / 소개팅 / 스팸)
   ========================================================= */
function startRandomMessages() {
  clearInterval(randomMsgTimer);
  clearInterval(stockTimer);
  resetDatingAll();
  initStocks();
  startDatingTimers();
  stockTimer = setInterval(stockTick, STOCK_TICK_MS);
  randomMsgTimer = setInterval(() => {
    if (isGameEnded || activeMessages.length >= 4) return;
    if (Math.random() < 0.45) spawnRandomMessage();
  }, 16000);
}

function spawnRandomMessage(forceType) {
  const roll = Math.random();
  let type = forceType || (roll < 0.18 ? 'allowance' : roll < 0.42 ? 'merchant' : roll < 0.72 ? 'dating' : 'spam');
  const id = Date.now() + Math.random();

  if (type === 'dating') {
    const keys = Object.keys(datingData).filter((k) => !datingOut[k] && datingAffection[k] < 100);
    if (keys.length === 0) {
      type = 'spam';
    } else {
      const key = keys[Math.floor(Math.random() * keys.length)];
      const p = datingData[key];
      const ping = p.pings[Math.floor(Math.random() * p.pings.length)];
      activeMessages.push({
        id, kind: 'dating', key,
        sender: `💘 ${p.name} (소개팅 상대)`,
        bubble: ping.partner,
        draft: ping.draft,
        choices: ping.choices
      });
    }
  }

  if (type === 'allowance') {
    const isParent = Math.random() < 0.5;
    if (isParent) {
      activeMessages.push({
        id, kind: 'allowance', sender: '👨‍👩‍👧 엄마',
        bubble: `우리 ${nickname}, 밥은 잘 챙겨 먹고 다니니? 맛있는 거 사 먹으라고 용돈 보낸다~ ❤️`,
        amount: 25
      });
    } else {
      activeMessages.push({
        id, kind: 'allowance', sender: '🧑 대학 동기 민수',
        bubble: `야 ${nickname}!! 미안 내가 지난번에 빌린 돈 까먹고 있었네;; 지금 바로 계좌로 갚는다!!`,
        amount: 20
      });
    }
  } else if (type === 'merchant') {
    const targetItem = shopItems[Math.floor(Math.random() * shopItems.length)];
    const discountPrice = Math.max(5, Math.floor(targetItem.cost * 0.5));
    activeMessages.push({
      id, kind: 'merchant', sender: '🕵️ 떠돌이 보부상',
      bubble: `쉿! 오늘만 특별 반값 덤핑이다. [${targetItem.name}] 원래 ${targetItem.cost}원인데 딱 ${discountPrice}원에 넘기지!`,
      item: targetItem, price: discountPrice
    });
  } else if (type === 'spam') {
    const spams = [
      { sender: '🚨 [국외발신] 김미영 팀장', bubble: '[긴급] 무직자·집사님도 최저금리 5000만원 즉시 승인! 아래 링크 클릭하여 한도조회☞' },
      { sender: '🚨 [택배사칭] 반송안내', bubble: '고객님 댁 새 모이 택배가 주소 불명으로 보관 중입니다. 본인확인 링크 클릭☞' }
    ];
    const picked = spams[Math.floor(Math.random() * spams.length)];
    activeMessages.push({ id, kind: 'spam', sender: picked.sender, bubble: picked.bubble });
  }

  if (window.sfx) sfx.ding();
  updateNotiDot();
  if (!document.getElementById('phoneModal').classList.contains('hidden')) renderMessages();
}

function startPhoneHiddenTimer() {
  if (gunOfferState !== 'none') return;
  clearInterval(phoneStayTimer);
  phoneStayTimer = setInterval(() => {
    if (isGameEnded) { clearInterval(phoneStayTimer); return; }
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
    id: 'hidden-gun', kind: 'gun', sender: '🕶️ 발신자 불명 (암시장)',
    bubble: '총 살래? (비용: 돈 100)'
  });
  if (window.sfx) sfx.shock();
  updateNotiDot();
  renderMessages();
  alert('📩 [새 문자 도착!] 스마트폰의 [문자함]을 확인해 보세요.');
}

function stopPhoneHiddenTimer() { clearInterval(phoneStayTimer); }
function stopAllPhoneTimers() {
  clearInterval(jobTimer);
  isJobRunning = false;
  cancelAnimationFrame(healAnimFrame);
  clearInterval(datingAutoTimer);
  clearInterval(datingCdTicker);
  clearInterval(stockTimer);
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
      if (m.kind === 'dating') {
        if (m.result) {
          return `
            <div class="chat-card" style="border-color:#e11d48; background:#fff1f2;">
              <div class="chat-sender">${m.sender}</div>
              <div class="chat-bubble"><b>🐦‍⬛ 준새가 보낸 답장:</b> "${m.result.send}"</div>
              <div class="chat-bubble"><b>${datingData[m.key].name}:</b> "${m.result.reply}"<br><span style="color:#e11d48; font-size:12px;">${m.result.note}</span></div>
              <div class="msg-actions">
                <button type="button" style="background:#64748b;" onclick="dismissMsg(${idx})">확인</button>
              </div>
            </div>
          `;
        }
        return `
          <div class="chat-card" style="border-color:#e11d48; background:#fff1f2;">
            <div class="chat-sender">${m.sender}</div>
            <div class="chat-bubble">${m.bubble}</div>
            <div class="dating-draft-box">
              <b>🐦‍⬛ 준새가 보내려는 답장 (컴펌 대기):</b><br>"${m.draft}"
              <div class="dating-cd-label"></div>
              <div class="dating-choices">
                ${m.choices.map((c, i) => `<button type="button" class="dating-choice-btn" onclick="handleDatingMsg(${idx}, ${i})">${c.label}</button>`).join('')}
              </div>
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
  updateDatingCdUI();
}

window.dismissMsg = function (idx) {
  activeMessages.splice(idx, 1);
  updateNotiDot();
  renderMessages();
};

/* 💘 소개팅 전용 문자: 준새의 답장 초안을 보고 컴펌 / 훈수 / 선물 (15초에 한 번) */
window.handleDatingMsg = function (idx, choiceIdx) {
  if (datingCdRemain() > 0) return;
  const m = activeMessages[idx];
  if (!m || m.result) return;
  const c = m.choices[choiceIdx];
  const key = m.key;
  const p = datingData[key];

  if (datingOut[key]) {
    alert(`${p.name}은(는) 이미 대화방을 나간 상대입니다.`);
    activeMessages.splice(idx, 1);
    updateNotiDot();
    renderMessages();
    return;
  }
  if (c.cost && stats.money < c.cost) {
    alert(`돈이 부족합니다! (필요: ${c.cost}원 / 현재: ${stats.money}원)`);
    return;
  }

  const delta = rollRange(c.range);
  pushDatingLog(key, 'partner', m.bubble);
  pushDatingLog(key, 'junsae', c.send);
  pushDatingLog(key, 'partner', c.reply);
  const note = applyDatingDelta(key, delta);
  m.result = { send: c.send, reply: c.reply, note };
  startDatingCooldown();

  if (window.sfx) (delta > 0 ? sfx.ding() : sfx.buzz());
  renderMessages();
  applyDirectEffect(
    c.cost ? { money: -c.cost } : {},
    `💘 [${p.name}] 문자 답장 → 🐦‍⬛ "${c.send}" / ${p.name}: "${c.reply}" (${note})`
  );
};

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

/* =========================================================
   💼 알바 / 🎮 힐링게임
   ========================================================= */
function startJobMiniGame() {
  isJobRunning = true;
  jobCaughtCount = 0;
  jobEndTime = Date.now() + 6000;
  resumeJobView();

  clearInterval(jobTimer);
  jobTimer = setInterval(() => {
    if (!isJobRunning) {
      clearInterval(jobTimer);
      return;
    }
    const remainSec = Math.max(0, (jobEndTime - Date.now()) / 1000);
    const tEl = document.getElementById('cornTime');
    if (tEl) tEl.textContent = remainSec.toFixed(1);

    if (remainSec <= 0) {
      clearInterval(jobTimer);
      isJobRunning = false;
      if (window.sfx) sfx.buzz();
      const area = document.getElementById('jobGameArea');
      if (area) {
        area.innerHTML = `<p style="color:#dc2626; font-weight:bold;">⏰ 시간 초과! 알바 실패로 체력 -4</p><button onclick="startJobMiniGame()">다시 도전</button>`;
      }
      applyDirectEffect({ hp: -4 }, '💼 알바 실패... (체력 -4)');
    }
  }, 100);
}

function resumeJobView() {
  const area = document.getElementById('jobGameArea');
  const remainSec = Math.max(0, (jobEndTime - Date.now()) / 1000);
  area.innerHTML = `
    <div style="position:absolute; top:8px; left:12px; font-size:13px; font-weight:bold;">
      수확: <span id="cornCount">${jobCaughtCount}</span> / 8 | 남은시간: <span id="cornTime">${remainSec.toFixed(1)}</span>초
    </div>
  `;

  function spawnCorn() {
    if (!isJobRunning) return;
    const corn = document.createElement('div');
    corn.className = 'corn-target';
    corn.textContent = '🌽';
    corn.style.left = `${15 + Math.random() * 70}%`;
    corn.style.top = `${28 + Math.random() * 55}%`;
    corn.onclick = () => {
      if (!isJobRunning) return;
      if (window.sfx) sfx.pop();
      jobCaughtCount++;
      const cEl = document.getElementById('cornCount');
      if (cEl) cEl.textContent = jobCaughtCount;
      corn.remove();
      if (jobCaughtCount >= 8) {
        clearInterval(jobTimer);
        isJobRunning = false;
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
}

function startHealMiniGame() {
  const area = document.getElementById('healGameArea');
  let hits = 0;
  let pos = 0;
  let dir = 1.6;

  cancelAnimationFrame(healAnimFrame);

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

/* =========================================================
   🍔 배달 / 🛒 상점 / 🎒 가방
   ========================================================= */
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

function updateBagCount() { document.getElementById('bagCount').textContent = playerBag.length; }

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

/* =========================================================
   💘 새들의 소개팅
   - 준새가 보내려는 답장 초안을 보고 ✅ 컴펌 / 😇 훈수 / 🎁 선물 중 선택
   - 선택은 15초에 한 번만 가능 (앱·문자 공통)
   - 준새가 가끔 스스로 톡을 보내 호감도가 오르거나 내려감
   - 상대별 호감도·대화 기록은 앱을 닫아도 유지됨
   ========================================================= */
const DATING_COOLDOWN_MS = 15000; // 선택 1회당 대기시간
const DATING_SELFTALK_MS = 22000; // 준새가 알아서 톡하는 주기
const DATING_START_AFFECTION = 30;
let datingCooldownUntil = 0;
let datingCdTicker = null;
let datingAutoTimer = null;

function rollRange(r) {
  return r[0] + Math.floor(Math.random() * (r[1] - r[0] + 1));
}

// ok=false: 준새 초안이 별로임 (컴펌하면 감점)  /  ok=true: 초안이 꽤 괜찮음 (컴펌이 정답)
function mkStep(partner, draft, coach, confirmReply, gift, ok = false) {
  const R = ok
    ? { coach: [2, 5], confirm: [7, 11], gift: [8, 12] }
    : { coach: [6, 10], confirm: [-14, -8], gift: [10, 14] };
  return {
    partner,
    draft,
    choices: [
      { label: `😇 훈수: "${coach[0]}" 라고 보내`, send: coach[0], reply: coach[1], range: R.coach },
      { label: '✅ 컴펌: 준새 초안 그대로 전송', send: draft, reply: confirmReply, range: R.confirm },
      { label: `🎁 ${gift[0]} (돈 -10)`, cost: 10, send: gift[0], reply: gift[1], range: R.gift }
    ]
  };
}

const datingData = {
  jong: {
    name: '종새',
    img: 'images/jong_bird.png',
    desc: '까칠하고 튕기는 성격. 웬만한 멘트엔 눈도 깜짝 안 함.',
    steps: [
      mkStep(
        '어... 번호는 왜 물어본 거야? 나 요즘 바쁜데.',
        '크하하! 내가 너랑 놀아주려고 친히 시간 냈다 이말이야!',
        ['부담 갖지 말고 잠깐 산책이나 할래?', '산책...? 뭐, 잠깐이라면 생각해 볼게.'],
        '하? 어이없네. 너 되게 재수 없다.',
        ['[기프티콘] 특제 잣 한 봉지 보냈어!', '이, 이건 내가 좋아하는 잣이잖아... 어쩔 수 없이 받아줄게.']
      ),
      mkStep(
        '솔직히 너 좀 부담스러워. 자꾸 말 걸지 마.',
        '마! 내 매력을 아직 몰라서 그런 거제? 내 깃털 함 만져볼래?',
        ['미안, 부담 줬네. 조용히 있을게.', '...사과가 빠르네. 뭐, 나쁜 새는 아닌 것 같기도 하고.'],
        '진심 소름 돋아. 차단하기 전에 그만해.',
        ['[선물] 최고급 깃털 브러쉬 도착!', '흥, 센스는 인정해 주지. 고마워.']
      ),
      mkStep(
        '...오늘 좀 추웠어. 너는 안 추웠어?',
        '나도 추웠다. 니 생각나서 따뜻한 잣차 한 잔 마셨다.',
        ['추웠지? 감기 걸리면 안 되니까 따뜻하게 입어.', '...걱정해주는 거야? 고마워.'],
        '...잣차? 의외로 다정하네. 마음이 좀 풀렸어.',
        ['[기프티콘] 따뜻한 잣차 한 잔 보냈어!', '...또 잣이네. 이제 진짜 내 취향 다 아네.'],
        true
      ),
      mkStep(
        '...잣 기프티콘은 잘 먹었어. 근데 왜 아직도 연락해?',
        '니가 내 매력에 푹 빠졌으니까 그렇제! 크하하!',
        ['네 얘기가 궁금해서. 좋아하는 게 뭐야?', '...잣이랑, 조용한 숲. 그런 거.'],
        '...역시 자만심 덩어리네. 읽씹할게.',
        ['[선물] 조용한 숲 산책권 보냈어!', '...어떻게 알았어. 진짜 마음에 든다.']
      ),
      mkStep(
        '주말에 뭐 해? 아, 딱히 만나자는 건 아니고.',
        '당연히 니가 먼저 만나자 해야지! 내는 바쁘다!',
        ['시간 괜찮으면 숲 카페에서 잣 라떼 어때?', '...잣 라떼? 그, 그래. 나쁘지 않네.'],
        '...됐어. 바쁘면 바쁜 대로 살아.',
        ['[예약] 숲 카페 창가 자리 예약 완료!', '창가...? 너 진짜... 센스 있네.']
      ),
      mkStep(
        '...너 생각보다 말이 많네. 싫다는 건 아니고.',
        '크하하! 내 입담이 원래 좀 쩔제?',
        ['말 많아서 미안. 네 목소리가 듣고 싶어서 그랬어.', '...목소리 같은 소리 하고 있네. 근데 나쁘진 않아.'],
        '...자뻑이 심하네. 조금 지친다.',
        ['[선물] 숲속 오두막 엽서 보냈어!', '...엽서? 이런 감성은 반칙이잖아.']
      )
    ],
    pings: [
      mkStep(
        '...자? 아니, 그냥 심심해서 보낸 거야.',
        '심심하면 내한테 말 걸어라! 크하하!',
        ['나도 안 자고 있었어. 잠깐 얘기할래?', '...그래. 5분만이야.'],
        '...잘 자라. 내가 괜히 보냈네.',
        ['[기프티콘] 따뜻한 보리차 쿠폰 보냈어', '...고마워. 마음이 좀 따뜻해졌어.']
      ),
      mkStep(
        '오늘 숲에서 청설모랑 싸웠어. 좀 억울해.',
        '청설모한테 지다니 한심하네!',
        ['다친 데 없어? 속상했겠다. 내가 편 들어줄게.', '...편 들어준다고? 너 은근 다정하네.'],
        '...위로는 못 해줄망정. 진짜 실망이야.',
        ['[기프티콘] 도토리묵 세트 보냈어', 'ㅋ... 웃겼어. 센스 있네.']
      ),
      mkStep(
        '내 친구가 너 어떤 새냐고 묻던데... 뭐라고 할까.',
        '말은 좀 거칠어도 속은 따뜻한 새라고 전해라. 틀린 말은 아니다.',
        ['"말은 까칠해도 은근 다정한 새"라고 해줘.', '...뭐야, 그거 좀 설레잖아.'],
        '...그 정도면 괜찮네. 그대로 전할게.',
        ['[선물] 깃털 모양 키링 도착!', '이건... 그냥 받을게. 고마워.'],
        true
      )
    ],
    // 준새가 스스로 보내는 톡: delta 양수=호감↑, 음수=호감↓
    selfTalk: [
      { send: '오늘 하늘 진짜 예쁘다. 너한테 보여주고 싶었다.', reply: '...갑자기 뭐야. 그런 말 하면 반칙이잖아.', delta: 4 },
      { send: '밥은 먹었나? 안 먹었으면 잣이라도 먹어라.', reply: '...챙겨주는 거야? 고마워. 먹었어.', delta: 3 },
      { send: '니 얘기 들으면 시간 가는 줄 모르겠다.', reply: '...나도. 말 걸어줘서 고마워.', delta: 5 },
      { send: '내 깃털 사진 보내줄까? 열 장 있다.', reply: '...사양할게. 그런 건 혼자 봐.', delta: -5 },
      { send: '내 림버스 랭킹 자랑 좀 들어봐라. 3시간 걸린다.', reply: '...나 지금 바쁜데. 다음에 듣자.', delta: -6 },
      { send: '답장 왜 이리 느리노? 읽씹이가?', reply: '...재촉하는 건 싫어. 좀 실망이야.', delta: -7 }
    ],
    finalAsk: '흥, 딱히 니가 좋아서는 아니고... 그냥 심심해서 그러는데 같이 갈래?',
    endingId: 'jong_jun',
    endingImg: 'images/jong_jun.png',
    endingLines: ['물지말라고? 명령하지마라라ㅏ!!!!', '와그작']
  },
  sung: {
    name: '성새',
    img: 'images/sung_bird.png',
    desc: '여기저기 놀러 다니는 걸 좋아하는 활동적인 새.',
    steps: [
      mkStep(
        '야!! 오늘 날씨 미쳤다! 지금 당장 한강 가서 치맥 각인데?!',
        '한강? 귀찮다! 내 둥지에서 림버스나 같이 하자!',
        ['콜! 지금 바로 돗자리 들고 나간다!', '오예!! 역시 너랑은 코드가 딱 맞는다니까!!'],
        '에이 완전 집돌이네~ 노잼이야 ㅠㅠ',
        ['[배달] 한강 치킨 & 음료 세트 결제 완료!', '와 대박!! 너 완전 통 크다!! 당장 튀어갈게!!']
      ),
      mkStep(
        '한강 다음엔 놀이공원 가고, 밤엔 코노 3시간 달리자!!',
        '내 목청 터진다! 집에 보내줘라 제발!!',
        ['좋아, 오늘 체력 방전될 때까지 놀자!', '크으~ 텐션 최고다! 다음 코스도 내가 다 짜놨어!'],
        '뭐야 벌써 지쳤어? 나랑은 텐션이 안 맞네...',
        ['[티켓] 자유이용권 2장 예매 완료!', '미쳤다!! 너 오늘부터 내 베프 확정이다!!']
      ),
      mkStep(
        '오늘 좀 외로웠는데 네 톡 보니까 좋더라ㅎㅎ',
        '나도 니 톡 기다렸다. 오늘 하루 어땠는지 다 말해봐라.',
        ['나도 기다렸어. 오늘 있었던 일 다 얘기해줘!', '으아 감동... 오늘 얘기 풀어볼게!!'],
        '헐... 말 예쁘게 한다ㅠㅠ 진짜 좋다.',
        ['[기프티콘] 달달한 마카롱 세트 보냈어!', '마카롱!! 오늘 기분 최고야ㅠㅠ'],
        true
      ),
      mkStep(
        '어제 인스타 올렸는데 봤어?! 좋아요 눌러줘야지ㅋㅋ',
        '인스타? 내는 그런 거 안 한다! 림버스 공략이나 봐라!',
        ['방금 눌렀어! 사진 진짜 잘 나왔더라!', '헐 보자마자 눌렀네?! 센스 굿ㅋㅋ'],
        '아... 노잼. 취향이 너무 달라ㅠ',
        ['[이모티콘] 인기 이모티콘 세트 선물!', '이거 내가 갖고 싶던 거!! 완전 감동ㅠㅠ']
      ),
      mkStep(
        '다음엔 캠핑 가자! 불멍하고 라면 먹자!!',
        '벌레 있는 데는 싫다! 내는 방구석이 최고다!',
        ['좋아! 장비는 내가 챙길게, 불멍은 맡겨둬!', '진짜?! 와 너 완전 캠핑 체질이다!!'],
        '하... 진짜 집에서만 살아라 ㅋㅋ',
        ['[예약] 감성 캠핑장 1박 예약 완료!', '이건 못 참지!! 나 설레서 잠 못 자겠어ㅠㅠ']
      ),
      mkStep(
        '오늘 점심 뭐 먹었어?? 맛집 알면 추천해줘!!',
        '내는 집밥만 먹는다! 밖에 나가기 귀찮다!',
        ['마라탕 어때? 같이 가면 더 맛있겠다!', '오 마라탕 좋지!! 약속이다?!'],
        '아... 대화가 자꾸 끊긴다ㅠ',
        ['[쿠폰] 맛집 대기 없이 입장 쿠폰 보냈어!', '대박 이건 진짜 최고야!!']
      )
    ],
    pings: [
      mkStep(
        '야 지금 뭐해?? 나 갑자기 홍대 가고 싶어졌어!!',
        '귀찮다! 내는 안 간다! 림버스나 돌려라!',
        ['바로 나갈 수 있어! 어디서 볼까?', '미쳤다ㅋㅋ 역시 말이 통해!'],
        '에이 또 집콕이네ㅠ 다음에 부를게~',
        ['[택시] 홍대행 택시 호출 완료!', '헐 벌써?! 나 지금 나갈게!!']
      ),
      mkStep(
        '나 오늘 코노에서 99점 나왔다!! 칭찬해줘!',
        '노래 못하면서 잘난 척이가?',
        ['대박! 다음에 내 앞에서도 불러줘!', '진짜?? 오늘 밤 라이브 콘서트 각이다ㅋㅋ'],
        '뭐야 질투야? ㅋㅋ 분위기 싸해졌다...',
        ['[쿠폰] 코인노래방 10곡 쿠폰 보냈어', '헐 이거면 매일 갈 수 있어!!']
      ),
      mkStep(
        '파이썬 과제 하느라 피곤해ㅠ 위로해줘...',
        '고생했다. 오늘은 일찍 쉬어라. 내가 옆에서 응원하고 있다.',
        ['고생했어! 오늘은 일찍 쉬어, 내가 응원할게.', '으아 감동ㅠㅠ 힘이 난다!'],
        '으아... 진짜 감동이야ㅠㅠ',
        ['[기프티콘] 아이스 아메리카노 2잔 보냈어', '카페인 충전 완료!! 사랑해ㅠㅠ'],
        true
      )
    ],
    selfTalk: [
      { send: '오늘 한강 노을 사진 봤다. 같이 보면 진짜 좋겠다.', reply: '헐 나도 그 생각했는데!! 약속 잡자ㅋㅋ', delta: 5 },
      { send: '캠핑 장비 뭐 사야 하는지 같이 골라보자.', reply: '오 좋아!! 이런 거 같이 고르는 게 제일 재밌지ㅎㅎ', delta: 4 },
      { send: '니 웃음소리 은근 중독성 있다.', reply: '뭐야ㅋㅋ 갑자기 설레잖아ㅠㅠ', delta: 4 },
      { send: '파이썬 말고 림버스 얘기만 해라. 내는 그게 좋다.', reply: '아... 취향 존중은 하는데 좀 지루해ㅠ', delta: -5 },
      { send: '노래방은 별로다. 목 아프다.', reply: '에이 분위기 깨지네... 노잼ㅠ', delta: -6 },
      { send: '답장 늦으면 내 삐진다 이말이야.', reply: '어... 부담스러운데? 나 숨 막혀ㅠ', delta: -7 }
    ],
    finalAsk: '야! 오늘 밤새도록 같이 놀러 갈래? (노트북도 챙겨와!)',
    endingId: 'sung_jun',
    endingImg: 'images/sung_jun.png',
    endingLines: ['아 그마아ㅏㄴ..', '파이썬 15시간이나 했잖아..', '더이상 무리야ㅏ...']
  }
};

// 상대별 진행도 (앱을 닫아도 유지)
const datingAffection = { jong: DATING_START_AFFECTION, sung: DATING_START_AFFECTION };
const datingStep = { jong: 0, sung: 0 };
const datingOut = { jong: false, sung: false };
const datingLogs = { jong: [], sung: [] };
const datingUnread = { jong: 0, sung: 0 };
const datingFinalShown = { jong: false, sung: false };
let datingView = { partnerKey: null };
let datingRenderedStatus = null;

function datingStatus(key) {
  if (datingOut[key]) return 'exited';
  if (datingAffection[key] >= 100) return 'final';
  return 'chat';
}

function datingUnreadTotal() {
  return Object.keys(datingUnread).reduce((sum, k) => sum + datingUnread[k], 0);
}

function pushDatingLog(key, who, text) {
  datingLogs[key].push({ who, name: who === 'junsae' ? '준새' : datingData[key].name, text });
  if (datingLogs[key].length > 60) datingLogs[key].shift();
}

function ensureDatingLog(key) {
  if (datingLogs[key].length === 0) {
    const p = datingData[key];
    pushDatingLog(key, 'partner', p.steps[datingStep[key] % p.steps.length].partner);
  }
}

// 호감도 변경 + 퇴장/100 달성 처리. 결과 문구를 돌려줌
function applyDatingDelta(key, delta) {
  const p = datingData[key];
  const before = datingAffection[key];
  const after = Math.max(0, Math.min(100, before + delta));
  datingAffection[key] = after;
  let note = `호감도 ${before} → ${after}`;

  if (after <= 0 && !datingOut[key]) {
    datingOut[key] = true;
    pushDatingLog(key, 'partner', '잘 안 맞는거 같아요.');
    note += ' (상대가 대화방을 나갔습니다)';
  } else if (after >= 100 && !datingFinalShown[key]) {
    datingFinalShown[key] = true;
    pushDatingLog(key, 'partner', p.finalAsk);
    note += ' (💘 호감도 MAX! 소개팅 앱에서 확인하세요)';
  }
  return note;
}

function showGameToast(msg) {
  const t = document.getElementById('eventToast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(window._junToastTimer);
  window._junToastTimer = setTimeout(() => t.classList.add('hidden'), 3500);
}

function isPhoneAppVisible(appId) {
  const modal = document.getElementById('phoneModal');
  const view = document.getElementById(appId);
  return !!(modal && !modal.classList.contains('hidden') && view && view.classList.contains('active'));
}

/* ---------- 15초 선택 쿨타임 ---------- */
function datingCdRemain() {
  return Math.max(0, Math.ceil((datingCooldownUntil - Date.now()) / 1000));
}

function startDatingCooldown() {
  datingCooldownUntil = Date.now() + DATING_COOLDOWN_MS;
  updateDatingCdUI();
}

function updateDatingCdUI() {
  const remain = datingCdRemain();
  document.querySelectorAll('.dating-cd-label').forEach((el) => {
    el.textContent = remain > 0 ? `⏳ 다음 선택까지 ${remain}초` : '✅ 지금 선택할 수 있어요!';
    el.classList.toggle('ready', remain === 0);
  });
  document.querySelectorAll('.dating-choice-btn').forEach((b) => {
    b.disabled = remain > 0;
  });
}

function startDatingTimers() {
  clearInterval(datingAutoTimer);
  clearInterval(datingCdTicker);
  datingAutoTimer = setInterval(datingAutoTick, DATING_SELFTALK_MS);
  datingCdTicker = setInterval(updateDatingCdUI, 500);
}

/* ---------- 준새가 알아서 하는 톡 ---------- */
function datingAutoTick() {
  if (isGameEnded) return;

  Object.keys(datingData).forEach((key) => {
    if (datingStatus(key) !== 'chat') return;
    if (Math.random() > 0.55) return;

    const p = datingData[key];
    const talk = p.selfTalk[Math.floor(Math.random() * p.selfTalk.length)];
    pushDatingLog(key, 'junsae', talk.send);
    pushDatingLog(key, 'partner', talk.reply);
    const note = applyDatingDelta(key, talk.delta);

    const watching = isPhoneAppVisible('datingApp') && datingView.partnerKey === key;
    if (!watching) datingUnread[key]++;

    historyLogs.push({ type: 'reply', text: `💬 준새가 ${p.name}에게 먼저 톡을 보냈다: "${talk.send}" → ${p.name}: "${talk.reply}" (${note})` });
    renderHistory();
    if (!isPhoneAppVisible('datingApp')) {
      showGameToast(`💬 준새가 ${p.name}에게 멋대로 톡을 보냈다! (${talk.delta > 0 ? '호감도 ▲' : '호감도 ▼'})`);
    }
  });

  updateNotiDot();
  if (isPhoneAppVisible('datingApp')) refreshDatingChat();
}

/* ---------- 화면 그리기 ---------- */
function datingLogsHtml(key) {
  return datingLogs[key]
    .map((l) => `<div class="${l.who === 'partner' ? 'bubble-partner' : 'bubble-junsae'}"><b>${l.name}:</b> ${l.text}</div>`)
    .join('');
}

function scrollDatingChat() {
  const el = document.getElementById('datingChatLog');
  if (el) el.scrollTop = el.scrollHeight;
}

// 채팅창만 갱신 (버튼은 건드리지 않아 클릭이 씹히지 않음)
function refreshDatingChat() {
  const key = datingView.partnerKey;
  if (!key) {
    renderDatingApp();
    return;
  }
  if (datingStatus(key) !== datingRenderedStatus) {
    renderDatingApp();
    return;
  }
  const log = document.getElementById('datingChatLog');
  if (log) log.innerHTML = datingLogsHtml(key);
  const aff = document.getElementById('datingAffLabel');
  if (aff) aff.textContent = `호감도: ${datingAffection[key]} / 100`;
  scrollDatingChat();
}

function renderDatingApp() {
  const area = document.getElementById('datingContent');
  if (!area) return;
  const key = datingView.partnerKey;

  if (!key) {
    datingRenderedStatus = null;
    const cardHtml = (k) => {
      const p = datingData[k];
      const out = datingOut[k];
      const tag = out ? '<span style="color:#dc2626;">퇴장함</span>' : `호감도 ${datingAffection[k]} / 100`;
      const unread = datingUnread[k] > 0 ? ` <span class="noti-dot">💬 ${datingUnread[k]}</span>` : '';
      return `
        <div class="profile-card" onclick="startDatingChat('${k}')" style="${out ? 'opacity:0.5;' : ''}">
          <img src="${p.img}" alt="${p.name}" onerror="this.style.display='none'" />
          <b style="display:block; font-size:14px;">${p.name}${unread}</b>
          <span style="font-size:11px; color:#555;">${p.desc.split('.')[0]}</span><br>
          <span style="font-size:11px; font-weight:bold; color:#e11d48;">${tag}</span>
        </div>
      `;
    };
    area.innerHTML = `
      <p style="margin:0; font-size:13px; font-weight:bold; color:#be123c;">상대 새를 선택해 준새의 톡을 코칭하세요!</p>
      <p style="margin:4px 0 0; font-size:11px; color:#666;">준새의 답장 초안을 보고 컴펌·훈수·선물을 고르세요. 선택은 15초에 한 번! 준새가 멋대로 톡을 보내기도 합니다.</p>
      <div class="dating-profiles">
        ${Object.keys(datingData).map(cardHtml).join('')}
      </div>
    `;
    return;
  }

  const p = datingData[key];
  const status = datingStatus(key);
  datingRenderedStatus = status;
  const chat = `<div id="datingChatLog" class="dating-chat-log">${datingLogsHtml(key)}</div>`;

  if (status === 'exited') {
    area.innerHTML = `
      <div style="font-size:13px; font-weight:bold;">상대: ${p.name} (호감도: 0)</div>
      ${chat}
      <div class="exit-red-msg">퇴장하셨습니다</div>
      <button type="button" style="width:100%; margin-top:8px; background:#64748b;" onclick="resetDatingState()">다른 상대 찾기</button>
    `;
  } else if (status === 'final') {
    area.innerHTML = `
      <div style="font-size:13px; font-weight:bold; color:#e11d48;">💘 ${p.name} 호감도 100 달성!</div>
      ${chat}
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button type="button" style="flex:1; background:#e11d48;" onclick="answerDatingFinal(true)">⭕ O (간다!)</button>
        <button type="button" style="flex:1; background:#475569;" onclick="answerDatingFinal(false)">❌ X (거절)</button>
      </div>
    `;
  } else {
    const step = p.steps[datingStep[key] % p.steps.length];
    area.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:bold;">
        <span>상대: ${p.name}</span>
        <span id="datingAffLabel" style="color:#e11d48;">호감도: ${datingAffection[key]} / 100</span>
      </div>
      ${chat}
      <div class="dating-draft-box">
        <b>💬 ${p.name}의 메시지:</b> "${step.partner}"<br>
        <b>🐦‍⬛ 준새가 보내려는 답장 (컴펌 대기):</b><br>"${step.draft}"
        <div class="dating-cd-label"></div>
        <div class="dating-choices">
          ${step.choices.map((c, i) => `<button type="button" class="dating-choice-btn" onclick="pickDatingChoice(${i})">${c.label}</button>`).join('')}
        </div>
      </div>
      <button type="button" style="width:100%; margin-top:8px; background:#64748b; font-size:12px;" onclick="resetDatingState()">◀ 상대 목록으로</button>
    `;
  }

  scrollDatingChat();
  updateDatingCdUI();
}

/* ---------- 동작 ---------- */
window.startDatingChat = function (key) {
  const p = datingData[key];
  if (datingOut[key]) {
    alert(`${p.name}은(는) 이미 대화방을 나간 상대입니다.`);
    return;
  }
  datingView.partnerKey = key;
  datingUnread[key] = 0;
  ensureDatingLog(key);
  updateNotiDot();
  renderDatingApp();
};

window.pickDatingChoice = function (choiceIdx) {
  const key = datingView.partnerKey;
  if (!key || datingStatus(key) !== 'chat') return;
  if (datingCdRemain() > 0) return;

  const p = datingData[key];
  const step = p.steps[datingStep[key] % p.steps.length];
  const c = step.choices[choiceIdx];

  if (c.cost && stats.money < c.cost) {
    alert(`돈이 부족합니다! (필요: ${c.cost}원 / 현재: ${stats.money}원)`);
    return;
  }

  const delta = rollRange(c.range);
  pushDatingLog(key, 'junsae', c.send);
  pushDatingLog(key, 'partner', c.reply);
  applyDatingDelta(key, delta);
  startDatingCooldown();

  if (datingStatus(key) === 'chat') {
    datingStep[key]++;
    pushDatingLog(key, 'partner', p.steps[datingStep[key] % p.steps.length].partner);
  }

  if (window.sfx) (delta > 0 ? sfx.pop() : sfx.buzz());
  renderDatingApp(); // 렌더 후 채팅창이 자동으로 맨 아래로 스크롤됨
  if (c.cost) applyDirectEffect({ money: -c.cost }, `🎁 소개팅 선물 전송 (돈 -${c.cost})`);
};

window.answerDatingFinal = function (isYes) {
  const key = datingView.partnerKey;
  if (!key) return;
  const p = datingData[key];
  if (isYes) {
    triggerEnding(p.endingId, p.endingImg, p.endingLines);
  } else {
    datingAffection[key] = 60;
    datingFinalShown[key] = false;
    datingView.partnerKey = null;
    renderDatingApp();
    document.getElementById('phoneModal').classList.add('hidden');
    setBirdAction('happy');
    const msg = '뭐꼬, 거절한 기가?! 역시 내 곁엔 니뿐이다 이말이야!';
    showTemporaryDialogue(msg);
    applyDirectEffect({ affection: +10, menhera: +5 }, `💘 소개팅 제안 거절 → 🐦‍⬛ "${msg}"`);
  }
};

// 상대 목록 화면으로 (진행도는 유지)
window.resetDatingState = function () {
  datingView.partnerKey = null;
  renderDatingApp();
};

// 게임 시작/재시작 시: 소개팅 진행도 전부 초기화
window.resetDatingAll = function () {
  Object.keys(datingData).forEach((k) => {
    datingAffection[k] = DATING_START_AFFECTION;
    datingStep[k] = 0;
    datingOut[k] = false;
    datingLogs[k] = [];
    datingUnread[k] = 0;
    datingFinalShown[k] = false;
  });
  datingCooldownUntil = 0;
  datingView.partnerKey = null;
  datingRenderedStatus = null;
  renderDatingApp();
};

/* =========================================================
   📈 준새 증권 (돈 버는 수단)
   - 3초마다 시세 변동, 가끔 뉴스가 뜨고 그 방향으로 쏠림 (뉴스는 20% 확률로 가짜!)
   - 매수/매도 수수료 2% (최소 1원)
   - 돈이 0원이 되면 게임이 끝나므로 최소 1원은 남겨야 매수 가능
   ========================================================= */
const stockDefs = [
  {
    id: 'moi', name: '🌽 모이전자', base: 30, vol: 0.05,
    up: ['🌽 모이전자, 옥수수 대풍작으로 실적 호조!', '🌽 모이전자, 신형 모이 포장기 공개 — 업계 주목'],
    down: ['🌽 모이전자, 옥수수 파동으로 원가 급등', '🌽 모이전자, 포장 라인 가동 중단 소문']
  },
  {
    id: 'jun', name: '🎤 준새엔터', base: 20, vol: 0.08,
    up: ['🎤 준새엔터, 신곡 차트 1위 — "크하하" 밈 열풍', '🎤 준새엔터, 소개팅 예능 편성 확정'],
    down: ['🎤 준새엔터, 대표 새가 삐져서 잠적 중', '🎤 준새엔터, 콘서트 중 음이탈 논란']
  },
  {
    id: 'fth', name: '🪶 깃털제약', base: 45, vol: 0.035,
    up: ['🪶 깃털제약, 조류 비타민 임상 성공!', '🪶 깃털제약, 깃털 윤기 크림 완판 행진'],
    down: ['🪶 깃털제약, 부작용 논란 "깃털이 빠진다"', '🪶 깃털제약, 대표 이사가 감기 걸려 휴업']
  },
  {
    id: 'lim', name: '🚀 림버스코인', base: 12, vol: 0.14,
    up: ['🚀 림버스코인, 신규 시즌 발표에 폭등!', '🚀 림버스코인, 고래 투자자 등장'],
    down: ['🚀 림버스코인, 서버 점검 연장에 투매', '🚀 림버스코인, 루머: 개발자가 퇴사했다']
  }
];

const STOCK_TICK_MS = 3000;
let stockState = {};
let stockTimer = null;
let stockTicks = 0;
let stockNews = '📰 장이 열렸습니다! 뉴스를 보고 타이밍을 노려 보세요.';

function initStocks() {
  stockState = {};
  stockDefs.forEach((d) => {
    stockState[d.id] = { price: d.base, prev: d.base, hist: [d.base], trend: 0, shares: 0, cost: 0 };
  });
  stockTicks = 0;
  stockNews = '📰 장이 열렸습니다! 뉴스를 보고 타이밍을 노려 보세요.';
}

function resetStocks() {
  initStocks();
  if (isPhoneAppVisible('stockApp')) renderStockApp();
}

function stockPrice(d) {
  return Math.max(1, Math.round(stockState[d.id].price));
}

function stockFee(amount) {
  return Math.max(1, Math.round(amount * 0.02));
}

function stockTick() {
  if (isGameEnded) return;
  stockTicks++;

  stockDefs.forEach((d) => {
    const s = stockState[d.id];
    s.prev = s.price;
    let next = s.price * (1 + (Math.random() - 0.5) * 2 * d.vol + s.trend);
    next += (d.base - next) * 0.015; // 기준가로 살짝 되돌아가려는 힘
    s.price = Math.min(d.base * 4, Math.max(3, next));
    s.trend *= 0.75;
    if (Math.abs(s.trend) < 0.003) s.trend = 0;
    s.hist.push(s.price);
    if (s.hist.length > 24) s.hist.shift();
  });

  if (stockTicks % 4 === 0 && Math.random() < 0.6) {
    const d = stockDefs[Math.floor(Math.random() * stockDefs.length)];
    const newsUp = Math.random() < 0.5;
    const isReal = Math.random() < 0.8; // 20%는 가짜 뉴스(반대로 움직임)
    const sign = isReal ? (newsUp ? 1 : -1) : (newsUp ? -1 : 1);
    stockState[d.id].trend = sign * (0.03 + Math.random() * 0.03);
    const pool = newsUp ? d.up : d.down;
    stockNews = `📰 속보: ${pool[Math.floor(Math.random() * pool.length)]}`;
    if (!isPhoneAppVisible('stockApp')) showGameToast(stockNews);
  }

  updateStockView();
}

function renderStockApp() {
  const area = document.getElementById('stockContent');
  if (!area) return;
  if (!stockState[stockDefs[0].id]) initStocks();

  area.innerHTML = `
    <div id="stockNews" class="stock-news"></div>
    <div id="stockSummary" class="stock-summary"></div>
    ${stockDefs.map((d, i) => `
      <div class="stock-card">
        <div class="stock-head"><b>${d.name}</b><span id="stockPrice${i}" class="stock-price"></span></div>
        <div class="stock-mid">
          <svg viewBox="0 0 100 30" class="stock-spark" preserveAspectRatio="none"><polyline id="stockSpark${i}" fill="none" stroke-width="2" points=""></polyline></svg>
          <span id="stockChg${i}" class="stock-chg"></span>
        </div>
        <div id="stockHold${i}" class="stock-hold"></div>
        <div class="stock-actions">
          <button type="button" class="stock-buy" onclick="buyStock(${i}, 1)">매수 1</button>
          <button type="button" class="stock-buy" onclick="buyStock(${i}, 5)">매수 5</button>
          <button type="button" class="stock-sell" onclick="sellStock(${i}, 1)">매도 1</button>
          <button type="button" class="stock-sell" onclick="sellStock(${i}, 'all')">전량 매도</button>
        </div>
      </div>
    `).join('')}
    <p class="stock-note">※ 수수료 2%(최소 1원). 뉴스는 가끔 거짓입니다. 돈이 0원이 되면 게임이 끝나니 최소 1원은 남겨 두세요.</p>
  `;
  updateStockView();
}

function updateStockView() {
  const newsEl = document.getElementById('stockNews');
  if (!newsEl) return;
  newsEl.textContent = stockNews;

  let evalTotal = 0;
  stockDefs.forEach((d, i) => {
    const s = stockState[d.id];
    const price = stockPrice(d);
    evalTotal += price * s.shares;

    const pct = s.prev ? ((s.price - s.prev) / s.prev) * 100 : 0;
    const up = pct >= 0;

    const priceEl = document.getElementById(`stockPrice${i}`);
    if (priceEl) priceEl.textContent = `${price}원`;

    const chgEl = document.getElementById(`stockChg${i}`);
    if (chgEl) {
      chgEl.textContent = `${up ? '▲' : '▼'} ${Math.abs(pct).toFixed(1)}%`;
      chgEl.className = `stock-chg ${up ? 'up' : 'down'}`;
    }

    const spark = document.getElementById(`stockSpark${i}`);
    if (spark) {
      const h = s.hist;
      const min = Math.min(...h);
      const max = Math.max(...h);
      const span = max - min || 1;
      const pts = h
        .map((v, idx) => {
          const x = h.length === 1 ? 0 : (idx / (h.length - 1)) * 100;
          const y = 28 - ((v - min) / span) * 26;
          return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');
      spark.setAttribute('points', pts);
      spark.setAttribute('stroke', h[h.length - 1] >= h[0] ? '#dc2626' : '#2563eb');
    }

    const holdEl = document.getElementById(`stockHold${i}`);
    if (holdEl) {
      if (s.shares > 0) {
        const pl = Math.round(price * s.shares - s.cost);
        holdEl.innerHTML = `보유 <b>${s.shares}주</b> · 평단 ${(s.cost / s.shares).toFixed(1)}원 · 평가손익 <b class="${pl >= 0 ? 'up' : 'down'}">${pl >= 0 ? '+' : ''}${pl}원</b>`;
      } else {
        holdEl.textContent = '보유 없음';
      }
    }
  });

  const sumEl = document.getElementById('stockSummary');
  if (sumEl) sumEl.innerHTML = `💰 현금 <b>${stats.money}원</b> · 📊 주식 평가액 <b>${evalTotal}원</b>`;
}

window.buyStock = function (i, n) {
  const d = stockDefs[i];
  const s = stockState[d.id];
  const price = stockPrice(d);
  const amount = price * n;
  const total = amount + stockFee(amount);

  if (stats.money - total < 1) {
    alert(`돈이 부족합니다! (필요: ${total}원 / 현재: ${stats.money}원)\n※ 돈이 0원이 되면 게임이 끝나므로 최소 1원은 남겨야 합니다.`);
    return;
  }
  s.shares += n;
  s.cost += total;
  if (window.sfx) sfx.pop();
  applyDirectEffect({ money: -total }, `📈 [${d.name}] ${n}주 매수 (주당 ${price}원, 수수료 포함 -${total}원)`);
  updateStockView();
};

window.sellStock = function (i, n) {
  const d = stockDefs[i];
  const s = stockState[d.id];
  const count = n === 'all' ? s.shares : n;
  if (s.shares <= 0 || count <= 0) {
    alert('보유한 주식이 없습니다.');
    return;
  }
  if (count > s.shares) {
    alert(`보유 수량이 부족합니다! (보유: ${s.shares}주)`);
    return;
  }

  const price = stockPrice(d);
  const amount = price * count;
  const proceeds = Math.max(0, amount - stockFee(amount));
  const avg = s.cost / s.shares;
  const profit = Math.round(proceeds - avg * count);

  s.cost -= avg * count;
  s.shares -= count;
  if (s.shares === 0) s.cost = 0;

  if (window.sfx) (profit >= 0 ? sfx.ding() : sfx.buzz());
  applyDirectEffect(
    { money: +proceeds },
    `📉 [${d.name}] ${count}주 매도 (주당 ${price}원, +${proceeds}원) → 손익 ${profit >= 0 ? '+' : ''}${profit}원`
  );
  updateStockView();
};