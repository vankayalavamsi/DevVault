const itemsContainer = document.getElementById("itemsContainer");
const invoiceOutput = document.getElementById("invoiceOutput");
const errorMessage = document.getElementById("errorMessage");

const generateBtn = document.getElementById("generateBtn");
const addItemBtn = document.getElementById("addItemBtn");
const printBtn = document.getElementById("printBtn");
const downloadBtn = document.getElementById("downloadBtn");

let invoiceGenerated = false;

// Format currency
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amount);
}

// Escape user input before inserting it into HTML
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

// Set default invoice number and date
function setInvoiceDefaults() {
  document.getElementById("invoiceNumber").value =
    "INV-" + Date.now().toString().slice(-6);

  document.getElementById("invoiceDate").value =
    new Date().toISOString().split("T")[0];
}

// Add item row
function addItem(name = "", quantity = 1, price = 0) {
  const row = document.createElement("div");
  row.className = "item-row";

  const nameLabel = document.createElement("label");
  nameLabel.textContent = "Item Name";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "item-name";
  nameInput.placeholder = "Product name";
  nameInput.value = name;
  nameLabel.appendChild(nameInput);

  const quantityLabel = document.createElement("label");
  quantityLabel.textContent = "Quantity";

  const quantityInput = document.createElement("input");
  quantityInput.type = "number";
  quantityInput.className = "item-quantity";
  quantityInput.min = "1";
  quantityInput.step = "1";
  quantityInput.value = quantity;
  quantityLabel.appendChild(quantityInput);

  const priceLabel = document.createElement("label");
  priceLabel.textContent = "Price (₹)";

  const priceInput = document.createElement("input");
  priceInput.type = "number";
  priceInput.className = "item-price";
  priceInput.min = "0";
  priceInput.step = "0.01";
  priceInput.value = price;
  priceLabel.appendChild(priceInput);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-btn";
  removeButton.textContent = "×";
  removeButton.title = "Remove item";

  removeButton.addEventListener("click", () => {
    row.remove();
    invalidateInvoice();
  });

  row.append(nameLabel, quantityLabel, priceLabel, removeButton);
  itemsContainer.appendChild(row);

  [nameInput, quantityInput, priceInput].forEach(input => {
    input.addEventListener("input", invalidateInvoice);
  });
}

// Clear old preview when details change
function invalidateInvoice() {
  invoiceGenerated = false;
  printBtn.disabled = true;
  downloadBtn.disabled = true;
}

