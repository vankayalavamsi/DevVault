// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Booking Elements

const bookingForm = document.getElementById("bookingForm");
const carType = document.getElementById("carType");
const daysInput = document.getElementById("daysInput");
const customerName = document.getElementById("customerName");
const result = document.getElementById("result");
const confirmBtn = document.getElementById("confirmBtn");
const bookingMessage = document.getElementById("bookingMessage");

let estimatedCost = 0;
let bookingCalculated = false;

// Format Indian Rupees

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Calculate Rental Cost

bookingForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const dailyPrice = Number(carType.value);
  const days = Number(daysInput.value);

  bookingMessage.textContent = "";
  bookingCalculated = false;
  confirmBtn.disabled = true;

  if (!Number.isInteger(days) || days < 1 || days > 365) {
    result.textContent = "Please enter a valid number of days (1-365).";
    return;
  }

  estimatedCost = dailyPrice *  (carType.value === "45" ? 3750 / 45 : 7100 / 85) * days;

  result.textContent =
    "Estimated cost: " + formatPrice(estimatedCost);

  bookingCalculated = true;
  confirmBtn.disabled = false;
});

// Confirm Booking

confirmBtn.addEventListener("click", function() {

  const name = customerName.value.trim();

  if (!name) {
    bookingMessage.textContent = "Please enter your name first.";
    customerName.focus();
    return;
  }

  if (!bookingCalculated) {
    bookingMessage.textContent = "Please calculate the rental cost first.";
    return;
  }

  const selectedCar =
    carType.value === "45" ? "Compact Sedan" : "Luxury SUV";

  const days = Number(daysInput.value);

  bookingMessage.textContent =
    "Thank you, " + name + "! Your " + selectedCar +
    " booking request for " + days + " days has been recorded. " +
    "Estimated total: " + formatPrice(estimatedCost) + ".";

  confirmBtn.disabled = true;
});

// Invalidate old estimate when booking details change

[carType, daysInput].forEach(input => {
  input.addEventListener("change", () => {
    bookingCalculated = false;
    confirmBtn.disabled = true;
    result.textContent = "Please calculate your updated rental cost.";
    bookingMessage.textContent = "";
  });
});

customerName.addEventListener("input", () => {
  bookingMessage.textContent = "";
});

// Select a car from its card

document.querySelectorAll(".book-btn").forEach(button => {
  button.addEventListener("click", () => {
    carType.value = button.dataset.car;
    bookingCalculated = false;
    confirmBtn.disabled = true;
    result.textContent = "Please calculate your rental cost.";
    bookingMessage.textContent = "";
  });
});