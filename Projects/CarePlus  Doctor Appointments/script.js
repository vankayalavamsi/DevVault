// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Appointment Form Elements

const appointmentForm = document.getElementById("appointmentForm");
const patientName = document.getElementById("patientName");
const appointmentDate = document.getElementById("appointmentDate");
const specialtySelect = document.getElementById("specialtySelect");
const message = document.getElementById("message");

// Set minimum appointment date to today

const today = new Date();
const localDate = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

appointmentDate.min = localDate;

// Doctor Appointment Buttons

document.querySelectorAll(".doctor-btn").forEach(button => {
  button.addEventListener("click", () => {
    specialtySelect.value = button.dataset.specialty;
  });
});

// Appointment Form Submission

appointmentForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = patientName.value.trim();
  const email = document.getElementById("patientEmail").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const specialty = specialtySelect.value;
  const date = appointmentDate.value;
  const time = document.getElementById("appointmentTime").value;

  // Validate name

  if (name.length < 2) {
    message.textContent = "Please enter a valid name.";
    message.style.color = "#d93025";
    return;
  }

  // Validate email

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "#d93025";
    return;
  }

  // Validate phone

  if (!/^[0-9]{10}$/.test(phone)) {
    message.textContent = "Please enter a valid 10-digit phone number.";
    message.style.color = "#d93025";
    return;
  }

  // Validate date

  if (!date || date < localDate) {
    message.textContent = "Please select today or a future date.";
    message.style.color = "#d93025";
    return;
  }

  // Show confirmation

  message.style.color = "#16834b";

  message.textContent =
    "Thank you, " + name + "! Your appointment request for " +
    specialty + " on " + date + " at " + time +
    " has been submitted successfully.";

  appointmentForm.reset();

  // Keep the minimum date after resetting the form

  appointmentDate.min = localDate;
});