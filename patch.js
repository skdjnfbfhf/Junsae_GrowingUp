// app.js 바로 아래(맨 마지막)에 로드하세요.
// 선택지 등장 카운트다운(10초)을 "실제 시간" 기준으로 다시 만들어,
// 타이머가 멈춘 것처럼 보이거나 화면 숫자가 안 줄어드는 문제를 막습니다.
window.startChoiceCountdown = function (turnData) {
  const endAt = Date.now() + WAIT_SECONDS * 1000;
  countdownNum.textContent = WAIT_SECONDS;

  clearInterval(waitTimer);
  waitTimer = setInterval(() => {
    const remain = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    countdownNum.textContent = remain;

    if (remain <= 0) {
      clearInterval(waitTimer);
      waitTimerBox.classList.add('hidden');
      renderChoiceButtons(turnData);
    }
  }, 250);
};