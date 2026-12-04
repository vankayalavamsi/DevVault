// Select Elements
const progressBar = document.getElementById("progressBar");
const percentText = document.getElementById("percentText");

const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

// Initial Progress
let progress = 0;

// Update Progress Bar
function updateProgress() {

    // Update Width
    progressBar.style.width = progress + "%";

    // Update Percentage
    percentText.textContent = progress + "%";

}

// Increase Progress
increaseBtn.addEventListener("click", function () {

    if (progress < 100) {
        progress += 10;
    }

    if (progress > 100) {
        progress = 100;
    }

    updateProgress();

});

// Decrease Progress
decreaseBtn.addEventListener("click", function () {

    if (progress > 0) {
        progress -= 10;
    }

    if (progress < 0) {
        progress = 0;
    }

    updateProgress();

});

// Reset Progress
resetBtn.addEventListener("click", function () {

    progress = 0;

    updateProgress();

});

// Initial Display
updateProgress();