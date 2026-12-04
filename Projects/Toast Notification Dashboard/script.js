const toastContainer = document.getElementById("toastContainer");
const toastButtons = document.querySelectorAll(".toast-btn");

// Notification details
const toastMessages = {
  success: {
    title: "Success!",
    message: "Your action was completed successfully.",
    icon: "✓"
  },

  error: {
    title: "Something went wrong!",
    message: "There was an error processing your request.",
    icon: "✕"
  },

  warning: {
    title: "Warning!",
    message: "Please check your information before continuing.",
    icon: "!"
  },

  info: {
    title: "Information",
    message: "Here is an important update for you.",
    icon: "i"
  }
};

// Create notification
function showToast(type) {
  const data = toastMessages[type];

  if (!data) return;

  // Create toast element
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  // Create icon
  const icon = document.createElement("div");
  icon.className = "toast-icon";
  icon.textContent = data.icon;

  // Create text section
  const textSection = document.createElement("div");
  textSection.className = "toast-text";

  const title = document.createElement("h3");
  title.textContent = data.title;

  const message = document.createElement("p");
  message.textContent = data.message;

  textSection.append(title, message);

  // Create close button
  const closeBtn = document.createElement("button");
  closeBtn.className = "toast-close";
  closeBtn.textContent = "×";
  closeBtn.setAttribute("aria-label", "Close notification");

  // Create progress bar
  const progress = document.createElement("div");
  progress.className = "toast-progress";

  toast.append(icon, textSection, closeBtn, progress);

  // Add notification to page
  toastContainer.appendChild(toast);

  let isRemoved = false;

  // Remove notification
  function removeToast() {
    if (isRemoved) return;

    isRemoved = true;
    clearTimeout(timer);

    toast.classList.add("hide");

    toast.addEventListener("animationend", () => {
      toast.remove();
    }, { once: true });
  }

  // Close button event
  closeBtn.addEventListener("click", removeToast);

  // Automatically remove after 4 seconds
  const timer = setTimeout(removeToast, 4000);
}

// Button click events
toastButtons.forEach(button => {
  button.addEventListener("click", () => {
    const type = button.dataset.type;
    showToast(type);
  });
});