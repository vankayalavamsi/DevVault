const newsData = [
  {
    title: "New learning platform launches for beginners",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    description: "A new beginner-friendly tool helps people learn coding through small projects and guided lessons.",
    date: "2026-11-01",
    link: "#"
  },
  {
    title: "Small business owners adopt easier web tools",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    description: "More small companies are simplifying their online presence with lightweight frontend websites.",
    date: "2026-11-03",
    link: "#"
  },
  {
    title: "Frontend projects help improve design thinking",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    description: "Hands-on projects are becoming one of the best ways to learn layouts, styling, and interactions.",
    date: "2026-11-06",
    link: "#"
  }
];

const newsList = document.getElementById("newsList");
const searchInput = document.getElementById("searchInput");

function renderNews(items) {
  newsList.innerHTML = "";

  if (!items.length) {
    newsList.innerHTML = "<p>No news matches your search.</p>";
    return;
  }

  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "news-card";

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" />
      <div class="news-card-content">
        <p>${item.date}</p>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <a href="${item.link}" target="_blank" rel="noopener noreferrer">Read more</a>
      </div>
    `;

    newsList.appendChild(card);
  });
}

searchInput.addEventListener("input", function () {
  const query = this.value.trim().toLowerCase();
  const filtered = newsData.filter(news =>
    news.title.toLowerCase().includes(query) ||
    news.description.toLowerCase().includes(query)
  );
  renderNews(filtered);
});

renderNews(newsData);