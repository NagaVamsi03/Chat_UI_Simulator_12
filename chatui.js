const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender);
    msgDiv.innerText = text;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function botReply(userText) {
    let reply = "I am a simulator 🤖";

    if (userText.toLowerCase().includes("hi")) {
        reply = "Hello there!";
    } else if (userText.toLowerCase().includes("how are you")) {
        reply = "I'm just code, but I'm good!";
    }

    setTimeout(() => {
        addMessage(reply, "bot");
    }, 600);
}

sendBtn.addEventListener("click", () => {
    const text = messageInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    botReply(text);
    messageInput.value = "";
});

messageInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        sendBtn.click();
    }
});
