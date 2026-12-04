const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const countryResult = document.getElementById("countryResult");

async function searchCountry() {
  const countryName = countryInput.value.trim();

  if (!countryName) {
    countryResult.textContent = "Please enter a country name.";
    return;
  }

  countryResult.textContent = "Loading...";

  try {
    const url = `https://countriesnow.space/api/v0.1/countries/capital/q?country=${encodeURIComponent(countryName)}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const result = await response.json();

    if (result.error || !result.data) {
      throw new Error("Country not found. Try another name.");
    }

    const country = result.data;

    // Convert ISO country code into a flag emoji
    const flag = country.iso2
      .toUpperCase()
      .replace(/[A-Z]/g, char =>
        String.fromCodePoint(char.charCodeAt(0) + 127397)
      );

    countryResult.innerHTML = `
      <div class="flag">${flag}</div>

      <h2>${country.name}</h2>

      <p>
        <strong>Capital:</strong>
        ${country.capital || "Not available"}
      </p>

      <p>
        <strong>Country Code:</strong>
        ${country.iso2 || "N/A"}
      </p>

      <p>
        <strong>ISO-3 Code:</strong>
        ${country.iso3 || "N/A"}
      </p>
    `;

  } catch (error) {
    countryResult.textContent = error.message;
    console.error(error);
  }
}

searchBtn.addEventListener("click", searchCountry);

countryInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    searchCountry();
  }
});