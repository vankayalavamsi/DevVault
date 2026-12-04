const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Toggle Mobile Navigation
hamburger.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    // Update accessibility label
    const isOpen = navLinks.classList.contains("active");

    hamburger.textContent = isOpen ? "✕" : "☰";

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});

// Close Menu When Clicking a Link
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        hamburger.textContent = "☰";

        hamburger.setAttribute("aria-label", "Open menu");

    });

});