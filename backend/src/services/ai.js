
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

// 1. Zod Schema
const interviewReportSchema = z.object({
  title: z.string(),
  matchScore: z.number().min(0).max(100),

  technicalQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    })
  ),

  behavioralQuestions: z.array(
    z.object({
      question: z.string(),
      intention: z.string(),
      answer: z.string(),
    })
  ),

  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    })
  ),

  preparationPlan: z.array(
    z.object({
      day: z.number().int().min(1).max(7),
      focus: z.string(),
      tasks: z.array(z.string()),
    })
  ).length(7),
});

// 2. Gemini Configuration
const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

// 3. Fallback Report
function buildFallbackInterviewReport() {
  return {
    title: "Interview Report",
    matchScore: 60,

    technicalQuestions: [
      {
        question: "Explain JavaScript closures.",
        intention: "Check JavaScript fundamentals.",
        answer: "Explain lexical scope and inner functions.",
      },
    ],

    behavioralQuestions: [
      {
        question: "Tell me about a challenge you faced.",
        intention: "Assess problem solving.",
        answer: "Use the STAR method.",
      },
    ],

    skillGaps: [
      {
        skill: "Advanced React",
        severity: "medium",
      },
    ],

    preparationPlan: [
      {
        day: 1,
        focus: "JavaScript",
        tasks: ["Revise fundamentals", "Practice coding"],
      },
      {
        day: 2,
        focus: "React",
        tasks: ["Revise hooks", "Build a mini project"],
      },
      {
        day: 3,
        focus: "Node.js",
        tasks: ["Revise Express", "Practice APIs"],
      },
      {
        day: 4,
        focus: "MongoDB",
        tasks: ["Practice queries", "Learn aggregation"],
      },
      {
        day: 5,
        focus: "DSA",
        tasks: ["Practice arrays", "Solve HashMap problems"],
      },
      {
        day: 6,
        focus: "Projects",
        tasks: ["Revise projects", "Practice explanations"],
      },
      {
        day: 7,
        focus: "Mock Interview",
        tasks: ["Practice technical questions", "Prepare HR answers"],
      },
    ],
  };
}

// 4. Generate Interview Report
async function GenInterview({
  resume,
  selfDescription,
  jobDescription,
}) {
  try {
    if (!process.env.GOOGLE_GENAI_API_KEY) {
      throw new Error("Gemini API key is missing");
    }

    const prompt = `
You are an experienced technical interviewer.

Analyze the candidate based on the following information.

RESUME:
${resume}

SELF DESCRIPTION:
${selfDescription}

JOB DESCRIPTION:
${jobDescription}

Generate an interview preparation report.

Requirements:
1. Give a realistic matchScore between 0 and 100.
2. Generate 8 technical questions with answers.
3. Generate 5 behavioral questions with answers.
4. Identify relevant skill gaps.
5. Create exactly 7 preparation days.
6. Each preparation day must contain day, focus, and tasks.
7. Keep answers clear and interview-friendly.
8. Return valid JSON only.

Use exactly this JSON structure:

{
  "title": "Interview Report",
  "matchScore": 75,
  "technicalQuestions": [
    {
      "question": "Question here",
      "intention": "Why this question is asked",
      "answer": "Expected answer"
    }
  ],
  "behavioralQuestions": [
    {
      "question": "Question here",
      "intention": "Why this question is asked",
      "answer": "Expected answer"
    }
  ],
  "skillGaps": [
    {
      "skill": "React",
      "severity": "medium"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "JavaScript",
      "tasks": ["Revise concepts", "Practice coding"]
    }
  ]
}

Return exactly 7 preparationPlan objects.
Severity must be low, medium, or high.
Do not return Markdown or code fences.
`;

    // 5. Gemini API Call
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    // 6. Parse JSON
    const report = JSON.parse(response.text);

    // 7. Validate using Zod
    const validatedReport = interviewReportSchema.parse(report);

    return validatedReport;

  } catch (error) {
    console.error("Interview Report Error:", error.message);

    return buildFallbackInterviewReport();
  }
}

export default GenInterview;
