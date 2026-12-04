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

// Shopping Cart

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartMessage = document.getElementById("cartMessage");

const formatPrice = amount => {
  return "₹" + amount.toLocaleString("en-IN");
};

// Add products to cart

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {

    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({
        name: name,
        price: price,
        quantity: 1
      });
    }

    updateCart();

    cartMessage.textContent = name + " added to your cart!";
  });
});

// Update Cart

function updateCart() {

  cartItems.replaceChildren();

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-cart";
    emptyMessage.textContent = "Your cart is currently empty.";
    cartItems.appendChild(emptyMessage);
  }

  cart.forEach((item, index) => {

    total += item.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(item.price * item.quantity);

    details.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "−";
    decreaseBtn.setAttribute("aria-label", "Decrease quantity");
    decreaseBtn.addEventListener("click", () => {
      changeQuantity(index, -1);
    });

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";
    increaseBtn.setAttribute("aria-label", "Increase quantity");
    increaseBtn.addEventListener("click", () => {
      changeQuantity(index, 1);
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "remove-btn";
    removeBtn.addEventListener("click", () => {
      removeItem(index);
    });

    controls.append(
      decreaseBtn,
      quantity,
      increaseBtn,
      removeBtn
    );

    row.append(details, controls);
    cartItems.appendChild(row);
  });

  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(total);
}

// Change product quantity

function changeQuantity(index, amount) {

  cart[index].quantity += amount;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  updateCart();
}

// Remove product

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
  cartMessage.textContent = "Product removed from cart.";
}

// Open cart

document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cartSection").scrollIntoView({
    behavior: "smooth"
  });
});

// Checkout

document.getElementById("checkoutBtn").addEventListener("click", () => {

  if (cart.length === 0) {
    cartMessage.textContent = "Please add products before checkout.";
    return;
  }

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  cartMessage.textContent =
    "Your order total is " + formatPrice(total) +
    ". Thank you for shopping with ModeX!";

  cart = [];
  updateCart();
});