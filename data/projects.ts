export interface TechStackCategory {
  category: string;
  items: string[];
}

export type ProjectCategory = "personal" | "professional";

export type ProjectFilterCategory =
  | "All Projects"
  | "AI / ML"
  | "Full-Stack"
  | "Backend"
  | "Desktop Applications"
  | "Professional Engineering Work"
  | "Hackathon Projects";

export const PROJECT_FILTER_CATEGORIES: ProjectFilterCategory[] = [
  "All Projects",
  "AI / ML",
  "Full-Stack",
  "Backend",
  "Desktop Applications",
  "Professional Engineering Work",
  "Hackathon Projects",
];

export type ProjectVisualType =
  | "gesturesync-architecture"
  | "claims-architecture"
  | "pim-architecture"
  | "multi-agent-architecture";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  platform: string;
  context?: string;
  affiliation?: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  limitations?: string[];
  featured: boolean;
  labSystemId?: string;
  github?: string;
  live?: string;
  thumbnail?: string;
  visualType?: ProjectVisualType;
  heroImagePlaceholder: string;
  architectureDiagramPlaceholder: string;
  documentation: {
    problem: string;
    solution: string;
    technicalDecisions: string[];
    challenges: string[];
    tradeOffs: string[];
    results: string[];
  };
  detailedTechStack: TechStackCategory[];
  nextProjectSlug?: string;
}

export interface ArchiveProject {
  name: string;
  summary: string;
  technologies: string[];
  github: string;
  category: string;
}

