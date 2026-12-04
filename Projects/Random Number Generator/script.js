const minInput = document.getElementById("minInput");
const maxInput = document.getElementById("maxInput");
const generateBtn = document.getElementById("generateBtn");
const result = document.getElementById("result");

generateBtn.addEventListener("click", function () {
  const min = Number(minInput.value);
  const max = Number(maxInput.value);

  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    result.textContent = "Please enter valid numbers.";
    return;
  }

  if (min >= max) {
    result.textContent = "Minimum must be smaller than maximum.";
    return;
  }

  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  result.textContent = `Random number: ${randomNumber}`;
});