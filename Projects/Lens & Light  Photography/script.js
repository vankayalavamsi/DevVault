// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isOpen = navLinks.classList.contains("active");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Gallery Image Lightbox
const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function (img) {
  img.addEventListener("click", function () {
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

// Close lightbox
function hideLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

closeLightbox.addEventListener("click", hideLightbox);

// Close when clicking outside the image
lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    hideLightbox();
  }
});

// Close with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    hideLightbox();
  }
});

// Contact Form
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const details = document.getElementById("details").value.trim();

  if (!name || !email || !details) {
    formMessage.style.color = "#ff6b6b";
    formMessage.textContent = "Please fill in all fields.";
    return;
  }

  formMessage.style.color = "#7ee6a0";
  formMessage.textContent =
    `Thank you, ${name}! Your inquiry has been received.`;

  contactForm.reset();
});