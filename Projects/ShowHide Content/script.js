const toggleBtn = document.getElementById("toggleBtn");
const hiddenContent = document.getElementById("hiddenContent");

const buttonText = document.getElementById("buttonText");
const buttonIcon = document.getElementById("buttonIcon");
const statusText = document.getElementById("statusText");
const status = document.querySelector(".status");

let isVisible = false;

toggleBtn.addEventListener("click", function () {

  isVisible = !isVisible;

  if (isVisible) {

    // Show content
    hiddenContent.classList.remove("hidden");

    buttonText.textContent = "Hide Content";
    buttonIcon.textContent = "−";

    statusText.textContent = "Content is currently visible";

    toggleBtn.setAttribute("aria-expanded", "true");
    hiddenContent.setAttribute("aria-hidden", "false");

    status.classList.add("visible");

  } else {

    // Hide content
    hiddenContent.classList.add("hidden");

    buttonText.textContent = "Show Content";
    buttonIcon.textContent = "＋";

    statusText.textContent = "Content is currently hidden";

    toggleBtn.setAttribute("aria-expanded", "false");
    hiddenContent.setAttribute("aria-hidden", "true");

    status.classList.remove("visible");

  }

});