import express from "express";

const router = express.Router();

const GEMINI_MODEL = "gemini-3.5-flash-lite";

async function callGemini({ systemInstruction, contents, temperature = 0.4, maxOutputTokens = 1500, responseMimeType }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in backend .env");
  }

  const body = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens,
    },
  };

  if (systemInstruction) {
    body.systemInstruction = { parts: [{ text: systemInstruction }] };
  }
  if (responseMimeType) {
    body.generationConfig.responseMimeType = responseMimeType;
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      const data = await response.json();
      const parts = data.candidates?.[0]?.content?.parts || [];
      return parts.map((p) => p.text || "").join("").trim();
    }

    const errText = await response.text();
    if (response.status === 503 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 800));
      continue;
    }
    throw new Error(`Gemini API error (${response.status}): ${errText}`);
  }
}

// POST /api/ai/optimize - Get AI-optimized code for a problem
router.post("/optimize", async (req, res) => {
  try {
    const { code, language, problemTitle, problemDescription } = req.body;

    if (!code || !problemTitle) {
      return res.status(400).json({ message: "code and problemTitle are required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        optimizedCode: code,
        explanation: "AI optimization requires GEMINI_API_KEY in backend .env.",
        timeComplexity: "N/A",
        spaceComplexity: "N/A",
        approach: "Configure GEMINI_API_KEY to unlock AI optimization.",
        aiEnabled: false,
      });
    }

    const prompt = `You are an expert competitive programmer. Given the following problem and user's code, provide an optimized solution.

Problem: ${problemTitle}
${problemDescription ? `Description: ${problemDescription}` : ""}

User's Code (${language || "javascript"}):
\`\`\`
${code}
\`\`\`

Respond ONLY with valid JSON:
{
  "optimizedCode": "the optimized solution code here in ${language || "javascript"}",
  "explanation": "brief explanation of optimizations made",
  "timeComplexity": "O(n) or similar",
  "spaceComplexity": "O(1) or similar",
  "approach": "name of the algorithm/approach used"
}`;

    const textContent = await callGemini({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      temperature: 0.3,
      maxOutputTokens: 1800,
      responseMimeType: "application/json",
    });

    let parsed;
    try {
      const cleaned = textContent.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      parsed = {
        optimizedCode: code,
        explanation: textContent,
        timeComplexity: "See explanation",
        spaceComplexity: "See explanation",
        approach: "AI Analysis",
      };
    }

    res.json({ ...parsed, aiEnabled: true });
  } catch (error) {
    console.error("AI optimize error:", error.message);
    res.status(502).json({ message: "AI service error", detail: error.message });
  }
});

// POST /api/ai/interview - Interactive AI Mock Interviewer
router.post("/interview", async (req, res) => {
  try {
    const {
      messages = [],
      company = "General Tech",
      topic = "Data Structures & Algorithms",
      difficulty = "Medium",
      action = "reply",
    } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ message: "GEMINI_API_KEY is not configured in backend .env" });
    }

    const systemInstruction = `You are a senior software engineer conducting a realistic 45-minute technical coding interview${
      company ? ` at ${company}` : ""
    }.
Focus area: ${topic}. Target difficulty: ${difficulty}.

Guidelines:
- Keep responses concise, structured, and realistic like a live interviewer.
- When starting a session, present ONE clear ${difficulty}-level coding/algorithmic problem (with brief constraints and 1 example) and ask the candidate how they would approach it.
- During the conversation, evaluate their approach, ask probing follow-up questions about edge cases and Time/Space complexity, or give a small hint if they are stuck—do NOT dump the full solution prematurely.
- If asked for final evaluation, provide a clear rubric covering: Problem Solving, Code Quality, Complexity Analysis, and Overall Hire Recommendation.`;

    const contents = [];

    if (action === "start" || messages.length === 0) {
      contents.push({
        role: "user",
        parts: [
          {
            text: `Start a new ${difficulty} mock interview${company ? ` tailored to ${company}` : ""} on ${topic}. Present the problem and ask for my initial approach.`,
          },
        ],
      });
    } else {
      for (const m of messages) {
        if (m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string") {
          contents.push({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          });
        }
      }
      if (action === "evaluate") {
        contents.push({
          role: "user",
          parts: [{ text: "Please end the interview now and give me my structured evaluation and feedback." }],
        });
      }
    }

    const reply = await callGemini({
      systemInstruction,
      contents,
      temperature: 0.5,
      maxOutputTokens: 1200,
    });

    res.json({ reply, model: GEMINI_MODEL });
  } catch (error) {
    console.error("AI interview error:", error.message);
    res.status(502).json({ message: "AI interview service error", detail: error.message });
  }
});

export default router;
