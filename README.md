# Ankith Binagekar — Developer Portfolio

**Full-Stack Developer | AI & Backend Engineering**

[![Next.js 16](https://img.shields.io/badge/Next.js-16-09090B?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-09090B?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-09090B?style=flat-square&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-09090B?style=flat-square&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com)

Personal developer portfolio showcasing my full-stack development experience, AI/ML and backend engineering projects, technical capabilities, and engineering case studies.

**Links:** [Live Portfolio](https://ankith-portfolio.vercel.app) · [GitHub](https://github.com/AnkithBinagekar) · [LinkedIn](https://linkedin.com/in/ankithbinagekar)

---

## Table of Contents

- [Features](#features)
- [Featured Projects](#featured-projects)
- [Professional Engineering Work](#professional-engineering-work)
- [Project Visual Previews](#project-visual-previews)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Getting Started](#getting-started)
- [Deployment](#deployment)
- [Contact](#contact)

---

## Features

- **Dark Editorial Design System**: Near-black canvas (`#09090B`), charcoal surfaces (`#111114`), crisp neutral borders (`#27272A`), high-contrast typography, and a restrained electric-blue accent.
- **Responsive Desktop & Mobile Layouts**: Asymmetric editorial grids built for desktop, tablet, and mobile viewports with zero horizontal overflow.
- **Purposeful Motion**: Subtle scroll-triggered reveals and navigation transitions powered by Framer Motion, respecting `prefers-reduced-motion`.
- **Sticky Navigation & Section Tracking**: Persistent header with active section tracking, smooth anchor scrolling across routes, and an accessible mobile menu.
- **Professional Profile & About**: Clear positioning across full-stack product development, backend and cloud engineering, and practical AI/ML engineering.
- **Work Experience Timeline**: Chronological internship timeline featuring company branding, verified key metrics, and highlighted deployment automation achievements.
- **Categorized Technical Skills**: Structured capability matrix covering Languages, Frontend, Backend, Cloud & DevOps, Databases, AI/ML, and Core Concepts.
- **Featured Personal Project Showcases**: Distinct showcase layouts highlighting problem/solution breakdowns, technical contributions, tech stacks, repositories, and verified live demos.
- **Statically Generated Case-Study Pages**: Dedicated `/projects/[slug]` engineering documentation routes with problem/solution analysis, system architecture flows, technical decisions, challenges, trade-offs, and results.
- **Dedicated Internship Engineering Case Study**: Clearly separated from independent personal projects with transparent attribution to Mevreon.ai.
- **Resume Download & Direct Contact**: One-click PDF resume download, direct email CTA with copy-to-clipboard support, and GitHub/LinkedIn links.
- **SEO & Structured Data**: Page-level metadata, Open Graph tags, dynamic `sitemap.xml` and `robots.txt`, and JSON-LD (`Person`, `WebSite`, and `BreadcrumbList`) structured data.

---

## Featured Projects

### 1. AI-Based Resume Analyzer *(Web Application)*

An AI-powered ATS platform using NLP and machine learning pipelines to evaluate and rank resumes against job descriptions. Combines layout-aware PDF parsing and OCR (`PyMuPDF`, `Tesseract OCR`, `Groq LLMs`) with semantic vector retrieval (`SBERT`, `ChromaDB`) to deliver grounded skill-gap analysis and candidate evaluation workflows, deployed across AWS EC2, Render, and Vercel.

- **Tech Stack:** `React` · `FastAPI` · `Python` · `SBERT` · `ChromaDB` · `PyMuPDF` · `Tesseract OCR` · `Groq`
- **Links:** [GitHub Repository](https://github.com/AnkithBinagekar/AI-Based-Resume-Analyzer-) · [Live Demo](https://ai-based-resume-analyzer-eta.vercel.app/)

### 2. GestureSync — Gesture-Based Computer Interaction *(Desktop Application)*

A fully offline, real-time webcam-based **desktop application** for hands-free computer interaction using hand gestures, head tracking, and facial expressions. Supports landmark-based hand gesture control, head-controlled cursor navigation, blink-triggered clicking, and expression-based scrolling via a PyQt5 desktop GUI and OS-level automation through PyAutoGUI.

- **Tech Stack:** `Python` · `OpenCV` · `MediaPipe` · `TensorFlow Lite` · `PyQt5` · `PyAutoGUI`
- **Links:** [GitHub Repository](https://github.com/AnkithBinagekar/GestureSyncApp)
- *Visual note:* Inside the portfolio, GestureSync is presented with a custom technical architecture diagram representing its offline vision pipeline rather than a captured desktop UI screenshot.

### 3. LivingLink — Society Management System *(Web Application)*

A decoupled MERN application developed for residential society operations, providing modular REST APIs for facility bookings, payments, and maintenance workflows protected by JWT-based role-based access control (RBAC) and deployed using Vercel, Render, and MongoDB Atlas.

- **Tech Stack:** `React` · `Node.js` · `Express` · `MongoDB`
- **Links:** [GitHub Repository](https://github.com/AnkithBinagekar/LivingLink)

---

## Professional Engineering Work

### Medical Image Segmentation Platform — *Internship Work at Mevreon.ai*

> **Attribution:** This case study documents engineering contributions completed during my **AI & Full-Stack Developer Internship at Mevreon.ai** (July 2025 – July 2026) and is explicitly distinguished from independent personal projects.

Key engineering contributions covered in the portfolio case study (`/projects/medical-image-segmentation`):

- **React & FastAPI Migration**: Migrated 3 AI healthcare proof-of-concepts from Streamlit prototypes to decoupled React and FastAPI architectures.
- **MONAI SegResNet & PyTorch Inference**: Built containerized backend inference services to process 4-modality MRI datasets and filtered 150+ generated slices down to 60 clinically relevant outputs across 10+ patient analytics dashboards.
- **Docker & AWS EC2**: Containerized inference services for reliable execution on AWS EC2.
- **AWS API Gateway**: Replaced temporary ngrok tunnels with AWS API Gateway and an Elastic IP for stable frontend-backend integration.
- **Linux `systemd` Service Automation**: Configured 4 `systemd` services with `restart-on-failure` across 2 healthcare POCs, reducing ~30 minutes of manual post-boot setup to zero intervention and enabling idle EC2 shutdown for cloud cost optimization.

---

## Project Visual Previews

Genuine project visuals included in this repository:

### AI-Based Resume Analyzer
![AI-Based Resume Analyzer interface](./public/projects/resume-analyzer.png)

### LivingLink — Society Management System
![LivingLink web interface](./public/projects/livinglink.png)

### Medical Image Segmentation Sample Demo *(Mevreon.ai Internship — Public Benchmark Datasets)*
![Medical Image Segmentation sample slice viewer](./public/projects/medical-segmentation.jpeg)

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack, SSG) |
| **UI Library** | React 19, TypeScript 5 |
| **Styling** | Tailwind CSS 4, `tw-animate-css`, `shadcn`, `clsx`, `tailwind-merge` |
| **Animation** | Framer Motion 12 |
| **Icons** | Lucide React, React Icons |
| **Typography** | Space Grotesk (headings), Inter (body), Geist Mono (metadata/code) |
| **Hosting** | Vercel |

---

## Repository Structure

```text
ankith-portfolio/
├── app/
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx         # Statically generated project & internship case studies
│   ├── globals.css              # Design tokens, dark palette, typography & utility styles
│   ├── layout.tsx               # Root layout, fonts, SEO metadata & JSON-LD structured data
│   ├── page.tsx                 # Main portfolio landing page
│   ├── robots.ts                # Robots metadata route
│   └── sitemap.ts               # Dynamic sitemap including all project routes
├── components/
│   ├── layout/
│   │   ├── footer.tsx           # Footer navigation and social links
│   │   ├── header.tsx           # Sticky header with active section indicator & mobile menu
│   │   └── navigation.tsx       # Shared navigation items
│   ├── providers/
│   │   └── motion-provider.tsx  # Framer Motion reduced-motion configuration
│   ├── sections/
│   │   ├── about.tsx            # Personal introduction & core engineering areas
│   │   ├── contact.tsx          # Contact CTAs, email copy & social channels
│   │   ├── education.tsx        # Academic timeline
│   │   ├── experience.tsx       # Professional timeline & verified metrics
│   │   ├── hero.tsx             # Hero section & engineering focus index
│   │   ├── projects.tsx         # Personal projects & internship case study section
│   │   └── skills.tsx           # Categorized technical capabilities matrix
│   └── ui/                      # Reusable UI primitives (badge, button, container, typography, GestureSync visual)
├── config/
│   └── animations.ts            # Shared Framer Motion variants & viewport defaults
├── data/
│   ├── education.ts             # Academic history & coursework
│   ├── experience.ts            # Work experience, metrics & automation highlights
│   ├── projects.ts              # Personal projects & internship case study content
│   ├── skills.ts                # Technical skill categories
│   └── socials.ts               # Email, location & social profile URLs
├── lib/
│   ├── site.ts                  # Site URL config, absolute URL helper & JSON-LD serializer
│   └── utils.ts                 # Class name merge utility
└── public/
    ├── Ankith-Binagekar.pdf     # Downloadable resume
    ├── companies/               # Company logos for experience timeline
    └── projects/                # Project screenshots
```

---

## Getting Started

### Prerequisites

- Node.js `20.9+` (LTS recommended for Next.js 16)
- npm

### Local Setup

```bash
git clone https://github.com/AnkithBinagekar/ankith-portfolio.git
cd ankith-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio locally.

### Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Base site URL used for canonical metadata, `sitemap.xml`, `robots.txt`, and JSON-LD structured data. Defaults to `https://ankith-portfolio.vercel.app`. |

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server on `http://localhost:3000` |
| `npm run lint` | Run ESLint across the codebase |
| `npm run build` | Create an optimized production build and prerender static routes |
| `npm run start` | Serve the production build locally |

---

## Deployment

This project is structured for deployment on **Vercel** using its built-in Next.js integration:

1. Push the repository to GitHub.
2. Import `AnkithBinagekar/ankith-portfolio` in the Vercel dashboard.
3. Optionally configure `NEXT_PUBLIC_SITE_URL` in project environment variables if using a custom domain.
4. Vercel automatically detects Next.js, runs `npm run build`, and serves the static and dynamically routed pages.

---

## Contact

- **Name:** Ankith Binagekar
- **Location:** Vasco da Gama, Goa, India
- **Email:** [ankithbinagekar2002@gmail.com](mailto:ankithbinagekar2002@gmail.com)
- **GitHub:** [https://github.com/AnkithBinagekar](https://github.com/AnkithBinagekar)
- **LinkedIn:** [https://linkedin.com/in/ankithbinagekar](https://linkedin.com/in/ankithbinagekar)
