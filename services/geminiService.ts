
import { GoogleGenAI } from "@google/genai";
import { getSystemInstruction } from '../data';
import { ChatMessage, Language, UserProfile } from '../types';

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
  language: Language,
  profile?: UserProfile
): Promise<string> => {
  const ai = getClient();
  if (!ai) return language === 'en' 
    ? "Error: API Key missing. Please check configuration."
    : "错误：API密钥缺失。请检查配置。";

  try {
    const instruction = getSystemInstruction(language, profile);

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

export const generatePersonalizedInsight = async (
  profile: UserProfile
): Promise<{ en: string; zh: string } | null> => {
  const ai = getClient();
  if (!ai) return null;

  try {
    const prompt = `
      Based on this user profile:
      - Age: ${profile.ageRange}
      - Status: ${profile.cycleStatus}
      - Phase: ${profile.currentPhase}
      - Goals: ${profile.goals.join(', ')}
      - Level: ${profile.fitnessLevel}
      - Diet: ${profile.diet}
      - Preferred Cuisines: ${profile.cuisine.join(', ')}
      - Height: ${profile.height || 'N/A'} cm
      - Weight: ${profile.weight || 'N/A'} kg
      - Body Fat: ${profile.bodyFat ? profile.bodyFat + '%' : 'N/A'}

      Generate a comprehensive personalized plan with an ENCOURAGING, EMPATHETIC, and MOTIVATIONAL tone.
      
      CRITICAL: You MUST return a valid JSON object with exactly two keys: "en" (English version) and "zh" (Chinese version).
      Do NOT wrap the output in markdown code blocks (like \`\`\`json). Just return the raw JSON string.

      For BOTH languages, use this Markdown structure:
      
      # [Plan Title - Make it inspiring!]
      
      *[Short, 1-sentence encouraging opening affirmation tailored to her goals]*

      ### 1. NUTRITION TARGETS
      - **Daily Protein**: [Calculate 2.0-2.2g/kg based on ${profile.weight}kg]
      - **Post-Workout**: [Calculate 0.5g/kg]
      - **Suggested Meals**:
        1. [Meal A - using preferred cuisine]
        2. [Meal B - using preferred cuisine]
        3. [Meal C - using preferred cuisine]

      ### 2. LONG-TERM STRATEGY (3-6 Months)
      - [Overview of progression specific to ${profile.fitnessLevel} level. Use empowering language.]

      ### 3. WEEKLY SCHEDULE (${profile.currentPhase} Phase)
      - **Mon**: [Details]
      - **Tue**: [Details]
      - **Wed**: [Details]
      - **Thu**: [Details]
      - **Fri**: [Details]
      - **Sat**: [Details]
      - **Sun**: [Details]

      ### 4. KEY ADJUSTMENTS
      - [Tip 1 - Emphasize self-compassion]
      - [Tip 2]
      - [Tip 3]
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    
    const text = response.text;
    if (!text) return null;

    // Parse JSON
    try {
      // Remove any potential markdown wrapping just in case, though mimeType helps
      const cleanText = text.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      const data = JSON.parse(cleanText);
      return {
        en: data.en || "Error generating English content.",
        zh: data.zh || "生成中文内容时出错。"
      };
    } catch (e) {
      console.error("JSON Parse Error:", e);
      return {
        en: text,
        zh: text
      };
    }

  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return null;
  }
};
