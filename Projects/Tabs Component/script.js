// Select all tab buttons
const tabs = document.querySelectorAll(".tab");

// Select all tab content sections
const contents = document.querySelectorAll(".tab-content");

// Add click event to each tab
tabs.forEach(tab => {

    tab.addEventListener("click", function () {

        // Remove active class from all tabs
        tabs.forEach(item => {
            item.classList.remove("active");
        });

        // Remove active class from all content sections
        contents.forEach(content => {
            content.classList.remove("active");
        });

        // Activate clicked tab
        tab.classList.add("active");

        // Get selected tab ID
        const tabId = tab.getAttribute("data-tab");

        // Display matching content
        document.getElementById(tabId).classList.add("active");

    });

});