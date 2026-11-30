export interface TechStackCategory {
  category: string;
  items: string[];
}

export type ProjectCategory = "personal" | "professional";

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  platform: string;
  affiliation?: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  featured: boolean;
  github?: string;
  live?: string;
  thumbnail?: string;
  visualType?: "gesturesync-architecture";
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

export const projects: Project[] = [
  {
    id: "resume-analyzer",
    slug: "ai-resume-analyzer",
    title: "AI-Based Resume Analyzer",
    category: "personal",
    platform: "Web Application",
    summary:
      "An AI-powered ATS platform using NLP and machine learning pipelines to evaluate and rank resumes against job descriptions.",
    description:
      "An AI-powered ATS platform using NLP and machine learning pipelines to evaluate and rank resumes against job descriptions, combining layout-aware OCR document parsing with Retrieval-Augmented Generation for actionable skill gap analysis.",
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
      "Implemented layout-aware PDF parsing and OCR using PyMuPDF, Tesseract and Groq LLMs to extract information from scanned documents",
      "Integrated Retrieval-Augmented Generation using ChromaDB and Groq",
      "Developed resume evaluation and ranking workflows",
      "Deployed the JWT-secured platform across AWS EC2, Render and Vercel",
    ],
    featured: true,
    github: "https://github.com/AnkithBinagekar/AI-Based-Resume-Analyzer-",
    live: "https://ai-based-resume-analyzer-eta.vercel.app/",
    thumbnail: "/projects/resume-analyzer.png",
    heroImagePlaceholder:
      "Dashboard UI: Extracted candidate metrics and skill gap scoring.",
    architectureDiagramPlaceholder:
      "System Flow: PDF Ingestion -> PyMuPDF / Tesseract OCR -> SBERT -> ChromaDB -> Groq LLM",
    documentation: {
      problem:
        "Standard regex-based ATS platforms fail to capture semantic meaning and struggle with non-standard or scanned PDF layouts, leading to missed context when matching candidates against job descriptions.",
      solution:
        "A modular NLP and RAG pipeline that combines layout-aware PDF parsing and Tesseract OCR for ingestion, embeds candidate experience with SBERT into ChromaDB, and runs explainable evaluation and ranking workflows powered by Groq LLMs.",
      technicalDecisions: [
        "Implemented a dual-pass extraction pipeline using PyMuPDF for native text and falling back to Tesseract OCR with Groq LLM structuring on scanned or image-based PDFs.",
        "Stored semantic embeddings in ChromaDB to power grounded Retrieval-Augmented Generation during candidate evaluation.",
        "Separated the React frontend and JWT-secured FastAPI backend across Vercel, Render, and AWS EC2 to balance compute needs and deployment simplicity.",
      ],
      challenges: [
        "Handling the variability of PDF encoding, multi-column formats, and scanned layouts without losing critical resume sections.",
        "Constraining Groq LLM outputs via retrieved ChromaDB context to keep skill gap feedback grounded in the candidate document.",
      ],
      tradeOffs: [
        "Latency vs. Extraction Accuracy: Running OCR on multi-page scanned documents increased processing time, but prevented data loss on image-heavy PDFs.",
      ],
      results: [
        "Delivered an end-to-end resume evaluation and ranking platform combining semantic matching with explainable feedback.",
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
    nextProjectSlug: "gesturesync",
  },
  {
    id: "gesturesync",
    slug: "gesturesync",
    title: "GestureSync – Gesture-Based Computer Interaction",
    category: "personal",
    platform: "Desktop Application",
    summary:
      "A real-time webcam-based desktop application for hands-free computer interaction using hand gestures, head tracking and facial expressions.",
    description:
      "A real-time webcam-based desktop application for hands-free computer interaction using hand gestures, head tracking and facial expressions. Built with PyQt5 and offline computer vision models to translate physical cues into OS-level cursor and scroll actions via PyAutoGUI.",
    technologies: [
      "Python",
      "OpenCV",
      "MediaPipe",
      "TensorFlow Lite",
      "PyQt5",
      "PyAutoGUI",
    ],
    highlights: [
      "Developed real-time gesture recognition for hands-free computer interaction",
      "Implemented landmark-based hand gesture recognition and blink-triggered clicking",
      "Enabled head-controlled cursor movement and expression-based scrolling",
      "Built a PyQt5 desktop GUI and integrated OS-level input control through PyAutoGUI",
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
        "A fully offline desktop application using only a standard webcam. Users switch via a PyQt5 interface between Hand Gesture Control (cursor navigation, left/right click, drag and drop, rest) and Head Tracking Control (head-controlled cursor movement, blink-triggered clicking, and expression-based scrolling) mapped to OS actions through PyAutoGUI.",
      technicalDecisions: [
        "Used MediaPipe landmark detection paired with a lightweight TensorFlow Lite model for real-time local inference on standard CPU hardware without cloud dependencies.",
        "Built a native PyQt5 desktop GUI to let users cleanly launch and switch between Hand Gesture Control and Head Tracking Control modes.",
        "Integrated PyAutoGUI for cross-window OS cursor navigation, clicking, drag-and-drop, and scroll automation directly from real-time webcam frames.",
      ],
      challenges: [
        "Keeping frame processing responsive on CPU-only laptops while running continuous landmark tracking and expression classification.",
        "Smoothing cursor movement and distinguishing intentional blinks or expressions from natural involuntary movement to prevent accidental triggers.",
      ],
      tradeOffs: [
        "Offline Local Inference vs. Heavy Models: Converting the expression model to TensorFlow Lite kept inference fully offline and low-latency on standard consumer hardware, prioritizing privacy and responsiveness over heavier server-side models.",
      ],
      results: [
        "Built a working, fully offline PyQt5 desktop application supporting both Hand Gesture Control and Head Tracking Control with only a standard webcam.",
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
    platform: "Web Application",
    summary: "A MERN application developed for residential operations.",
    description:
      "A MERN application developed for residential operations, providing centralized REST APIs and role-based workflows for amenity bookings, payments, and maintenance requests.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    highlights: [
      "Developed REST APIs for bookings, payments and maintenance",
      "Implemented JWT-based role-based access control",
      "Deployed using Vercel, Render and MongoDB Atlas",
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
  },
  {
    id: "medical-image-segmentation",
    slug: "medical-image-segmentation",
    title: "Medical Image Segmentation Platform",
    category: "professional",
    platform: "Internship Engineering Work",
    affiliation: "Mevreon.ai",
    summary:
      "Containerized medical imaging and oncology inference workflows engineered during my internship at Mevreon.ai.",
    description:
      "Engineering work contributed during my AI & Full-Stack Developer Internship at Mevreon.ai—migrating healthcare proof-of-concepts from Streamlit to containerized React and FastAPI inference services on AWS EC2 with automated systemd service management.",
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
      "Built 10+ interactive patient analytics dashboards and filtered 150+ generated slices down to 60 clinically relevant outputs",
      "Configured 4 systemd services with restart-on-failure to automate 100% of demo initialization and enable idle EC2 shutdown",
    ],
    featured: false,
    thumbnail: "/projects/medical-segmentation.jpeg",
    heroImagePlaceholder:
      "Sample Benchmark Interface: Public dataset MRI slice viewer and segmentation mask overlay built during internship at Mevreon.ai.",
    architectureDiagramPlaceholder:
      "AWS Inference Flow: React Frontend -> AWS API Gateway & Elastic IP -> systemd-Managed Docker / FastAPI on AWS EC2 -> MONAI SegResNet Inference",
    documentation: {
      problem:
        "Early healthcare proof-of-concepts relied on Streamlit prototypes and temporary ngrok tunnels, which introduced UI instability on heavy 3D MRI volumes and required roughly 30 minutes of manual SSH, backend, and tunnel setup after each EC2 reboot.",
      solution:
        "As part of my internship at Mevreon.ai, I contributed to migrating 3 healthcare proof-of-concepts to a decoupled React and FastAPI architecture containerized on AWS EC2 behind AWS API Gateway and an Elastic IP, alongside 4 systemd services that automate post-boot initialization.",
      technicalDecisions: [
        "Containerized FastAPI and MONAI SegResNet inference services with Docker on AWS EC2 to process 4-modality MRI datasets reliably.",
        "Replaced temporary ngrok tunnels with AWS API Gateway and an Elastic IP for consistent frontend-backend integration.",
        "Configured 4 Linux systemd services with restart-on-failure across 2 healthcare POCs to automate 100% of demo-service startup and allow EC2 shutdown during idle periods.",
      ],
      challenges: [
        "Managing memory pressure during PyTorch/MONAI inference across 4-modality MRI volumes.",
        "Keeping interactive React slice viewers responsive when handling large sets of generated MRI outputs.",
      ],
      tradeOffs: [
        "Slice Volume vs. Interactive Responsiveness: Filtered 150+ generated MRI slices down to 60 clinically relevant outputs on the backend so patient analytics dashboards remained smooth and usable.",
      ],
      results: [
        "Migrated 3 AI healthcare POCs from Streamlit to React and FastAPI architectures.",
        "Built 10+ interactive dashboards for patient analytics using public benchmark visualization workflows.",
        "Reduced ~30 minutes of manual post-boot setup to zero intervention via 4 systemd services, enabling EC2 shutdown during idle windows for cost optimization.",
      ],
    },
    detailedTechStack: [
      { category: "Frontend", items: ["React", "Interactive Dashboards"] },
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
