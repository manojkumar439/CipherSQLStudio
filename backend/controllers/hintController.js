import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const getHint = async (req, res) => {
    const { question, currentQuery, schema } = req.body;

    if (!question) {
        return res.status(400).json({ message: 'Missing question context' });
    }

    const prompt = `
You are an expert SQL teacher. The student is trying to solve the following assignment:
Question: "${question}"

Here is the database schema they are working with:
${JSON.stringify(schema, null, 2)}

Here is the student's current query attempt (might be empty):
"${currentQuery || ''}"

Please provide a helpful hint to guide the student towards the correct answer. 
CRITICAL RULES:
1. Do NOT provide the complete correct SQL query.
2. If their current query has a syntax error or logical flaw, point it out gently.
3. Keep the hint concise (1-3 sentences max).
4. Focus on pedagogical value—explain the concept they need to apply (e.g., "Consider using a JOIN between X and Y" or "You're missing a WHERE group").
`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        const hintText = response.text || "Sorry, I couldn't generate a hint at this time.";
        res.json({ hint: hintText });
    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ message: 'Failed to generate hint', error: error.message });
    }
};
