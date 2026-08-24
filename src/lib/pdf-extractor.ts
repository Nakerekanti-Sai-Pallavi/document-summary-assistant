import pdfParse from "pdf-parse";
import { ExtractionResult } from "@/types";

export async function extractTextFromPdfBuffer(
  buffer: Buffer
): Promise<ExtractionResult> {
  try {
    const data = await pdfParse(buffer, {
      max: 50, // parse up to 50 pages
    });

    let cleanedText = data.text || "";
    // Normalize unicode spaces and clean up excessive blank lines
    cleanedText = cleanedText
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    return {
      text: cleanedText,
      pageCount: data.numpages || 1,
      extractedVia: "pdf_parser",
    };
  } catch (error: any) {
    console.error("PDF Parsing Error:", error);
    throw new Error(
      `Failed to parse PDF document: ${error?.message || "Unknown error"}`
    );
  }
}
