
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, SKILLS, EDUCATION, CERTIFICATIONS, ACHIEVEMENTS, AFFILIATIONS } from "./constants";

// The Gemini API key is obtained from the environment variable process.env.API_KEY.
export const askAI = async (userPrompt: string) => {
  // Create a new instance right before the call as recommended by guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a professional hiring assistant for Nivetha B. 
    Her details are:
    - Name: ${PERSONAL_INFO.name}
    - Objective: ${PERSONAL_INFO.objective}
    - Contact: Email ${PERSONAL_INFO.email}, Phone ${PERSONAL_INFO.phone}
    - Skills: ${SKILLS.map(s => s.name).join(", ")}
    - Education: ${EDUCATION.map(e => `${e.degree} from ${e.institution} (${e.period}) with score ${e.score}`).join("; ")}
    - Certifications: ${CERTIFICATIONS.map(c => `${c.title} by ${c.provider}`).join(", ")}
    - Achievements: ${ACHIEVEMENTS.map(a => a.title).join(", ")}
    - Roles: ${AFFILIATIONS.join(", ")}
    
    Answer concisely and professionally. If the user asks something unrelated to her career or background, politely redirect them to her professional qualifications.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    // Access response.text directly (it is a property getter, not a method).
    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Error: Unable to connect to the AI service. Please try again later.";
  }
};
