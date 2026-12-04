const timeDisplay = document.getElementById("timeDisplay");
const formatSelect = document.getElementById("formatSelect");

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let amPm = "";

  if (formatSelect.value === "12") {
    amPm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
  } else {
    amPm = "";
  }

  hours = String(hours).padStart(2, "0");
  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  timeDisplay.textContent = `${hours}:${minutes}:${seconds}${amPm ? " " + amPm : ""}`;
}

formatSelect.addEventListener("change", updateClock);

updateClock();
setInterval(updateClock, 1000);