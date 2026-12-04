const forecastCards = document.getElementById("forecastCards");
const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const statusMessage = document.getElementById("statusMessage");
const locationName = document.getElementById("locationName");

const celsiusBtn = document.getElementById("celsiusBtn");
const fahrenheitBtn = document.getElementById("fahrenheitBtn");

let forecastData = null;
let currentUnit = "C";

// Weather code descriptions from the WMO weather interpretation codes
const weatherConditions = {
  0: { description: "Clear Sky", icon: "☀️" },
  1: { description: "Mainly Clear", icon: "🌤️" },
  2: { description: "Partly Cloudy", icon: "⛅" },
  3: { description: "Overcast", icon: "☁️" },
  45: { description: "Foggy", icon: "🌫️" },
  48: { description: "Rime Fog", icon: "🌫️" },
  51: { description: "Light Drizzle", icon: "🌦️" },
  53: { description: "Drizzle", icon: "🌧️" },
  55: { description: "Heavy Drizzle", icon: "🌧️" },
  56: { description: "Freezing Drizzle", icon: "🌧️" },
  57: { description: "Heavy Freezing Drizzle", icon: "🌧️" },
  61: { description: "Light Rain", icon: "🌦️" },
  63: { description: "Moderate Rain", icon: "🌧️" },
  65: { description: "Heavy Rain", icon: "🌧️" },
  66: { description: "Freezing Rain", icon: "🌧️" },
  67: { description: "Heavy Freezing Rain", icon: "🌧️" },
  71: { description: "Light Snow", icon: "🌨️" },
  73: { description: "Moderate Snow", icon: "❄️" },
  75: { description: "Heavy Snow", icon: "❄️" },
  77: { description: "Snow Grains", icon: "❄️" },
  80: { description: "Light Showers", icon: "🌦️" },
  81: { description: "Moderate Showers", icon: "🌧️" },
  82: { description: "Heavy Showers", icon: "⛈️" },
  85: { description: "Snow Showers", icon: "🌨️" },
  86: { description: "Heavy Snow Showers", icon: "❄️" },
  95: { description: "Thunderstorm", icon: "⛈️" },
  96: { description: "Thunderstorm with Hail", icon: "⛈️" },
  99: { description: "Heavy Thunderstorm", icon: "⛈️" }
};

// Show status
function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

// Convert temperature
function convertTemperature(value) {
  if (currentUnit === "F") {
    return (value * 9 / 5) + 32;
  }

  return value;
}

// Format temperature
function formatTemperature(value) {
  return `${Math.round(convertTemperature(value))}°`;
}

// Format date
function formatDate(dateString) {
  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short"
  });
}

// Get day name
function getDayName(dateString, index) {
  if (index === 0) return "Today";

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-IN", {
    weekday: "short"
  });
}

// Get weather description
function getWeather(code) {
  return weatherConditions[code] || {
    description: "Unknown",
    icon: "🌡️"
  };
}

