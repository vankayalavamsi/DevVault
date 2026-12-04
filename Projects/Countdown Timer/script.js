const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");
const message = document.getElementById("message");

let totalSeconds = 60;
let timerId = null;

function updateDisplay() {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  display.textContent = `${minutes}:${seconds}`;
}

function setTimerFromInputs() {
  const minutes = Number(minutesInput.value) || 0;
  const seconds = Number(secondsInput.value) || 0;
  totalSeconds = minutes * 60 + seconds;
  updateDisplay();
}

function countdown() {
  if (totalSeconds <= 0) {
    clearInterval(timerId);
    timerId = null;
    message.textContent = "Time is up!";
    return;
  }

  totalSeconds--;
  updateDisplay();

  if (totalSeconds === 0) {
    clearInterval(timerId);
    timerId = null;
    message.textContent = "Time is up!";
  }
}

startBtn.addEventListener("click", function () {
  if (timerId !== null) return;

  setTimerFromInputs();
  timerId = setInterval(countdown, 1000);
});

pauseBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
});

resumeBtn.addEventListener("click", function () {
  if (timerId !== null) return;
  timerId = setInterval(countdown, 1000);
});

resetBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
  message.textContent = "";
  setTimerFromInputs();
});

setTimerFromInputs();