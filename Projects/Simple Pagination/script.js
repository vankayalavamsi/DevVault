const itemsContainer = document.getElementById("items");
const pagesContainer = document.getElementById("pages");

// Sample Data
const items = [
    "Learn HTML",
    "Learn CSS",
    "Learn JavaScript",
    "Practice DOM Manipulation",
    "Build a Calculator",
    "Build a To-Do List",
    "Learn Bootstrap",
    "Learn React",
    "Practice JavaScript Projects",
    "Build a Weather App",
    "Learn Git and GitHub",
    "Create a Portfolio",
    "Learn Responsive Design",
    "Practice Array Methods",
    "Learn API Integration",
    "Build a Quiz App",
    "Learn Node.js",
    "Practice Coding",
    "Build an Expense Tracker",
    "Create a Final Project"
];

// Items Per Page
const itemsPerPage = 5;

let currentPage = 1;

// Display Items
function displayItems() {

    itemsContainer.innerHTML = "";

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    const currentItems = items.slice(start, end);

    currentItems.forEach(item => {

        const div = document.createElement("div");

        div.className = "item";
        div.textContent = item;

        itemsContainer.appendChild(div);

    });

    displayPages();
}

// Display Pagination Buttons
function displayPages() {

    pagesContainer.innerHTML = "";

    const totalPages = Math.ceil(items.length / itemsPerPage);

    // Previous Button
    const previousBtn = document.createElement("button");

    previousBtn.textContent = "❮";
    previousBtn.disabled = currentPage === 1;

    previousBtn.addEventListener("click", function () {

        if (currentPage > 1) {
            currentPage--;
            displayItems();
        }

    });

    pagesContainer.appendChild(previousBtn);

    // Page Number Buttons
    for (let i = 1; i <= totalPages; i++) {

        const button = document.createElement("button");

        button.textContent = i;

        if (i === currentPage) {
            button.classList.add("active");
            button.setAttribute("aria-current", "page");
        }

        button.addEventListener("click", function () {

            currentPage = i;

            displayItems();

        });

        pagesContainer.appendChild(button);

    }

    // Next Button
    const nextBtn = document.createElement("button");

    nextBtn.textContent = "❯";
    nextBtn.disabled = currentPage === totalPages;

    nextBtn.addEventListener("click", function () {

        if (currentPage < totalPages) {
            currentPage++;
            displayItems();
        }

    });

    pagesContainer.appendChild(nextBtn);
}

// Initial Display
displayItems();