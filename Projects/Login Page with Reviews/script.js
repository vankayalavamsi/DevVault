// Get HTML elements
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

const forgotPassword = document.getElementById("forgotPassword");
const googleBtn = document.getElementById("googleBtn");
const signupLink = document.getElementById("signupLink");

// Password visibility toggle
togglePassword.addEventListener("click", function() {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});

// Login form submission
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Clear previous messages
    message.textContent = "";
    message.className = "message";

    // Validate email
    if (!emailInput.checkValidity()) {
        showMessage("Please enter a valid email address.", "error");
        return;
    }

    // Validate password
    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    // Demo login success
    showMessage(
        "✅ Login successful! Welcome back to TaskFlow.",
        "success"
    );

});

// Display message
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

// Forgot password
forgotPassword.addEventListener("click", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    if (!email) {
        showMessage("Please enter your email address first.", "error");
        emailInput.focus();
        return;
    }

    showMessage(
        "Password reset is a demo feature. Connect a backend to send a reset link.",
        "error"
    );

});

// Google login button
googleBtn.addEventListener("click", function() {

    showMessage(
        "Google login is not connected yet. Authentication setup is required.",
        "error"
    );

});

// Sign up button
signupLink.addEventListener("click", function(event) {

    event.preventDefault();

    showMessage(
        "Registration page is not available in this demo.",
        "error"
    );

});