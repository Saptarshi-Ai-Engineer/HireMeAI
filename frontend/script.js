
const API_URL = "https://hiremeai-backend-ex0q.onrender.com/chat";

const chatBox = document.querySelector(".chat-box");
const userInput = document.querySelector(".input-area input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, type) {
    const messageDiv = document.createElement("div");

    messageDiv.className = `message ${type}-message`;
        if (type === "bot") {
        messageDiv.innerHTML = DOMPurify.sanitize(marked.parse(message));
    } else {
        messageDiv.textContent = message;
    } 

    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;

    return messageDiv;
}

async function sendMessage(question) {
    const message = typeof question === "string"
        ? question.trim()
        : userInput.value.trim();

    if (!message || sendBtn.disabled) return;

    addMessage(message, "user");

    userInput.value = "";
    sendBtn.disabled = true;

    const loadingMessage = addMessage(
        "Thinking... Please wait.",
        "bot"
    );

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: message
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        loadingMessage.innerHTML = DOMPurify.sanitize(marked.parse(data.answer));

    } catch (error) {
        loadingMessage.textContent =
            "Unable to connect to the AI server. Please try again.";

        console.error(error);

    } finally {
        sendBtn.disabled = false;
        chatBox.scrollTop = chatBox.scrollHeight;
        userInput.focus();
    }
}

function askQuestion(question) {
    sendMessage(question);
}

userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }
});
