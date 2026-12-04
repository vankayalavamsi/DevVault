const backToTop = document.getElementById("backToTop");

// Show or hide button while scrolling
window.addEventListener("scroll", function () {
  if (window.scrollY > 300) {
    backToTop.classList.remove("hidden");
  } else {
    backToTop.classList.add("hidden");
  }
});

// Scroll smoothly to the top
backToTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});