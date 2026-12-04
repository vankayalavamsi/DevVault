// Furniture Products

const products = [
  {
    id: 1,
    name: "Modern Sofa",
    category: "sofa",
    price: 18500,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    description: "A comfortable modern sofa suitable for your living room."
  },
  {
    id: 2,
    name: "Wooden Chair",
    category: "chair",
    price: 4500,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600",
    description: "A stylish wooden chair with a comfortable design."
  },
  {
    id: 3,
    name: "Dining Table",
    category: "table",
    price: 12000,
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=600",
    description: "A beautiful dining table for family meals."
  },
  {
    id: 4,
    name: "King Size Bed",
    category: "bed",
    price: 28000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    description: "A spacious and comfortable king size bed."
  },
  {
    id: 5,
    name: "Luxury Sofa",
    category: "sofa",
    price: 24000,
    image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600",
    description: "A luxury sofa designed for a comfortable living space."
  },
  {
    id: 6,
    name: "Office Chair",
    category: "chair",
    price: 6500,
    image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600",
    description: "A practical chair for your home or office."
  },
  {
    id: 7,
    name: "Coffee Table",
    category: "table",
    price: 5500,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
    description: "A simple coffee table for your living room."
  },
  {
    id: 8,
    name: "Classic Bed",
    category: "bed",
    price: 22000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    description: "A classic wooden bed with a simple design."
  }
];

const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

let cart = 0;
let selectedProduct = null;

// Format price in Indian Rupees

function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN");
}

// Display Products

function displayProducts(productArray) {
  productList.innerHTML = "";

  if (productArray.length === 0) {
    productList.innerHTML = "<p>No products found.</p>";
    return;
  }

  productArray.forEach(product => {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">

      <div class="product-info">
        <h3>${product.name}</h3>

        <p>${product.category.toUpperCase()}</p>

        <div class="price">
          ${formatPrice(product.price)}
        </div>

        <div class="product-actions">
          <button class="details-btn" data-id="${product.id}">
            Details
          </button>

          <button class="add-btn" data-id="${product.id}">
            Add to Cart
          </button>
        </div>
      </div>
    `;

    productList.appendChild(card);
  });

  // Details buttons

  document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      showDetails(id);
    });
  });

  // Add to cart buttons

  document.querySelectorAll(".product-card .add-btn").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.id);
      addToCart(id);
    });
  });
}

// Filter Products

document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".category-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const category = button.dataset.category;

    if (category === "all") {
      displayProducts(products);
    } else {
      const filteredProducts = products.filter(product => {
        return product.category === category;
      });

      displayProducts(filteredProducts);
    }
  });
});

// Show Product Details

function showDetails(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  selectedProduct = product;

  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalImage").alt = product.name;

  document.getElementById("modalName").textContent = product.name;

  document.getElementById("modalDescription").textContent =
    product.description;

  document.getElementById("modalPrice").textContent =
    formatPrice(product.price);

  productModal.style.display = "flex";
}

// Close Modal

closeModal.addEventListener("click", () => {
  productModal.style.display = "none";
});

productModal.addEventListener("click", event => {
  if (event.target === productModal) {
    productModal.style.display = "none";
  }
});

// Add Product to Cart

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  cart++;

  cartCount.textContent = cart;

  alert(product.name + " added to cart!");
}

// Add to Cart from Details Popup

document.getElementById("modalAddCart").addEventListener("click", () => {
  if (selectedProduct) {
    addToCart(selectedProduct.id);
    productModal.style.display = "none";
  }
});

// Display All Products Initially

displayProducts(products);