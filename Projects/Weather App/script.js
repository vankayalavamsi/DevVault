const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");

const apiKey = "18e2d37ea1e5beb76ac41e84d375be8e"; // replace with a valid key if needed

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  weatherResult.innerHTML = "<p>Loading weather...</p>";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found.");
    }

    const data = await response.json();

    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;
    const condition = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    weatherResult.innerHTML = `
      <h2>${data.name}</h2>
      <img src="${iconUrl}" alt="${condition}" />
      <p>Temperature: ${temp}°C</p>
      <p>Condition: ${condition}</p>
      <p>Humidity: ${humidity}%</p>
      <p>Wind: ${wind} m/s</p>
    `;
  } catch (error) {
    weatherResult.innerHTML = `<p>${error.message}</p>`;
  }
}

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();

  if (!city) {
    weatherResult.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) {
      getWeather(city);
    }
  }
});