const toastContainer = document.querySelector("#toastContainer");

const messages = {
  success: {
    icon: "✓",
    title: "Success!",
    message: "Your action was completed successfully."
  },

  error: {
    icon: "✕",
    title: "Error!",
    message: "Something went wrong. Please try again."
  },

  warning: {
    icon: "⚠",
    title: "Warning!",
    message: "Please check your information before continuing."
  },

  info: {
    icon: "ℹ",
    title: "Information",
    message: "Here is an important update for you."
  }
};

// Create toast notification
function showToast(type) {
  const data = messages[type];

  if (!data) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}-toast`;

  const icon = document.createElement("div");
  icon.className = "toast-icon";
  icon.textContent = data.icon;

  const messageBox = document.createElement("div");
  messageBox.className = "toast-message";

  const title = document.createElement("h3");
  title.textContent = data.title;

  const message = document.createElement("p");
  message.textContent = data.message;

  messageBox.append(title, message);

  const closeBtn = document.createElement("button");
  closeBtn.className = "close-btn";
  closeBtn.textContent = "×";
  closeBtn.setAttribute("aria-label", "Close notification");

  const progress = document.createElement("div");
  progress.className = "toast-progress";

  toast.append(icon, messageBox, closeBtn, progress);
  toastContainer.append(toast);

  let timer;

  // Remove toast with animation
  function removeToast() {
    if (toast.classList.contains("hide")) return;

    clearTimeout(timer);
    toast.classList.add("hide");

    toast.addEventListener("animationend", () => {
      toast.remove();
    }, { once: true });
  }

  // Automatically hide after 4 seconds
  timer = setTimeout(removeToast, 4000);

  // Close notification manually
  closeBtn.addEventListener("click", removeToast);
}

// Add click events to buttons
document.querySelectorAll(".toast-btn").forEach(button => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;
    showToast(type);
  });
});