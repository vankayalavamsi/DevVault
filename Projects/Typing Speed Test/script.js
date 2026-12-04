const sampleText = document.getElementById("sampleText").textContent.trim();
const typingInput = document.getElementById("typingInput");
const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const restartBtn = document.getElementById("restartBtn");

let timeLeft = 60;
let timerId = null;
let hasStarted = false;

function updateStats() {
  const typedText = typingInput.value;
  const typedWords = typedText.trim().split(/\s+/).filter(Boolean).length;
  const correctChars = [...typedText].filter((char, index) => char === sampleText[index]).length;
  const mistakes = typedText.length - correctChars;

  mistakesEl.textContent = mistakes;

  if (typedWords > 0 && timeLeft > 0) {
    const wordsPerMinute = Math.round((typedWords / (60 - timeLeft + 1)) * 60);
    wpmEl.textContent = wordsPerMinute;
  } else {
    wpmEl.textContent = 0;
  }

  const accuracy = typedText.length ? Math.round((correctChars / typedText.length) * 100) : 100;
  accuracyEl.textContent = `${accuracy}%`;
}

function startTimer() {
  if (timerId) return;

  timerId = setInterval(function () {
    timeLeft--;

    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      typingInput.disabled = true;
    }
  }, 1000);
}

typingInput.addEventListener("input", function () {
  if (!hasStarted) {
    hasStarted = true;
    startTimer();
  }

  updateStats();
});

restartBtn.addEventListener("click", function () {
  clearInterval(timerId);
  timerId = null;
  timeLeft = 60;
  hasStarted = false;
  typingInput.disabled = false;
  typingInput.value = "";
  timeEl.textContent = 60;
  wpmEl.textContent = 0;
  accuracyEl.textContent = "100%";
  mistakesEl.textContent = 0;
});

updateStats();