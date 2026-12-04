const stepPanels = document.querySelectorAll(".step-panel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const errorMessage = document.getElementById("errorMessage");
const reviewText = document.getElementById("reviewText");

let currentStep = 1;

function showStep(stepNumber) {
  stepPanels.forEach(panel => {
    panel.classList.toggle("active", Number(panel.dataset.step) === stepNumber);
  });

  prevBtn.classList.toggle("hidden", stepNumber === 1);
  if (stepNumber === 4) {
    nextBtn.textContent = "Submit";
  } else {
    nextBtn.textContent = "Next";
  }
}

function validateCurrentStep() {
  const currentPanel = document.querySelector(`.step-panel[data-step="${currentStep}"]`);
  const input = currentPanel.querySelector("input");

  if (!input || input.value.trim() === "") {
    errorMessage.textContent = "Please fill in this field.";
    return false;
  }

  errorMessage.textContent = "";
  return true;
}

function updateReview() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const city = document.getElementById("city").value.trim();

  reviewText.textContent = `Name: ${name}\nEmail: ${email}\nCity: ${city}`;
}

nextBtn.addEventListener("click", function () {
  if (!validateCurrentStep()) return;

  if (currentStep === 3) {
    updateReview();
  }

  if (currentStep === 4) {
    alert("Form submitted successfully!");
    return;
  }

  currentStep++;
  showStep(currentStep);
});

prevBtn.addEventListener("click", function () {
  if (currentStep > 1) {
    currentStep--;
    showStep(currentStep);
  }
});

showStep(currentStep);