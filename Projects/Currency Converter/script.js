const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

async function convertCurrency() {
  const amount = Number(amountInput.value);

  if (!amount || amount < 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  const apiUrl = "https://open.er-api.com/v6/latest/USD";

  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error("Could not fetch exchange rates.");
    }

    const data = await response.json();
    const rates = data.rates;

    const fromRate = rates[fromCurrency.value];
    const toRate = rates[toCurrency.value];

    const usdValue = amount / fromRate;
    const converted = usdValue * toRate;

    result.textContent = `${amount} ${fromCurrency.value} = ${converted.toFixed(2)} ${toCurrency.value}`;
  } catch (error) {
    result.textContent = error.message;
  }
}

convertBtn.addEventListener("click", convertCurrency);