const videoCards = document.querySelectorAll(".video-card");

const videoModal = document.getElementById("videoModal");
const previewVideo = document.getElementById("previewVideo");
const closeVideo = document.getElementById("closeVideo");
const modalTitle = document.getElementById("modalTitle");

// Open video modal
function openVideo(videoUrl, title) {
  previewVideo.pause();

  previewVideo.src = videoUrl;
  modalTitle.textContent = title;

  videoModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  // Start playback
  previewVideo.play().catch(() => {
    // Browser may require the user to press Play.
  });

  closeVideo.focus();
}

// Close video modal
function closeModal() {
  previewVideo.pause();
  previewVideo.removeAttribute("src");
  previewVideo.load();

  videoModal.classList.add("hidden");
  document.body.style.overflow = "";

}

// Click video cards
videoCards.forEach(card => {
  card.addEventListener("click", () => {
    const videoUrl = card.dataset.video;
    const title = card.dataset.title;

    openVideo(videoUrl, title);
  });
});

// Close button
closeVideo.addEventListener("click", closeModal);

// Close when clicking outside the player
videoModal.addEventListener("click", event => {
  if (event.target === videoModal) {
    closeModal();
  }
});

// Close with Escape key
document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    !videoModal.classList.contains("hidden")
  ) {
    closeModal();
  }
});