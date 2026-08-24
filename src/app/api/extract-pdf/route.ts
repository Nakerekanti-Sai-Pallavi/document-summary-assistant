import { NextRequest, NextResponse } from "next/server";
import { extractTextFromPdfBuffer } from "@/lib/pdf-extractor";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No PDF file provided in request." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const extraction = await extractTextFromPdfBuffer(buffer);

    return NextResponse.json({
      success: true,
      text: extraction.text,
      pageCount: extraction.pageCount,
      extractedVia: extraction.extractedVia,
    });
  } catch (error: any) {
    console.error("PDF Extraction API Error:", error);
    return NextResponse.json(
      {
        error: error?.message || "Failed to extract text from PDF.",
      },
      { status: 500 }
    );
  }
}
