// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// Booking Modal
const bookingModal = document.getElementById("bookingModal");
const closeModal = document.getElementById("closeModal");

const bookingButtons = [
  document.getElementById("heroBookBtn"),
  document.getElementById("contactBookBtn")
];

function openBookingModal() {
  bookingModal.classList.add("show");
  document.body.style.overflow = "hidden";
  document.getElementById("name").focus();
}

function hideBookingModal() {
  bookingModal.classList.remove("show");
  document.body.style.overflow = "";
}

bookingButtons.forEach(button => {
  button.addEventListener("click", openBookingModal);
});

closeModal.addEventListener("click", hideBookingModal);

// Close modal when clicking outside
bookingModal.addEventListener("click", event => {
  if (event.target === bookingModal) {
    hideBookingModal();
  }
});

// Close modal using Escape key
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && bookingModal.classList.contains("show")) {
    hideBookingModal();
  }
});


// Booking Form
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");
const toast = document.getElementById("toast");

let toastTimer;

bookingForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;

  if (!name || !email || !service) {
    formMessage.textContent = "Please complete all fields.";
    return;
  }

  formMessage.textContent = `Thank you, ${name}! Your enquiry has been received.`;

  bookingForm.reset();

  clearTimeout(toastTimer);
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);

  setTimeout(() => {
    hideBookingModal();
    formMessage.textContent = "";
  }, 1800);
});


// Testimonial Slider
const track = document.getElementById("testimonialTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("sliderDots");

const cards = [...track.children];

let currentSlide = 0;

function getVisibleCards() {
  if (window.innerWidth <= 700) return 1;
  if (window.innerWidth <= 900) return 2;
  return 3;
}

function getMaxSlide() {
  return Math.max(0, cards.length - getVisibleCards());
}

function createDots() {
  dotsContainer.innerHTML = "";

  const totalDots = getMaxSlide() + 1;

  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement("button");

    dot.setAttribute("aria-label", `Go to testimonial ${i + 1}`);

    dot.addEventListener("click", () => {
      currentSlide = i;
      updateSlider();
    });

    dotsContainer.appendChild(dot);
  }
}

function updateSlider() {
  const gap = 20;
  const cardWidth = cards[0].getBoundingClientRect().width;

  track.style.transform =
    `translateX(-${currentSlide * (cardWidth + gap)}px)`;

  [...dotsContainer.children].forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

nextBtn.addEventListener("click", () => {
  currentSlide =
    currentSlide >= getMaxSlide() ? 0 : currentSlide + 1;

  updateSlider();
});

prevBtn.addEventListener("click", () => {
  currentSlide =
    currentSlide <= 0 ? getMaxSlide() : currentSlide - 1;

  updateSlider();
});

// Recalculate slider when screen size changes
window.addEventListener("resize", () => {
  currentSlide = Math.min(currentSlide, getMaxSlide());
  createDots();
  updateSlider();
});

// Initialize slider
createDots();
updateSlider();