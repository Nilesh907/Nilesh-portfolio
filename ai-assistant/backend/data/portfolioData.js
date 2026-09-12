const portfolioData = {
    personal: {
        name: "Nilesh Sen",
        role: "Backend Developer",
        location: "Indore, India",
        email: "YOUR_EMAIL_HERE",
        github: "Nilesh907",
        linkedin: "nilesh-sen-463113284"
    },

    education: {
        degree: "B.Tech Computer Science",
        college: "Chameli Devi Group of Institutions, Indore",
        batch: "2023-2027"
    },

    skills: {
        languages: [
            "JavaScript",
            "Python"
        ],
        backend: [
            "Node.js",
            "Express.js",
            "REST APIs"
        ],
        databases: [
            "MongoDB",
            "SQL"
        ],
        tools: [
            "Git",
            "GitHub"
        ],
        ai: [
            "LLM APIs",
            "Prompt Engineering",
            "RAG",
            "Function Calling",
            "AI Agents"
        ]
    },

    projects: [
        {
            name: "Secure Online Exam System",
            alias: "ExamShield",
            description:
                "A secure online examination system designed to protect examination papers and manage secure exam workflows.",
            technologies: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "EJS",
                "Bootstrap"
            ],
            features: [
                "Authentication",
                "Role-Based Access Control",
                "JWT exam tokens",
                "AES-256-GCM encryption",
                "Audit logging",
                "Exam security and risk detection"
            ]
        },

        {
            name: "FinTrack",
            description:
                "An AI-powered finance management application for tracking transactions, budgets and generating intelligent financial insights.",
            technologies: [
                "Node.js",
                "Express.js",
                "MongoDB",
                "EJS",
                "AI"
            ],
            features: [
                "Transaction management",
                "Budget management",
                "Spending analysis",
                "Budget advisor",
                "Anomaly detection",
                "Financial what-if simulation",
                "Micro-spending intelligence",
                "Payment webhook simulation"
            ]
        }
    ],

    career: {
        targetRole: "Backend Developer",
        interestedIn: [
            "Backend Development",
            "Node.js",
            "AI-powered backend systems",
            "REST API development"
        ]
    }
};

module.exports = portfolioData;