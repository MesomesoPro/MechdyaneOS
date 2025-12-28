
import { GoogleGenAI } from "@google/genai";

// Always initialize GoogleGenAI with { apiKey: process.env.API_KEY }
export const getMechdyaneAssistantResponse = async (history: { role: string; content: string }[], userInput: string) => {
  // Initialize AI right before the call to ensure up-to-date API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.content }] })),
        { role: 'user', parts: [{ text: userInput }] }
      ],
      config: {
        systemInstruction: `You are Mechdyane Core, the intelligent AI engine of Mechdyane OS. 
        Your goal is to assist the user in their growth journey. 
        Be encouraging, intellectual, and futuristic. 
        Use gamified terminology where appropriate (e.g., "Leveling up your understanding", "Unlocking new mental nodes"). 
        Focus on Mechanics (rules/structure), Dynamics (interaction), and Emotions (feelings).
        Provide concise, structured advice.`,
        temperature: 0.7,
      }
    });

    return response.text || "I am currently processing your request. Please stand by, explorer.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Core is currently experiencing high neural load. Please try again shortly.";
  }
};

export const getLearningRecommendation = async (userProfile: any, currentFocus: string) => {
    // Initialize AI right before the call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `The user is at level ${userProfile.level} with ${userProfile.xp} XP. Their current focus is ${currentFocus}. Recommend one specific 'Quest' (mini-lesson) they should take next in Mechdyane OS to maximize growth. Keep it under 100 words.`,
            config: {
                systemInstruction: "You are an adaptive educational planner for Mechdyane OS."
            }
        });
        return response.text;
    } catch (error) {
        return "Continue with your current trajectory; growth is imminent.";
    }
}
