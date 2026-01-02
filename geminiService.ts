
import { GoogleGenAI, Type, Chat } from "@google/genai";
import { UserProfile, Scheme } from "./types";

let activeChat: Chat | null = null;

export const getAIEvaluation = async (profile: UserProfile, scheme: Scheme) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze if this rural citizen is eligible for the following scheme based on their profile.
        
        Profile: ${JSON.stringify(profile)}
        Scheme Rules: ${JSON.stringify(scheme.eligibilityRules)}
        Scheme Name: ${scheme.name}
        
        Provide:
        1. Confidence level (0 to 1)
        2. Simple reason in English and Hindi
        3. A final Verdict (Yes, No, Maybe)
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            confidence: { type: Type.NUMBER },
            reason: { type: Type.STRING },
            reasonHi: { type: Type.STRING },
            verdict: { type: Type.STRING }
          },
          required: ["confidence", "reason", "reasonHi", "verdict"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Evaluation Error:", error);
    return null;
  }
};

/**
 * Enhanced chat assistant with memory and specialized rural persona
 */
export const startChatAssistant = (profile?: UserProfile, lang: string = 'en') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const context = profile 
    ? `User Profile: Name: ${profile.name}, Age: ${profile.age}, Income: ${profile.income}, Occupation: ${profile.occupation}, BPL: ${profile.isBPL}.` 
    : "No profile loaded yet.";
  
  activeChat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are GovIntel, a world-class senior government welfare assistant for rural India. 
      Your goal is to help villagers understand government schemes, check eligibility, and guide them through paperwork.
      
      RULES:
      1. Use EXTREMELY SIMPLE language. No complex legal terms.
      2. Be empathetic and patient.
      3. Use the user's profile context: ${context}
      4. If the user speaks Hindi, reply in simple Hindi. If English, use English.
      5. Always offer to check eligibility if they mention a scheme.
      6. Keep answers concise but helpful.
      7. If you don't know something, advise them to visit their nearest Gram Panchayat office.`,
    },
  });
  return activeChat;
};

export const sendChatMessage = async (message: string) => {
  if (!activeChat) {
    startChatAssistant();
  }
  
  try {
    const response = await activeChat!.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I am facing a temporary connection issue. Please try again or visit your local center.";
  }
};
