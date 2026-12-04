// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Enrollment Modal
const enrollModal = document.getElementById("enrollModal");
const closeModal = document.getElementById("closeModal");
const enrollForm = document.getElementById("enrollForm");
const selectedPlan = document.getElementById("selectedPlan");
const enrollMessage = document.getElementById("enrollMessage");

// Open enrollment popup
function openEnrollment(plan = "") {
  enrollModal.classList.add("active");
  enrollModal.setAttribute("aria-hidden", "false");

  selectedPlan.value = plan;
  enrollMessage.textContent = "";
}

// Close enrollment popup
function closeEnrollment() {
  enrollModal.classList.remove("active");
  enrollModal.setAttribute("aria-hidden", "true");
}

// Enroll Now button
document.querySelector(".hero .btn").addEventListener("click", function (event) {
  event.preventDefault();
  openEnrollment();
});

// Pricing plan buttons
document.querySelectorAll(".enroll-btn").forEach(function (button) {
  button.addEventListener("click", function () {
    openEnrollment(button.dataset.plan);
  });
});

// CTA button
document.getElementById("ctaBtn").addEventListener("click", function () {
  openEnrollment();
});

// Close button
closeModal.addEventListener("click", closeEnrollment);

// Close popup by clicking outside
enrollModal.addEventListener("click", function (event) {
  if (event.target === enrollModal) {
    closeEnrollment();
  }
});

// Close popup with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeEnrollment();
  }
});

// Enrollment Form
enrollForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("enrollName").value.trim();
  const email = document.getElementById("enrollEmail").value.trim();
  const plan = selectedPlan.value;

  if (!name || !email || !plan) {
    enrollMessage.textContent = "Please complete all fields.";
    return;
  }

  enrollMessage.textContent =
    `Thank you, ${name}! Your ${plan} enrollment request was successful.`;

  enrollForm.reset();
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const message = document.getElementById("studentMessage").value.trim();

  if (!name || !email || !message) {
    contactMessage.textContent = "Please fill in all fields.";
    return;
  }

  contactMessage.textContent =
    `Thank you, ${name}! Your message has been received.`;

  contactForm.reset();
});