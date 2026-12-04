const goalValue = document.getElementById("goalValue");
const consumedValue = document.getElementById("consumedValue");
const remainingValue = document.getElementById("remainingValue");

const addGlassBtn = document.getElementById("addGlassBtn");
const resetBtn = document.getElementById("resetBtn");
const progressFill = document.getElementById("progressFill");

const dailyGoal = 2000;
const glassAmount = 250;

let consumed = Number(localStorage.getItem("waterConsumed")) || 0;

// Update tracker
function updateTracker() {
  const remaining = Math.max(0, dailyGoal - consumed);

  const progress = Math.min(
    (consumed / dailyGoal) * 100,
    100
  );

  goalValue.textContent = (dailyGoal / 1000).toFixed(1) + "L";

  consumedValue.textContent =
    (consumed / 1000).toFixed(2) + "L";

  remainingValue.textContent =
    (remaining / 1000).toFixed(2) + "L";

  progressFill.style.width = progress + "%";

  localStorage.setItem("waterConsumed", consumed);
}

// Add one glass
addGlassBtn.addEventListener("click", function() {
  consumed += glassAmount;
  updateTracker();
});

// Reset tracker
resetBtn.addEventListener("click", function() {
  consumed = 0;
  updateTracker();
});

// Initial display
updateTracker();