"use client";

import React from "react";
import {
  SummaryResponse,
  SummaryLength,
  DocumentStats,
} from "@/types";
import {
  Sparkles,
  Zap,
  Layers,
  FileSpreadsheet,
  Cpu,
  ShieldAlert,
} from "lucide-react";
import { ExportToolbar } from "./ExportToolbar";
import { AudioPlayer } from "./AudioPlayer";

interface SummaryViewerProps {
  summary: SummaryResponse;
  summaryLength: SummaryLength;
  onLengthChange: (length: SummaryLength) => void;
  fileName: string;
  stats?: DocumentStats;
  isRegenerating: boolean;
  onOpenApiKeyModal?: () => void;
}

export const SummaryViewer: React.FC<SummaryViewerProps> = ({
  summary,
  summaryLength,
  onLengthChange,
  fileName,
  stats,
  isRegenerating,
  onOpenApiKeyModal,
}) => {
  const lengthModes: {
    id: SummaryLength;
    label: string;
    description: string;
    icon: any;
  }[] = [
    {
      id: "short",
      label: "Short Summary",
      description: "Quick TL;DR & core takeaways",
      icon: Zap,
    },
    {
      id: "medium",
      label: "Medium Summary",
      description: "Standard balanced overview & key details",
      icon: Layers,
    },
    {
      id: "long",
      label: "Long Summary",
      description: "Comprehensive in-depth breakdown",
      icon: FileSpreadsheet,
    },
  ];

  const isOffline = summary.modelUsed.includes("Offline");

  // Word counts & reduction
  const summaryWordCount =
    (summary.overview || "").split(/\s+/).filter(Boolean).length +
    (summary.bulletPoints || []).reduce(
      (acc, curr) => acc + curr.split(/\s+/).filter(Boolean).length,
      0
    );

  const compressionRatio =
    stats && stats.wordCount > 0
      ? Math.max(0, Math.round((1 - summaryWordCount / stats.wordCount) * 100))
      : 70;

  const fullTextToRead = `${summary.overview}. Key highlights: ${(summary.bulletPoints || []).join(". ")}`;

  return (
    <div className="space-y-6">
      {/* Top Header & Length Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/90 dark:bg-slate-900/90 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <Sparkles className="w-4 h-4" />
            </span>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Document Summary
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center font-mono">
              <Cpu className="w-3 h-3 mr-1 text-sky-500" />
              {summary.modelUsed}
            </span>
            <span>&bull;</span>
            <span>{summary.processingTimeMs}ms</span>
            {summary.targetAudience && (
              <>
                <span>&bull;</span>
                <span className="text-slate-600 dark:text-slate-300">
                  Target: {summary.targetAudience}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Summary Length Selector */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700/80 self-start sm:self-auto">
          {lengthModes.map((mode) => {
            const Icon = mode.icon;
            const isSelected = summaryLength === mode.id;
            return (
              <button
                key={mode.id}
                disabled={isRegenerating}
                onClick={() => onLengthChange(mode.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isSelected
                    ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
                title={mode.description}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Offline Alert Callout (If no API key configured) */}
      {isOffline && onOpenApiKeyModal && (
        <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              Generated with <strong>Built-in Offline NLP Engine</strong>. Connect a free Google Gemini API key for full AI contextual understanding.
            </span>
          </div>
          <button
            onClick={onOpenApiKeyModal}
            className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold text-[11px] shrink-0 transition-colors"
          >
            Add API Key
          </button>
        </div>
      )}

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
            Original Words
          </span>
          <span className="text-sm font-bold text-slate-900 dark:text-white">
            {stats ? `${stats.wordCount.toLocaleString()} words` : "~350 words"}
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
            Summary Words
          </span>
          <span className="text-sm font-bold text-sky-600 dark:text-sky-400">
            ~{summaryWordCount} words
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
            Text Reduction
          </span>
          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {compressionRatio}% compression
          </span>
        </div>

        <div className="p-3 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block">
            Reading Time
          </span>
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
            &lt; 1 min
          </span>
        </div>
      </div>

      {/* Audio Reader & Export Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white/60 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800">
        <AudioPlayer textToRead={fullTextToRead} />
        <ExportToolbar
          fileName={fileName}
          summaryLength={summaryLength}
          summary={summary}
          stats={stats}
        />
      </div>

      {/* Primary Summary Content Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {/* Executive Overview */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
            Executive Overview
          </h3>
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-normal p-4 rounded-xl bg-sky-50/40 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30">
            {summary.overview}
          </p>
        </div>

        {/* Core Highlights & Bullet Points */}
        {summary.bulletPoints && summary.bulletPoints.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Key Highlights & Takeaways
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {summary.bulletPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800"
                >
                  <div className="w-5 h-5 rounded-md bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    {index + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};