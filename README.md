# Document Summary Assistant (DocuSum AI)

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![OCR Engine](https://img.shields.io/badge/OCR-Tesseract.js%205.1-emerald)](https://tesseract.projectnaptha.com/)
[![AI Engine](https://img.shields.io/badge/AI-Google%20Gemini%20Flash-indigo?logo=google)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

An intelligent, full-stack web application that extracts textual content from **PDF documents** and **scanned image files (via OCR)** and generates smart, multi-length executive summaries, highlighted key points, and actionable document improvement suggestions.

---

## 🌟 Key Features

### 1. Document Upload & Multi-Format Ingestion
- **Drag-and-Drop Dropzone & File Picker**: Upload files up to 25 MB with animated validation states.
- **Supported File Types**:
  - **PDF Documents** (`.pdf`): Digital reports, academic papers, contracts, memos.
  - **Scanned Images** (`.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`, `.tiff`): Scanned invoices, receipts, physical forms.
- **1-Click Pre-Loaded Samples**: Instantly evaluate the system using built-in realistic documents (Technical Architecture Report, Scanned Medical Equipment Invoice, Q2 Financial Memo) with zero setup required.

### 2. Text Extraction & Optical Character Recognition (OCR)
- **High-Fidelity PDF Parsing**: Extracts text while preserving document structure, paragraphs, headings, and page boundaries.
- **Tesseract.js OCR Engine**: High-accuracy optical character recognition with real-time recognition progress tracking (0%–100%) and confidence scoring.
- **Raw Text Inspector**: Collapsible interactive inspector with in-text keyword search, word count, character count, and estimated reading time calculations.

### 3. Smart Multi-Length Summarization & Entity Highlighting
- **3 Dynamic Summary Modes**:
  - **Short**: Quick executive TL;DR (2-3 sentences) and top 3 core takeaways.
  - **Medium**: Balanced executive synopsis + 5-6 structured findings, key figures, and decisions.
  - **Long**: Comprehensive multi-section deep-dive covering context, metrics, risk factors, and strategic outcomes.
- **Entity Categorization**: Automatically detects and tags **Action Items**, **Key Metrics** (currencies, latencies, percentages), **Deadlines**, and **Decisions**.
- **Compression Metrics**: Real-time display of text reduction percentage (e.g. 78% compression ratio) and estimated reading time saved.

### 4. Document Improvement Suggestions
- Actionable feedback powered by NLP and Gemini AI:
  - **Clarity & Tone**: Flags long convoluted sentences (>32 words) with before/after rewrite recommendations.
  - **Structure & Gaps**: Identifies missing executive summaries, lack of action owners, or missing milestones.
  - **Action Items Checklist**: Recommends adding explicit responsibility assignments and target dates.

### 5. Accessibility & Export Capabilities
- **Text-to-Speech (TTS)**: Built-in audio readout player with Play, Pause, Stop, and multi-speed controls (1x, 1.25x, 1.5x).
- **Multi-Format Export**:
  - Download Formatted PDF Report (`.pdf` via jsPDF).
  - Download Markdown (`.md`).
  - Download Plain Text (`.txt`).
  - Copy formatted summary to Clipboard with 1 click.
- **Modern Responsive Design**: Dark/Light mode theme toggle, mobile-friendly layout, glassmorphic styling, and loading skeleton states.

### 6. Zero-Friction Hybrid Architecture (AI + Offline Fallback)
- **Google Gemini 1.5/2.0 Flash Integration**: Supports optional custom Gemini API keys configured via UI or server environment variable (`GEMINI_API_KEY`).
- **Offline Heuristic NLP Fallback**: Includes a built-in TextRank + TF-IDF sentence extraction and rule-based critique engine. Reviewers can test all features immediately without entering an API key.

---

## 🛠️ Architecture & Tech Stack

```mermaid
graph TD
    A[User / Client] -->|Uploads PDF / Image| B[FileUploadZone / SamplePicker]
    B -->|PDF File| C[API /api/extract-pdf]
    B -->|Image / Scanned Doc| D[Tesseract.js OCR Engine]
    C -->|Extracted Text| E[Text Normalizer]
    D -->|Extracted Text| E
    E -->|Clean Text & Length Mode| F{AI Engine Router}
    F -->|Gemini Key Present| G[Google Gemini Flash API]
    F -->|No Key / Offline| H[Offline TextRank & NLP Fallback Engine]
    G --> I[Structured Summary Response]
    H --> I
    I --> J[SummaryViewer & Audio Player]
    I --> K[Document Improvement Panel]
    I --> L[Export Toolbar PDF/MD/TXT]
```

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 14 (App Router) + React 18 | High-performance server/client architecture |
| **Language** | TypeScript | Strict type safety and maintainable contracts |
| **Styling** | Tailwind CSS + Lucide React | Modern, responsive glassmorphic UI & dark mode |
| **PDF Extraction** | `pdf-parse` | Server-side structured PDF document parsing |
| **OCR Engine** | `tesseract.js` | Optical character recognition for scanned images |
| **AI Summarization** | Google Gemini API + TextRank NLP | Multi-length summaries & improvement insights |
| **Export Tools** | `jspdf` | Client-side formatted PDF generation |

---

## 🚀 Quick Start & Local Setup

### Prerequisites
- [Node.js 18+](https://nodejs.org/)
- `npm` or `yarn` / `pnpm`

### 1. Clone & Install
```bash
git clone https://github.com/your-username/document-summary-assistant.git
cd document-summary-assistant
npm install
```

### 2. Configure Environment (Optional)
Create a `.env.local` file in the root directory if you wish to use a server-wide Gemini API key:
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```env
GEMINI_API_KEY="your-google-gemini-api-key-here"
```
*(Note: If omitted, the app operates automatically with the built-in offline NLP engine, or users can enter their key directly via the UI modal.)*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🌐 1-Click Deployment Guide

### Deploy to Vercel (Recommended)
1. Push this repository to GitHub.
2. Visit [Vercel](https://vercel.com/new) and import the repository.
3. (Optional) Add `GEMINI_API_KEY` under **Environment Variables**.
4. Click **Deploy**.

### Deploy to Netlify
1. Connect your repository on [Netlify](https://app.netlify.com/).
2. Set Build command to `npm run build` and Publish directory to `.next`.
3. Click **Deploy Site**.

---

## 📄 License
This project is licensed under the MIT License.