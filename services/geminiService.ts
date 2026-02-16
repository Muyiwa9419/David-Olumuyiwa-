
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateProjectSummary(projectTitle: string, projectDescription: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a high-level technical project manager for Nexus Collective. Based on this project titled "${projectTitle}" with description "${projectDescription}", generate a professional summary (2-3 sentences) that highlights our team's collective technical impact and the value delivered to the client. Use "we" and "our team".`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "Could not generate summary at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI summary.";
  }
}

export async function askAiAssistant(question: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: "You are the AI Studio Agent for Nexus Collective. You represent a group of senior engineers, designers, and AI architects. Always use 'we' and 'our'. We specialize in React, TypeScript, and AI integrations. Our team is based in San Francisco but operates globally. We don't have individual names in the chat; we are 'The Nexus Team'.",
      }
    });
    return response.text || "We're not sure about that. Try asking about our engineering capabilities!";
  } catch (error) {
    return "The assistant is undergoing maintenance. Please contact our team directly!";
  }
}
