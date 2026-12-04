const wishlistForm = document.getElementById("wishlistForm");
const itemName = document.getElementById("itemName");
const itemCategory = document.getElementById("itemCategory");

const wishlistList = document.getElementById("wishlistList");
const searchInput = document.getElementById("searchInput");

const filterCategory = document.getElementById("filterCategory");
const filterStatus = document.getElementById("filterStatus");

const totalCount = document.getElementById("totalCount");
const purchasedCount = document.getElementById("purchasedCount");
const pendingCount = document.getElementById("pendingCount");
const itemBadge = document.getElementById("itemBadge");

// Load wishlist from Local Storage
let wishlist = JSON.parse(localStorage.getItem("myWishlist")) || [];

// Category icons
const categoryIcons = {
  Electronics: "🎧",
  Fashion: "👕",
  Books: "📚",
  Travel: "✈️",
  Home: "🏡",
  Other: "🎁"
};

// Save wishlist
function saveWishlist() {
  localStorage.setItem("myWishlist", JSON.stringify(wishlist));
}

// Update statistics
function updateStats() {
  const total = wishlist.length;

  const purchased = wishlist.filter(
    item => item.purchased
  ).length;

  const pending = total - purchased;

  totalCount.textContent = total;
  purchasedCount.textContent = purchased;
  pendingCount.textContent = pending;

  itemBadge.textContent = `${total} ${total === 1 ? "Item" : "Items"}`;
}

// Render wishlist
function renderWishlist() {
  wishlistList.replaceChildren();

  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = filterCategory.value;
  const selectedStatus = filterStatus.value;

  const filteredItems = wishlist.filter(item => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" ||
      (selectedStatus === "Purchased" && item.purchased) ||
      (selectedStatus === "Pending" && !item.purchased);

    return matchesSearch && matchesCategory && matchesStatus;
  });

  updateStats();

  if (filteredItems.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";

    const icon = document.createElement("span");
    icon.textContent = wishlist.length === 0 ? "💝" : "🔍";

    const heading = document.createElement("h3");
    heading.textContent = wishlist.length === 0
      ? "Your wishlist is empty"
      : "No matching items found";

    const message = document.createElement("p");
    message.textContent = wishlist.length === 0
      ? "Add your first dream item above!"
      : "Try changing your search or filters.";

    emptyState.append(icon, heading, message);
    wishlistList.appendChild(emptyState);

    return;
  }

  filteredItems.forEach(item => {
    const li = document.createElement("li");

    li.className = "wishlist-item";

    if (item.purchased) {
      li.classList.add("is-purchased");
    }

    // Item icon
    const icon = document.createElement("div");
    icon.className = "item-icon";
    icon.textContent = categoryIcons[item.category] || "🎁";

    // Item details
    const details = document.createElement("div");
    details.className = "item-details";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const category = document.createElement("p");
    category.textContent = item.category;

    details.append(name, category);

    // Action section
    const actions = document.createElement("div");
    actions.className = "item-actions";

    const badge = document.createElement("span");
    badge.className = `status-badge ${
      item.purchased ? "purchased" : "pending"
    }`;

    badge.textContent = item.purchased ? "Purchased" : "Pending";

    // Mark purchased button
    const completeBtn = document.createElement("button");
    completeBtn.className = "action-btn complete-btn";
    completeBtn.textContent = item.purchased ? "↩" : "✓";
    completeBtn.title = item.purchased
      ? "Mark as pending"
      : "Mark as purchased";

    completeBtn.setAttribute(
      "aria-label",
      completeBtn.title
    );

    completeBtn.addEventListener("click", () => {
      togglePurchased(item.id);
    });

    // Delete button
    const removeBtn = document.createElement("button");
    removeBtn.className = "action-btn remove-btn";
    removeBtn.textContent = "🗑";
    removeBtn.title = "Delete item";
    removeBtn.setAttribute("aria-label", "Delete item");

    removeBtn.addEventListener("click", () => {
      removeItem(item.id);
    });

    actions.append(badge, completeBtn, removeBtn);

    li.append(icon, details, actions);

    wishlistList.appendChild(li);
  });
}

// Add new wishlist item
wishlistForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = itemName.value.trim();
  const category = itemCategory.value;

  if (!name || !category) {
    return;
  }

  const newItem = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    name: name,
    category: category,
    purchased: false
  };

  wishlist.unshift(newItem);

  saveWishlist();

  wishlistForm.reset();
  searchInput.value = "";
  filterCategory.value = "All";
  filterStatus.value = "All";

  renderWishlist();

  itemName.focus();
});

// Toggle purchased status
function togglePurchased(id) {
  wishlist = wishlist.map(item => {
    if (item.id === id) {
      return {
        ...item,
        purchased: !item.purchased
      };
    }

    return item;
  });

  saveWishlist();
  renderWishlist();
}

// Remove item
function removeItem(id) {
  const confirmed = confirm(
    "Are you sure you want to remove this item?"
  );

  if (!confirmed) return;

  wishlist = wishlist.filter(item => item.id !== id);

  saveWishlist();
  renderWishlist();
}

// Search and filter events
searchInput.addEventListener("input", renderWishlist);

filterCategory.addEventListener("change", renderWishlist);

filterStatus.addEventListener("change", renderWishlist);

// Initial render
renderWishlist();