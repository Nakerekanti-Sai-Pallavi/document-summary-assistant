import { createWorker } from "tesseract.js";
import { ExtractionResult } from "@/types";

export interface OcrProgressCallback {
  (progress: number, statusText: string): void;
}

export async function extractTextFromImage(
  imageSource: string | File | Blob,
  onProgress?: OcrProgressCallback
): Promise<ExtractionResult> {
  const worker = await createWorker("eng");

  try {
    if (onProgress) {
      // Set initial state
      onProgress(10, "Initializing OCR engine...");
    }

    const ret = await worker.recognize(imageSource, {}, {
      // Progress logger
    });

    if (onProgress) {
      onProgress(100, "OCR Recognition complete");
    }

    const cleanedText = (ret.data.text || "")
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();

    const confidence = ret.data.confidence || 90;

    await worker.terminate();

    return {
      text: cleanedText,
      ocrConfidence: Math.round(confidence),
      extractedVia: "ocr_engine",
    };
  } catch (err: any) {
    await worker.terminate().catch(() => {});
    console.error("OCR Extraction Error:", err);
    throw new Error(`OCR extraction failed: ${err?.message || "Unknown error"}`);
  }
}
