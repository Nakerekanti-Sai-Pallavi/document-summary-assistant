"use client";

import React from "react";
import {
  ProcessingStage,
  ProcessingProgress,
} from "@/types";
import {
  Loader2,
  FileSearch,
  ScanEye,
  Sparkles,
  CheckCircle,
} from "lucide-react";

interface ProcessingStatusProps {
  progress: ProcessingProgress;
}

export const ProcessingStatus: React.FC<ProcessingStatusProps> = ({
  progress,
}) => {
  const { stage, percent, message } = progress;

  if (stage === "idle" || stage === "complete" || stage === "error") {
    return null;
  }

  const steps = [
    {
      id: "extract",
      name: "Text Extraction & OCR",
      icon: stage === "running_ocr" ? ScanEye : FileSearch,
      isActive: stage === "uploading" || stage === "extracting_text" || stage === "running_ocr",
      isDone: stage === "summarizing",
    },
    {
      id: "ai",
      name: "AI Summarization & Insights",
      icon: Sparkles,
      isActive: stage === "summarizing",
      isDone: false,
    },
  ];

  return (
    <div className="rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-gradient-to-br from-sky-50/70 via-white to-blue-50/50 dark:from-slate-900/90 dark:via-slate-900 dark:to-sky-950/40 p-6 shadow-lg shadow-sky-500/5 space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center relative">
            <Loader2 className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              {stage === "running_ocr"
                ? "Running Optical Character Recognition (OCR)..."
                : stage === "extracting_text"
                ? "Parsing PDF Document Structure..."
                : stage === "summarizing"
                ? "Generating Smart Summary & Insights..."
                : "Processing Document..."}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {message}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-end sm:self-auto">
          <span className="text-xs font-mono font-bold text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-950 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800">
            {percent}%
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5">
        <div
          className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300 ease-out relative overflow-hidden"
          style={{ width: `${percent}%` }}
        >
          <div className="absolute inset-0 bg-white/25 animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>
      </div>

      {/* Step Stepper */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.id}
              className={`flex items-center space-x-2.5 p-2.5 rounded-xl border text-xs transition-all ${
                step.isDone
                  ? "bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300"
                  : step.isActive
                  ? "bg-sky-50/80 dark:bg-sky-950/40 border-sky-300 dark:border-sky-800 text-sky-900 dark:text-sky-200 ring-2 ring-sky-500/10"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                  step.isDone
                    ? "bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600"
                    : step.isActive
                    ? "bg-sky-100 dark:bg-sky-900/60 text-sky-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-400"
                }`}
              >
                {step.isDone ? (
                  <CheckCircle className="w-3.5 h-3.5" />
                ) : (
                  <Icon className="w-3.5 h-3.5" />
                )}
              </div>
              <span className="font-medium truncate">{step.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};