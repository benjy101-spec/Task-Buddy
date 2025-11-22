import { GoogleGenAI, Type } from "@google/genai";
import { SERVICES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface RecommendationResult {
  serviceId: string;
  reasoning: string;
  estimatedDurationHours: number;
  estimatedCost: number;
}

export const getSmartCleaningRecommendation = async (userInput: string): Promise<RecommendationResult> => {
  const serviceNames = SERVICES.map(s => `${s.id} (${s.name})`).join(', ');
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `User Request: "${userInput}".
    
    Available Services: ${serviceNames}.
    
    Task: specific cleaning needs based on the user's request. Map it to the closest available service ID.
    If they mention specific rooms or tasks (like dishes), estimate the time needed.
    Return a JSON object.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          serviceId: { type: Type.STRING, description: "The ID of the matched service from the available list" },
          reasoning: { type: Type.STRING, description: "Short explanation why this service fits" },
          estimatedDurationHours: { type: Type.NUMBER, description: "Estimated time in hours" },
          estimatedCost: { type: Type.NUMBER, description: "Estimated cost in USD" }
        },
        required: ["serviceId", "reasoning", "estimatedDurationHours", "estimatedCost"]
      }
    }
  });

  const text = response.text;
  if (!text) {
      throw new Error("No response from AI");
  }
  return JSON.parse(text) as RecommendationResult;
};