const express = require("express");
const rateLimit = require("express-rate-limit");
const { generateResponse } = require("../services/aiService");

const router = express.Router();

const chatLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 10,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

router.post("/", chatLimiter, async (req, res) => {

    try {

        const { message } = req.body;

        if (!message || typeof message !== "string") {
            return res.status(400).json({
                success: false,
                message: "Message is required."
            });
        }

        const answer = await generateResponse(message);

        res.json({
            success: true,
            answer
        });

    } catch (error) {

        console.error("AI Error:", error);

        res.status(500).json({
            success: false,
            message: "AI service is temporarily unavailable."
        });
    }
});

module.exports = router;