// Get and validate invoice data
function getInvoiceData() {
  const invoiceNumber = document.getElementById("invoiceNumber").value.trim();
  const invoiceDate = document.getElementById("invoiceDate").value;
  const businessName = document.getElementById("businessName").value.trim();
  const businessAddress = document.getElementById("businessAddress").value.trim();
  const customerName = document.getElementById("customerName").value.trim();
  const customerEmail = document.getElementById("customerEmail").value.trim();
  const notes = document.getElementById("notes").value.trim();

  const gstRate = Number(document.getElementById("gstRate").value);

  if (!invoiceNumber || !invoiceDate || !businessName || !customerName) {
    throw new Error("Please fill in the invoice number, date, business name and customer name.");
  }

  if (!Number.isFinite(gstRate) || gstRate < 0 || gstRate > 100) {
    throw new Error("Please enter a valid GST rate between 0 and 100.");
  }

  const emailInput = document.getElementById("customerEmail");

  if (customerEmail && !emailInput.checkValidity()) {
    throw new Error("Please enter a valid customer email address.");
  }

  const rows = [...itemsContainer.querySelectorAll(".item-row")];

  if (rows.length === 0) {
    throw new Error("Please add at least one item.");
  }

  const items = rows.map(row => {
    const name = row.querySelector(".item-name").value.trim();
    const quantity = Number(row.querySelector(".item-quantity").value);
    const price = Number(row.querySelector(".item-price").value);

    if (!name) {
      throw new Error("Please enter a name for every item.");
    }

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new Error("Item quantities must be whole numbers greater than zero.");
    }

    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Please enter a valid non-negative price.");
    }

    return {
      name,
      quantity,
      price,
      total: quantity * price
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = subtotal * gstRate / 100;
  const grandTotal = subtotal + tax;

  if (![subtotal, tax, grandTotal].every(Number.isFinite)) {
    throw new Error("The invoice total is too large to calculate.");
  }

  return {
    invoiceNumber,
    invoiceDate,
    businessName,
    businessAddress,
    customerName,
    customerEmail,
    notes,
    gstRate,
    items,
    subtotal,
    tax,
    grandTotal
  };
}

// Generate invoice HTML
function generateInvoice(data) {
  const itemRows = data.items.map(item => `
    <tr>
      <td>${escapeHTML(item.name)}</td>
      <td>${item.quantity}</td>
      <td>${formatCurrency(item.price)}</td>
      <td>${formatCurrency(item.total)}</td>
    </tr>
  `).join("");

  invoiceOutput.innerHTML = `
    <div class="invoice-top">
      <div>
        <h2>${escapeHTML(data.businessName)}</h2>
        <p>${escapeHTML(data.businessAddress).replace(/\n/g, "<br>")}</p>
      </div>

      <div class="invoice-meta">
        <strong>INVOICE</strong>
        <p>No: ${escapeHTML(data.invoiceNumber)}</p>
        <p>Date: ${escapeHTML(data.invoiceDate)}</p>
      </div>
    </div>

    <div class="invoice-details">
      <div>
        <h4>BILLED TO</h4>
        <strong>${escapeHTML(data.customerName)}</strong>
        <p>${escapeHTML(data.customerEmail)}</p>
      </div>

      <div>
        <h4>PAYMENT DETAILS</h4>
        <strong>Amount Due</strong>
        <p>${formatCurrency(data.grandTotal)}</p>
      </div>
    </div>

    <table class="invoice-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Price</th>
          <th>Total</th>
        </tr>
      </thead>

      <tbody>
        ${itemRows}
      </tbody>
    </table>

    <div class="totals">
      <div class="total-row">
        <span>Subtotal</span>
        <strong>${formatCurrency(data.subtotal)}</strong>
      </div>

      <div class="total-row">
        <span>GST (${data.gstRate}%)</span>
        <strong>${formatCurrency(data.tax)}</strong>
      </div>

      <div class="total-row grand-total">
        <span>Grand Total</span>
        <strong>${formatCurrency(data.grandTotal)}</strong>
      </div>
    </div>

    ${data.notes ? `
      <div class="invoice-notes">
        <h4>NOTES</h4>
        <p>${escapeHTML(data.notes)}</p>
      </div>
    ` : ""}
  `;
}

// Generate button
generateBtn.addEventListener("click", () => {
  try {
    errorMessage.textContent = "";

    const data = getInvoiceData();

    generateInvoice(data);

    invoiceGenerated = true;
    printBtn.disabled = false;
    downloadBtn.disabled = false;

  } catch (error) {
    errorMessage.textContent = error.message;
    invalidateInvoice();
  }
});

// Add item button
addItemBtn.addEventListener("click", () => {
  addItem();
  invalidateInvoice();
});

// Print invoice
printBtn.addEventListener("click", () => {
  if (invoiceGenerated) {
    window.print();
  }
});

// Download invoice as PDF
downloadBtn.addEventListener("click", () => {
  if (invoiceGenerated) {
    window.print();
  }
});

// Update preview status when invoice details change
document.querySelectorAll(
  "#invoiceNumber, #invoiceDate, #businessName, #businessAddress, #customerName, #customerEmail, #gstRate, #notes"
).forEach(input => {
  input.addEventListener("input", invalidateInvoice);
});

// Initialize app
setInvoiceDefaults();
addItem("Laptop", 1, 999);