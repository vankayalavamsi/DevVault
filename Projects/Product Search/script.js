const products = [
  { name: "Laptop", price: "$999", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80" },
  { name: "Headphones", price: "$199", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80" },
  { name: "Smart Watch", price: "$149", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
  { name: "Sunglasses", price: "$39", image: "https://images.unsplash.com/photo-1577803947579-9f6c7c8d0f16?auto=format&fit=crop&w=600&q=80" }
];

const searchInput = document.getElementById("searchInput");
const results = document.getElementById("results");

function renderProducts(searchText = "") {
  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );

  results.innerHTML = "";

  if (filtered.length === 0) {
    results.innerHTML = '<p class="no-results">No products found.</p>';
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.price}</p>
    `;

    results.appendChild(card);
  });
}

searchInput.addEventListener("input", function () {
  renderProducts(this.value);
});

renderProducts();