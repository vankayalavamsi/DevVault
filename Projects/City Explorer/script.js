// City information
const cityData = {
    "India": {
        country: "India",
        population: "Approximately 1.4 billion",
        description:
            "India is known for its rich culture, historical monuments, diverse traditions, delicious food, and beautiful landscapes.",
        latitude: 28.6139,
        longitude: 77.2090,
        icon: "🇮🇳"
    },

    "New York": {
        country: "United States",
        population: "Approximately 8.4 million",
        description:
            "New York is famous for Times Square, the Statue of Liberty, Central Park, and its exciting city life.",
        latitude: 40.7128,
        longitude: -74.0060,
        icon: "🗽"
    },

    "Paris": {
        country: "France",
        population: "Approximately 2.1 million",
        description:
            "Paris is known as the City of Love. It is famous for the Eiffel Tower, art, fashion, and beautiful architecture.",
        latitude: 48.8566,
        longitude: 2.3522,
        icon: "🗼"
    },

    "Tokyo": {
        country: "Japan",
        population: "Approximately 14 million",
        description:
            "Tokyo is a modern city famous for technology, anime, delicious food, temples, and vibrant city life.",
        latitude: 35.6762,
        longitude: 139.6503,
        icon: "🏯"
    }
};

// HTML elements
const locationName = document.getElementById("locationName");
const locationDetails = document.getElementById("locationDetails");
const cityGrid = document.getElementById("cityGrid");
const searchInput = document.getElementById("searchInput");

// Initialize map
const map = L.map("map").setView([28.6139, 77.2090], 5);

// Add map tiles
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Add initial marker
let marker = L.marker([28.6139, 77.2090]).addTo(map);

marker.bindPopup("India - New Delhi").openPopup();

// Select city function
function selectCity(city) {
    const data = cityData[city];

    if (!data) return;

    // Update city information
    locationName.textContent = `${data.icon} ${city}`;

    locationDetails.textContent =
        `${data.description} ${data.country}. Population: ${data.population}.`;

    // Move map
    map.flyTo([data.latitude, data.longitude], 5, {
        duration: 1.5
    });

    // Update marker
    marker.setLatLng([data.latitude, data.longitude]);

    marker.setPopupContent(`${city}, ${data.country}`);

    marker.openPopup();

    // Highlight selected card
    document.querySelectorAll(".city-card").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.city === city
        );
    });
}

// City card click events
cityGrid.addEventListener("click", function(event) {
    const button = event.target.closest(".city-card");

    if (!button) return;

    selectCity(button.dataset.city);
});

// Search functionality
searchInput.addEventListener("input", function() {
    const searchValue = this.value.toLowerCase().trim();

    let visibleCount = 0;

    document.querySelectorAll(".city-card").forEach(button => {
        const city = button.dataset.city;
        const data = cityData[city];

        const searchableText =
            `${city} ${data.country}`.toLowerCase();

        const matches = searchableText.includes(searchValue);

        button.style.display = matches ? "block" : "none";

        if (matches) visibleCount++;
    });

    // Show message if no city is found
    let noResults = document.querySelector(".no-results");

    if (visibleCount === 0) {
        if (!noResults) {
            noResults = document.createElement("p");
            noResults.className = "no-results";
            noResults.textContent = "No destinations found!";
            cityGrid.appendChild(noResults);
        }
    } else if (noResults) {
        noResults.remove();
    }
});

// Default selected destination
selectCity("India");