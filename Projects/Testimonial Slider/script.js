const testimonials = [
  {
    name: "Alice Morris",
    role: "Product Designer",
    quote: "The app helped our team work faster and feel more organized every day.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Brian Cole",
    role: "Business Owner",
    quote: "It was simple to understand and very easy to use from day one.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Carmen Lee",
    role: "Marketing Lead",
    quote: "The interface feels clean, practical, and super helpful for our workflow.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=400&q=80"
  }
];

const personImage = document.getElementById("personImage");
const personName = document.getElementById("personName");
const personRole = document.getElementById("personRole");
const personQuote = document.getElementById("personQuote");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

function renderTestimonial() {
  const item = testimonials[currentIndex];
  personImage.src = item.image;
  personImage.alt = item.name;
  personName.textContent = item.name;
  personRole.textContent = item.role;
  personQuote.textContent = `"${item.quote}"`;
}

prevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % testimonials.length;
  renderTestimonial();
});

renderTestimonial();