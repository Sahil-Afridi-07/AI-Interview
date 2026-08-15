import { GoogleGenAI } from "@google/genai";


const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateQuestions(prompt) {
  try {
    const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents:prompt,
  });
  return JSON.parse(response.text);
  } catch (error) {
    console.log("Error in utils ai",error.message)
  }
}

