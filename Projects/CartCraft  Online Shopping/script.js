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

// Product Data

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 1999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 2499,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
  },
  {
    id: 3,
    name: "Travel Backpack",
    price: 1299,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
  },
  {
    id: 4,
    name: "Classic Sneakers",
    price: 1799,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
  },
  {
    id: 5,
    name: "Sunglasses",
    price: 999,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
  },
  {
    id: 6,
    name: "Casual T-Shirt",
    price: 799,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  }
];

// Cart Data

let cart = [];

// HTML Elements

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const subtotalElement = document.getElementById("subtotal");
const deliveryElement = document.getElementById("delivery");
const grandTotalElement = document.getElementById("grandTotal");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// Format Indian Rupees

function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// Display Products

function displayProducts() {

  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filteredProducts = products.filter(product => {

    const matchesSearch = product.name.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  productList.replaceChildren();

  if (filteredProducts.length === 0) {
    const message = document.createElement("p");
    message.className = "no-products";
    message.textContent = "No products found.";
    productList.appendChild(message);
    return;
  }

  filteredProducts.forEach(product => {

    const card = document.createElement("div");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.className = "add-btn";
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    info.append(category, name, price, button);
    card.append(image, info);

    productList.appendChild(card);

  });
}

// Add Product to Cart

function addToCart(productId) {

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  updateCart();
}

// Update Cart

function updateCart() {

  cartItems.replaceChildren();

  let subtotal = 0;
  let totalQuantity = 0;

  if (cart.length === 0) {

    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-cart";
    emptyMessage.textContent = "Your cart is empty.";

    cartItems.appendChild(emptyMessage);
  }

  cart.forEach(item => {

    const product = products.find(product => product.id === item.id);

    if (!product) return;

    const itemTotal = product.price * item.quantity;

    subtotal += itemTotal;
    totalQuantity += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const details = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(itemTotal);

    details.append(name, price);

    const controls = document.createElement("div");
    controls.className = "cart-controls";

    const decreaseBtn = document.createElement("button");
    decreaseBtn.textContent = "−";
    decreaseBtn.setAttribute("aria-label", "Decrease quantity");
    decreaseBtn.addEventListener("click", () => {
      changeQuantity(product.id, -1);
    });

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increaseBtn = document.createElement("button");
    increaseBtn.textContent = "+";
    increaseBtn.setAttribute("aria-label", "Increase quantity");
    increaseBtn.addEventListener("click", () => {
      changeQuantity(product.id, 1);
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "×";
    removeBtn.className = "remove-btn";
    removeBtn.setAttribute("aria-label", "Remove product");
    removeBtn.addEventListener("click", () => {
      removeFromCart(product.id);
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

  const delivery = subtotal > 0 ? (subtotal >= 2000 ? 0 : 99) : 0;
  const grandTotal = subtotal + delivery;

  cartCount.textContent = totalQuantity;
  subtotalElement.textContent = formatPrice(subtotal);
  deliveryElement.textContent = delivery === 0 && subtotal > 0
    ? "FREE"
    : formatPrice(delivery);
  grandTotalElement.textContent = formatPrice(grandTotal);
}

// Change Quantity

function changeQuantity(productId, amount) {

  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }

  updateCart();
}

// Remove Product

function removeFromCart(productId) {

  cart = cart.filter(item => item.id !== productId);

  updateCart();
}

// Search Products

searchInput.addEventListener("input", displayProducts);

// Filter Products

categoryFilter.addEventListener("change", displayProducts);

// Checkout Form

const checkoutForm = document.getElementById("checkoutForm");
const checkoutMessage = document.getElementById("checkoutMessage");

checkoutForm.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();

  if (cart.length === 0) {
    checkoutMessage.textContent = "Please add products to your cart first.";
    checkoutMessage.style.color = "#d93025";
    return;
  }

  if (name.length < 2) {
    checkoutMessage.textContent = "Please enter a valid name.";
    checkoutMessage.style.color = "#d93025";
    return;
  }

  const subtotal = cart.reduce((sum, item) => {
    const product = products.find(product => product.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  const delivery = subtotal >= 2000 ? 0 : 99;
  const total = subtotal + delivery;

  checkoutMessage.style.color = "#25834a";

  checkoutMessage.textContent =
    "Thank you, " + name + "! Your order request has been received. " +
    "Total: " + formatPrice(total) +
    ". A confirmation would be sent to " + email + ".";

  cart = [];

  updateCart();
  checkoutForm.reset();
});

// Initial Display

displayProducts();
updateCart();