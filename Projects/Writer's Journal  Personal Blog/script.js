// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  menuToggle.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Blog Category Filter
const categoryButtons = document.querySelectorAll(".category-btn");
const blogCards = document.querySelectorAll(".card");

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {

    categoryButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const selectedCategory = button.dataset.category;

    blogCards.forEach(function (card) {
      if (
        selectedCategory === "all" ||
        card.dataset.category === selectedCategory
      ) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Article Popup
const articleModal = document.getElementById("articleModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

// Open article popup
document.querySelectorAll(".read-more").forEach(function (button) {
  button.addEventListener("click", function () {
    modalTitle.textContent = button.dataset.title;
    modalText.textContent = button.dataset.text;

    articleModal.classList.add("active");
    articleModal.setAttribute("aria-hidden", "false");
  });
});

// Featured article
document.getElementById("featuredBtn").addEventListener("click", function () {
  modalTitle.textContent = "How to Build a Consistent Learning Habit";

  modalText.textContent =
    "Building a consistent learning habit starts with small, realistic goals. Choose a specific time every day to learn something new. Start with just 15 to 20 minutes. Remove distractions, practice what you learn, and track your progress. Do not worry about perfection. Focus on showing up every day. Over time, small learning sessions can lead to meaningful improvement.";

  articleModal.classList.add("active");
  articleModal.setAttribute("aria-hidden", "false");
});

// Close popup
function hideModal() {
  articleModal.classList.remove("active");
  articleModal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", hideModal);

// Close popup when clicking outside
articleModal.addEventListener("click", function (event) {
  if (event.target === articleModal) {
    hideModal();
  }
});

// Close popup using Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    hideModal();
  }
});

// Newsletter Subscription
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("newsletterEmail").value.trim();

  if (email === "") {
    newsletterMessage.textContent = "Please enter your email.";
    return;
  }

  newsletterMessage.textContent =
    "Thank you for subscribing to Writer's Journal!";

  newsletterForm.reset();
});