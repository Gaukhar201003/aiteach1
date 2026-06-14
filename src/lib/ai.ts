import { GoogleGenAI } from "@google/genai";

const apiKey = 
  (import.meta as any).env?.VITE_GEMINI_API_KEY || 
  (process.env as any).GEMINI_API_KEY || 
  "";

export const ai = new GoogleGenAI({ 
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

export const MODELS = {
  TEXT: "gemini-3.5-flash",
  PRO: "gemini-3.5-flash",
};

