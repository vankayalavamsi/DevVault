const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    const value = button.dataset.value;

    if (value === "C") {
      expression = "";
      display.value = "0";
      return;
    }

    if (value === "DEL") {
      expression = expression.slice(0, -1);
      display.value = expression || "0";
      return;
    }

    if (value === "=") {
      try {
        const result = Function(`"use strict"; return (${expression})`)();
        display.value = result;
        expression = String(result);
      } catch (error) {
        display.value = "Error";
        expression = "";
      }
      return;
    }

    expression += value;
    display.value = expression;
  });
});