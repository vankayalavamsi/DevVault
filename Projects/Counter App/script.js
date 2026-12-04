const counterValue = document.getElementById("counterValue");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

function updateCounter() {
  counterValue.textContent = count;
}

increaseBtn.addEventListener("click", function () {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", function () {
  if (count > 0) {
    count--;
  }
  updateCounter();
});

resetBtn.addEventListener("click", function () {
  count = 0;
  updateCounter();
});