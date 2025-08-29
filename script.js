// Toggle Chat Window
document.getElementById("chatIcon").addEventListener("click", function () {
  let chat = document.getElementById("chatWindow");
  chat.style.display = (chat.style.display === "none" || chat.style.display === "") ? "block" : "none";
});

// Send Message Function
async function sendMessage() {
  let input = document.getElementById("userInput").value;
  let messages = document.getElementById("chatMessages");

  if (input.trim() === "") return; // prevent empty message

  // Show user message
  messages.innerHTML += `<div><strong>User:</strong> ${input}</div>`;

  // Call backend API (replace with your backend URL)
  try {
    let response = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input })
    });

    let data = await response.json();

    // Show bot response
    messages.innerHTML += `<div style="color:green;"><strong>Bot:</strong> ${data.reply}</div>`;
  } catch (error) {
    messages.innerHTML += `<div style="color:red;"><strong>Bot:</strong> Error connecting to server</div>`;
  }

  // Clear input
  document.getElementById("userInput").value = "";
  messages.scrollTop = messages.scrollHeight;
}

// Button click
document.getElementById("sendBtn").addEventListener("click", sendMessage);

// Enter key press
document.getElementById("userInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});
