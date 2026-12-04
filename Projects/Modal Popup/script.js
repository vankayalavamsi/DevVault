const openModal = document.getElementById("openModal");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const okBtn = document.querySelector(".ok-btn");

function closeModalDialog() {
  modal.classList.add("hidden");
}

openModal.addEventListener("click", function () {
  modal.classList.remove("hidden");
});

closeModal.addEventListener("click", closeModalDialog);
okBtn.addEventListener("click", closeModalDialog);

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    closeModalDialog();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModalDialog();
  }
});