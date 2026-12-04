const bookmarkForm = document.getElementById("bookmarkForm");
const siteName = document.getElementById("siteName");
const siteUrl = document.getElementById("siteUrl");
const bookmarkList = document.getElementById("bookmarkList");

let bookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]");

// Save bookmarks
function saveBookmarks() {
  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
}

// Display bookmarks
function renderBookmarks() {
  bookmarkList.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    const item = document.createElement("li");

    const link = document.createElement("a");
    link.href = bookmark.url;
    link.textContent = bookmark.name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.index = index;

    item.appendChild(link);
    item.appendChild(deleteBtn);

    bookmarkList.appendChild(item);
  });
}

// Add bookmark
bookmarkForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = siteName.value.trim();
  let url = siteUrl.value.trim();

  if (!name || !url) {
    alert("Please enter both website name and URL.");
    return;
  }

  // Add https if missing
  if (!/^https?:\/\//i.test(url)) {
    url = "https://" + url;
  }

  try {
    const parsedUrl = new URL(url);

    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
      throw new Error("Invalid URL");
    }

    bookmarks.push({
      name: name,
      url: parsedUrl.href
    });

    saveBookmarks();
    renderBookmarks();

    bookmarkForm.reset();

  } catch {
    alert("Please enter a valid website URL.");
  }
});

// Delete bookmark
bookmarkList.addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    const index = Number(event.target.dataset.index);

    bookmarks.splice(index, 1);

    saveBookmarks();
    renderBookmarks();
  }
});

// Initial display
renderBookmarks();