const billAmountInput = document.getElementById("billAmount");
const tipPercentInput = document.getElementById("tipPercent");
const peopleCountInput = document.getElementById("peopleCount");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

calculateBtn.addEventListener("click", function () {
  const bill = Number(billAmountInput.value);
  const tipPercent = Number(tipPercentInput.value);
  const people = Number(peopleCountInput.value);

  if (!bill || bill < 0 || !tipPercent || tipPercent < 0 || !people || people <= 0) {
    result.textContent = "Please enter valid values.";
    return;
  }

  const tipAmount = (bill * tipPercent) / 100;
  const totalBill = bill + tipAmount;
  const perPerson = totalBill / people;

  result.textContent = `Tip: $${tipAmount.toFixed(2)} | Total: $${totalBill.toFixed(2)} | Each person pays: $${perPerson.toFixed(2)}`;
});