import { getGeminiAnswer } from "./geminServices.js";

// Controller to handle asking a question to Gemini
export const askGemini = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        const answer = await getGeminiAnswer(question);
        res.json({ answer });        
    } catch (error) {
        console.error("Gemini Controller Error:", error.message);
        res.status(500).json({ error: "Something went wrong" });
    }
};
