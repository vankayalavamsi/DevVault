// Mobile sidebar functionality

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const overlay = document.getElementById("overlay");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
});


// Sidebar navigation active state

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function(event) {

        if (this.getAttribute("href") === "#") {
            event.preventDefault();
            return;
        }

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    });
});


// Sales chart data

const chartCanvas = document.getElementById("salesChart");

const monthlyData = {
    labels: [
        "Jan", "Feb", "Mar", "Apr",
        "May", "Jun", "Jul", "Aug",
        "Sep", "Oct", "Nov", "Dec"
    ],

    data: [
        45000, 52000, 48000, 65000,
        72000, 68000, 85000, 90000,
        78000, 95000, 105000, 120000
    ]
};

const weeklyData = {
    labels: [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ],

    data: [
        12000, 18000, 15000, 22000,
        25000, 30000, 27000
    ]
};


// Create chart

const salesChart = new Chart(chartCanvas, {

    type: "line",

    data: {
        labels: monthlyData.labels,

        datasets: [{
            label: "Sales (₹)",
            data: monthlyData.data,

            borderColor: "#7c3aed",
            backgroundColor: "rgba(124, 58, 237, 0.12)",

            borderWidth: 3,
            fill: true,
            tension: 0.4,

            pointRadius: 4,
            pointBackgroundColor: "#7c3aed"
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: function(context) {
                        return "Sales: ₹" +
                            context.parsed.y.toLocaleString("en-IN");
                    }
                }
            }
        },

        scales: {
            y: {
                beginAtZero: true,

                ticks: {
                    callback: function(value) {
                        return "₹" + (value / 1000) + "k";
                    }
                },

                grid: {
                    color: "#f1f5f9"
                }
            },

            x: {
                grid: {
                    display: false
                }
            }
        }
    }

});


// Chart filter functionality

const chartFilter = document.getElementById("chartFilter");

chartFilter.addEventListener("change", function() {

    const selectedData =
        this.value === "weekly" ? weeklyData : monthlyData;

    salesChart.data.labels = selectedData.labels;
    salesChart.data.datasets[0].data = selectedData.data;

    salesChart.update();

});


// Notification button

document.getElementById("notificationBtn").addEventListener("click", () => {
    alert("You have 3 new notifications!");
});


// View all orders button

document.getElementById("viewAllBtn").addEventListener("click", () => {
    alert("You are viewing the recent orders. Connect a database to load all orders.");
});


// Logout button

document.getElementById("logoutBtn").addEventListener("click", (event) => {

    event.preventDefault();

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        alert("Demo logout successful!");
    }

});