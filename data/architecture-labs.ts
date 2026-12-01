export interface LabNode {
  id: string;
  step: string;
  label: string;
  shortLabel: string;
  layerType: "AI / LLM" | "Deterministic" | "Frontend" | "API / Backend" | "Data & Vector" | "Adapter" | "Local Agent";
  role: string;
  technologies: string[];
  input: string;
  output: string;
  rationale: string;
}

export interface ArchitectureLabSystem {
  id: string;
  projectSlug: string;
  name: string;
  shortName: string;
  tagline: string;
  github: string;
  live?: string;
  scopeNote?: string;
  nodes: LabNode[];
}

export const architectureLabSystems: ArchitectureLabSystem[] = [
  {
    id: "health-insurance-claims-system",
    projectSlug: "health-insurance-claims-system",
    name: "Health Insurance Claims System",
    shortName: "Claims Pipeline",
    tagline:
      "7-agent adjudication flow separating Gemini Vision document understanding from deterministic policy and fraud rules.",
    github: "https://github.com/AnkithBinagekar/health-insurance-claims-system",
    live: "https://health-insurance-claims-system.vercel.app/",
    scopeNote:
      "Plum AI Engineer Assignment prototype — uses JSON policy terms and local MD5 response caching without auth or a production claim database.",
    nodes: [
      {
        id: "classification",
        step: "01",
        label: "Document Classification",
        shortLabel: "Classification",
        layerType: "AI / LLM",
        role: "Classifies uploaded PDFs and images into medical document types (prescriptions, bills, diagnostic reports) with per-file confidence estimates.",
        technologies: ["Gemini Vision", "FastAPI", "Pydantic v2"],
        input: "Raw uploaded claim files (images / PDFs)",
        output: "Typed document manifest + classification confidence",
        rationale:
          "Isolating classification upfront ensures downstream verification and OCR prompts target the exact document type.",
      },
      {
        id: "verification",
        step: "02",
        label: "Document Verification",
        shortLabel: "Verification",
        layerType: "Deterministic",
        role: "Checks completeness against mandatory claim documents, short-circuiting invalid submissions and handling graceful degradation when AI services falter.",
        technologies: ["Python Rule Checks", "Pydantic Schemas"],
        input: "Classified document manifest",
        output: "Completeness status + degradation warnings",
        rationale:
          "Prevents wasted Vision API calls on incomplete claims while recording transparent warnings in the execution trace.",
      },
      {
        id: "ocr-extraction",
        step: "03",
        label: "OCR Extraction",
        shortLabel: "OCR Extraction",
        layerType: "AI / LLM",
        role: "Extracts structured patient details, hospital info, line-item invoice amounts, and treatment metadata using Gemini Vision with Tenacity retries and MD5 caching.",
        technologies: ["Gemini Vision", "Tenacity Backoff", "MD5 Response Cache"],
        input: "Verified medical documents",
        output: "Structured Pydantic claim payload + bounding metadata",
        rationale:
          "Exponential backoff retries and local MD5 caching protect against transient API failures and repeated OCR costs.",
      },
      {
        id: "cross-validation",
        step: "04",
        label: "Cross Validation",
        shortLabel: "Cross Validation",
        layerType: "Deterministic",
        role: "Cross-checks patient identity, member ID, dates, and treatment alignment across every uploaded document in the claim bundle.",
        technologies: ["Python Validators", "Deterministic Matching"],
        input: "Structured OCR fields across documents",
        output: "Consistency report + mismatch flags",
        rationale:
          "Identity and date consistency checks belong in deterministic code so mismatches are reproducible and auditable.",
      },
      {
        id: "fraud-detection",
        step: "05",
        label: "Fraud Detection",
        shortLabel: "Fraud Detection",
        layerType: "Deterministic",
        role: "Flags duplicate submissions, anomalous billing patterns, and policy red flags before financial adjudication runs.",
        technologies: ["Deterministic Heuristics", "Duplicate & Anomaly Checks"],
        input: "Cross-validated claim data",
        output: "Fraud indicator list + risk flags",
        rationale:
          "Explicit fraud indicators let reviewers inspect why a claim was flagged rather than trusting a black-box score.",
      },
      {
        id: "policy-evaluation",
        step: "06",
        label: "Policy Evaluation",
        shortLabel: "Policy Evaluation",
        layerType: "Deterministic",
        role: "Evaluates eligibility, exclusions, waiting periods, sub-limits, and payable amounts against structured JSON policy rules (policy_terms.json).",
        technologies: ["policy_terms.json", "Deterministic Financial Engine"],
        input: "Validated claim line items + policy terms",
        output: "Eligible coverage breakdown + exact payable calculation",
        rationale:
          "Financial math and coverage exclusions are never delegated to an LLM, guaranteeing deterministic adjudication.",
      },
      {
        id: "final-decision",
        step: "07",
        label: "Final Decision",
        shortLabel: "Final Decision",
        layerType: "Deterministic",
        role: "Assembles the final claim outcome, approved amount, confidence ledger, and full step-by-step execution trace returned to the React dashboard.",
        technologies: ["FastAPI Orchestrator", "Execution Trace", "React Dashboard"],
        input: "Policy evaluation + fraud & confidence ledgers",
        output: "Explainable decision JSON + interactive execution trace",
        rationale:
          "Surfaces every upstream agent's output, warning, and calculation so decisions are transparent and inspectable.",
      },
    ],
  },
  {
    id: "woocommerce-pim-studio",
    projectSlug: "woocommerce-pim-studio",
    name: "WooCommerce PIM Studio",
    shortName: "PIM Studio",
    tagline:
      "Dual-mode Product Information Management architecture with swappable sync adapters, dynamic store currency detection, and human-in-the-loop Groq enrichment.",
    github: "https://github.com/AnkithBinagekar/kilowott-woocommerce-pim",
    scopeNote:
      "Kilowott Hackathon build — runs in local SQLite Demo Mode by default; live WooCommerce v3 sync was verified against a temporary TasteWP testing store.",
    nodes: [
      {
        id: "pim-react",
        step: "01",
        label: "React Frontend",
        shortLabel: "React Frontend",
        layerType: "Frontend",
        role: "TypeScript workspace for catalogue search, typed attribute editing, sync status review, dynamic Intl.NumberFormat currency display, and opt-in AI enrichment approval.",
        technologies: ["React", "TypeScript", "Tailwind CSS", "Intl.NumberFormat"],
        input: "User catalogue edits, sync actions & enrichment review",
        output: "Typed REST requests + explicit Approve & Apply mutations",
        rationale:
          "Reads sync mode and store currency read-only from backend endpoints and never auto-applies AI suggestions without explicit checkbox approval.",
      },
      {
        id: "pim-fastapi",
        step: "02",
        label: "FastAPI",
        shortLabel: "FastAPI API",
        layerType: "API / Backend",
        role: "Exposes REST endpoints for products, attribute schemas, read-only store currency (/api/store-config), sync orchestration, and non-destructive Groq enrichment (/enrich).",
        technologies: ["FastAPI", "Python", "Pydantic v2", "Groq Strict JSON Schema"],
        input: "HTTP requests from React Studio",
        output: "Validated DTOs, 409 conflict guards & enrichment proposals",
        rationale:
          "Strict Pydantic v2 schemas (extra='forbid') enforce typed product attributes and validate Groq responses before returning suggestions.",
      },
      {
        id: "pim-services-sqlite",
        step: "03",
        label: "Services / SQLite",
        shortLabel: "Services / SQLite",
        layerType: "Data & Vector",
        role: "Handles case-insensitive unique SKU enforcement, typed attribute validation, idempotent startup seeding, and rollback-safe SyncLog audit trails in SQLite via SQLAlchemy 2.x.",
        technologies: ["SQLAlchemy 2.x", "SQLite", "SyncLog", "Pytest (61 tests)"],
        input: "Validated product & attribute mutations",
        output: "Persisted catalogue records + sync audit history",
        rationale:
          "Failed sync attempts persist failure logs without overwriting valid remote_id or last_synced_at timestamps.",
      },
      {
        id: "pim-adapter",
        step: "04",
        label: "Demo or WooCommerce Adapter",
        shortLabel: "Sync Adapter",
        layerType: "Adapter",
        role: "Swappable CommerceAdapter selected via PIM_SYNC_MODE: local SQLite DemoWooCommerceAdapter (demo-wc-* IDs) by default, or live WooCommerceAdapter over HTTPS Basic Auth (/wp-json/wc/v3/).",
        technologies: ["CommerceAdapter ABC", "Demo Mode", "WooCommerce REST API v3", "httpx"],
        input: "Normalized PIM product payload",
        output: "Remote product ID (demo-wc-* or numeric WC ID) + sync result",
        rationale:
          "Cross-mode 409 Conflict guards reject demo-wc-* IDs in live mode (and numeric IDs in demo mode) to prevent corrupting remote store records.",
      },
    ],
  },
  {
    id: "ai-resume-analyzer",
    projectSlug: "ai-resume-analyzer",
    name: "AI Resume Analyzer",
    shortName: "Resume Analyzer",
    tagline:
      "Layout-aware OCR ingestion, SBERT semantic retrieval via ChromaDB, and Groq-powered RAG evaluation for transparent resume scoring.",
    github: "https://github.com/AnkithBinagekar/AI-Based-Resume-Analyzer-",
    live: "https://ai-based-resume-analyzer-eta.vercel.app/",
    nodes: [
      {
        id: "pdf-ingestion",
        step: "01",
        label: "PDF Ingestion",
        shortLabel: "PDF Ingestion",
        layerType: "API / Backend",
        role: "Accepts uploaded candidate resumes and job descriptions via JWT-secured FastAPI endpoints, validating file types and preparing document buffers.",
        technologies: ["FastAPI", "React", "JWT Auth"],
        input: "Candidate PDF resume + target job description",
        output: "Validated document stream ready for extraction",
        rationale:
          "Decoupling upload handling from parsing keeps the API clean and enables consistent error reporting on malformed PDFs.",
      },
      {
        id: "text-ocr",
        step: "02",
        label: "Text Extraction / OCR",
        shortLabel: "Extraction / OCR",
        layerType: "AI / LLM",
        role: "Runs dual-pass extraction using PyMuPDF for native text and automatically falls back to Tesseract OCR when encountering scanned or image-heavy PDFs.",
        technologies: ["PyMuPDF", "Tesseract OCR", "Python"],
        input: "PDF pages",
        output: "Clean, layout-aware resume text segments",
        rationale:
          "Avoiding unnecessary OCR on native PDFs keeps latency low while guaranteeing scanned resumes are still parsed accurately.",
      },
      {
        id: "sbert",
        step: "03",
        label: "SBERT",
        shortLabel: "SBERT Embeddings",
        layerType: "AI / LLM",
        role: "Encodes extracted resume sections and job description criteria into dense semantic vectors to capture contextual similarity beyond keyword matching.",
        technologies: ["Sentence-BERT (SBERT)", "NLP"],
        input: "Parsed resume & job description chunks",
        output: "Dense semantic embedding vectors",
        rationale:
          "Semantic embeddings recognize related engineering skills and experience even when exact keywords differ.",
      },
      {
        id: "chromadb",
        step: "04",
        label: "ChromaDB",
        shortLabel: "ChromaDB",
        layerType: "Data & Vector",
        role: "Stores and queries semantic embeddings locally to retrieve the most relevant resume evidence passages for each job requirement.",
        technologies: ["ChromaDB", "Vector Similarity Search"],
        input: "SBERT embeddings + requirement queries",
        output: "Top-k grounded resume context chunks",
        rationale:
          "Grounded retrieval constrains downstream LLM generation to verifiable passages from the candidate's actual resume.",
      },
      {
        id: "groq",
        step: "05",
        label: "Groq",
        shortLabel: "Groq LLM",
        layerType: "AI / LLM",
        role: "Synthesizes retrieved resume evidence and job requirements into structured skill-gap explanations and actionable improvement insights.",
        technologies: ["Groq LLMs", "RAG Prompt Pipeline"],
        input: "Retrieved ChromaDB context + job criteria",
        output: "Structured skill gap feedback & recruiter summary",
        rationale:
          "Low-latency Groq inference keeps interactive evaluation responsive while RAG context limits hallucination.",
      },
      {
        id: "evaluation",
        step: "06",
        label: "Resume Evaluation",
        shortLabel: "Evaluation",
        layerType: "Deterministic",
        role: "Combines semantic alignment scores, structured extraction metrics, and RAG recommendations into an explainable ATS evaluation rendered in React.",
        technologies: ["Python Scoring", "React Dashboard", "AWS EC2 / Render / Vercel"],
        input: "Similarity scores + Groq structured insights",
        output: "Ranked ATS score breakdown & skill gap report",
        rationale:
          "Presenting component scores alongside narrative rationale makes candidate evaluations inspectable rather than opaque.",
      },
    ],
  },
  {
    id: "multi-agent-research-assistant",
    projectSlug: "multi-agent-research-assistant",
    name: "Multi-Agent Research Assistant",
    shortName: "Multi-Agent",
    tagline:
      "Sequential local LLM orchestration using CrewAI, LangChain, LangGraph, and Ollama to study agent role separation and task handoffs.",
    github: "https://github.com/AnkithBinagekar/multi-agent-research-assistant",
    scopeNote:
      "Runs entirely locally on Ollama without live web search or external retrieval; outputs reflect internal LLM knowledge only.",
    nodes: [
      {
        id: "researcher",
        step: "01",
        label: "Researcher",
        shortLabel: "Researcher",
        layerType: "Local Agent",
        role: "Takes the user topic and simulates structured exploration, breaking down core concepts, context, and key angles using the local Ollama model.",
        technologies: ["CrewAI", "LangChain", "Ollama"],
        input: "User-provided research topic (CLI)",
        output: "Structured topic exploration notes",
        rationale:
          "Separating broad exploration from synthesis prevents premature summarization in smaller local models.",
      },
      {
        id: "analyst",
        step: "02",
        label: "Analyst",
        shortLabel: "Analyst",
        layerType: "Local Agent",
        role: "Processes the Researcher's notes to extract themes, organize key insights, and identify structural trade-offs or limitations.",
        technologies: ["LangGraph", "CrewAI", "TinyLlama / Phi-3 / Llama 3"],
        input: "Researcher exploration notes",
        output: "Organized thematic analysis & insights",
        rationale:
          "A dedicated synthesis pass improves logical coherence before the final document is drafted.",
      },
      {
        id: "writer",
        step: "03",
        label: "Writer",
        shortLabel: "Writer",
        layerType: "Local Agent",
        role: "Transforms the Analyst's structured findings into a readable multi-section report printed in the terminal and optionally saved to output.txt.",
        technologies: ["Python", "CrewAI", "Ollama Local Runtime"],
        input: "Analyst thematic outline",
        output: "Final structured report (CLI / output.txt)",
        rationale:
          "Keeping formatting and prose generation isolated in the final node makes prompt tuning modular and repeatable.",
      },
    ],
  },
];
