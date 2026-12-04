// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  menuToggle.textContent =
    navLinks.classList.contains("active") ? "✕" : "☰";
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Shopping Cart
let cart = [];

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartMessage = document.getElementById("cartMessage");

const formatPrice = (price) => {
  return "₹" + price.toLocaleString("en-IN");
};

// Add Products to Cart
document.querySelectorAll(".add-to-cart").forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    cartMessage.textContent = name + " added to cart!";
    displayCart();
  });
});

// Display Cart
function displayCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is empty. Start shopping!</p>';
  }

  let total = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    total += item.price * item.quantity;
    count += item.quantity;

    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";

    const details = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(item.price * item.quantity);

    details.append(title, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const decrease = document.createElement("button");
    decrease.className = "quantity-btn";
    decrease.textContent = "-";
    decrease.addEventListener("click", () => changeQuantity(index, -1));

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increase = document.createElement("button");
    increase.className = "quantity-btn";
    increase.textContent = "+";
    increase.addEventListener("click", () => changeQuantity(index, 1));

    const remove = document.createElement("button");
    remove.className = "remove-btn";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => removeItem(index));

    controls.append(decrease, quantity, increase, remove);
    cartItem.append(details, controls);

    cartItems.appendChild(cartItem);
  });

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);
}

// Change Product Quantity
function changeQuantity(index, amount) {
  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  cartMessage.textContent = "";
  displayCart();
}

// Remove Product
function removeItem(index) {
  cart.splice(index, 1);
  cartMessage.textContent = "Product removed from cart.";
  displayCart();
}

// Checkout Button
document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    cartMessage.textContent = "Your cart is empty!";
    return;
  }

  cartMessage.textContent =
    "Thank you for shopping! Your order is ready for checkout.";

  cart = [];
  displayCart();
});