const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let intervalId = null;

function updateDisplay() {
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  const ms = String(milliseconds).padStart(2, "0");
  display.textContent = `${m}:${s}:${ms}`;
}

function tick() {
  milliseconds++;

  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  updateDisplay();
}

startBtn.addEventListener("click", function () {
  if (intervalId !== null) return;

  intervalId = setInterval(tick, 10);
});

pauseBtn.addEventListener("click", function () {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener("click", function () {
  clearInterval(intervalId);
  intervalId = null;
  minutes = 0;
  seconds = 0;
  milliseconds = 0;
  updateDisplay();
});