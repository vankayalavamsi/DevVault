let secret, tries;
const input = document.querySelector("#guess"),
  message = document.querySelector("#message"),
  attempts = document.querySelector("#attempts");
function start() {
  secret = Math.floor(Math.random() * 100) + 1;
  tries = 0;
  input.value = "";
  message.textContent = "";
  attempts.textContent = "Attempts: 0";
}
document.querySelector("#submit").onclick = () => {
  const n = Number(input.value);
  if (!n || n < 1 || n > 100) {
    message.textContent = "Enter a number from 1 to 100.";
    return;
  }
  tries++;
  attempts.textContent = `Attempts: ${tries}`;
  message.textContent =
    n === secret
      ? "Correct! You guessed it!"
      : n < secret
        ? "Too low. Try again."
        : "Too high. Try again.";
  if (n === secret) input.disabled = true;
};
document.querySelector("#restart").onclick = () => {
  input.disabled = false;
  start();
};
start();
