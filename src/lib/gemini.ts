import {
  SummaryLength,
  SummaryResponse,
  KeyPoint,
  ImprovementSuggestion,
} from "@/types";
import { generateFallbackSummary } from "./fallback-summarizer";

export async function generateAiSummary(
  text: string,
  length: SummaryLength = "medium",
  userApiKey?: string
): Promise<SummaryResponse> {
  const apiKey = userApiKey || process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === "") {
    console.log("No Gemini API key provided. Using built-in NLP engine.");
    return generateFallbackSummary(text, length);
  }

  const startTime = Date.now();

  const lengthInstructions = {
    short:
      "Generate a very concise summary (2-3 sentences overview and exactly 3 high-impact bullet points). Focus strictly on top-level conclusions and essential facts.",
    medium:
      "Generate a balanced, comprehensive summary (3-4 sentences executive synopsis and 5-6 structured bullet points covering background, findings, key figures, and decisions).",
    long:
      "Generate a detailed, multi-section in-depth summary (5-6 sentences executive synthesis and 8-10 granular bullet points covering context, methodologies, all notable metrics, operational nuances, risk factors, and strategic outcomes).",
  }[length];

  const systemPrompt = `You are an elite Document Intelligence and Executive Summarization Assistant.
Your task is to analyze the extracted document text, generate a high-quality smart summary matching the specified length, extract critical key points, and provide constructive document improvement suggestions.

DOCUMENT TEXT:
"""
${text.slice(0, 25000)}
"""

REQUIREMENTS:
1. Length mode: ${length.toUpperCase()}
${lengthInstructions}
2. Extract high-priority Key Points categorized as "takeaway", "action_item", "key_metric", "deadline", or "decision".
3. Provide 3-4 actionable Document Improvement Suggestions categorized as "clarity", "structure", "grammar", "actionable", or "missing_info" with concrete before/after examples where helpful.
4. Detect the tone/sentiment and intended audience.

You MUST reply ONLY with valid, raw JSON with no markdown backticks around the JSON. The JSON must adhere to this exact schema:
{
  "overview": "A cohesive executive summary paragraph",
  "bulletPoints": ["Bullet point 1", "Bullet point 2", "Bullet point 3"],
  "keyPoints": [
    {
      "id": "kp-1",
      "text": "Specific key point text",
      "category": "takeaway" | "action_item" | "key_metric" | "deadline" | "decision",
      "importance": "high" | "medium" | "low"
    }
  ],
  "suggestions": [
    {
      "id": "sug-1",
      "category": "clarity" | "structure" | "grammar" | "actionable" | "missing_info",
      "title": "Concise title of suggestion",
      "explanation": "Actionable feedback explaining why and how to improve",
      "exampleBefore": "Optional snippet from text",
      "exampleAfter": "Optional revised version",
      "priority": "high" | "medium" | "low"
    }
  ],
  "sentimentOrTone": "e.g. Professional & Analytical",
  "targetAudience": "e.g. Executive Board & Engineering Leads"
}`;

  try {
    const model = "gemini-1.5-flash";
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: systemPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.warn(
        `Gemini API returned status ${response.status}: ${errorText}. Falling back to NLP engine.`
      );
      return generateFallbackSummary(text, length);
    }

    const data = await response.json();
    const candidateText =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    if (!candidateText) {
      return generateFallbackSummary(text, length);
    }

    // Clean any potential markdown wrapper
    const jsonCleaned = candidateText
      .replace(/^```json\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();

    const parsed = JSON.parse(jsonCleaned);

    return {
      overview: parsed.overview || "Summary generated successfully.",
      bulletPoints: Array.isArray(parsed.bulletPoints) ? parsed.bulletPoints : [],
      keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : [],
      suggestions: Array.isArray(parsed.suggestions) ? parsed.suggestions : [],
      sentimentOrTone: parsed.sentimentOrTone || "Formal / Professional",
      targetAudience: parsed.targetAudience || "General Readers",
      modelUsed: `Google Gemini 1.5 Flash`,
      processingTimeMs: Date.now() - startTime,
    };
  } catch (err: any) {
    console.error("Error invoking Gemini API:", err);
    // Graceful fallback to offline NLP summarizer
    return generateFallbackSummary(text, length);
  }
}
