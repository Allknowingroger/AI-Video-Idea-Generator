
import { GoogleGenAI, Type } from "@google/genai";
import { VideoIdea } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const schema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: "A catchy, short title for the video, less than 10 words.",
    },
    veoPrompt: {
      type: Type.STRING,
      description: "A single, concise, and powerful prompt for the Veo text-to-video model, under 250 characters, capturing the essence of the video concept.",
    },
    scenes: {
      type: Type.ARRAY,
      description: "An array of 3 to 5 scene descriptions.",
      items: {
        type: Type.OBJECT,
        properties: {
          sceneNumber: {
            type: Type.INTEGER,
            description: "The sequential number of the scene, starting from 1.",
          },
          visuals: {
            type: Type.STRING,
            description: "A detailed description of the visuals in this scene.",
          },
          narration: {
            type: Type.STRING,
            description: "Optional narration or voice-over for this scene. Can be an empty string if there is no narration.",
          },
        },
        required: ["sceneNumber", "visuals"],
      },
    },
  },
  required: ["title", "veoPrompt", "scenes"],
};

export const generateVideoIdea = async (topic: string, style: string): Promise<VideoIdea> => {
  try {
    const prompt = `
      You are a creative director specializing in short-form video content for advanced text-to-video models like Google Veo.
      Your task is to generate a compelling video concept based on a user's topic and desired visual style.

      **Topic:** "${topic}"
      **Visual Style:** "${style}"

      Based on the topic and style, please generate the following:
      1.  **Video Title:** A catchy and concise title for the video.
      2.  **Veo Prompt:** A single, powerful, and descriptive prompt (under 250 characters) that encapsulates the entire video concept for the Veo model. This prompt should be a masterpiece of visual instruction.
      3.  **Scenes:** A sequence of 3-5 distinct scenes. For each scene, provide a detailed description of the visuals and optional narration.

      Provide the output in the specified JSON format.
    `;

    // Updated model to 'gemini-3-flash-preview' for creative text generation as per guidelines.
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    // Correctly accessing .text property for string output.
    const responseText = response.text.trim();
    const parsedJson = JSON.parse(responseText);
    
    // Basic validation to ensure the response matches the expected structure
    if (!parsedJson.title || !parsedJson.veoPrompt || !Array.isArray(parsedJson.scenes)) {
        throw new Error("Invalid response structure from API.");
    }

    return parsedJson as VideoIdea;
  } catch (error) {
    console.error("Error generating video idea from Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};
