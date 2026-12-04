const form = document.getElementById("form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const totals = document.getElementById("totals");
const list = document.getElementById("list");

// Store Transactions
let transactions = [];

// Add Transaction
form.addEventListener("submit", function (event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    // Validate Input
    if (description === "" || amountInput.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    // Create Transaction
    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    // Clear Form
    form.reset();

    // Update Display
    displayTransactions();
});

// Display Transactions
function displayTransactions() {

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const item = document.createElement("div");
        item.className = `transaction ${transaction.type}`;

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = transaction.description;

        const amount = document.createElement("p");

        amount.textContent =
            `${transaction.type === "income" ? "+" : "-"}₹${transaction.amount.toFixed(2)}`;

        details.appendChild(title);
        details.appendChild(amount);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            deleteTransaction(transaction.id);
        });

        item.appendChild(details);
        item.appendChild(deleteBtn);

        list.appendChild(item);

    });

    // Calculate Balance
    const balance = income - expense;

    // Display Totals
    totals.innerHTML = `
        Income: ₹${income.toFixed(2)}<br>
        Expenses: ₹${expense.toFixed(2)}<br>
        Balance: ₹${balance.toFixed(2)}
    `;
}

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(transaction => {
        return transaction.id !== id;
    });

    displayTransactions();
}

// Initial Display
displayTransactions();