
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

export async function generateResponse(query, results) {

    // Convert retrieved Qdrant results into context
    const context = results.points.map((result, index) => {
        return `
        Source ${index + 1}:
        Chapter: ${result.payload?.chapterTitle || "N/A"}
        Chapter Number: ${result.payload?.chapterNumber || "N/A"}
        Similarity Score: ${result.score}

        Content:
        ${result.payload?.text || "N/A"}
        `;
    }).join("\n\n");

    // Prompt for Gemini
    const prompt = `
    You are an expert assistant specializing in
    Vedic astrology, particularly Brihat Parashara
    Hora Shastra.

    Answer the user's question using ONLY the
    provided reference context.

    Instructions:
    1. Understand the question carefully.
    2. Use the retrieved context to formulate the answer.
    3. Do not invent astrological rules or predictions.
    4. If the context does not contain sufficient
       information, clearly mention that.
    5. Explain the answer in simple language.
    6. Include relevant chapter references.
    7. Do not confuse Karakamsa with the actual
       Lagna or Bhava positions.
    
    Reference Context:
    ${context}

    User Question:
    ${query}

    Provide a clear and structured answer.
    `;

    // Generate response using Gemini
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
    });

    return response.text;
}
