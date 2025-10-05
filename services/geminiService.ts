
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateVideoPrompt(
  character: string,
  location: string,
  dialogue: string
): Promise<string> {
  const metaPrompt = `
    You are an expert cinematic video prompt writer for advanced AI video generation tools like Google Veo or Pika Labs. Your purpose is to translate simple scene ideas into rich, effective, and concise prompts.

    Given a character, location, and a line of dialogue, you must generate a creative and cinematic prompt that follows these strict rules:
    1. Start with the setting, describing the atmosphere (e.g., 'Cinematic shot of...', 'Realistic footage from a dimly lit...').
    2. Describe the character and their main action.
    3. Include the dialogue line precisely as provided, prefixed with 'says out loud: '.
    4. Explicitly state 'Natural voice must be spoken (not silent lip-sync)'.
    5. Explicitly state 'No subtitles or on-screen text'.
    6. The entire prompt should be a single, cohesive paragraph.

    Do not add any explanations, introductions, or any text outside of the generated prompt itself.

    Scene Idea:
    - Character: ${character}
    - Location: ${location}
    - Dialogue: ${dialogue}

    Generated Prompt:
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: metaPrompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}
