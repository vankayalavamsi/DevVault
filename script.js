// Get HTML Elements
const projectsGrid = document.getElementById("projectsGrid");
const searchInput = document.getElementById("searchInput");
const themeToggle = document.getElementById("themeToggle");
const totalProjects = document.getElementById("totalProjects");
const showingProjects = document.getElementById("showingProjects");
const noResults = document.getElementById("noResults");
const errorMessage = document.getElementById("errorMessage");
const scrollToTop = document.getElementById("scrollToTop");
const filterButtons = document.querySelectorAll(".filter-btn");

// Project Data
let projects = [];

// Current Filter
let currentFilter = "all";

// Load Projects
async function loadProjects() {
    try {
        const response = await fetch("projects.json");

        if (!response.ok) {
            throw new Error("Could not load projects");
        }

        projects = await response.json();

        totalProjects.textContent = projects.length;

        renderProjects();

    } catch (error) {
        console.error(error);
        errorMessage.hidden = false;
    }
}

// Display Projects
function renderProjects() {

    const searchText = searchInput.value.toLowerCase();

    const filteredProjects = projects.filter(project => {

        const matchesFilter =
            currentFilter === "all" ||
            project.category.toLowerCase() === currentFilter;

        const matchesSearch =
            project.name.toLowerCase().includes(searchText);

        return matchesFilter && matchesSearch;

    });

    // Update Count
    showingProjects.textContent = filteredProjects.length;

    // Clear Old Cards
    projectsGrid.innerHTML = "";

    // Show No Results Message
    noResults.hidden = filteredProjects.length !== 0;

    // Create Project Cards
    filteredProjects.forEach(project => {

        const card = document.createElement("div");
        card.className = "card";

        const icon = document.createElement("div");
        icon.className = "card-icon";
        icon.textContent = project.icon || "📁";

        const title = document.createElement("h2");
        title.textContent = project.name;

        const category = document.createElement("p");
        category.className = "card-category";
        category.textContent = project.category || "Tool";

        const description = document.createElement("p");
        description.className = "card-description";
        description.textContent = "Click below to open this project.";

        const info = document.createElement("div");
        info.className = "card-info";

        const date = new Date(project.createdAt);

        const dateText = document.createElement("span");
        dateText.textContent = isNaN(date.getTime())
            ? "Date unavailable"
            : date.toLocaleDateString();

        const status = document.createElement("span");
        status.textContent = project.hasProject ? "Ready" : "Pending";

        info.append(dateText, status);

        const button = document.createElement("button");
        button.textContent = project.hasProject
            ? "Open Project"
            : "Not Available";

        button.disabled = !project.hasProject;

        button.addEventListener("click", () => {
            window.open(project.path, "_blank", "noopener");
        });

        card.append(
            icon,
            title,
            category,
            description,
            info,
            button
        );

        projectsGrid.appendChild(card);

    });
}

// Search Projects
searchInput.addEventListener("input", renderProjects);

// Filter Projects
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderProjects();

    });

});

// Theme Settings
function setTheme() {

    const isDark = localStorage.getItem("theme") === "dark";

    document.body.classList.toggle("dark", isDark);

    themeToggle.textContent = isDark ? "☀️" : "🌙";

}

// Change Theme
themeToggle.addEventListener("click", () => {

    const isDark = document.body.classList.toggle("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

});

// Scroll to Top
window.addEventListener("scroll", () => {

    scrollToTop.hidden = window.scrollY < 300;

});

scrollToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Start Website
setTheme();
loadProjects();