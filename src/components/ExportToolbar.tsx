"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  FileDown,
  FileCode,
  FileText,
  Share2,
} from "lucide-react";
import {
  exportSummaryAsMarkdown,
  exportSummaryAsPdf,
  exportSummaryAsText,
  formatSummaryAsMarkdown,
} from "@/lib/export-utils";
import { SummaryResponse, DocumentStats, SummaryLength } from "@/types";

interface ExportToolbarProps {
  fileName: string;
  summaryLength: SummaryLength;
  summary: SummaryResponse;
  stats?: DocumentStats;
}

export const ExportToolbar: React.FC<ExportToolbarProps> = ({
  fileName,
  summaryLength,
  summary,
  stats,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const md = formatSummaryAsMarkdown(fileName, summaryLength, summary, stats);
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = () => {
    exportSummaryAsPdf(fileName, summaryLength, summary, stats);
  };

  const handleDownloadMarkdown = () => {
    exportSummaryAsMarkdown(fileName, summaryLength, summary, stats);
  };

  const handleDownloadText = () => {
    exportSummaryAsText(fileName, summaryLength, summary, stats);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Copy Button */}
      <button
        onClick={handleCopy}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
        title="Copy Markdown formatted summary"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-emerald-600 dark:text-emerald-400">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            <span>Copy Text</span>
          </>
        )}
      </button>

      {/* PDF Export */}
      <button
        onClick={handleDownloadPdf}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/80 transition-colors shadow-sm"
        title="Download Formatted PDF Summary"
      >
        <FileDown className="w-3.5 h-3.5" />
        <span>Export PDF</span>
      </button>

      {/* Markdown Export */}
      <button
        onClick={handleDownloadMarkdown}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/40 dark:hover:bg-sky-900/40 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-900/80 transition-colors shadow-sm"
        title="Download Markdown file"
      >
        <FileCode className="w-3.5 h-3.5" />
        <span>Markdown</span>
      </button>

      {/* Plain Text Export */}
      <button
        onClick={handleDownloadText}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
        title="Download Plain Text file"
      >
        <FileText className="w-3.5 h-3.5" />
        <span>TXT</span>
      </button>
    </div>
  );
};
