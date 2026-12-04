// Mobile Navigation
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.onclick = () => {
    nav.classList.toggle("show");
    menu.textContent = nav.classList.contains("show") ? "✕" : "☰";
};

// Close Menu
document.querySelectorAll("#nav a").forEach(link => {
    link.onclick = () => {
        nav.classList.remove("show");
        menu.textContent = "☰";
    };
});

// Current Year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact Form
document.getElementById("contactForm").onsubmit = function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    document.getElementById("formMessage").textContent =
        "Opening your email application...";

    window.location.href =
        `mailto:yourmail@example.com?subject=${subject}&body=${body}`;
};