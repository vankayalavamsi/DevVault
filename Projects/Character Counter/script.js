const textInput = document.getElementById("textInput");
const charCount = document.getElementById("charCount");
const wordCount = document.getElementById("wordCount");
const remainingCount = document.getElementById("remainingCount");

const maxCharacters = 200;

function updateStats() {
  const text = textInput.value;
  const characters = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const remaining = maxCharacters - characters;

  charCount.textContent = characters;
  wordCount.textContent = words;
  remainingCount.textContent = remaining;
}

textInput.addEventListener("input", updateStats);