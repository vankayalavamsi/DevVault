// Select Elements
const copyBtn = document.getElementById("copyBtn");
const textToCopy = document.getElementById("textToCopy");
const message = document.getElementById("message");

// Copy Button Click Event
copyBtn.addEventListener("click", async function () {

    const text = textToCopy.textContent;

    try {

        // Copy Text to Clipboard
        await navigator.clipboard.writeText(text);

        // Success Message
        message.textContent = "Text copied successfully! ✅";
        message.style.color = "#27ae60";

        // Change Button Text
        copyBtn.textContent = "Copied!";

        // Restore Button Text
        setTimeout(function () {
            copyBtn.textContent = "Copy";
        }, 2000);

    } catch (error) {

        // Error Message
        message.textContent = "Unable to copy text. Please try again.";
        message.style.color = "#e74c3c";

    }

});