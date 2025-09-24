import { CONFIG } from "./config.js";

async function callGeminiAPI(prompt) {
  const res = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": CONFIG.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from Gemini.";
}

export async function processMessage(userMessage) {
  const prompt = `
You are a helpful health assistant.
don't ans any question that is not related to health
User: ${userMessage}
  `;
  return await callGeminiAPI(prompt);
}

export class ChatbotService {
  async chat(userMessage) {
    try {
      const message = await processMessage(userMessage);
      return { success: true, message, isEmergency: false };
    } catch (err) {
      console.error("Chatbot error:", err);
      return { success: false, message: "Sorry, I couldn’t reach Gemini." };
    }
  }
}
