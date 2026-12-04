const imageInput = document.getElementById("imageInput");
const previewImage = document.getElementById("previewImage");
const removeImage = document.getElementById("removeImage");
const message = document.getElementById("message");

imageInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    message.textContent = "Please select a valid image file.";
    return;
  }

  const reader = new FileReader();
  reader.onload = function (event) {
    previewImage.src = event.target.result;
    previewImage.style.display = "block";
    message.textContent = "Image preview ready.";
  };

  reader.readAsDataURL(file);
});

removeImage.addEventListener("click", function () {
  imageInput.value = "";
  previewImage.src = "";
  previewImage.style.display = "none";
  message.textContent = "Image removed.";
});