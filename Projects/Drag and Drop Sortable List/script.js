// Get HTML elements
const list = document.getElementById("sortableList");
const resetBtn = document.getElementById("resetBtn");
const orderMessage = document.getElementById("orderMessage");
const itemCount = document.getElementById("itemCount");

// Store original order
const originalOrder = [...list.children].map(item => item);

// Dragged item
let draggedItem = null;

// Update item numbers
function updateNumbers() {

    [...list.children].forEach((item, index) => {

        const number = item.querySelector(".item-number");

        number.textContent = String(index + 1).padStart(2, "0");

    });

}

// Update item count
function updateCount() {

    const total = list.children.length;

    itemCount.textContent =
        `${total} ${total === 1 ? "Item" : "Items"}`;

}

// Drag Start
list.addEventListener("dragstart", function(event) {

    const item = event.target.closest("li");

    if (!item) return;

    draggedItem = item;

    item.classList.add("dragging");

    event.dataTransfer.effectAllowed = "move";

    event.dataTransfer.setData("text/plain", "");

});

// Drag Over
list.addEventListener("dragover", function(event) {

    event.preventDefault();

    const targetItem = event.target.closest("li");

    if (!targetItem || targetItem === draggedItem) return;

    targetItem.classList.add("drag-over");

    const rect = targetItem.getBoundingClientRect();

    const middle = rect.top + rect.height / 2;

    if (event.clientY < middle) {

        list.insertBefore(draggedItem, targetItem);

    } else {

        list.insertBefore(draggedItem, targetItem.nextSibling);

    }

});

// Remove drag-over styling
list.addEventListener("dragleave", function(event) {

    const item = event.target.closest("li");

    if (item) {
        item.classList.remove("drag-over");
    }

});

// Drop Event
list.addEventListener("drop", function(event) {

    event.preventDefault();

    if (!draggedItem) return;

    updateNumbers();

    orderMessage.textContent = "✅ List order updated!";

});

// Drag End
list.addEventListener("dragend", function() {

    if (draggedItem) {
        draggedItem.classList.remove("dragging");
    }

    document.querySelectorAll(".drag-over").forEach(item => {
        item.classList.remove("drag-over");
    });

    draggedItem = null;

});

// Reset List
resetBtn.addEventListener("click", function() {

    originalOrder.forEach(item => {
        list.appendChild(item);
    });

    updateNumbers();

    orderMessage.textContent = "↻ Original order restored!";

});

// Initial setup
updateNumbers();
updateCount();