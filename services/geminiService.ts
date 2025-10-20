
import { GoogleGenAI, Type } from "@google/genai";
import type { QuizQuestion } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            question: {
                type: Type.STRING,
                description: 'The quiz question.'
            },
            options: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                },
                description: 'An array of 4 possible answers.'
            },
            correctAnswer: {
                type: Type.STRING,
                description: 'The correct answer, which must be one of the strings from the options array.'
            }
        },
        required: ['question', 'options', 'correctAnswer'],
    }
};


export const generateQuiz = async (text: string): Promise<QuizQuestion[]> => {
    try {
        const prompt = `
Based on the following text, generate exactly 5 multiple-choice questions. Each question must have 4 distinct options, with one clear correct answer. The questions should cover a range of comprehension skills, including:
1.  Main idea or summary.
2.  Specific details or facts mentioned in the text.
3.  Vocabulary in context (what does a word mean in this passage?).
4.  Inference (what can be concluded, even if not explicitly stated?).
5.  A true/false statement converted into a multiple-choice question (e.g., "Which of the following statements about [topic] is true?").

Ensure the correct answer is one of the provided options. Do not repeat questions. Provide the output in the specified JSON format.

Text:
---
${text}
---
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: quizSchema,
                temperature: 0.7,
            },
        });

        const jsonResponse = response.text.trim();
        const quizData = JSON.parse(jsonResponse);
        
        if (!Array.isArray(quizData) || quizData.length === 0) {
            throw new Error("AI failed to generate a valid quiz. The response was empty or not an array.");
        }
        
        // Basic validation
        const validatedQuiz = quizData.filter(q => 
            q.question && Array.isArray(q.options) && q.options.length === 4 && q.correctAnswer && q.options.includes(q.correctAnswer)
        );

        if (validatedQuiz.length < 3) { // Expect at least a few good questions
            throw new Error("AI generated insufficient valid questions. Please try with a different text.");
        }

        return validatedQuiz as QuizQuestion[];

    } catch (error) {
        console.error("Error generating quiz:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate quiz. Gemini API error: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the quiz.");
    }
};
