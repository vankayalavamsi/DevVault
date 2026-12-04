const bookForm = document.getElementById("bookForm");
const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const statusInput = document.getElementById("statusInput");
const bookList = document.getElementById("bookList");

// Load saved books
let books = JSON.parse(localStorage.getItem("readingList") || "[]");

// Save books
function saveBooks() {
  localStorage.setItem("readingList", JSON.stringify(books));
}

// Display books
function renderBooks() {
  bookList.innerHTML = "";

  books.forEach((book, index) => {
    const item = document.createElement("li");

    const info = document.createElement("div");
    info.className = "book-info";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = "Author: " + book.author;

    const status = document.createElement("p");
    status.className = "status";
    status.textContent = book.status;

    info.appendChild(title);
    info.appendChild(author);
    info.appendChild(status);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.index = index;

    item.appendChild(info);
    item.appendChild(deleteBtn);

    bookList.appendChild(item);
  });
}

// Add a book
bookForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();
  const status = statusInput.value;

  if (!title || !author) {
    alert("Please enter the book title and author.");
    return;
  }

  books.push({
    title,
    author,
    status
  });

  saveBooks();
  renderBooks();

  bookForm.reset();
});

// Delete a book
bookList.addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    const index = Number(event.target.dataset.index);

    books.splice(index, 1);

    saveBooks();
    renderBooks();
  }
});

// Initial display
renderBooks();