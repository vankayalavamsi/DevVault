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

// Order Form Elements

const orderForm = document.getElementById("orderForm");
const customerName = document.getElementById("customerName");
const favoriteItem = document.getElementById("favoriteItem");
const quantityInput = document.getElementById("quantity");
const orderTotal = document.getElementById("orderTotal");
const message = document.getElementById("message");

// Format Indian Rupees

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Get Selected Product Price

function getSelectedPrice() {
  const selectedOption = favoriteItem.options[favoriteItem.selectedIndex];

  return Number(selectedOption.dataset.price || 0);
}

// Calculate Order Total

function calculateTotal() {

  const price = getSelectedPrice();
  const quantity = Number(quantityInput.value);

  if (!price || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
    orderTotal.textContent = "₹0";
    return;
  }

  const total = price * quantity;

  orderTotal.textContent = formatPrice(total);
}

// Update total when product or quantity changes

favoriteItem.addEventListener("change", calculateTotal);
quantityInput.addEventListener("input", calculateTotal);

// Add to Order buttons

document.querySelectorAll(".add-btn").forEach(button => {

  button.addEventListener("click", () => {

    const productName = button.dataset.name;

    favoriteItem.value = productName;

    calculateTotal();

    document.getElementById("order").scrollIntoView({
      behavior: "smooth"
    });

    message.textContent = productName + " selected! Enter your details to order.";
    message.style.color = "#25834a";
  });

});

// Place Order

orderForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = customerName.value.trim();
  const item = favoriteItem.value;
  const quantity = Number(quantityInput.value);
  const price = getSelectedPrice();

  if (name.length < 2) {
    message.textContent = "Please enter a valid name.";
    message.style.color = "#d93025";
    return;
  }

  if (!item || price === 0) {
    message.textContent = "Please select a bakery item.";
    message.style.color = "#d93025";
    return;
  }

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
    message.textContent = "Please enter a quantity between 1 and 50.";
    message.style.color = "#d93025";
    return;
  }

  const total = price * quantity;

  message.style.color = "#25834a";

  message.textContent =
    "Thank you, " + name + "! Your order for " +
    quantity + " " + item + "(s) has been placed. Total: " +
    formatPrice(total) + ".";

  orderForm.reset();
  calculateTotal();

});