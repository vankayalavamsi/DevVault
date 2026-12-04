// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close navigation after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Movie Genre Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const movieCards = document.querySelectorAll(".movie-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;

    movieCards.forEach(card => {

      const category = card.dataset.category;

      if (selectedCategory === "all" || category === selectedCategory) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }

    });

  });

});

// Trailer Modal

const trailerBtn = document.getElementById("trailerBtn");
const trailerModal = document.getElementById("trailerModal");
const closeTrailer = document.getElementById("closeTrailer");
const trailerFrame = document.getElementById("trailerFrame");

// Demo trailer video

const trailerURL = "https://www.youtube.com/embed/aqz-KE-bpKQ?autoplay=1";

trailerBtn.addEventListener("click", () => {
  trailerModal.classList.add("show");
  trailerFrame.src = trailerURL;
});

function closeTrailerModal() {
  trailerModal.classList.remove("show");
  trailerFrame.src = "";
}

closeTrailer.addEventListener("click", closeTrailerModal);

// Movie Details

const detailsModal = document.getElementById("detailsModal");
const closeDetails = document.getElementById("closeDetails");
const detailCloseBtn = document.getElementById("detailCloseBtn");
const detailTitle = document.getElementById("detailTitle");
const detailDescription = document.getElementById("detailDescription");

const movieDetails = {
  "Skyline": {
    description:
      "Rating: 8.7/10. Genre: Action and Adventure. " +
      "A thrilling fictional adventure filled with exciting moments."
  },

  "Ocean Echo": {
    description:
      "Rating: 8.4/10. Genre: Drama and Romance. " +
      "A fictional emotional story about memories, love, and discovery."
  },

  "Night Run": {
    description:
      "Rating: 8.2/10. Genre: Thriller and Mystery. " +
      "A fictional mystery that keeps audiences guessing until the end."
  }
};

document.querySelectorAll(".movie-btn").forEach(button => {

  button.addEventListener("click", () => {

    const title = button.dataset.title;
    const details = movieDetails[title];

    detailTitle.textContent = title;
    detailDescription.textContent = details.description;

    detailsModal.classList.add("show");

  });

});

// Close Details Modal

function closeDetailsModal() {
  detailsModal.classList.remove("show");
}

closeDetails.addEventListener("click", closeDetailsModal);
detailCloseBtn.addEventListener("click", closeDetailsModal);

// Close modals when clicking outside

window.addEventListener("click", event => {

  if (event.target === trailerModal) {
    closeTrailerModal();
  }

  if (event.target === detailsModal) {
    closeDetailsModal();
  }

});

// Close modals with Escape key

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeTrailerModal();
    closeDetailsModal();
  }

});