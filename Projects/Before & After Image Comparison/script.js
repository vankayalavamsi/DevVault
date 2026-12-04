const overlay = document.querySelector(".overlay");
const divider = document.querySelector(".divider");
const compareContainer = document.querySelector(".compare-container");

let isDragging = false;

// Set the initial slider position
function setInitialPosition() {
  updateComparison(50);
}

// Update the comparison slider
function updateComparison(value) {
  const percent = Math.min(Math.max(value, 0), 100);

  overlay.style.width = `${percent}%`;
  divider.style.left = `${percent}%`;
}

// Calculate slider position from pointer
function handlePointer(event) {
  const rect = compareContainer.getBoundingClientRect();

  const x = Math.min(
    Math.max(event.clientX - rect.left, 0),
    rect.width
  );

  const percent = (x / rect.width) * 100;

  updateComparison(percent);
}

// Start dragging
compareContainer.addEventListener("pointerdown", (event) => {
  isDragging = true;
  compareContainer.setPointerCapture(event.pointerId);
  handlePointer(event);
});

// Move slider
compareContainer.addEventListener("pointermove", (event) => {
  if (!isDragging) return;
  handlePointer(event);
});

// Stop dragging
compareContainer.addEventListener("pointerup", () => {
  isDragging = false;
});

compareContainer.addEventListener("pointercancel", () => {
  isDragging = false;
});

// Initialize
setInitialPosition();