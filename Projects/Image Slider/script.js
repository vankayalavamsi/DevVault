const images = document.querySelectorAll(".slides img");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => {
    img.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

prevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", function () {
    currentIndex = index;
    showImage(currentIndex);
  });
});

showImage(currentIndex);

setInterval(function () {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}, 3000);