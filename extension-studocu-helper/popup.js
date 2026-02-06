let totalSeconds = 25 * 60;
let intervalId = null;

const timerEl = document.getElementById('timer');
const startBtn = document.getElementById('start');
const resetBtn = document.getElementById('reset');

function render() {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  timerEl.textContent = `${minutes}:${seconds}`;
}

function startTimer() {
  if (intervalId) return;
  intervalId = setInterval(() => {
    if (totalSeconds <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      timerEl.textContent = '¡Listo!';
      return;
    }
    totalSeconds -= 1;
    render();
  }, 1000);
}

function resetTimer() {
  clearInterval(intervalId);
  intervalId = null;
  totalSeconds = 25 * 60;
  render();
}

startBtn?.addEventListener('click', startTimer);
resetBtn?.addEventListener('click', resetTimer);

render();
