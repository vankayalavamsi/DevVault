const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const greetingMessage = document.getElementById("greetingMessage");

greetBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        greetingMessage.textContent = "Please enter your name!";
    } else {
        greetingMessage.textContent = `Hello, ${name}! Welcome to our Greeting App. 😊`;
    }
});