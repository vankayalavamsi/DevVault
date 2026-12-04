const passwordInput = document.getElementById("passwordInput");
const strengthText = document.getElementById("strengthText");

const lengthRule = document.getElementById("lengthRule");
const upperRule = document.getElementById("upperRule");
const lowerRule = document.getElementById("lowerRule");
const numberRule = document.getElementById("numberRule");
const symbolRule = document.getElementById("symbolRule");

function updateStrength() {
  const value = passwordInput.value;
  const checks = [
    value.length >= 8,
    /[A-Z]/.test(value),
    /[a-z]/.test(value),
    /[0-9]/.test(value),
    /[^A-Za-z0-9]/.test(value)
  ];

  const labels = [lengthRule, upperRule, lowerRule, numberRule, symbolRule];
  labels.forEach((item, index) => {
    item.classList.toggle("valid", checks[index]);
  });

  let score = checks.filter(Boolean).length;

  if (value.length === 0) {
    strengthText.textContent = "Weak";
    strengthText.parentElement.style.background = "#fee2e2";
    strengthText.parentElement.style.color = "#991b1b";
  } else if (score <= 2) {
    strengthText.textContent = "Weak";
    strengthText.parentElement.style.background = "#fee2e2";
    strengthText.parentElement.style.color = "#991b1b";
  } else if (score <= 4) {
    strengthText.textContent = "Medium";
    strengthText.parentElement.style.background = "#fef3c7";
    strengthText.parentElement.style.color = "#92400e";
  } else {
    strengthText.textContent = "Strong";
    strengthText.parentElement.style.background = "#dcfce7";
    strengthText.parentElement.style.color = "#166534";
  }
}

passwordInput.addEventListener("input", updateStrength);