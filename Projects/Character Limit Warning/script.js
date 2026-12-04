const textArea = document.getElementById("textArea");
const counter = document.getElementById("counter");
const warning = document.getElementById("warning");
const maxLength = 120;

function updateCounter() {
  const remaining = maxLength - textArea.value.length;
  counter.textContent = `${remaining} characters remaining`;

  if (remaining <= 20) {
    warning.textContent = "You are close to the limit.";
  } else {
    warning.textContent = "";
  }
}

textArea.addEventListener("input", function () {
  if (textArea.value.length > maxLength) {
    textArea.value = textArea.value.slice(0, maxLength);
  }
  updateCounter();
});

updateCounter();