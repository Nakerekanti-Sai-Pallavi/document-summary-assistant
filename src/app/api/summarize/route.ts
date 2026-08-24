import { NextRequest, NextResponse } from "next/server";
import { generateAiSummary } from "@/lib/gemini";
import { SummaryLength } from "@/types";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, length, apiKey } = body as {
      text: string;
      length?: SummaryLength;
      apiKey?: string;
    };

    if (!text || typeof text !== "string" || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Text content is required for summarization." },
        { status: 400 }
      );
    }

    const summaryMode: SummaryLength = length || "medium";
    const result = await generateAiSummary(text, summaryMode, apiKey);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error: any) {
    console.error("Summarization API Route Error:", error);
    return NextResponse.json(
      {
        error: error?.message || "Failed to generate summary.",
      },
      { status: 500 }
    );
  }
}
