const cards = [
  { question: "What is HTML?", answer: "HTML structures a web page." },
  { question: "What is CSS?", answer: "CSS styles the page." },
  { question: "What is JS?", answer: "JavaScript adds interactivity." }
];

const cardText = document.getElementById("cardText");
const flipBtn = document.getElementById("flipBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const knownBtn = document.getElementById("knownBtn");
const knownCount = document.getElementById("knownCount");

let currentIndex = 0;
let showingAnswer = false;
let known = 0;

function renderCard() {
  const card = cards[currentIndex];
  cardText.textContent = showingAnswer ? card.answer : card.question;
}

flipBtn.addEventListener("click", function () {
  showingAnswer = !showingAnswer;
  renderCard();
});

prevBtn.addEventListener("click", function () {
  currentIndex = (currentIndex - 1 + cards.length) % cards.length;
  showingAnswer = false;
  renderCard();
});

nextBtn.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % cards.length;
  showingAnswer = false;
  renderCard();
});

knownBtn.addEventListener("click", function () {
  known++;
  knownCount.textContent = `Known cards: ${known}`;
});

renderCard();