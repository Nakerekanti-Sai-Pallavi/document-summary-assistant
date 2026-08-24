# Technical Assessment: Approach Write-Up

**Candidate Assessment Submission | Document Summary Assistant**

### Problem-Solving Approach & Architectural Design (194 words)

To build a resilient, production-ready Document Summary Assistant, I developed a full-stack Next.js and TypeScript application designed for high extraction accuracy, rapid summarization, and zero-friction evaluation.

The ingestion pipeline handles heterogeneous document formats via two specialized extraction pathways:
1. **PDF Parsing (`pdf-parse`)**: Extracts structured textual hierarchy, preserving page demarcations and formatting without external dependencies.
2. **Optical Character Recognition (`Tesseract.js`)**: Processes scanned images and physical documents with real-time recognition progress tracking and confidence scoring.

For intelligence and summarization, I implemented a hybrid architecture:
- **Primary AI Engine**: Integrates Google Gemini 1.5/2.0 Flash to generate dynamic summaries across three customizable length modes (Short TL;DR, Medium executive synopsis, and Long deep-dive), while extracting categorized entities (Action Items, Key Metrics, Deadlines, Decisions).
- **Offline NLP Fallback**: Employs a TextRank frequency-scoring engine with heuristic critique rules, ensuring 100% functionality even without an API key or when offline.
- **Document Improvement Engine**: Analyzes sentence complexity (>32 words), missing action ownership, and structural gaps, providing actionable before/after revisions.

The UI features real-time progress indicators, Web Speech TTS playback, multi-format export (PDF/Markdown/TXT), dark mode, and pre-loaded sample datasets for one-click review.