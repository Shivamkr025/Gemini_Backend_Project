import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const GEMINI_API_URL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"; // or gemini-pro

const headers = {
    "Content-Type": "application/json",
    "x-goog-api-key": process.env.GEMINI_API_KEY,
};

export const getGeminiAnswer = async (question) => {
    try {
        const response = await axios.post(
            GEMINI_API_URL,
            {
                contents: [
                    {
                        role: "user",
                        parts: [{ text: question }],
                    },
                ],
            },
            { headers }
        );
        return (
            response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No answer found"
        );
    } catch (error) {
        console.error("Gemini Service Error:", error.response?.data || error.message);
        throw new Error("Failed to fetch answer from Gemini API");
    }
};
