"use client";

import React from "react";
import { SAMPLE_DOCUMENTS } from "@/lib/sample-data";
import { SampleDocument } from "@/types";
import { Sparkles, FileText, Image as ImageIcon, ArrowRight } from "lucide-react";

interface SampleDocumentPickerProps {
  onSelectSample: (sample: SampleDocument) => void;
  isLoading: boolean;
}

export const SampleDocumentPicker: React.FC<SampleDocumentPickerProps> = ({
  onSelectSample,
  isLoading,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Quick Test: Try Pre-Loaded Sample Documents</span>
        </div>
        <span className="text-[11px] text-slate-400">1-Click Evaluation</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {SAMPLE_DOCUMENTS.map((doc) => {
          const isPdf = doc.type === "pdf";
          return (
            <button
              key={doc.id}
              disabled={isLoading}
              onClick={() => onSelectSample(doc)}
              className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:bg-sky-50/50 dark:hover:bg-sky-950/20 hover:border-sky-300 dark:hover:border-sky-700 transition-all duration-200 group flex flex-col justify-between shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider ${
                      isPdf
                        ? "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                        : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    }`}
                  >
                    {isPdf ? (
                      <FileText className="w-3 h-3 mr-1" />
                    ) : (
                      <ImageIcon className="w-3 h-3 mr-1" />
                    )}
                    {doc.category}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-0.5 transition-transform" />
                </div>

                <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {doc.title}
                </h4>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {doc.description}
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                <span className="font-mono">{doc.fileName}</span>
                <span className="font-medium text-sky-600 dark:text-sky-400 group-hover:underline">
                  Analyze &rarr;
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
