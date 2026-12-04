const alertBox = document.getElementById("alertBox");
const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");
const closeAlert = document.getElementById("closeAlert");
const okBtn = document.getElementById("okBtn");

const alertButtons = document.querySelectorAll(".alert-btn");

// Show alert popup
function showAlert(type) {
  if (type === "success") {
    alertTitle.textContent = "Success!";
    alertMessage.textContent = "Your action was completed successfully.";
    alertTitle.style.color = "#16a34a";
  } 
  else if (type === "warning") {
    alertTitle.textContent = "Warning!";
    alertMessage.textContent = "Please check before continuing.";
    alertTitle.style.color = "#d97706";
  } 
  else if (type === "error") {
    alertTitle.textContent = "Error!";
    alertMessage.textContent = "Something went wrong. Please try again.";
    alertTitle.style.color = "#dc2626";
  }

  alertBox.classList.remove("hidden");
}

// Button click events
alertButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    if (button.classList.contains("success")) {
      showAlert("success");
    } 
    else if (button.classList.contains("warning")) {
      showAlert("warning");
    } 
    else if (button.classList.contains("error")) {
      showAlert("error");
    }
  });
});

// Close popup
function hideAlert() {
  alertBox.classList.add("hidden");
}

closeAlert.addEventListener("click", hideAlert);
okBtn.addEventListener("click", hideAlert);

// Close when clicking outside the alert
alertBox.addEventListener("click", function(event) {
  if (event.target === alertBox) {
    hideAlert();
  }
});

// Close with Escape key
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    hideAlert();
  }
});