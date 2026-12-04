const quotes = [
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { text: "Learn from yesterday, live for today, hope for tomorrow.", author: "Albert Einstein" },
  { text: "Your limitation—it is only your imagination.", author: "Anonymous" },
  { text: "Do not wait for opportunity. Create it.", author: "George Bernard Shaw" }
];

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const nextQuoteBtn = document.getElementById("nextQuoteBtn");
const copyQuoteBtn = document.getElementById("copyQuoteBtn");

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];
  quoteText.textContent = `“${selectedQuote.text}”`;
  quoteAuthor.textContent = `- ${selectedQuote.author}`;
}

nextQuoteBtn.addEventListener("click", showRandomQuote);

copyQuoteBtn.addEventListener("click", async function () {
  const quote = `${quoteText.textContent} ${quoteAuthor.textContent}`;
  try {
    await navigator.clipboard.writeText(quote);
    alert("Quote copied.");
  } catch (error) {
    alert("Copy failed.");
  }
});

showRandomQuote();