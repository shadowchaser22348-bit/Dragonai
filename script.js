const API_KEY = "AQ.Ab8RN6K4y8ComHWItuoKALYqrdg3sV0iVcWW5Qay_2zY1J5Niw";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function appendMessage(text, type) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', `${type}-message`);
  
  const icon = type === 'bot' ? 'robot' : 'user';
  
  messageDiv.innerHTML = `
        <div class="avatar"><i class="fas fa-${icon}"></i></div>
        <div class="text">${text}</div>
    `;
  
  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping() {
  const typingDiv = document.createElement('div');
  typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
  typingDiv.innerHTML = `
        <div class="avatar"><i class="fas fa-robot"></i></div>
        <div class="text">
            <div class="typing">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
  chatBox.appendChild(typingDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  return typingDiv;
}

async function getChatResponse(userMessage) {
  const typingIndicator = showTyping();
  
  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
        {
          parts: [
          {
            text: userMessage
          }]
        }]
      })
    });
    
    const data = await response.json();
    typingIndicator.remove();
    
    if (data.candidates && data.candidates[0].content.parts[0].text) {
      const botResponse = data.candidates[0].content.parts[0].text;
      appendMessage(botResponse, 'bot');
    } else {
      appendMessage("I'm sorry, I couldn't process that request.", 'bot');
    }
  } catch (error) {
    typingIndicator.remove();
    console.error("Error:", error);
    appendMessage("Oops! Something went wrong. Please check your connection.", 'bot');
  }
}

function handleSendMessage() {
  const message = userInput.value.trim();
  if (message === "") return;
  
  appendMessage(message, 'user');
  userInput.value = "";
  
  getChatResponse(message);
}

sendBtn.addEventListener('click', handleSendMessage);

userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    handleSendMessage();
  }
});