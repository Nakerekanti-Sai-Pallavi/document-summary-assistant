"use client";

import React, { useState } from "react";
import {
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  SlidersHorizontal,
  Info,
} from "lucide-react";
import { ImprovementSuggestion, ImprovementCategory } from "@/types";

interface SuggestionsPanelProps {
  suggestions: ImprovementSuggestion[];
}

export const SuggestionsPanel: React.FC<SuggestionsPanelProps> = ({
  suggestions,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories: { key: string; label: string }[] = [
    { key: "all", label: `All (${suggestions.length})` },
    {
      key: "clarity",
      label: `Clarity (${suggestions.filter((s) => s.category === "clarity").length})`,
    },
    {
      key: "structure",
      label: `Structure (${suggestions.filter((s) => s.category === "structure").length})`,
    },
    {
      key: "actionable",
      label: `Action Items (${suggestions.filter((s) => s.category === "actionable").length})`,
    },
  ];

  const filtered =
    activeCategory === "all"
      ? suggestions
      : suggestions.filter((s) => s.category === activeCategory);

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border-rose-200 dark:border-rose-900";
      case "medium":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700";
    }
  };

  const getCategoryIcon = (category: ImprovementCategory) => {
    switch (category) {
      case "clarity":
        return "💡";
      case "structure":
        return "📐";
      case "actionable":
        return "🎯";
      case "grammar":
        return "✍️";
      case "missing_info":
        return "🔍";
      default:
        return "✨";
    }
  };

  if (!suggestions || suggestions.length === 0) {
    return (
      <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-center space-y-2">
        <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
          Document is Well-Structured
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          No critical structural or clarity improvements identified.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 p-5 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Lightbulb className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
              Document Improvement Suggestions
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              AI-driven feedback to enhance writing clarity, structure, and actionability
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 sm:pt-0">
          {categories
            .filter((c) => c.key === "all" || !c.label.includes("(0)"))
            .map((c) => (
              <button
                key={c.key}
                onClick={() => setActiveCategory(c.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  activeCategory === c.key
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {c.label}
              </button>
            ))}
        </div>
      </div>

      {/* Suggestions List */}
      <div className="grid grid-cols-1 gap-3.5">
        {filtered.map((sug, idx) => (
          <div
            key={sug.id || `sug-${idx}`}
            className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 hover:bg-slate-50 dark:hover:bg-slate-950/70 transition-all space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center space-x-2">
                <span className="text-base">{getCategoryIcon(sug.category)}</span>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                  {sug.title}
                </h4>
              </div>

              <div className="flex items-center space-x-1.5 shrink-0">
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {sug.category.replace("_", " ")}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getPriorityBadge(
                    sug.priority
                  )}`}
                >
                  {sug.priority}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {sug.explanation}
            </p>

            {/* Before / After Comparison */}
            {sug.exampleBefore && sug.exampleAfter && (
              <div className="mt-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">
                    Current Snippet
                  </span>
                  <p className="text-rose-900 dark:text-rose-200/90 italic font-serif text-[11px]">
                    &ldquo;{sug.exampleBefore}&rdquo;
                  </p>
                </div>

                <div className="p-2.5 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                    Recommended Revision
                  </span>
                  <p className="text-emerald-900 dark:text-emerald-200/90 font-medium text-[11px]">
                    {sug.exampleAfter}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
