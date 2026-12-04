// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// FAQ Accordion

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

  question.addEventListener("click", () => {

    const currentItem = question.parentElement;
    const isOpen = currentItem.classList.contains("active");

    // Close all FAQ items

    document.querySelectorAll(".faq-item").forEach(item => {
      item.classList.remove("active");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
      item.querySelector("span").textContent = "+";
    });

    // Open the selected item

    if (!isOpen) {
      currentItem.classList.add("active");
      question.setAttribute("aria-expanded", "true");
      question.querySelector("span").textContent = "−";
    }

  });

});

// Signup Form

const signupForm = document.getElementById("signupForm");
const emailInput = document.getElementById("emailInput");
const signupMessage = document.getElementById("signupMessage");

signupForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    signupMessage.textContent = "Please enter your email address.";
    return;
  }

  signupMessage.textContent =
    "🎉 Thank you! Your signup request has been received for " + email + ".";

  signupForm.reset();

});

// Close mobile menu when clicking outside

document.addEventListener("click", event => {

  const clickedInsideNavbar = event.target.closest(".navbar");

  if (!clickedInsideNavbar) {
    navLinks.classList.remove("active");
  }

});