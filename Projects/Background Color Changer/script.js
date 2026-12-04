const colorCode = document.getElementById("colorCode");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

function randomHexColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * letters.length)];
  }

  return color;
}

function updateColor() {
  const newColor = randomHexColor();
  document.body.style.backgroundColor = newColor;
  colorCode.textContent = newColor;
}

generateBtn.addEventListener("click", updateColor);

copyBtn.addEventListener("click", async function () {
  try {
    await navigator.clipboard.writeText(colorCode.textContent);
    alert("HEX color copied: " + colorCode.textContent);
  } catch (error) {
    alert("Copy failed. Please copy manually.");
  }
});