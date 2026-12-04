// HTML Elements
const settingsForm = document.getElementById("settingsForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const locationInput = document.getElementById("location");
const phone = document.getElementById("phone");

const avatar = document.getElementById("avatar");
const profileName = document.getElementById("profileName");

const photoUpload = document.getElementById("photoUpload");
const removePhoto = document.getElementById("removePhoto");

const message = document.getElementById("message");

// Notification checkboxes
const emailNotifications = document.getElementById("emailNotifications");
const productNotifications = document.getElementById("productNotifications");
const securityNotifications = document.getElementById("securityNotifications");

// Update avatar initials
function updateAvatar() {
    const name = fullName.value.trim();

    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    if (!avatar.style.backgroundImage) {
        avatar.textContent = initials || "A";
    }

    profileName.textContent = name || "Your Name";
}

fullName.addEventListener("input", updateAvatar);

// Profile picture upload
let uploadedPhoto = null;

photoUpload.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showMessage("Please select a valid image.", "error");
        this.value = "";
        return;
    }

    if (file.size > 2 * 1024 * 1024) {
        showMessage("Image size must be less than 2 MB.", "error");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        uploadedPhoto = event.target.result;

        avatar.style.backgroundImage =
            `url("${uploadedPhoto}")`;

        avatar.textContent = "";
        showMessage("Profile photo selected successfully.", "success");
    };

    reader.readAsDataURL(file);

});

// Remove profile picture
removePhoto.addEventListener("click", function() {

    uploadedPhoto = null;

    avatar.style.backgroundImage = "";

    photoUpload.value = "";

    updateAvatar();

    showMessage("Profile photo removed.", "success");

});

// Display message
function showMessage(text, type) {

    message.textContent = text;
    message.className = `message ${type}`;

}

// Save profile settings
settingsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!settingsForm.checkValidity()) {
        settingsForm.reportValidity();
        return;
    }

    const profileData = {
        name: fullName.value.trim(),
        email: email.value.trim(),
        location: locationInput.value.trim(),
        phone: phone.value.trim(),

        notifications: {
            email: emailNotifications.checked,
            products: productNotifications.checked,
            security: securityNotifications.checked
        },

        photo: uploadedPhoto
    };

    try {
        localStorage.setItem(
            "userProfile",
            JSON.stringify(profileData)
        );

        showMessage(
            "✅ Profile settings saved successfully!",
            "success"
        );

        updateAvatar();

    } catch (error) {
        showMessage(
            "Unable to save settings. Your browser storage may be full.",
            "error"
        );
    }

});

// Load saved profile settings
function loadProfile() {

    try {
        const savedData = localStorage.getItem("userProfile");

        if (!savedData) return;

        const data = JSON.parse(savedData);

        fullName.value = data.name || "";
        email.value = data.email || "";
        locationInput.value = data.location || "";
        phone.value = data.phone || "";

        if (data.notifications) {
            emailNotifications.checked = data.notifications.email;
            productNotifications.checked = data.notifications.products;
            securityNotifications.checked = data.notifications.security;
        }

        if (data.photo) {
            uploadedPhoto = data.photo;

            avatar.style.backgroundImage =
                `url("${data.photo}")`;

            avatar.textContent = "";
        }

        updateAvatar();

    } catch (error) {
        showMessage("Could not load saved profile settings.", "error");
    }

}

// Reset form to the last saved values
settingsForm.addEventListener("reset", function() {

    setTimeout(() => {

        photoUpload.value = "";

        const savedData = localStorage.getItem("userProfile");

        if (savedData) {
            loadProfile();
        } else {
            uploadedPhoto = null;
            avatar.style.backgroundImage = "";
            updateAvatar();
        }

        showMessage("Form reset.", "success");

    }, 0);

});

// Initialize
loadProfile();