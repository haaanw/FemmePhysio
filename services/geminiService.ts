import { GoogleGenAI } from "@google/genai";
import { getSystemInstruction } from '../data';
import { ChatMessage, Language } from '../types';

let client: GoogleGenAI | null = null;

const getClient = () => {
  if (!client) {
    const apiKey = process.env.API_KEY;
    if (apiKey) {
      client = new GoogleGenAI({ apiKey });
    } else {
      console.warn("API_KEY not found in environment variables");
    }
  }
  return client;
};

export const sendMessageToGemini = async (
  history: ChatMessage[], 
  newMessage: string,
  language: Language
): Promise<string> => {
  const ai = getClient();
  if (!ai) return language === 'en' 
    ? "Error: API Key missing. Please check configuration."
    : "错误：API密钥缺失。请检查配置。";

  try {
    const instruction = getSystemInstruction(language);

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: instruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text || (language === 'en' ? "I couldn't generate a response." : "我无法生成回复。");
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'en' 
      ? "Sorry, I'm having trouble connecting to my knowledge base right now."
      : "抱歉，我现在无法连接到我的知识库。";
  }
};
