
import { GoogleGenAI, Type } from "@google/genai";
import { Product, UserAction, RecommendationResult } from "../types";
import { MOCK_PRODUCTS } from "../constant";

export const getRecommendations = async (
  userHistory: UserAction[],
  allProducts: Product[]
): Promise<RecommendationResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Format history for the prompt
  const historyDescription = userHistory.map(h => {
    const product = allProducts.find(p => p.id === h.productId);
    return `${h.type.toUpperCase()} on "${product?.name}" (Category: ${product?.category})`;
  }).join(", ");

  const prompt = `
    System Context: You are a state-of-the-art E-commerce Recommendation Engine.
    You use a mix of Content-Based Filtering (matching item attributes) and 
    Collaborative-like logic (inferring user intent from behavior patterns).

    Product Catalog:
    ${JSON.stringify(allProducts.map(p => ({ id: p.id, name: p.name, category: p.category, tags: p.tags })))}

    User History:
    ${historyDescription || "No history yet. Suggest popular diverse items."}

    Task:
    1. Analyze the user's interests based on their views, likes, and cart actions.
    2. Recommend exactly 4 product IDs from the catalog that this user is most likely to buy next.
    3. Provide a brief one-sentence reason for these recommendations.

    Return JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendedIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exactly 4 product IDs."
            },
            reasoning: {
              type: Type.STRING,
              description: "Explanation of why these were chosen."
            }
          },
          required: ["recommendedIds", "reasoning"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    return result;
  } catch (error) {
    console.error("Gemini recommendation error:", error);
    // Fallback logic: return top 4 products if API fails
    return {
      recommendedIds: allProducts.slice(0, 4).map(p => p.id),
      reasoning: "Showing popular items due to connection error."
    };
  }
};
