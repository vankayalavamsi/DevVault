const menuButton = document.getElementById("menuButton");
const menuList = document.getElementById("menuList");

// Toggle Dropdown Menu
menuButton.addEventListener("click", function () {

    menuList.classList.toggle("hidden");

});

// Close Menu When Clicking Outside
document.addEventListener("click", function (event) {

    if (
        !menuButton.contains(event.target) &&
        !menuList.contains(event.target)
    ) {
        menuList.classList.add("hidden");
    }

});

// Close Menu When Clicking a Link
const menuLinks = menuList.querySelectorAll("a");

menuLinks.forEach(link => {

    link.addEventListener("click", function () {

        menuList.classList.add("hidden");

    });

});