export const projects: Project[] = [
  {
    id: "resume-analyzer",
    slug: "ai-resume-analyzer",
    title: "AI-Based Resume Analyzer",
    category: "personal",
    filterCategories: ["AI / ML", "Full-Stack", "Backend"],
    platform: "Web Application",
    context: "Explainable AI & RAG Platform",
    summary:
      "An AI-powered ATS platform using NLP, OCR, and RAG pipelines to parse, evaluate, and rank resumes with actionable skill gap analysis.",
    description:
      "An AI-powered ATS platform combining layout-aware PDF parsing, OCR document extraction, semantic vector matching with SBERT and ChromaDB, and Groq-powered RAG evaluation to deliver explainable resume scoring and skill gap analysis.",
    technologies: [
      "React",
      "FastAPI",
      "Python",
      "SBERT",
      "ChromaDB",
      "PyMuPDF",
      "Tesseract OCR",
      "Groq",
    ],
    highlights: [
      "Layout-aware PDF parsing and Tesseract OCR fallback with Groq LLM structuring for scanned resumes",
      "Semantic matching and Retrieval-Augmented Generation via SBERT embeddings and ChromaDB",
      "Explainable resume evaluation, ranking workflows, and actionable skill gap analysis",
      "JWT-secured full-stack deployment across AWS EC2, Render, and Vercel",
    ],
    featured: true,
    labSystemId: "ai-resume-analyzer",
    github: "https://github.com/AnkithBinagekar/AI-Based-Resume-Analyzer-",
    live: "https://ai-based-resume-analyzer-eta.vercel.app/",
    thumbnail: "/projects/resume-analyzer.png",
    heroImagePlaceholder:
      "Dashboard UI: Extracted candidate metrics, semantic match breakdown, and skill gap scoring.",
    architectureDiagramPlaceholder:
      "System Flow: PDF Ingestion -> Text Extraction / OCR -> SBERT -> ChromaDB -> Groq -> Resume Evaluation",
    documentation: {
      problem:
        "Standard regex-based ATS platforms fail to capture semantic meaning and struggle with non-standard or scanned PDF layouts, leading to missed context when matching candidates against job descriptions.",
      solution:
        "A modular NLP and RAG pipeline combining PyMuPDF parsing and Tesseract OCR for ingestion, SBERT embeddings stored in ChromaDB for semantic retrieval, and Groq-powered evaluation for explainable candidate scoring and skill gap recommendations.",
      technicalDecisions: [
        "Implemented a dual-pass extraction pipeline using PyMuPDF for native text and falling back to Tesseract OCR with Groq LLM structuring on scanned or image-based PDFs.",
        "Stored semantic embeddings in ChromaDB to ground Retrieval-Augmented Generation outputs in candidate evidence.",
        "Separated the React frontend and JWT-secured FastAPI backend across Vercel, Render, and AWS EC2.",
      ],
      challenges: [
        "Handling the variability of PDF encodings, multi-column layouts, and scanned documents without dropping critical resume data.",
        "Constraining LLM outputs via retrieved ChromaDB context to avoid hallucinated candidate skills.",
      ],
      tradeOffs: [
        "Latency vs. Extraction Accuracy: Running OCR on multi-page scanned documents increased processing time, but prevented data loss on image-heavy PDFs.",
      ],
      results: [
        "Delivered an end-to-end resume evaluation, semantic matching, and skill-gap analysis workflow.",
        "Deployed the JWT-secured full-stack application across AWS EC2, Render, and Vercel.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "Tailwind CSS"] },
      { category: "Backend", items: ["FastAPI", "Python", "JWT"] },
      {
        category: "AI / ML",
        items: ["SBERT", "ChromaDB", "PyMuPDF", "Tesseract OCR", "Groq LLMs"],
      },
      { category: "Infrastructure", items: ["AWS EC2", "Render", "Vercel", "Docker"] },
    ],
    nextProjectSlug: "health-insurance-claims-system",
  },
  {
    id: "health-insurance-claims-system",
    slug: "health-insurance-claims-system",
    title: "Intelligent Health Insurance Claims Processing System",
    category: "personal",
    filterCategories: ["AI / ML", "Full-Stack", "Backend"],
    platform: "Web Application · Multi-Agent Backend",
    context: "Plum AI Engineer Assignment",
    summary:
      "A 7-agent health insurance claims adjudication prototype combining Gemini Vision document understanding with a deterministic policy rule engine.",
    description:
      "Developed for the Plum AI Engineer Assignment, this platform cleanly separates LLM-based document understanding (Gemini Vision classification and OCR extraction) from deterministic policy evaluation, cross-validation, fraud checks, and financial calculations—producing traceable, explainable claim decisions with graceful degradation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Gemini Vision",
      "Pydantic",
      "Docker",
      "Azure Container Apps",
      "Vercel",
    ],
    highlights: [
      "7-stage multi-agent pipeline: classification, verification, OCR extraction, cross-validation, fraud detection, policy evaluation, and final decision",
      "Strict boundary separating Gemini Vision document understanding from deterministic policy rules and financial adjudication",
      "Resilience layer with Tenacity exponential-backoff retries, MD5 response caching, confidence scoring, and graceful degradation",
      "Interactive per-claim execution traces and Dockerized FastAPI deployment on Azure Container Apps with React frontend on Vercel",
    ],
    limitations: [
      "Developed as an engineering assignment and evaluation prototype—not a production insurance platform.",
      "Documented prototype trade-offs include no user authentication, local file caching instead of Redis, JSON policy rules, and no persistent production claim database.",
    ],
    featured: true,
    labSystemId: "health-insurance-claims-system",
    github: "https://github.com/AnkithBinagekar/health-insurance-claims-system",
    live: "https://health-insurance-claims-system.vercel.app/",
    visualType: "claims-architecture",
    heroImagePlaceholder:
      "Architecture Diagram: 7-agent claims adjudication pipeline separating Gemini Vision extraction from deterministic policy evaluation.",
    architectureDiagramPlaceholder:
      "Multi-Agent Claims Pipeline: Document Classification -> Document Verification -> OCR Extraction -> Cross Validation -> Fraud Detection -> Policy Evaluation -> Final Decision",
    documentation: {
      problem:
        "End-to-end LLM claim adjudication is opaque, non-deterministic, and unsafe for financial decisions, while purely manual medical claim verification struggles with heterogeneous prescriptions, bills, and diagnostic reports.",
      solution:
        "A 7-agent FastAPI orchestration pipeline that delegates unstructured document classification and OCR extraction to Gemini Vision, then executes deterministic Python rules for cross-validation, anomaly/fraud flagging, policy eligibility, waiting periods, and payable-amount adjudication with full execution traces.",
      technicalDecisions: [
        "Enforced strict architectural separation between probabilistic LLM extraction (Gemini Vision) and deterministic business logic (policy_terms.json rules, exclusions, and financial math).",
        "Validated inter-agent contracts with Pydantic v2 schemas and persisted per-claim execution traces so every adjudication decision is auditable.",
        "Added Tenacity exponential-backoff retries, MD5 response caching, and graceful degradation warnings so transient LLM errors degrade confidence rather than crashing the pipeline.",
      ],
      challenges: [
        "Preventing transient Gemini Vision API timeouts or rate limits from halting multi-document claim evaluation.",
        "Maintaining clear traceability across seven sequential agents so reviewers can inspect why a claim was approved, rejected, or flagged.",
      ],
      tradeOffs: [
        "Prototype Clarity vs. Production Scale: Uses local file caching, JSON policy rules, stateless API endpoints without authentication, and lacks a persistent production claim database to keep the assignment architecture clean and verifiable.",
      ],
      results: [
        "Validated end-to-end across the evaluation suite covering document verification, OCR extraction, fraud checks, policy adjudication, and graceful degradation.",
        "Containerized and deployed the FastAPI backend on Azure Container Apps alongside a React + TypeScript interface on Vercel.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite"] },
      { category: "Backend", items: ["Python 3.10", "FastAPI", "Pydantic v2", "Tenacity"] },
      { category: "AI & Rules", items: ["Gemini Vision", "7-Agent Orchestrator", "Deterministic Policy Engine"] },
      { category: "Deployment", items: ["Docker", "Azure Container Apps", "Vercel"] },
    ],
    nextProjectSlug: "woocommerce-pim-studio",
  },
  {
    id: "woocommerce-pim-studio",
    slug: "woocommerce-pim-studio",
    title: "WooCommerce PIM Studio",
    category: "personal",
    filterCategories: ["Hackathon Projects", "Full-Stack", "Backend", "AI / ML"],
    platform: "Full-Stack Web Application",
    context: "Kilowott Engineering Trainee AI & Technology Hackathon",
    summary:
      "A Product Information Management studio with typed attributes, dual-mode Demo/WooCommerce REST API v3 sync adapters, dynamic store currency detection, and human-in-the-loop Groq AI enrichment.",
    description:
      "Built for the Kilowott Engineering Trainee AI & Technology Hackathon, WooCommerce PIM Studio provides catalogue management, reusable typed product attributes, a swappable CommerceAdapter layer (local SQLite Demo Mode by default plus live WooCommerce REST API v3), read-only dynamic store currency detection, and factuality-first Groq AI enrichment requiring explicit user approval.",
    technologies: [
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
      "SQLAlchemy",
      "SQLite",
      "WooCommerce REST API v3",
      "Groq",
    ],
    highlights: [
      "Catalogue CRUD with case-insensitive SKU uniqueness checks and reusable typed attributes (text, number, boolean, select)",
      "Dual-mode CommerceAdapter separating local SQLite Demo Mode (default) from live WooCommerce REST API v3 sync with cross-mode safety guards",
      "Dynamic read-only store currency detection (GET /api/store-config) with non-destructive Intl.NumberFormat price rendering",
      "Human-in-the-loop Groq AI enrichment (strict JSON Schema + Pydantic v2) with opt-in field approval and 61 automated tests",
    ],
    limitations: [
      "Runs in local Demo Mode by default; live WooCommerce sync was verified against a temporary TasteWP testing store, not a production WooCommerce store.",
      "Single-workspace studio using SQLite without Alembic migrations, user authentication, product deletion, or media uploads.",
    ],
    featured: true,
    labSystemId: "woocommerce-pim-studio",
    github: "https://github.com/AnkithBinagekar/kilowott-woocommerce-pim",
    visualType: "pim-architecture",
    heroImagePlaceholder:
      "Architecture Diagram: Dual-mode PIM studio with SQLAlchemy/SQLite persistence, Demo vs WooCommerce v3 adapters, and human-in-the-loop Groq enrichment.",
    architectureDiagramPlaceholder:
      "PIM Sync Architecture: React Frontend -> FastAPI -> Services / SQLite -> Demo or WooCommerce Adapter",
    documentation: {
      problem:
        "Managing structured e-commerce product catalogues across attribute schemas, store currencies, and third-party sync targets is error-prone—especially when AI-generated product copy overwrites verified specs without human review.",
      solution:
        "A clean FastAPI + React/TypeScript PIM workspace built around a CommerceAdapter abstraction (local Demo Mode vs live WooCommerce REST API v3), read-only currency detection, and a factuality-first Groq enrichment workflow that never writes to SQLite until fields are explicitly approved.",
      technicalDecisions: [
        "Implemented a CommerceAdapter interface with DemoWooCommerceAdapter (SQLite demo_remote_products, demo-wc-* IDs) and WooCommerceAdapter (HTTPS Basic Auth to /wp-json/wc/v3/), enforcing 409 Conflict guards against cross-mode ID corruption.",
        "Used strict JSON Schema constrained decoding on Groq paired with Pydantic v2 validation (extra='forbid') so missing product specifications are flagged rather than invented.",
        "Kept store currency detection strictly read-only with a 5-minute TTL cache and non-destructive price formatting so switching currencies never silently mutates stored prices.",
      ],
      challenges: [
        "Ensuring failed WooCommerce syncs log rollback-safe failure records without clobbering existing valid remote_id or last_synced_at timestamps.",
        "Separating mocked automated backend test verification from manual live integration tests against a temporary TasteWP test store.",
      ],
      tradeOffs: [
        "Local Studio Simplicity vs. Multi-Tenant Production: Opted for SQLite and single-workspace admin workflows without authentication or Alembic migrations to deliver high reliability and thorough test coverage within hackathon scope.",
      ],
      results: [
        "Built a tested PIM studio with 61 automated tests passing across catalogue, attributes, dual-mode sync guards, currency detection, and AI enrichment.",
        "Verified live WooCommerce REST API v3 product creation, idempotent updates, and INR currency detection against a temporary TasteWP testing store.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Intl.NumberFormat"] },
      { category: "Backend", items: ["FastAPI", "Python", "SQLAlchemy 2.x", "Pydantic v2"] },
      { category: "Integrations & AI", items: ["WooCommerce REST API v3", "Demo Adapter", "Groq Structured Outputs"] },
      { category: "Data & Testing", items: ["SQLite", "Pytest (61 tests)", "SyncLog Audit Trail"] },
    ],
    nextProjectSlug: "gesturesync",
  },
  {
    id: "gesturesync",
    slug: "gesturesync",
    title: "GestureSync – Gesture-Based Computer Interaction",
    category: "personal",
    filterCategories: ["Desktop Applications", "AI / ML"],
    platform: "Desktop Application",
    context: "Offline Computer Vision HCI",
    summary:
      "A real-time, fully offline webcam-based desktop application for hands-free computer interaction using hand gestures, head tracking, and facial expressions.",
    description:
      "A real-time webcam-based desktop application for hands-free computer interaction using hand gestures, head tracking, and facial expressions. Built with PyQt5 and offline computer vision models to translate physical cues into OS-level cursor and scroll actions via PyAutoGUI.",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "TensorFlow Lite",
      "PyQt5",
      "PyAutoGUI",
    ],
    highlights: [
      "Real-time offline gesture recognition for hands-free desktop control using only a standard webcam",
      "Landmark-based hand gesture mode supporting cursor navigation, left/right clicking, and drag-and-drop",
      "Head tracking mode enabling head-controlled cursor movement, blink-triggered clicking, and expression-based scrolling",
      "Native PyQt5 desktop GUI integrated with OS-level automation via PyAutoGUI",
    ],
    featured: false,
    github: "https://github.com/AnkithBinagekar/GestureSyncApp",
    visualType: "gesturesync-architecture",
    heroImagePlaceholder:
      "Desktop Application Architecture: Real-time offline computer vision pipeline supporting Hand Gesture Control and Head Tracking Control.",
    architectureDiagramPlaceholder:
      "Desktop Vision Pipeline: Webcam Input -> OpenCV Frame Processing -> MediaPipe Landmarks & TensorFlow Lite -> PyQt5 Desktop App -> PyAutoGUI Control",
    documentation: {
      problem:
        "Standard mouse and trackpad input creates accessibility barriers for users who benefit from hands-free or touch-free computer control, while specialized assistive hardware is often expensive and inaccessible.",
      solution:
        "A fully offline desktop application using only a standard webcam. Users switch via a PyQt5 interface between Hand Gesture Control and Head Tracking Control, mapping real-time visual landmarks and expressions to OS input actions through PyAutoGUI.",
      technicalDecisions: [
        "Used MediaPipe landmark detection paired with a lightweight TensorFlow Lite model for real-time local inference on standard CPU hardware without cloud dependencies.",
        "Built a native PyQt5 desktop GUI to let users cleanly launch and switch between Hand Gesture Control and Head Tracking Control modes.",
        "Integrated PyAutoGUI for cross-window OS cursor navigation, clicking, drag-and-drop, and scroll automation directly from webcam frames.",
      ],
      challenges: [
        "Keeping frame processing responsive on CPU-only laptops while running continuous landmark tracking and expression classification.",
        "Smoothing cursor movement and distinguishing intentional blinks or expressions from involuntary motion to avoid accidental triggers.",
      ],
      tradeOffs: [
        "Offline Local Inference vs. Heavy Models: Converting the expression model to TensorFlow Lite kept inference fully offline and low-latency on standard consumer hardware, prioritizing privacy and responsiveness.",
      ],
      results: [
        "Built a working, fully offline PyQt5 desktop application supporting both Hand Gesture Control and Head Tracking Control with a standard webcam.",
        "Implemented cursor navigation, left/right clicking, drag-and-drop, blink-triggered clicking, and expression-based scrolling via PyAutoGUI.",
      ],
    },
    detailedTechStack: [
      { category: "Language & Desktop GUI", items: ["Python", "PyQt5"] },
      { category: "Computer Vision", items: ["OpenCV", "MediaPipe"] },
      { category: "Machine Learning", items: ["TensorFlow Lite", "CNN / MobileNetV2"] },
      { category: "OS Automation", items: ["PyAutoGUI", "NumPy"] },
    ],
    nextProjectSlug: "livinglink",
  },
  {
    id: "livinglink",
    slug: "livinglink",
    title: "LivingLink – Society Management System",
    category: "personal",
    filterCategories: ["Full-Stack", "Backend"],
    platform: "Web Application",
    context: "MERN Residential Operations Platform",
    summary:
      "A decoupled MERN application digitizing residential society operations across facility bookings, maintenance tracking, payments, and JWT RBAC.",
    description:
      "A MERN application developed for residential society operations, providing centralized REST APIs and JWT role-based access control for amenity bookings, payment tracking, and maintenance requests.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Modular REST APIs covering facility bookings, maintenance requests, and payment workflows",
      "Stateless JWT authentication with Role-Based Access Control (RBAC) isolating admin and resident capabilities",
      "Decoupled frontend and backend deployed using Vercel, Render, and MongoDB Atlas",
    ],
    featured: false,
    github: "https://github.com/AnkithBinagekar/LivingLink",
    thumbnail: "/projects/livinglink.png",
    heroImagePlaceholder:
      "LivingLink Web Interface: Residential community management portal.",
    architectureDiagramPlaceholder:
      "Deployment Architecture: Vercel (React Frontend) -> Render (Express REST APIs) -> MongoDB Atlas",
    documentation: {
      problem:
        "Residential societies often rely on fragmented communication channels and manual ledgers for bookings, maintenance tickets, and dues, creating operational delays and low transparency for residents.",
      solution:
        "A decoupled MERN application providing structured REST APIs for facility bookings, payments, and maintenance tracking, protected by JWT-based role-based access control (RBAC) for administrators and residents.",
      technicalDecisions: [
        "Designed stateless JWT authentication and RBAC middleware in Express to isolate administrative operations from resident actions.",
        "Built modular REST API endpoints covering bookings, payments, and maintenance workflows backed by Mongoose schemas on MongoDB Atlas.",
        "Deployed the React client on Vercel and the Node.js/Express API on Render for clean frontend-backend separation.",
      ],
      challenges: [
        "Preventing scheduling conflicts in facility booking endpoints under concurrent requests.",
        "Structuring NoSQL collections to preserve clear relationships across residents, bookings, maintenance requests, and payments.",
      ],
      tradeOffs: [
        "NoSQL vs. Relational Database: Chose MongoDB Atlas for fast schema iteration across residential modules, enforcing cross-collection integrity at the application layer.",
      ],
      results: [
        "Deployed a full-stack residential operations platform across Vercel, Render, and MongoDB Atlas.",
        "Digitized amenity bookings, payment tracking, and maintenance ticket lifecycles under JWT-based RBAC.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "Tailwind CSS"] },
      { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT RBAC"] },
      { category: "Database", items: ["MongoDB Atlas", "Mongoose"] },
      { category: "Deployment", items: ["Vercel", "Render"] },
    ],
    nextProjectSlug: "multi-agent-research-assistant",
  },
  {
    id: "multi-agent-research-assistant",
    slug: "multi-agent-research-assistant",
    title: "Multi-Agent Research Assistant",
    category: "personal",
    filterCategories: ["AI / ML", "Backend"],
    platform: "Python Agent Pipeline · Local LLM",
    context: "Local Multi-Agent Orchestration",
    summary:
      "A sequential Researcher → Analyst → Writer multi-agent pipeline running completely locally on Ollama to explore agent orchestration and task decomposition.",
    description:
      "A Python multi-agent orchestration system built with CrewAI, LangChain, LangGraph, and Ollama where specialized Researcher, Analyst, and Writer agents collaborate sequentially to decompose a user topic and produce a structured report entirely on local LLMs.",
    technologies: ["Python", "CrewAI", "LangChain", "LangGraph", "Ollama"],
    highlights: [
      "Sequential Researcher → Analyst → Writer multi-agent architecture with clear role separation",
      "Fully local, zero-API-cost inference via Ollama supporting lightweight models (TinyLlama, Phi-3, Llama 3)",
      "Modular agent, task, and graph definitions designed for studying reasoning handoffs and state orchestration",
    ],
    limitations: [
      "Does not currently include live web search or external retrieval; all outputs are generated from the local LLM's internal knowledge and may not be factually grounded.",
    ],
    featured: false,
    labSystemId: "multi-agent-research-assistant",
    github: "https://github.com/AnkithBinagekar/multi-agent-research-assistant",
    visualType: "multi-agent-architecture",
    heroImagePlaceholder:
      "Orchestration Diagram: Local Ollama sequential multi-agent pipeline (Researcher -> Analyst -> Writer) without live web search.",
    architectureDiagramPlaceholder:
      "Agent Orchestration Flow: Researcher -> Analyst -> Writer",
    documentation: {
      problem:
        "Single-prompt LLM calls often conflate exploration, synthesis, and formatting into one noisy generation step, while cloud API experiments can incur rapid costs during orchestration prototyping.",
      solution:
        "A modular Python workflow using CrewAI, LangChain, and LangGraph backed by a local Ollama runtime—splitting execution into dedicated Researcher, Analyst, and Writer agents that pass structured context sequentially to generate a final report.",
      technicalDecisions: [
        "Separated agent roles (agents.py), task definitions (tasks.py), graph execution (graph.py), and LLM configuration (llm.py) so prompts and models can be swapped cleanly.",
        "Targeted local Ollama execution with lightweight open models (TinyLlama, Phi-3, Llama 3) to run agent graphs on consumer 8GB RAM machines with zero cloud dependency.",
        "Explicitly documented the absence of web search/RAG retrieval so the repository stays honest about demonstrating orchestration patterns rather than live fact verification.",
      ],
      challenges: [
        "Keeping sequential prompts concise enough for smaller local models (such as TinyLlama) to maintain coherence across three handoffs.",
        "Balancing task decomposition depth against local CPU/RAM inference speed.",
      ],
      tradeOffs: [
        "Local Orchestration Simplicity vs. External Grounding: Omitting live web search and vector retrieval kept setup zero-key and deterministic to run locally, at the known cost of relying purely on parametric model knowledge.",
      ],
      results: [
        "Built a repeatable local multi-agent orchestration pipeline demonstrating Researcher → Analyst → Writer collaboration without paid APIs.",
        "Generated structured multi-section reports via CLI execution with optional text export (output.txt).",
      ],
    },
    detailedTechStack: [
      { category: "Orchestration", items: ["CrewAI", "LangGraph", "LangChain"] },
      { category: "Local Inference", items: ["Ollama", "TinyLlama / Phi-3 / Llama 3"] },
      { category: "Language & Structure", items: ["Python", "Modular Agent / Task Graph"] },
      { category: "Scope Boundary", items: ["Local Knowledge Only (No Live Web Search)"] },
    ],
  },
  {
    id: "medical-image-segmentation",
    slug: "medical-image-segmentation",
    title: "Medical Image Segmentation & Segmentation-Demo",
    category: "professional",
    filterCategories: [
      "Professional Engineering Work",
      "AI / ML",
      "Backend",
      "Full-Stack",
    ],
    platform: "Internship Engineering Work",
    context: "AI & Full-Stack Developer Intern · July 2025 – Present",
    affiliation: "Mevreon.ai",
    summary:
      "Containerized medical imaging, Segmentation-Demo visualization, and oncology inference workflows engineered during my internship at Mevreon.ai.",
    description:
      "Professional engineering work contributed during my AI & Full-Stack Developer Internship at Mevreon.ai—migrating healthcare proof-of-concepts (including Medical Image Segmentation and Segmentation-Demo workflows) from Streamlit to containerized React and FastAPI inference services on AWS EC2 with automated Linux systemd service management.",
    technologies: [
      "React",
      "FastAPI",
      "MONAI",
      "PyTorch",
      "Docker",
      "AWS EC2",
      "AWS API Gateway",
      "Linux systemd",
    ],
    highlights: [
      "Migrated 3 AI healthcare proof-of-concepts from Streamlit to React and FastAPI architectures",
      "Built containerized AWS EC2 inference services with Docker and MONAI SegResNet for 4-modality MRI datasets",
      "Built 10+ interactive patient analytics dashboards and filtered 150+ generated MRI slices down to 60 clinically relevant outputs",
      "Configured 4 Linux systemd services with restart-on-failure across 2 healthcare POCs, reducing ~30 minutes of manual setup to zero post-boot intervention",
    ],
    featured: false,
    thumbnail: "/projects/medical-segmentation.jpeg",
    heroImagePlaceholder:
      "Sample Benchmark Interface: Public dataset MRI slice viewer and segmentation overlay built during internship at Mevreon.ai.",
    architectureDiagramPlaceholder:
      "AWS Inference Flow: React Frontend -> AWS API Gateway & Elastic IP -> systemd-Managed Docker / FastAPI on AWS EC2 -> MONAI SegResNet Inference",
    documentation: {
      problem:
        "Early healthcare proof-of-concepts relied on Streamlit prototypes and temporary ngrok tunnels, which introduced UI instability on heavy 3D MRI volumes and required roughly 30 minutes of manual SSH, backend, and tunnel setup after each EC2 reboot.",
      solution:
        "During my internship at Mevreon.ai, I contributed to migrating 3 healthcare proof-of-concepts—spanning Medical Image Segmentation and Segmentation-Demo workflows—to a decoupled React and FastAPI architecture containerized on AWS EC2 behind AWS API Gateway and an Elastic IP, alongside 4 Linux systemd services automating post-boot startup.",
      technicalDecisions: [
        "Containerized FastAPI and MONAI SegResNet inference services with Docker on AWS EC2 to process 4-modality MRI datasets reliably.",
        "Replaced temporary ngrok tunnels with AWS API Gateway and an Elastic IP for consistent frontend-backend integration.",
        "Configured 4 Linux systemd services with restart-on-failure across 2 healthcare POCs to automate 100% of demo-service initialization and allow EC2 shutdown during idle periods for cost optimization.",
      ],
      challenges: [
        "Managing memory pressure during PyTorch/MONAI inference across 4-modality MRI volumes.",
        "Keeping interactive React slice viewers responsive when handling large sets of generated MRI outputs.",
      ],
      tradeOffs: [
        "Slice Volume vs. Interactive Responsiveness: Filtered 150+ generated MRI slices down to 60 clinically relevant outputs on the backend so analytics dashboards remained smooth and responsive.",
      ],
      results: [
        "Migrated 3 AI healthcare POCs from Streamlit to React and FastAPI architectures.",
        "Built 10+ interactive dashboards for patient analytics using public benchmark visualization workflows.",
        "Reduced approximately 30 minutes of manual SSH/backend/tunnel setup to zero post-boot intervention via 4 systemd services, enabling idle EC2 shutdown for cost optimization.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "Interactive Dashboards", "Segmentation-Demo UI"] },
      { category: "Backend", items: ["FastAPI", "Python", "REST APIs"] },
      { category: "AI / ML", items: ["PyTorch", "MONAI SegResNet"] },
      {
        category: "Cloud & Automation",
        items: ["AWS EC2", "AWS API Gateway", "Docker", "Linux systemd"],
      },
    ],
  },
];

export const personalProjects = projects.filter(
  (project) => project.category === "personal"
);

export const professionalCaseStudies = projects.filter(
  (project) => project.category === "professional"
);

export const additionalProjects: ArchiveProject[] = [
  {
    name: "PrimeCare",
    summary:
      "Full-stack Doctor–Patient Management System with appointment scheduling, medical records, and role-based healthcare workflows.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML/CSS"],
    github: "https://github.com/AnkithBinagekar/PrimeCare",
    category: "Academic Full-Stack",
  },
  {
    name: "CinemaFlix",
    summary:
      "Web-based movie browsing and ticket booking platform built with server-rendered PHP and relational database workflows.",
    technologies: ["PHP", "HTML/CSS", "JavaScript"],
    github: "https://github.com/AnkithBinagekar/CinemaFlix",
    category: "Web Project",
  },
];
