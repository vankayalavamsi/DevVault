const amountInput = document.getElementById("amount");
const baseCurrency = document.getElementById("baseCurrency");
const tableBody = document.getElementById("tableBody");

const refreshBtn = document.getElementById("refreshBtn");
const statusMessage = document.getElementById("statusMessage");
const lastUpdated = document.getElementById("lastUpdated");
const tableDescription = document.getElementById("tableDescription");

// Supported currencies
const currencies = {
  USD: {
    name: "US Dollar",
    flag: "🇺🇸"
  },

  EUR: {
    name: "Euro",
    flag: "🇪🇺"
  },

  GBP: {
    name: "British Pound",
    flag: "🇬🇧"
  },

  INR: {
    name: "Indian Rupee",
    flag: "🇮🇳"
  }
};

let exchangeRates = {};
let rateDate = "";

// Format currency values
function formatCurrency(value, currency) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 2
  }).format(value);
}

// Format exchange rate
function formatRate(value) {
  return Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });
}

// Show status message
function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

// Fetch exchange rates
async function fetchExchangeRates() {
  const selectedCurrency = baseCurrency.value;

  refreshBtn.disabled = true;
  refreshBtn.textContent = "↻ Fetching Rates...";

  showStatus("Fetching the latest available exchange rates...");

  tableBody.innerHTML = `
    <tr>
      <td colspan="3" class="loading-cell">
        Loading exchange rates...
      </td>
    </tr>
  `;

  try {
    const url =
      `https://api.frankfurter.dev/v1/latest?base=${selectedCurrency}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Unable to fetch exchange rates.");
    }

    const data = await response.json();

    exchangeRates = {
      ...data.rates,
      [selectedCurrency]: 1
    };

    rateDate = data.date;

    displayRates();

    showStatus("Exchange rates loaded successfully ✓");

    lastUpdated.textContent = `Rate date: ${rateDate}`;

  } catch (error) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="3" class="error-cell">
          Unable to load exchange rates. Please check your internet connection and try again.
        </td>
      </tr>
    `;

    showStatus("Could not load exchange rates. Please try again.", true);
    lastUpdated.textContent = "Rates unavailable";

  } finally {
    refreshBtn.disabled = false;
    refreshBtn.textContent = "↻ Refresh Exchange Rates";
  }
}

// Display exchange rate table
function displayRates() {
  tableBody.replaceChildren();

  const amount = Number(amountInput.value);
  const selectedCurrency = baseCurrency.value;

  if (!Number.isFinite(amount) || amount < 0) {
    showStatus("Please enter a valid non-negative amount.", true);
    return;
  }

  const availableCurrencies = Object.keys(currencies);

  tableDescription.textContent =
    `1 ${selectedCurrency} converted into other currencies.`;

  availableCurrencies.forEach(currency => {
    // Do not show the base currency in the results
    if (currency === selectedCurrency) return;

    const rate = exchangeRates[currency];

    if (typeof rate !== "number") return;

    const convertedAmount = amount * rate;

    const row = document.createElement("tr");

    // Currency information
    const currencyCell = document.createElement("td");

    const info = document.createElement("div");
    info.className = "currency-info";

    const flag = document.createElement("span");
    flag.className = "currency-flag";
    flag.textContent = currencies[currency].flag;

    const name = document.createElement("div");
    name.className = "currency-name";

    const code = document.createElement("strong");
    code.textContent = currency;

    const fullName = document.createElement("small");
    fullName.textContent = currencies[currency].name;

    name.append(code, fullName);
    info.append(flag, name);
    currencyCell.appendChild(info);

    // Rate
    const rateCell = document.createElement("td");
    rateCell.className = "rate-value";
    rateCell.textContent = formatRate(rate);

    // Converted amount
    const convertedCell = document.createElement("td");
    convertedCell.className = "converted-value";
    convertedCell.textContent = formatCurrency(
      convertedAmount,
      currency
    );

    row.append(currencyCell, rateCell, convertedCell);

    tableBody.appendChild(row);
  });

  if (!tableBody.children.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="3" class="loading-cell">
          No exchange rates available.
        </td>
      </tr>
    `;
  }
}

// Update converted values when amount changes
amountInput.addEventListener("input", () => {
  if (Object.keys(exchangeRates).length > 0) {
    displayRates();
  }
});

// Fetch new rates when base currency changes
baseCurrency.addEventListener("change", fetchExchangeRates);

// Refresh button
refreshBtn.addEventListener("click", fetchExchangeRates);

// Initial loading
fetchExchangeRates();