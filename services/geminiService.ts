
import { GoogleGenAI, Type } from "@google/genai";
import type { TranslationResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    translatedCode: {
      type: Type.STRING,
      description: 'The translated code in the target language. The code should be complete and ready to run.'
    },
    explanation: {
      type: Type.STRING,
      description: 'A detailed, step-by-step explanation of the translation in Markdown format. Compare concepts directly (e.g., "The COBOL PERFORM UNTIL is equivalent to a do-while loop in Java").'
    },
    bestPractices: {
      type: Type.STRING,
      description: 'Suggestions for modernizing the logic or architecture, in Markdown format. For example, replacing file I/O with API calls or database access.'
    }
  },
  required: ['translatedCode', 'explanation', 'bestPractices']
};

const getPrompt = (sourceCode: string, sourceLang: string, targetLang: string, locale: 'pt-br' | 'en'): string => {
  const languageInstruction = locale === 'pt-br' 
    ? "A explicação e as melhores práticas devem ser fornecidas em Português do Brasil."
    : "The explanation and best practices must be provided in English.";

  return `
    As an expert software architect specializing in migrating legacy mainframe systems to modern platforms, your task is to help an experienced mainframe developer understand the modern equivalent of their code.

    Translate the following ${sourceLang} code snippet to ${targetLang}.

    Provide a detailed, step-by-step explanation of the translation, comparing mainframe concepts to modern paradigms. Also, suggest modern best practices for the translated code's logic.
    
    ${languageInstruction}

    Return the output ONLY in the specified JSON format.

    ${sourceLang} code to translate:
    \`\`\`${sourceLang.toLowerCase()}
    ${sourceCode}
    \`\`\`
  `;
};


export async function translateAndExplainCode(sourceCode: string, sourceLang: string, targetLang: string, locale: 'pt-br' | 'en'): Promise<TranslationResult> {
  const prompt = getPrompt(sourceCode, sourceLang, targetLang, locale);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
    });

    const jsonString = response.text.trim();
    const parsedResult: TranslationResult = JSON.parse(jsonString);
    
    // Basic validation
    if (!parsedResult.translatedCode || !parsedResult.explanation || !parsedResult.bestPractices) {
      throw new Error("Invalid response structure from API.");
    }
    
    return parsedResult;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get a valid response from the AI model.");
  }
}
