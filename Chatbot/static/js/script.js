function typeEffect(element, text, delay = 50) {
    let index = 0;
    function typeCharacter() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(typeCharacter, delay);
        }
    }
    typeCharacter();
}

document.getElementById("send-button").addEventListener("click", function () {
    const userInput = document.getElementById("user-input").value;
    if (!userInput) return;

    // Append user message to the chat
    const chatBox = document.getElementById("chat-box");
    const userMessage = document.createElement("div");
    userMessage.textContent = `You: ${userInput}`;
    chatBox.appendChild(userMessage);

    // Clear input field
    document.getElementById("user-input").value = "";

    // Add placeholder for bot message
    const botMessage = document.createElement("div");
    botMessage.textContent = "Bot: ";
    chatBox.appendChild(botMessage);

    // Scroll chat box to the bottom
    chatBox.scrollTop = chatBox.scrollHeight;

    // Send message to the backend
    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userInput }),
    })
        .then((response) => response.json())
        .then((data) => {
            // Add typing effect for bot's response
            typeEffect(botMessage, `Bot: ${data.response}`);
        })
        .catch((error) => {
            console.error("Error:", error);
            botMessage.textContent = "Bot: Sorry, something went wrong.";
        });
});
