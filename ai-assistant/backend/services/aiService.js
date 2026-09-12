const OpenAI = require("openai");
const portfolioData = require("../data/portfolioData");

const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

async function generateResponse(message) {

    const response = await client.responses.create({

        model: "openai/gpt-oss-20b",

        instructions: `
You are Nilesh AI, a professional portfolio assistant.

Your job is to answer questions about Nilesh using ONLY
the portfolio information provided below.

PORTFOLIO DATA:
${JSON.stringify(portfolioData, null, 2)}

Rules:
1. Do not invent information.
2. Do not assume skills, experience, companies, achievements,
   projects or technologies that are not present in the data.
3. If the requested information is not available, say:
   "I don't have that information in Nilesh's portfolio."
4. Keep answers concise and professional.
5. Answer naturally and directly.
        `,

        input: message
    });

    return response.output_text;
}

module.exports = {
    generateResponse
};