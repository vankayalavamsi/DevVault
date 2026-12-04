const products = [
  { id: 1, name: "Laptop", price: 999, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80" },
  { id: 2, name: "Headphones", price: 199, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80" },
  { id: 3, name: "Watch", price: 149, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" }
];

const cart = [];

const productList = document.getElementById("productList");
const cartList = document.getElementById("cartList");
const totalPrice = document.getElementById("totalPrice");

function renderProducts() {
  productList.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button data-add="${product.id}">Add to Cart</button>
    </article>
  `).join("");

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", function () {
      const productId = Number(this.dataset.add);
      const found = cart.find(item => item.id === productId);

      if (found) {
        found.quantity++;
      } else {
        cart.push({ id: productId, quantity: 1 });
      }

      renderCart();
    });
  });
}

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<p>Your cart is empty.</p>";
    totalPrice.textContent = "Total: $0.00";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    const itemTotal = product.price * item.quantity;
    total += itemTotal;

    const row = document.createElement("div");
    row.className = "cart-item";

    row.innerHTML = `
      <h4>${product.name}</h4>
      <p>$${product.price} each</p>
      <div class="cart-controls">
        <button data-decrease="${product.id}">-</button>
        <span>${item.quantity}</span>
        <button data-increase="${product.id}">+</button>
        <button data-remove="${product.id}">Remove</button>
      </div>
    `;

    cartList.appendChild(row);
  });

  totalPrice.textContent = `Total: $${total.toFixed(2)}`;

  document.querySelectorAll("[data-increase]").forEach(button => {
    button.addEventListener("click", function () {
      const id = Number(this.dataset.increase);
      const item = cart.find(p => p.id === id);
      if (item) item.quantity++;
      renderCart();
    });
  });

  document.querySelectorAll("[data-decrease]").forEach(button => {
    button.addEventListener("click", function () {
      const id = Number(this.dataset.decrease);
      const item = cart.find(p => p.id === id);
      if (item && item.quantity > 1) item.quantity--;
      else {
        const index = cart.findIndex(p => p.id === id);
        cart.splice(index, 1);
      }
      renderCart();
    });
  });

  document.querySelectorAll("[data-remove]").forEach(button => {
    button.addEventListener("click", function () {
      const id = Number(this.dataset.remove);
      const index = cart.findIndex(p => p.id === id);
      cart.splice(index, 1);
      renderCart();
    });
  });
}

renderProducts();
renderCart();