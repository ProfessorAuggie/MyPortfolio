// AI Recruiter Chatbot
const chatMessages = document.getElementById("chatMessages");
const chatInput = document.getElementById("chatInput");

function handleChat() {
  const userInput = chatInput.value.trim().toLowerCase();
  if (!userInput) return;

  appendMessage(userInput, "user");
  chatInput.value = "";

  setTimeout(() => {
    generateAIResponse(userInput);
  }, 500);
}

function appendMessage(text, sender) {
  const messageDiv = document.createElement("div");
  const bubble = document.createElement("div");

  if (sender === "user") {
    messageDiv.className = "flex items-end justify-end gap-2";
    bubble.className =
      "bg-brand-500 text-white p-3 rounded-2xl rounded-br-sm shadow-sm max-w-[80%]";
  } else {
    messageDiv.className = "flex items-end gap-2";
    const icon = document.createElement("div");
    icon.className =
      "w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center text-white text-[10px] shrink-0";
    icon.innerHTML = '<i class="fas fa-robot"></i>';
    messageDiv.appendChild(icon);
    bubble.className =
      "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-2xl rounded-bl-sm shadow-sm max-w-[80%]";
  }

  bubble.innerHTML = `<p class="text-sm text-slate-700 dark:text-slate-300 font-mono">${text}</p>`;
  messageDiv.appendChild(bubble);
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(input) {
  let response =
    "I'm not sure how to answer that. You can ask me about 'skills', 'experience', or 'projects'.";

  if (input.includes("skill")) {
    response =
      "<strong>Skills:</strong><br>" +
      PORTFOLIO_DATA.skills
        .map((s) => `<strong>${s.title}:</strong> ${s.items.join(", ")}`)
        .join("<br>");
  } else if (input.includes("experience") || input.includes("internship")) {
    response =
      "<strong>Experience:</strong><br>" +
      PORTFOLIO_DATA.internships
        .map((i) => `${i.title} at ${i.company}`)
        .join("<br>");
  } else if (input.includes("project")) {
    response =
      "<strong>Projects:</strong><br>" +
      PORTFOLIO_DATA.projects.map((p) => p.title).join("<br>");
  } else if (input.includes("hello") || input.includes("hi")) {
    response =
      "Hello! How can I help you today? You can ask about skills, experience, or projects.";
  }

  appendMessage(response, "ai");
}
