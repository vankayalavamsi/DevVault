const orderBtn = document.getElementById("orderBtn");
const orderButtons = document.querySelectorAll(".order-item");

// Create order popup
const modal = document.createElement("div");

modal.className = "order-modal hidden";

modal.innerHTML = `
  <div class="modal-content">

    <button class="close-btn" type="button">&times;</button>

    <h2>☕ Place Your Order</h2>

    <form id="orderForm">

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

      <select id="coffeeSelect" required>
        <option value="">Choose Your Coffee</option>
        <option value="Espresso">Espresso - ₹120</option>
        <option value="Cappuccino">Cappuccino - ₹180</option>
        <option value="Latte">Latte - ₹200</option>
        <option value="Cold Coffee">Cold Coffee - ₹150</option>
        <option value="Mocha">Mocha - ₹220</option>
        <option value="Filter Coffee">Filter Coffee - ₹60</option>
      </select>

      <input
        type="number"
        id="quantity"
        placeholder="Quantity"
        min="1"
        value="1"
        required
      >

      <p id="totalPrice">Total: ₹0</p>

      <button type="submit" class="btn">
        Confirm Order
      </button>

      <p id="orderMessage"></p>

    </form>

  </div>
`;

document.body.appendChild(modal);

const orderForm = document.getElementById("orderForm");
const coffeeSelect = document.getElementById("coffeeSelect");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const orderMessage = document.getElementById("orderMessage");

// Coffee prices
const prices = {
  "Espresso": 120,
  "Cappuccino": 180,
  "Latte": 200,
  "Cold Coffee": 150,
  "Mocha": 220,
  "Filter Coffee": 60
};

// Open popup
function openModal() {
  modal.classList.remove("hidden");
}

orderBtn.addEventListener("click", openModal);

// Menu order buttons
orderButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    openModal();

    coffeeSelect.value = button.dataset.name;
    quantity.value = 1;

    updateTotal();
  });
});

// Close popup
modal.querySelector(".close-btn").addEventListener("click", function() {
  modal.classList.add("hidden");
});

// Close outside popup
modal.addEventListener("click", function(event) {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

// Update total price
function updateTotal() {
  const selectedCoffee = coffeeSelect.value;
  const count = Number(quantity.value) || 0;

  const price = prices[selectedCoffee] || 0;
  const total = price * count;

  totalPrice.textContent =
    "Total: " + total.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR"
    });
}

coffeeSelect.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

// Submit order
orderForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const coffee = coffeeSelect.value;
  const count = Number(quantity.value);

  if (!name || !phone || !coffee || count < 1) {
    orderMessage.textContent = "Please enter valid order details.";
    orderMessage.style.color = "red";
    return;
  }

  const total = prices[coffee] * count;

  orderMessage.textContent =
    `Thank you ${name}! Your order total is ₹${total}.`;

  orderMessage.style.color = "green";

  setTimeout(function() {
    modal.classList.add("hidden");
    orderForm.reset();
    updateTotal();
    orderMessage.textContent = "";
  }, 2500);
});