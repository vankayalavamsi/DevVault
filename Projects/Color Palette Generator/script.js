const palette = document.querySelector("#palette");
const generateBtn = document.querySelector("#generate");

// Generate random HEX color
function makeColor() {
  return "#" + Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")
    .toUpperCase();
}

// Generate color palette
function render() {
  palette.replaceChildren();

  for (let i = 0; i < 5; i++) {
    const color = makeColor();

    const card = document.createElement("div");
    card.className = "item";
    card.style.backgroundColor = color;

    const label = document.createElement("strong");
    label.textContent = color;

    const copy = document.createElement("button");
    copy.textContent = "Copy";

    // Copy color code
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(color);

        copy.textContent = "Copied!";
        
        setTimeout(() => {
          copy.textContent = "Copy";
        }, 1500);

      } catch {
        alert("Could not copy color code.");
      }
    });

    card.append(label, copy);
    palette.append(card);
  }
}

// Generate new palette on button click
generateBtn.addEventListener("click", render);

// Generate initial palette
render();