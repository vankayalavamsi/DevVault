const timerDisplay = document.getElementById("timerDisplay");
const modeLabel = document.getElementById("modeLabel");
const sessionCount = document.getElementById("sessionCount");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let workDuration = 25 * 60;
let breakDuration = 5 * 60;
let currentTime = workDuration;
let timerId = null;
let isWorkMode = true;
let sessionsCompleted = 0;

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(currentTime);
  modeLabel.textContent = isWorkMode ? "Work Session" : "Break Session";
}

function switchMode() {
  isWorkMode = !isWorkMode;
  currentTime = isWorkMode ? workDuration : breakDuration;
  updateDisplay();
}

function tick() {
  if (currentTime > 0) {
    currentTime--;
    updateDisplay();
  } else {
    clearInterval(timerId);
    timerId = null;

    if (isWorkMode) {
      sessionsCompleted++;
      sessionCount.textContent = `Sessions completed: ${sessionsCompleted}`;
    }

    switchMode();
    alert(isWorkMode ? "Break started!" : "Work session started!");
  }
}

startBtn.addEventListener("click", function () {
  if (timerId !== null) return;
  timerId = setInterval(tick, 1000);
});

pauseBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
});

resetBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
  isWorkMode = true;
  currentTime = workDuration;
  updateDisplay();
});

updateDisplay();