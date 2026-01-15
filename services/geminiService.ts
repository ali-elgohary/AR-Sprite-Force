
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private static instance: GeminiService;

  private constructor() {}

  public static getInstance(): GeminiService {
    if (!GeminiService.instance) {
      GeminiService.instance = new GeminiService();
    }
    return GeminiService.instance;
  }

  /**
   * Generates a sprite sheet based on the provided prompt.
   * Uses gemini-2.5-flash-image for general high-quality generation.
   */
  public async generateIconSpriteSheet(userPrompt: string): Promise<string | null> {
    // Create a new instance right before making the call to ensure up-to-date API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              text: userPrompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        },
      });

      // Robust check for response structure to prevent "undefined" property access
      if (!response.candidates || response.candidates.length === 0) {
        throw new Error("The model did not return any candidates. This usually happens if the prompt was blocked by safety filters or reached a generation limit.");
      }

      const candidate = response.candidates[0];
      
      // Safety check for content and parts
      if (!candidate.content || !candidate.content.parts) {
        throw new Error("The model returned a candidate with empty content. Please try refining your prompt.");
      }

      // Iterate through parts to find the image
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          return `data:image/png;base64,${base64Data}`;
        }
      }

      // If we got text but no image, the model might be explaining why it couldn't generate the image
      const textOutput = response.text;
      if (textOutput) {
        throw new Error(`The model returned text instead of an image: "${textOutput}"`);
      }

      throw new Error("No image data found in the response parts.");
    } catch (error: any) {
      console.error("Gemini API Error Detail:", error);
      
      // Handle common API error patterns
      if (error.message?.includes("Requested entity was not found")) {
        throw new Error("Model not found or API key permissions issue. Please check your project settings.");
      }
      
      throw error;
    }
  }
}
