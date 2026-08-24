"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { FileUploadZone } from "@/components/FileUploadZone";
import { SampleDocumentPicker } from "@/components/SampleDocumentPicker";
import { ProcessingStatus } from "@/components/ProcessingStatus";
import { SummaryViewer } from "@/components/SummaryViewer";
import { SuggestionsPanel } from "@/components/SuggestionsPanel";
import { ExtractedTextInspector } from "@/components/ExtractedTextInspector";
import { ApiKeyModal } from "@/components/ApiKeyModal";
import { extractTextFromImage } from "@/lib/ocr";
import {
  DocumentStats,
  ExtractionResult,
  ProcessingProgress,
  SampleDocument,
  SummaryLength,
  SummaryResponse,
} from "@/types";
import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Zap,
  Lightbulb,
  BookOpen,
} from "lucide-react";

export default function Home() {
  const [apiKey, setApiKey] = useState<string>("");
  const [isKeyModalOpen, setIsKeyModalOpen] = useState<boolean>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [activeFileName, setActiveFileName] = useState<string>("");
  const [extractedText, setExtractedText] = useState<string>("");
  const [extractionResult, setExtractionResult] =
    useState<ExtractionResult | null>(null);
  const [summaryResult, setSummaryResult] = useState<SummaryResponse | null>(
    null
  );
  const [summaryLength, setSummaryLength] = useState<SummaryLength>("medium");
  const [documentStats, setDocumentStats] = useState<DocumentStats | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<"summary" | "suggestions" | "raw">("summary");
  const [isRegenerating, setIsRegenerating] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [progress, setProgress] = useState<ProcessingProgress>({
    stage: "idle",
    percent: 0,
    message: "",
  });

  // Load API key from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("doc_summarizer_gemini_key");
    if (saved) {
      setApiKey(saved);
    }
  }, []);

  const handleApiKeyChange = (newKey: string) => {
    setApiKey(newKey);
    if (newKey) {
      localStorage.setItem("doc_summarizer_gemini_key", newKey);
    } else {
      localStorage.removeItem("doc_summarizer_gemini_key");
    }
  };

  const calculateStats = (text: string): DocumentStats => {
    const words = text
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0);
    const wordCount = words.length;
    const charCount = text.length;
    const estimatedReadingTimeMinutes = Math.max(
      1,
      Math.ceil(wordCount / 200)
    );
    return {
      wordCount,
      charCount,
      estimatedReadingTimeMinutes,
    };
  };

  const summarizeText = async (
    text: string,
    length: SummaryLength
  ): Promise<SummaryResponse> => {
    const response = await fetch("/api/summarize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        length,
        apiKey: apiKey || undefined,
      }),
    });

    if (!response.ok) {
      throw new Error(`Summarization failed with HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data.success) {
      throw new Error(data.error || "Failed to generate summary");
    }

    return data.data;
  };

  // Main processing pipeline
  const processDocument = async (
    fileToProcess: File | null,
    directText?: string,
    fileName?: string,
    extractedVia?: "pdf_parser" | "ocr_engine" | "sample_data"
  ) => {
    try {
      setErrorMessage(null);
      let text = directText || "";
      let extractionMeta: ExtractionResult = {
        text: "",
        extractedVia: extractedVia || "pdf_parser",
      };

      const resolvedFileName =
        fileName || fileToProcess?.name || "Uploaded Document";
      setActiveFileName(resolvedFileName);

      // STEP 1: Text Extraction & OCR
      if (!directText && fileToProcess) {
        const isPdf =
          fileToProcess.type === "application/pdf" ||
          fileToProcess.name.endsWith(".pdf");

        if (isPdf) {
          setProgress({
            stage: "extracting_text",
            percent: 30,
            message: "Extracting text from PDF document...",
          });

          const formData = new FormData();
          formData.append("file", fileToProcess);

          const res = await fetch("/api/extract-pdf", {
            method: "POST",
            body: formData,
          });

          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(
              errData.error || "Failed to extract text from PDF document."
            );
          }

          const resData = await res.json();
          text = resData.text;
          extractionMeta = {
            text,
            pageCount: resData.pageCount,
            extractedVia: "pdf_parser",
          };
        } else {
          // Scanned image / OCR file
          setProgress({
            stage: "running_ocr",
            percent: 25,
            message: "Initializing Tesseract OCR worker...",
          });

          const ocrResult = await extractTextFromImage(
            fileToProcess,
            (percentVal, statusText) => {
              setProgress({
                stage: "running_ocr",
                percent: Math.min(85, Math.max(30, percentVal)),
                message: statusText || "Recognizing text via OCR...",
              });
            }
          );

          text = ocrResult.text;
          extractionMeta = ocrResult;
        }
      }

      if (!text || text.trim().length === 0) {
        throw new Error(
          "Could not extract readable text from the document. Please ensure the document is clear and contains text."
        );
      }

      setExtractedText(text);
      setExtractionResult(extractionMeta);
      const calculatedStats = calculateStats(text);
      setDocumentStats(calculatedStats);

      // STEP 2: AI Summarization
      setProgress({
        stage: "summarizing",
        percent: 88,
        message: "Generating smart summary...",
      });

      const summary = await summarizeText(text, summaryLength);
      setSummaryResult(summary);
      setActiveTab("summary");

      setProgress({
        stage: "complete",
        percent: 100,
        message: "Analysis complete!",
      });
    } catch (err: any) {
      console.error("Document processing error:", err);
      setErrorMessage(
        err?.message || "An unexpected error occurred while processing the document."
      );
      setProgress({
        stage: "error",
        percent: 0,
        message: "Processing failed",
      });
    }
  };

  const handleFileSelected = (file: File) => {
    setSelectedFile(file);
    setActiveFileName(file.name);
    setSummaryResult(null);
    setExtractedText("");
    setDocumentStats(null);
    setErrorMessage(null);
  };

  const handleClearFile = () => {
    setSelectedFile(null);
    setActiveFileName("");
    setSummaryResult(null);
    setExtractedText("");
    setDocumentStats(null);
    setErrorMessage(null);
    setProgress({ stage: "idle", percent: 0, message: "" });
  };

  const handleSampleSelected = (sample: SampleDocument) => {
    setSelectedFile(null);
    setActiveFileName(sample.fileName);
    setSummaryResult(null);
    setExtractedText("");
    setDocumentStats(null);
    setErrorMessage(null);

    processDocument(
      null,
      sample.textContent,
      sample.fileName,
      sample.type === "image" ? "ocr_engine" : "pdf_parser"
    );
  };

  const handleLengthChange = async (newLength: SummaryLength) => {
    if (newLength === summaryLength || !extractedText) return;
    setSummaryLength(newLength);
    setIsRegenerating(true);

    try {
      const updatedSummary = await summarizeText(extractedText, newLength);
      setSummaryResult(updatedSummary);
    } catch (err: any) {
      console.error("Length regeneration error:", err);
    } finally {
      setIsRegenerating(false);
    }
  };

  const isLoading =
    progress.stage === "uploading" ||
    progress.stage === "extracting_text" ||
    progress.stage === "running_ocr" ||
    progress.stage === "summarizing";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <Navbar apiKey={apiKey} onApiKeyChange={handleApiKeyChange} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>AI Document Intelligence & Summarization</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Turn Any Document into{" "}
            <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Smart Summaries
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Upload PDF reports or scanned images. Extract high-fidelity text with
            built-in OCR, generate customizable smart summaries, and view
            actionable improvement suggestions.
          </p>
        </section>

        {/* 1-Click Sample Document Picker */}
        <section>
          <SampleDocumentPicker
            onSelectSample={handleSampleSelected}
            isLoading={isLoading}
          />
        </section>

        {/* Document Upload Area */}
        <section className="space-y-4">
          <FileUploadZone
            onFileSelected={handleFileSelected}
            isLoading={isLoading}
            selectedFile={selectedFile}
            onClearFile={handleClearFile}
            onAnalyze={() => selectedFile && processDocument(selectedFile)}
          />

          {/* Real-time Processing Stepper & Status */}
          <ProcessingStatus progress={progress} />

          {/* Error Banner */}
          {errorMessage && (
            <div className="flex items-center space-x-3 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-sm text-rose-800 dark:text-rose-300">
              <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              <div className="flex-1">
                <p className="font-semibold">Processing Failed</p>
                <p className="text-xs text-rose-700 dark:text-rose-400 mt-0.5">
                  {errorMessage}
                </p>
              </div>
              <button
                onClick={() => setErrorMessage(null)}
                className="text-xs underline font-medium hover:text-rose-900 dark:hover:text-rose-100"
              >
                Dismiss
              </button>
            </div>
          )}
        </section>

        {/* Results Workspace */}
        {summaryResult && (
          <section className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-400">
            {/* Top Workspace Header & Tab Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              {/* Tab Navigation */}
              <div className="flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/80">
                <button
                  onClick={() => setActiveTab("summary")}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "summary"
                      ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Document Summary</span>
                </button>

                <button
                  onClick={() => setActiveTab("suggestions")}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "suggestions"
                      ? "bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Improvement Suggestions</span>
                  {summaryResult.suggestions && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                      {summaryResult.suggestions.length}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setActiveTab("raw")}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    activeTab === "raw"
                      ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Extracted Text</span>
                </button>
              </div>

              <button
                onClick={handleClearFile}
                className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Upload Another</span>
              </button>
            </div>

            {/* Tab 1: Primary Summary View */}
            {activeTab === "summary" && (
              <SummaryViewer
                summary={summaryResult}
                summaryLength={summaryLength}
                onLengthChange={handleLengthChange}
                fileName={activeFileName}
                stats={documentStats || undefined}
                isRegenerating={isRegenerating}
                onOpenApiKeyModal={() => setIsKeyModalOpen(true)}
              />
            )}

            {/* Tab 2: Improvement Suggestions Panel */}
            {activeTab === "suggestions" && summaryResult.suggestions && (
              <SuggestionsPanel suggestions={summaryResult.suggestions} />
            )}

            {/* Tab 3: Extracted Raw Text Inspector */}
            {activeTab === "raw" && extractedText && documentStats && (
              <ExtractedTextInspector
                text={extractedText}
                stats={documentStats}
                extractionResult={extractionResult}
              />
            )}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Document Summary Assistant
            </span>
            <span>&bull;</span>
            <span>Technical Assessment Project</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="inline-flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-sky-500" />
              <span>Next.js 14 + Tailwind CSS</span>
            </span>
            <span className="inline-flex items-center space-x-1">
              <FileText className="w-3.5 h-3.5 text-emerald-500" />
              <span>PDF & OCR Engine</span>
            </span>
            <span className="inline-flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span>Google Gemini AI</span>
            </span>
          </div>
        </div>
      </footer>

      <ApiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        apiKey={apiKey}
        onSaveKey={handleApiKeyChange}
      />
    </div>
  );
}