const monthLabel = document.getElementById("monthLabel");
const calendarGrid = document.getElementById("calendarGrid");

const prevBtn = document.getElementById("prevMonth");
const nextBtn = document.getElementById("nextMonth");
const todayBtn = document.getElementById("todayBtn");

const selectedDateLabel = document.getElementById("selectedDate");

let currentDate = new Date();
let selectedDate = new Date();

function renderCalendar() {

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // First day of the month
    const firstDay = new Date(year, month, 1);

    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);

    // Number of days in current month
    const daysInMonth = lastDay.getDate();

    // Starting weekday (0 = Sunday)
    const firstDayIndex = firstDay.getDay();

    // Number of days in previous month
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Display month and year
    monthLabel.textContent = currentDate.toLocaleDateString(
        "en-US",
        {
            month: "long",
            year: "numeric"
        }
    );

    // Clear previous calendar
    calendarGrid.innerHTML = "";

    // Generate 42 calendar cells (6 weeks)
    for (let i = 0; i < 42; i++) {

        const cell = document.createElement("button");

        cell.type = "button";
        cell.className = "day";

        let date;

        // Previous month's dates
        if (i < firstDayIndex) {

            const day = daysInPrevMonth - firstDayIndex + i + 1;

            date = new Date(year, month - 1, day);

            cell.classList.add("other-month");

        }

        // Current month's dates
        else if (i < firstDayIndex + daysInMonth) {

            const day = i - firstDayIndex + 1;

            date = new Date(year, month, day);

        }

        // Next month's dates
        else {

            const day = i - firstDayIndex - daysInMonth + 1;

            date = new Date(year, month + 1, day);

            cell.classList.add("other-month");

        }

        cell.textContent = date.getDate();

        // Highlight today's date
        const today = new Date();

        if (date.toDateString() === today.toDateString()) {
            cell.classList.add("today");
        }

        // Highlight selected date
        if (date.toDateString() === selectedDate.toDateString()) {
            cell.classList.add("selected");
        }

        // Click on any date
        cell.addEventListener("click", function () {

            selectedDate = new Date(date);

            currentDate = new Date(
                date.getFullYear(),
                date.getMonth(),
                1
            );

            renderCalendar();

        });

        calendarGrid.appendChild(cell);

    }

    // Display selected date
    selectedDateLabel.textContent =
        "Selected: " +
        selectedDate.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

}

// Previous Month
prevBtn.addEventListener("click", function () {

    currentDate.setMonth(currentDate.getMonth() - 1);

    renderCalendar();

});

// Next Month
nextBtn.addEventListener("click", function () {

    currentDate.setMonth(currentDate.getMonth() + 1);

    renderCalendar();

});

// Go to Today
todayBtn.addEventListener("click", function () {

    currentDate = new Date();
    selectedDate = new Date();

    renderCalendar();

});

// Initial Calendar
renderCalendar();