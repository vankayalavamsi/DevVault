const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", function () {
    const temperature = parseFloat(temperatureInput.value);
    const unit = unitSelect.value;

    if (temperatureInput.value.trim() === "" || isNaN(temperature)) {
        result.textContent = "Please enter a valid temperature.";
        return;
    }

    let convertedTemperature;

    if (unit === "celsius") {
        convertedTemperature = (temperature * 9 / 5) + 32;

        result.textContent = `${temperature}°C = ${convertedTemperature.toFixed(2)}°F`;
    } 
    else if (unit === "fahrenheit") {
        convertedTemperature = (temperature - 32) * 5 / 9;

        result.textContent = `${temperature}°F = ${convertedTemperature.toFixed(2)}°C`;
    }
});