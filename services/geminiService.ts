
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => {
  if (!process.env.API_KEY) return null;
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const searchSpecies = async (query: string) => {
  const ai = getAI();
  if (!ai) return null;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a detailed field guide entry for the species: "${query}". Include common name, scientific name, conservation status, a 2-sentence description, and 3 "Nerd Facts" (unique biological or ecological traits).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commonName: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            conservationStatus: { type: Type.STRING },
            description: { type: Type.STRING },
            nerdFacts: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            habitatType: { type: Type.STRING }
          },
          required: ["commonName", "scientificName", "conservationStatus", "description", "nerdFacts"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text.trim());
  } catch (error) {
    console.error("Gemini Species Search Failed:", error);
    return null;
  }
};

export const findTrailsNear = async (location: string) => {
  // Placeholder for future Geolocation-AI integration
  return [];
};
