// Create booking popup
const bookingModal = document.createElement("div");

bookingModal.className = "booking-modal hidden";

bookingModal.innerHTML = `
  <div class="booking-content">
    <button class="close-modal" type="button">&times;</button>

    <h2>Book a Table</h2>

    <form id="bookingForm">
      <input
        type="text"
        id="customerName"
        placeholder="Your Name"
        required
      >

      <input
        type="tel"
        id="customerPhone"
        placeholder="Phone Number"
        required
      >

      <input
        type="date"
        id="bookingDate"
        required
      >

      <input
        type="time"
        id="bookingTime"
        required
      >

      <input
        type="number"
        id="guestCount"
        placeholder="Number of Guests"
        min="1"
        max="20"
        required
      >

      <button type="submit" class="btn">
        Confirm Booking
      </button>

      <p id="bookingMessage"></p>
    </form>
  </div>
`;

document.body.appendChild(bookingModal);

// Open booking popup
const bookButton = document.querySelector(".hero .btn");

bookButton.addEventListener("click", function() {
  bookingModal.classList.remove("hidden");
});

// Close popup
const closeButton = bookingModal.querySelector(".close-modal");

closeButton.addEventListener("click", function() {
  bookingModal.classList.add("hidden");
});

// Close when clicking outside
bookingModal.addEventListener("click", function(event) {
  if (event.target === bookingModal) {
    bookingModal.classList.add("hidden");
  }
});

// Set minimum booking date to today
const bookingDate = bookingModal.querySelector("#bookingDate");

bookingDate.min = new Date().toLocaleDateString("en-CA");

// Handle booking form
const bookingForm = bookingModal.querySelector("#bookingForm");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const guests = document.getElementById("guestCount").value;

  const message = document.getElementById("bookingMessage");

  if (!name || !phone || !date || !time || !guests) {
    message.textContent = "Please complete all fields.";
    message.style.color = "red";
    return;
  }

  message.textContent =
    `Thank you, ${name}! Your booking request has been received.`;

  message.style.color = "green";

  bookingForm.reset();

  setTimeout(function() {
    bookingModal.classList.add("hidden");
    message.textContent = "";
  }, 2500);
});

// Smooth navigation
document.querySelectorAll(".nav-links a").forEach(function(link) {
  link.addEventListener("click", function() {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});