export type SummaryLength = "short" | "medium" | "long";

export type DocumentType = "pdf" | "image" | "text";

export interface DocumentStats {
  wordCount: number;
  charCount: number;
  estimatedReadingTimeMinutes: number;
  pageCount?: number;
}

export type KeyPointCategory =
  | "takeaway"
  | "action_item"
  | "key_metric"
  | "deadline"
  | "decision";

export interface KeyPoint {
  id: string;
  text: string;
  category: KeyPointCategory;
  importance: "high" | "medium" | "low";
}

export type ImprovementCategory =
  | "clarity"
  | "structure"
  | "grammar"
  | "actionable"
  | "missing_info";

export interface ImprovementSuggestion {
  id: string;
  category: ImprovementCategory;
  title: string;
  explanation: string;
  exampleBefore?: string;
  exampleAfter?: string;
  priority: "high" | "medium" | "low";
}

export interface SummaryResponse {
  overview: string;
  bulletPoints: string[];
  keyPoints: KeyPoint[];
  suggestions: ImprovementSuggestion[];
  sentimentOrTone?: string;
  targetAudience?: string;
  modelUsed: string;
  processingTimeMs: number;
}

export interface ExtractionResult {
  text: string;
  pageCount?: number;
  ocrConfidence?: number;
  extractedVia: "pdf_parser" | "ocr_engine" | "sample_data";
}

export type ProcessingStage =
  | "idle"
  | "uploading"
  | "extracting_text"
  | "running_ocr"
  | "summarizing"
  | "complete"
  | "error";

export interface ProcessingProgress {
  stage: ProcessingStage;
  percent: number;
  message: string;
}

export interface SampleDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  fileName: string;
  type: "pdf" | "image";
  textContent: string;
}
