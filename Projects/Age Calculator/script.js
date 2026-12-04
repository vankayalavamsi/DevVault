const birthDateInput = document.getElementById("birthDate");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", function () {
  const birthDateValue = birthDateInput.value;

  if (!birthDateValue) {
    result.textContent = "Please select your date of birth.";
    return;
  }

  const birthDate = new Date(birthDateValue);
  const today = new Date();

  if (birthDate > today) {
    result.textContent = "Please enter a valid date in the past.";
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  result.textContent = `Age: ${years} years, ${months} months, and ${days} days.`;
});