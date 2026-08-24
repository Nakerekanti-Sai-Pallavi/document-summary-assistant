import jsPDF from "jspdf";
import { SummaryResponse, DocumentStats, SummaryLength } from "@/types";

export function formatSummaryAsMarkdown(
  fileName: string,
  length: SummaryLength,
  summary: SummaryResponse,
  stats?: DocumentStats
): string {
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  let md = `# Executive Document Summary\n\n`;
  md += `**Document:** ${fileName || "Uploaded Document"}\n`;
  md += `**Summary Mode:** ${length.toUpperCase()} | **Date:** ${dateStr}\n`;
  md += `**Engine:** ${summary.modelUsed} | **Tone:** ${summary.sentimentOrTone || "Professional"}\n`;
  if (stats) {
    md += `**Document Statistics:** ${stats.wordCount} words, ${stats.charCount} characters, ~${stats.estimatedReadingTimeMinutes} min reading time\n`;
  }
  md += `\n---\n\n`;

  md += `## 1. Executive Overview\n\n${summary.overview}\n\n`;

  if (summary.bulletPoints && summary.bulletPoints.length > 0) {
    md += `## 2. Core Highlights & Takeaways\n\n`;
    for (const bp of summary.bulletPoints) {
      md += `- ${bp}\n`;
    }
    md += `\n`;
  }

  if (summary.keyPoints && summary.keyPoints.length > 0) {
    md += `## 3. Key Points & Entities\n\n`;
    for (const kp of summary.keyPoints) {
      const tag = kp.category.toUpperCase().replace("_", " ");
      md += `- **[${tag}]** (${kp.importance.toUpperCase()} Priority): ${kp.text}\n`;
    }
    md += `\n`;
  }

  if (summary.suggestions && summary.suggestions.length > 0) {
    md += `## 4. Document Improvement Suggestions\n\n`;
    for (const sug of summary.suggestions) {
      md += `### • ${sug.title} [${sug.priority.toUpperCase()} Priority]\n`;
      md += `${sug.explanation}\n`;
      if (sug.exampleBefore && sug.exampleAfter) {
        md += `  - *Original / Before:* "${sug.exampleBefore}"\n`;
        md += `  - *Recommended / After:* "${sug.exampleAfter}"\n`;
      }
      md += `\n`;
    }
  }

  return md;
}

export function downloadFile(content: string, fileName: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportSummaryAsMarkdown(
  fileName: string,
  length: SummaryLength,
  summary: SummaryResponse,
  stats?: DocumentStats
) {
  const md = formatSummaryAsMarkdown(fileName, length, summary, stats);
  const outName = `${fileName.replace(/\.[^/.]+$/, "")}_summary_${length}.md`;
  downloadFile(md, outName, "text/markdown;charset=utf-8");
}

export function exportSummaryAsText(
  fileName: string,
  length: SummaryLength,
  summary: SummaryResponse,
  stats?: DocumentStats
) {
  const md = formatSummaryAsMarkdown(fileName, length, summary, stats);
  const outName = `${fileName.replace(/\.[^/.]+$/, "")}_summary_${length}.txt`;
  downloadFile(md, outName, "text/plain;charset=utf-8");
}

export function exportSummaryAsPdf(
  fileName: string,
  length: SummaryLength,
  summary: SummaryResponse,
  stats?: DocumentStats
) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 40;
  const contentWidth = pageWidth - margin * 2;
  let y = 50;

  // Header Banner
  doc.setFillColor(14, 116, 144); // brand blue
  doc.rect(0, 0, pageWidth, 24, "F");

  // Title
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text("Executive Document Summary", margin, y);
  y += 22;

  // Meta Subtitle
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Document: ${fileName} | Mode: ${length.toUpperCase()} | Engine: ${summary.modelUsed}`,
    margin,
    y
  );
  y += 18;

  if (stats) {
    doc.text(
      `Word Count: ${stats.wordCount} | Reading Time: ~${stats.estimatedReadingTimeMinutes} min | Date: ${new Date().toLocaleDateString()}`,
      margin,
      y
    );
    y += 20;
  }

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(1);
  doc.line(margin, y, pageWidth - margin, y);
  y += 24;

  // 1. Executive Overview
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(2, 132, 199);
  doc.text("1. Executive Overview", margin, y);
  y += 18;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(30, 41, 59);
  const overviewLines = doc.splitTextToSize(summary.overview, contentWidth);
  doc.text(overviewLines, margin, y);
  y += overviewLines.length * 14 + 18;

  // 2. Core Highlights
  if (summary.bulletPoints && summary.bulletPoints.length > 0) {
    if (y > 700) {
      doc.addPage();
      y = 50;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(2, 132, 199);
    doc.text("2. Key Highlights", margin, y);
    y += 18;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);

    for (const bp of summary.bulletPoints) {
      const bpLines = doc.splitTextToSize(`•  ${bp}`, contentWidth - 10);
      if (y + bpLines.length * 13 > 750) {
        doc.addPage();
        y = 50;
      }
      doc.text(bpLines, margin + 5, y);
      y += bpLines.length * 13 + 6;
    }
    y += 14;
  }

  // 3. Key Points & Action Items
  if (summary.keyPoints && summary.keyPoints.length > 0) {
    if (y > 680) {
      doc.addPage();
      y = 50;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(2, 132, 199);
    doc.text("3. Key Entities & Action Points", margin, y);
    y += 18;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    for (const kp of summary.keyPoints) {
      const label = `[${kp.category.toUpperCase().replace("_", " ")}] `;
      const lines = doc.splitTextToSize(`${label}${kp.text}`, contentWidth - 10);
      if (y + lines.length * 13 > 750) {
        doc.addPage();
        y = 50;
      }
      doc.setTextColor(14, 116, 144);
      doc.text(label, margin + 5, y);
      doc.setTextColor(30, 41, 59);
      doc.text(lines, margin + 5, y);
      y += lines.length * 13 + 6;
    }
    y += 14;
  }

  // 4. Document Improvement Suggestions
  if (summary.suggestions && summary.suggestions.length > 0) {
    if (y > 650) {
      doc.addPage();
      y = 50;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(2, 132, 199);
    doc.text("4. Improvement Suggestions", margin, y);
    y += 18;

    for (const sug of summary.suggestions) {
      if (y > 720) {
        doc.addPage();
        y = 50;
      }
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(`• ${sug.title} (${sug.priority.toUpperCase()} priority)`, margin + 5, y);
      y += 14;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      const explLines = doc.splitTextToSize(sug.explanation, contentWidth - 20);
      doc.text(explLines, margin + 15, y);
      y += explLines.length * 12 + 10;
    }
  }

  const outName = `${fileName.replace(/\.[^/.]+$/, "")}_summary_${length}.pdf`;
  doc.save(outName);
}
