
import { GoogleGenAI } from "@google/genai";
import { BuildState } from "./types";

export const getAIAdvice = async (build: BuildState): Promise<string> => {
  // Fix: Initialize GoogleGenAI with exactly { apiKey: process.env.API_KEY } as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const buildSummary = Object.entries(build)
    .filter(([_, component]) => !!component)
    .map(([category, component]) => `${category}: ${component?.brand} ${component?.name} ($${component?.price})`)
    .join('\n');

  const prompt = `
    Act as a professional PC hardware expert. Review this custom PC build and provide:
    1. A summary of the build's overall performance target (e.g., 1440p gaming, workstation, etc.).
    2. Any potential bottlenecks (e.g., weak GPU for a high-end CPU).
    3. Advice on whether the PSU is adequate.
    4. One specific recommendation for improvement.

    Current Build:
    ${buildSummary || "No components selected yet."}

    Keep the response concise, professional, and formatted in Markdown. Use bullet points.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I couldn't generate advice at this time. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI advisor. Please check your configuration.";
  }
};
