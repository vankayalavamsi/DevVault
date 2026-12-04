const products = [
  { name: "Laptop", category: "electronics", price: "$999", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80" },
  { name: "Headphones", category: "electronics", price: "$199", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80" },
  { name: "T-Shirt", category: "clothing", price: "$29", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80" },
  { name: "Jeans", category: "clothing", price: "$59", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80" },
  { name: "Running Shoes", category: "shoes", price: "$89", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
  { name: "Sneakers", category: "shoes", price: "$75", image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?auto=format&fit=crop&w=600&q=80" }
];

const productList = document.getElementById("productList");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderProducts(filter = "all") {
  productList.innerHTML = "";

  const filteredProducts = filter === "all"
    ? products
    : products.filter(product => product.category === filter);

  filteredProducts.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p class="price">${product.price}</p>
    `;

    productList.appendChild(card);
  });
}

filterButtons.forEach(button => {
  button.addEventListener("click", function () {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    this.classList.add("active");
    renderProducts(this.dataset.filter);
  });
});

renderProducts();