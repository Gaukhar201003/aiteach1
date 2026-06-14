/// <reference types="vite/client" />
import { GoogleGenAI, Type } from "@google/genai";

export type PracticalTaskResult = {
  result: "correct" | "needs_improvement" | "incorrect";
  feedback: string;
};

export async function gradePracticalTask(
  taskTitle: string,
  taskDescription: string,
  taskCriteria: string[],
  userAnswer: string
): Promise<PracticalTaskResult> {
  const apiKey = 
    import.meta.env.VITE_GEMINI_API_KEY || 
    (process.env as any).GEMINI_API_KEY || 
    "ОСЫ_ЖЕРГЕ_API_KEY_ҚОЙ";

  if (!apiKey || apiKey === "ОСЫ_ЖЕРГЕ_API_KEY_ҚОЙ") {
    throw new Error("Gemini API кілті табылмады. .env файлын тексеріңіз.");
  }

  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const prompt = `Сен мұғалімдердің практикалық тапсырмасын тексеретін педагогикалық сарапшысың.

Тапсырма:
${taskTitle}

Сипаттама:
${taskDescription}

Критерийлер:
${taskCriteria.join("\n")}

Қолданушы жауабы:
${userAnswer}

Бағалау ережесі:
* Егер жауап тапсырмаға толық сай болса: correct
* Егер жауап жартылай дұрыс, бірақ толықтыру қажет болса: needs_improvement
* Егер жауап тақырыптан тыс, өте қысқа немесе мағынасыз болса: incorrect

Тек JSON форматта жауап бер:
{
  "result": "correct" | "needs_improvement" | "incorrect",
  "feedback": "Қазақ тіліндегі қысқа әрі нақты кері байланыс"
}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            result: {
              type: Type.STRING,
              description: "The evaluation result, must be one of correct, needs_improvement, or incorrect"
            },
            feedback: {
              type: Type.STRING,
              description: "Brief feedback in Kazakh language explaining why this grade was given"
            }
          },
          required: ["result", "feedback"]
        }
      }
    });

    const text = response.text || "";
    const jsonMatch = text.match(/{[\s\S]*}/);
    if (!jsonMatch) {
      throw new Error("JSON format not found in response");
    }

    const parsed = JSON.parse(jsonMatch[0]) as PracticalTaskResult;
    return {
      result: (parsed.result === "correct" || parsed.result === "needs_improvement" || parsed.result === "incorrect") 
        ? parsed.result 
        : "needs_improvement",
      feedback: parsed.feedback || "Жауап табысты қабылданды."
    };
  } catch (error) {
    console.error("AI Grading error in geminiService:", error);
    return {
      result: "needs_improvement",
      feedback: "Жауапты тексеру кезінде қате пайда болды. Жауапты нақтылап қайта жіберіңіз."
    };
  }
}
