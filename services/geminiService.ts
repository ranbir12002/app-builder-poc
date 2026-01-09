import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AIResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStoreBranding = async (
  companyName: string, 
  userDescription: string
): Promise<AIResponse | null> => {
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }

  const schema: Schema = {
    type: Type.OBJECT,
    properties: {
      tagline: {
        type: Type.STRING,
        description: "A catchy, short marketing slogan for the homepage hero section.",
      },
      short_description: {
        type: Type.STRING,
        description: "A refined, professional 2-sentence description of the business.",
      },
      suggested_primary_color: {
        type: Type.STRING,
        description: "A hex color code suitable for the brand identity (e.g., #FF5733).",
      },
      suggested_accent_color: {
        type: Type.STRING,
        description: "A complementary hex color code for buttons and highlights.",
      },
      product_categories: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of 4 product categories relevant to this business.",
      },
    },
    required: ["tagline", "short_description", "suggested_primary_color", "suggested_accent_color", "product_categories"],
  };

  try {
    const prompt = `
      Act as a professional brand strategist. 
      I am creating a mobile e-commerce app for a company named "${companyName}".
      Context provided by user: "${userDescription}".
      
      Please generate a creative branding profile for this app.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: "You are a UI/UX expert helping to build demo apps.",
      },
    });

    const text = response.text;
    if (!text) return null;

    return JSON.parse(text) as AIResponse;

  } catch (error) {
    console.error("Gemini generation error:", error);
    return null;
  }
};
