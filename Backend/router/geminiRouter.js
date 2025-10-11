import express from "express";
import { askGemini } from "../Controller/geminiController.js";

const router = express.Router();

// POST request to ask a question to Gemini
router.post("/ask", askGemini);

export default router;
