async function sendMessage() {
    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = message;
    chatBox.appendChild(userDiv);

    input.value = "";

    // Show typing indicator immediately
    const typingDiv = document.createElement("div");
    typingDiv.className = "bot-message";
    typingDiv.id = "typing-indicator";
    typingDiv.textContent = "Bot is typing...";
    chatBox.appendChild(typingDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        if (!response.ok) {
            throw new Error("Server response error");
        }

        const data = await response.json();

        // Remove typing indicator
        typingDiv.remove();

        // Display chatbot response
        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.textContent = data.response;
        chatBox.appendChild(botDiv);

    } catch (error) {
        typingDiv.remove();

        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.textContent =
            "Unable to connect to chatbot. Please try again.";
        chatBox.appendChild(botDiv);

        console.error(error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

// Enter key functionality
document.getElementById("user-input").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

// Clear chat functionality
document.getElementById("clear-chat").addEventListener("click", function() {
    const chatBox = document.getElementById("chat-box");

    chatBox.innerHTML = `
        <div class="bot-message">
            Hello! Welcome. How can I help you today?
        </div>
    `;
});