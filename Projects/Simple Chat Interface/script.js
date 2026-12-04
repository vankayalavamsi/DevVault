const chatBox = document.getElementById("chatBox");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;

  const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  message.innerHTML = `
    <div>${text}</div>
    <span class="timestamp">${time}</span>
  `;

  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

sendBtn.addEventListener("click", function () {
  const text = messageInput.value.trim();

  if (!text) {
    return;
  }

  addMessage(text, "user");
  messageInput.value = "";

  setTimeout(function () {
    addMessage("Thanks for your message! This is a demo chat interface.", "bot");
  }, 400);
});

clearBtn.addEventListener("click", function () {
  chatBox.innerHTML = "";
});

messageInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    sendBtn.click();
  }
});