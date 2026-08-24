import { SampleDocument } from "@/types";

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: "tech-whitepaper",
    title: "AI & Distributed Systems Architecture Report",
    category: "Technical Report",
    description: "Multi-page technical overview of scalable microservices, edge caching, and AI latency optimizations.",
    fileName: "Scalable_AI_Systems_Whitepaper.pdf",
    type: "pdf",
    textContent: `EXECUTIVE SUMMARY: NEXT-GENERATION DISTRIBUTED AI ARCHITECTURE
Date: August 2026 | Prepared by: Cloud Platform Engineering Group
Status: Approved for Production Rollout

1. Problem Statement & Background
Modern generative AI workflows face exponential compute and latency bottlenecks when scaling across multi-region edge clusters. Traditional monolithic RPC gateways introduce tail latencies exceeding 850ms at the 99th percentile (p99), primarily driven by synchronous serialization, model cold starts, and unoptimized memory allocation across GPU worker pools.

2. Core Architectural Changes
To solve this, our engineering team designed and deployed the 'Nexus-Flow' edge mesh with three fundamental paradigms:
- Tier-1 Intelligent Edge Caching: Caching deterministic embedding vectors at Cloudflare edge nodes, reducing redundant LLM inference calls by 42.8%.
- Asynchronous Speculative Decoding: Overlapping draft model token generation on low-power TPU chips before dispatching full verification steps to primary GPU clusters.
- Adaptive Dynamic Batching: Grouping real-time streaming requests with dynamic token sliding windows (50ms max latency threshold).

3. Performance Benchmarks & Key Metrics
Over a 30-day stress test across 10 million simulated concurrent user sessions:
- P50 Latency: Decreased from 320ms to 84ms (73.7% reduction).
- P99 Tail Latency: Dropped from 890ms to 210ms (76.4% improvement).
- GPU Memory Utilization: Improved by 31.5% with zero Out-Of-Memory (OOM) faults.
- Operational Infrastructure Cost: Decreased by $142,000 / month across AWS and GCP nodes.

4. Security, Compliance & Data Governance
All token streams are end-to-end encrypted with TLS 1.3 and zero-knowledge transient memory buffers. User prompts and document payloads are never persisted beyond active inference sessions, fulfilling SOC-2 Type II, HIPAA, and GDPR Title IV compliance standards.

5. Immediate Action Items & Deadlines
- Action Item 1: Migrate APAC and EU region traffic to Nexus-Flow clusters by September 15, 2026 (Assigned to: DevOps / Infrastructure Lead).
- Action Item 2: Deploy automated synthetic canary monitors and Datadog alerts by August 30, 2026.
- Action Item 3: Conduct comprehensive external penetration testing with CyberSec Partners by October 10, 2026.
- Action Item 4: Publish internal developer documentation and SDK v2.4 guidelines by September 5, 2026.

6. Conclusion & Executive Recommendation
The Nexus-Flow architecture represents a transformative milestone in our platform's throughput and cost efficiency. The Architecture Review Board unanimously recommends full production deployment ahead of the Q4 holiday traffic surge.`
  },
  {
    id: "scanned-invoice",
    title: "Scanned Medical & Equipment Invoice (OCR Scanned)",
    category: "Scanned Document",
    description: "Scanned equipment invoice with line items, tax breakdowns, OCR artifacts, and payment terms.",
    fileName: "Scanned_Medical_Invoice_2026.png",
    type: "image",
    textContent: `INVOICE / STATEMENT OF ACCOUNT [SCANNED DOCUMENT]
METRO HEALTHCARE SUPPLIES & BIOMEDICAL SERVICES
1044 Horizon Way, Suite 300, Austin, TX 78701
Tax ID / EIN: 74-9823101 | Phone: (512) 555-0199
Invoice Number: INV-2026-8942
Invoice Date: August 12, 2026
Payment Due Date: September 11, 2026 (Net 30)

BILL TO:
St. Jude Regional Medical Center
Department of Biomedical Engineering
Attn: Dr. Sarah Vance, Director of Clinical Operations
8800 Medical Center Blvd, Austin, TX 78758

ITEMIZED CHARGES:
---------------------------------------------------------------------------------
Item #   Description                          Qty   Unit Price ($)   Total ($)
---------------------------------------------------------------------------------
01       Multi-Parameter Patient Monitors       4     $3,450.00      $13,800.00
         (Model: MedTech Pro-900 with ECG)
02       Replacement Lithium-Ion Battery Packs 12       $185.00       $2,220.00
03       Digital Pulse Oximeter Sensor Cables  20        $64.50       $1,290.00
04       Bi-Annual Preventive Calibration Fee   1     $1,500.00       $1,500.00
05       Emergency Shipping & Cold-Chain Logistics 1     $340.00         $340.00
---------------------------------------------------------------------------------
Subtotal:                                                           $19,150.00
Healthcare Exemption Discount (5%):                                    -$957.50
State & Municipal Sales Tax (8.25%):                                  $1,500.88
TOTAL BALANCE DUE:                                                  $19,693.38
---------------------------------------------------------------------------------

PAYMENT TERMS & INSTRUCTIONS:
1. Wire transfer payments to Chase Commercial Bank, Routing #021000021, Account #883920199.
2. Late fees of 1.5% per month will be assessed on balances unpaid after September 11, 2026.
3. Equipment calibration certificates are attached with 12-month manufacturer warranty.
4. For billing inquiries or discrepancy disputes, contact billing@metrohealthsupplies.com within 10 business days.`
  },
  {
    id: "financial-memo",
    title: "Q2 Executive Financial & Strategic Memo",
    category: "Financial Memo",
    description: "Corporate financial quarterly performance memo detailing revenue growth, EBITDA margins, and strategic acquisition plan.",
    fileName: "Q2_Financial_Performance_Memo.pdf",
    type: "pdf",
    textContent: `MEMORANDUM
TO: Board of Directors & Senior Leadership
FROM: Chief Financial Officer & Strategy Officer
DATE: July 28, 2026
SUBJECT: Q2 2026 Financial Results, Operating Highlights & Strategic Capital Allocation

1. Financial Summary & Overview
During Q2 2026, the company delivered strong top-line and bottom-line outperformance across all core business units. Net revenue reached $48.6 million, representing a 24.2% year-over-year (YoY) increase compared to $39.1 million in Q2 2025. Gross margins expanded 180 basis points to 68.4%, driven by operational automation and favorable supplier contract renegotiations.

2. Segment Performance Breakdown
- Enterprise Cloud Solutions: Revenue of $28.4M (+31% YoY). Annual Recurring Revenue (ARR) surpassed $110M with a Net Revenue Retention (NRR) rate of 121%.
- SMB & Consumer Applications: Revenue of $14.8M (+14% YoY). Customer acquisition cost (CAC) fell by 18% following organic inbound marketing initiatives.
- Professional Services & Advisory: Revenue of $5.4M (+9% YoY).

3. Profitability & Cash Flow
- Adjusted EBITDA stood at $12.8 million (26.3% EBITDA margin), compared to $8.9 million in Q2 2025.
- Operating Cash Flow reached $14.1 million.
- Total Cash, Cash Equivalents, and Short-Term Investments ended the quarter at $82.4 million with zero long-term funded debt.

4. Strategic M&A & Expansion Plans
The Board approved the non-binding Letter of Intent (LOI) to acquire Apex Analytics for $22.5 million ($16.0M cash and $6.5M restricted equity). Closing is targeted for October 15, 2026, subject to customary regulatory approval and shareholder consent. The acquisition will immediately add 140 enterprise clients and expand our proprietary predictive forecasting technology.

5. Risk Factors & Considerations
- Foreign exchange headwinds in the EMEA region may reduce Q3 net revenue by approximately 1.5% to 2.0%.
- Talent recruitment in machine learning engineering remains competitive, with average time-to-hire at 44 days.

6. Key Decisions & Approvals Required
- Approval of the Q3 hiring budget of $3.2 million.
- Authorization for senior management to finalize the definitive purchase agreement for Apex Analytics by August 25, 2026.`
  }
];