// Search city and fetch forecast
async function fetchWeather(city) {
  const searchTerm = city.trim();

  if (!searchTerm) {
    showStatus("Please enter a city name.", true);
    return;
  }

  searchBtn.disabled = true;
  searchBtn.textContent = "Searching...";

  forecastCards.innerHTML = `
    <div class="loading-state">
      🌤️ Fetching weather forecast...
    </div>
  `;

  showStatus("Finding your city...");

  try {
    // Step 1: Find city coordinates
    const geoURL = new URL(
      "https://geocoding-api.open-meteo.com/v1/search"
    );

    geoURL.search = new URLSearchParams({
      name: searchTerm,
      count: "1",
      language: "en",
      format: "json"
    });

    const geoResponse = await fetch(geoURL);

    if (!geoResponse.ok) {
      throw new Error("Unable to search for this city.");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error("City not found. Please try another name.");
    }

    const cityData = geoData.results[0];

    // Step 2: Fetch 5-day weather forecast
    showStatus("Loading weather forecast...");

    const weatherURL = new URL(
      "https://api.open-meteo.com/v1/forecast"
    );

    weatherURL.search = new URLSearchParams({
      latitude: cityData.latitude,
      longitude: cityData.longitude,
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "precipitation_probability_max",
        "wind_speed_10m_max"
      ].join(","),
      forecast_days: "5",
      timezone: "auto"
    });

    const weatherResponse = await fetch(weatherURL);

    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather data.");
    }

    const data = await weatherResponse.json();

    if (!data.daily || data.daily.time.length === 0) {
      throw new Error("No forecast data available.");
    }

    forecastData = data;

    const locationParts = [
      cityData.name,
      cityData.admin1,
      cityData.country
    ].filter(Boolean);

    locationName.textContent = `📍 ${[...new Set(locationParts)].join(", ")}`;

    showStatus("Weather forecast loaded successfully ✓");

    renderForecast();

  } catch (error) {
    forecastData = null;

    forecastCards.innerHTML = `
      <div class="empty-state">
        <span>⚠️</span>
        <h3>Unable to load forecast</h3>
        <p>${error.message}</p>
      </div>
    `;

    showStatus(error.message, true);
  } finally {
    searchBtn.disabled = false;
    searchBtn.textContent = "🔍 Search";
  }
}

// Render forecast cards
function renderForecast() {
  if (!forecastData) return;

  forecastCards.replaceChildren();

  const daily = forecastData.daily;

  daily.time.forEach((date, index) => {
    const weather = getWeather(daily.weather_code[index]);

    const card = document.createElement("article");

    card.className = "weather-card";

    if (index === 0) {
      card.classList.add("today");
    }

    // Day
    const day = document.createElement("h3");
    day.className = "day-name";
    day.textContent = getDayName(date, index);

    // Date
    const dateElement = document.createElement("span");
    dateElement.className = "date";
    dateElement.textContent = formatDate(date);

    // Weather icon
    const icon = document.createElement("div");
    icon.className = "weather-icon";
    icon.textContent = weather.icon;

    // Weather description
    const description = document.createElement("p");
    description.className = "weather-description";
    description.textContent = weather.description;

    // Temperature
    const temperature = document.createElement("div");
    temperature.className = "temperature";

    const maxTemp = document.createElement("span");
    maxTemp.className = "max-temp";
    maxTemp.textContent = formatTemperature(
      daily.temperature_2m_max[index]
    );

    const minTemp = document.createElement("span");
    minTemp.className = "min-temp";
    minTemp.textContent = formatTemperature(
      daily.temperature_2m_min[index]
    );

    temperature.append(maxTemp, minTemp);

    // Divider
    const divider = document.createElement("div");
    divider.className = "card-divider";

    // Rain probability
    const rain = document.createElement("p");
    rain.className = "weather-detail";

    const rainValue = daily.precipitation_probability_max[index];

    rain.textContent = rainValue == null
      ? "🌧️ Rain: N/A"
      : `🌧️ Rain: ${rainValue}%`;

    // Wind speed
    const wind = document.createElement("p");
    wind.className = "weather-detail";
    wind.textContent =
      `💨 Wind: ${Math.round(daily.wind_speed_10m_max[index])} km/h`;

    card.append(
      day,
      dateElement,
      icon,
      description,
      temperature,
      divider,
      rain,
      wind
    );

    forecastCards.appendChild(card);
  });
}

// Search form
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  fetchWeather(cityInput.value);
});

// Celsius toggle
celsiusBtn.addEventListener("click", () => {
  currentUnit = "C";

  celsiusBtn.classList.add("active");
  fahrenheitBtn.classList.remove("active");

  renderForecast();
});

// Fahrenheit toggle
fahrenheitBtn.addEventListener("click", () => {
  currentUnit = "F";

  fahrenheitBtn.classList.add("active");
  celsiusBtn.classList.remove("active");

  renderForecast();
});