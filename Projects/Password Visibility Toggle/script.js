const passwordInput = document.getElementById("passwordInput");
const toggleBtn = document.getElementById("toggleBtn");

toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggleBtn.textContent = "Hide";
        toggleBtn.setAttribute("aria-label", "Hide password");
    } else {
        passwordInput.type = "password";
        toggleBtn.textContent = "Show";
        toggleBtn.setAttribute("aria-label", "Show password");
    }
});