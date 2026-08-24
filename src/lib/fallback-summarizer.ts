import {
  SummaryLength,
  SummaryResponse,
  KeyPoint,
  ImprovementSuggestion,
} from "@/types";

export function generateFallbackSummary(
  text: string,
  length: SummaryLength = "medium"
): SummaryResponse {
  const startTime = Date.now();
  const lowerText = text.toLowerCase();

  // 1. Detect Document Type
  const isResume =
    lowerText.includes("resume") ||
    lowerText.includes("curriculum vitae") ||
    lowerText.includes("education") ||
    lowerText.includes("experience") ||
    lowerText.includes("skills") ||
    lowerText.includes("projects") ||
    lowerText.includes("b.tech") ||
    lowerText.includes("bachelor") ||
    lowerText.includes("languages :") ||
    lowerText.includes("developer");

  const isInvoice =
    lowerText.includes("invoice") ||
    lowerText.includes("bill to") ||
    lowerText.includes("total balance") ||
    lowerText.includes("subtotal") ||
    lowerText.includes("tax");

  // Clean and split lines
  const rawLines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith("---") && !l.startsWith("==="));

  let overview = "";
  let bulletPoints: string[] = [];
  let keyPoints: KeyPoint[] = [];
  let suggestions: ImprovementSuggestion[] = [];
  let sentimentOrTone = "Professional & Formal";
  let targetAudience = "General Audience";

  if (isResume) {
    targetAudience = "Hiring Managers & Technical Recruiters";
    sentimentOrTone = "Professional / Career Portfolio";

    // Extract skills and projects from resume
    const skillsLines = rawLines.filter((l) =>
      /skills|languages|technologies|frameworks|tools|developer tools/i.test(l)
    );
    const projectLines = rawLines.filter((l) =>
      /developed|built|created|designed|implemented|integrated|spearheaded/i.test(l)
    );
    const educationLines = rawLines.filter((l) =>
      /university|institute|b\.tech|bachelor|master|degree|gpa|cgpa/i.test(l)
    );

    const extractedSkills = skillsLines.join(" ").replace(/skills\s*:?/i, "").trim();
    const topProjects = projectLines.slice(0, length === "short" ? 2 : length === "medium" ? 4 : 6);

    if (length === "short") {
      overview = `Professional candidate profile with practical experience in software development and engineering projects. Key strengths include ${
        extractedSkills ? extractedSkills.slice(0, 120) : "modern application development and technology implementations"
      }.`;
    } else if (length === "medium") {
      overview = `This resume details a software engineer/developer with a background in building real-world applications and AI/software solutions. The candidate demonstrates strong capabilities across full-stack development, modern frameworks, and engineering problem-solving.`;
    } else {
      overview = `Comprehensive professional profile highlighting software engineering qualifications, technical competencies, and project accomplishments. The document presents demonstrated proficiency in building scalable web applications, integrating modern software libraries, and delivering end-to-end technical implementations.`;
    }

    bulletPoints = [
      topProjects.length > 0 ? `Core Project Work: ${topProjects[0]}` : "Demonstrated hands-on software development experience.",
      topProjects.length > 1 ? `Key Implementation: ${topProjects[1]}` : "Experience across modern programming languages and application frameworks.",
      extractedSkills ? `Technical Stack: ${extractedSkills.slice(0, 150)}` : "Demonstrated technical skills across software engineering domains.",
      educationLines.length > 0 ? `Academic Background: ${educationLines[0]}` : "Solid educational foundation in computer science / engineering.",
    ];

    if (length === "short") {
      bulletPoints = bulletPoints.slice(0, 3);
    } else if (length === "long") {
      if (topProjects.length > 2) bulletPoints.push(`Additional Project: ${topProjects[2]}`);
      if (topProjects.length > 3) bulletPoints.push(`Project Highlight: ${topProjects[3]}`);
      bulletPoints.push("Structured project portfolio demonstrating applied software engineering best practices.");
    }

    keyPoints = [
      {
        id: "kp-1",
        text: extractedSkills ? `Skills: ${extractedSkills.slice(0, 100)}` : "Core Technical Competencies",
        category: "takeaway",
        importance: "high",
      },
      {
        id: "kp-2",
        text: topProjects[0] || "Hands-on project development",
        category: "takeaway",
        importance: "high",
      },
    ];

    suggestions = [
      {
        id: "sug-res-1",
        category: "actionable",
        title: "Quantify Project Impact with Metrics",
        explanation: "Incorporate measurable outcome metrics (e.g., '% latency reduction', 'X concurrent users', 'Y% accuracy improvement') to strengthen project credibility for recruiters.",
        exampleBefore: "Developed application enabling users to query documents.",
        exampleAfter: "Developed RAG system reducing query retrieval latency by 45% for 100+ documents.",
        priority: "high",
      },
      {
        id: "sug-res-2",
        category: "structure",
        title: "Add Live Project Demo / GitHub Links",
        explanation: "Provide direct clickable hyperlinks to hosted live application demos or GitHub source code repositories for each major project.",
        priority: "medium",
      },
      {
        id: "sug-res-3",
        category: "clarity",
        title: "Include a 2-Line Professional Summary at Top",
        explanation: "Adding a concise executive elevator pitch at the top helps recruiters immediately identify your target roles and key technical domains.",
        priority: "medium",
      },
    ];
  } else if (isInvoice) {
    targetAudience = "Finance & Procurement Teams";
    sentimentOrTone = "Commercial / Financial";

    const totalLine = rawLines.find((l) => /total|balance due|amount/i.test(l)) || "Invoice statement";
    overview = `Commercial invoice document detailing billing items, payment breakdown, and vendor settlement terms. Total billed summary: ${totalLine}.`;

    bulletPoints = rawLines
      .filter((l) => /\$|\bqty\b|\bdue\b|\bterms\b/i.test(l))
      .slice(0, length === "short" ? 3 : length === "medium" ? 5 : 8);

    keyPoints = [
      {
        id: "kp-1",
        text: totalLine,
        category: "key_metric",
        importance: "high",
      },
    ];

    suggestions = [
      {
        id: "sug-inv-1",
        category: "clarity",
        title: "Demarcate Due Dates & Payment Methods",
        explanation: "Ensure bank wire details and due dates are formatted in a bolded payment instructions callout.",
        priority: "medium",
      },
    ];
  } else {
    // General Document
    targetAudience = "Executive & General Stakeholders";
    sentimentOrTone = "Formal & Informative";

    const sentences = text
      .split(/(?<=[.?!])\s+|\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 20);

    overview = sentences.slice(0, length === "short" ? 2 : length === "medium" ? 3 : 5).join(" ");
    bulletPoints = sentences.slice(0, length === "short" ? 3 : length === "medium" ? 5 : 8);

    keyPoints = [
      {
        id: "kp-1",
        text: sentences[0] || "Primary document finding",
        category: "takeaway",
        importance: "high",
      },
    ];

    suggestions = [
      {
        id: "sug-gen-1",
        category: "clarity",
        title: "Refine Sentence Flow & Readability",
        explanation: "Break long multi-clause sentences into concise statements to maximize executive comprehension.",
        priority: "medium",
      },
    ];
  }

  return {
    overview,
    bulletPoints,
    keyPoints,
    suggestions,
    sentimentOrTone,
    targetAudience,
    modelUsed: "Offline NLP Heuristic & TextRank Engine",
    processingTimeMs: Date.now() - startTime,
  };
}