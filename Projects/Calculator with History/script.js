const firstInput = document.getElementById("a");
const secondInput = document.getElementById("b");
const operator = document.getElementById("op");

const calculateBtn = document.getElementById("calculate");
const clearBtn = document.getElementById("clear");

const result = document.getElementById("result");
const history = document.getElementById("history");

// Store calculation history
let calculations = [];

// Calculate Button
calculateBtn.addEventListener("click", function () {

    const a = Number(firstInput.value);
    const b = Number(secondInput.value);
    const op = operator.value;

    // Validate Inputs
    if (
        firstInput.value.trim() === "" ||
        secondInput.value.trim() === "" ||
        !Number.isFinite(a) ||
        !Number.isFinite(b)
    ) {
        result.textContent = "Please enter both numbers.";
        return;
    }

    let answer;

    // Perform Calculation
    switch (op) {

        case "+":
            answer = a + b;
            break;

        case "-":
            answer = a - b;
            break;

        case "*":
            answer = a * b;
            break;

        case "/":

            if (b === 0) {
                result.textContent = "Cannot divide by zero!";
                return;
            }

            answer = a / b;
            break;

    }

    // Display Result
    result.textContent = `Result: ${answer}`;

    // Create History Entry
    const calculation = `${a} ${op} ${b} = ${answer}`;

    calculations.unshift(calculation);

    // Keep Latest 10 Calculations
    calculations = calculations.slice(0, 10);

    // Update History
    displayHistory();

});

// Display History
function displayHistory() {

    history.innerHTML = "";

    calculations.forEach(function (calculation) {

        const li = document.createElement("li");

        li.textContent = calculation;

        history.appendChild(li);

    });

}

// Clear History
clearBtn.addEventListener("click", function () {

    calculations = [];

    displayHistory();

    result.textContent = "History cleared!";

});