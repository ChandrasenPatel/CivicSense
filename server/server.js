import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();

const app = express();

app.use(
    cors({
        origin: process.env.CLIENT_URL,
    })
);

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "CivicSense API is running.",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/reports", reportRoutes);

const startServer = async () => {
    if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
        console.error("Missing MONGO_URI or JWT_SECRET in .env");
        process.exit(1);
    }

    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`CivicSense API running on port ${PORT}`);
    });
};

startServer();