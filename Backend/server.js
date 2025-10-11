import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import geminiRouter from "./router/geminiRouter.js";

// Load environment variables from .env file
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5051;


// ✅ enable CORS for frontend (React / other port)
app.use(
  cors({
    origin: true, // frontend ka URL
    methods: ["GET", "POST"],
    credentials: true,
  })
);

app.use(express.json());

// API routes
app.use("/api/gemini", geminiRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
