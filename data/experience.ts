export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  logo?: string;
  logoSurface?: "dark" | "light" | "neutral";
  logoWide?: boolean;
  location: string;
  dateRange: string;
  description: string[];
  featuredAchievement?: {
    tag: string;
    summary: string;
    detail: string;
  };
  metrics?: ExperienceMetric[];
  relatedCaseStudySlug?: string;
  skills: string[];
}

export const experiences: Experience[] = [
  {
    id: "mevreon",
    role: "AI & Full-Stack Developer Intern",
    company: "Mevreon.ai",
    logo: "/companies/MevreonLogo.webp",
    logoSurface: "dark",
    logoWide: true,
    location: "Remote (Part-Time)",
    dateRange: "July 2025 – July 2026",
    metrics: [
      { value: "3", label: "Healthcare POCs migrated" },
      { value: "4", label: "systemd services automated" },
      { value: "10+", label: "Patient analytics dashboards" },
      { value: "150+ → 60", label: "Clinically relevant MRI slices" },
      { value: "30m → 0", label: "Post-boot manual setup" },
    ],
    featuredAchievement: {
      tag: "Deployment Automation & AWS Cost Optimization",
      summary:
        "Automated 100% of demo-service initialization across 2 healthcare POCs via 4 systemd services with restart-on-failure.",
      detail:
        "Reduced approximately 30 minutes of manual SSH, backend, and tunnel setup to zero post-boot intervention—enabling safe EC2 shutdown during idle periods for cloud cost optimization.",
    },
    description: [
      "Migrated 3 AI healthcare proof-of-concepts from Streamlit to React and FastAPI architectures, establishing scalable medical imaging and oncology workflows.",
      "Developed containerized backend services on AWS EC2 for inference pipelines, utilizing Docker and MONAI SegResNet to process 4-modality MRI datasets.",
      "Improved deployment reliability and stable frontend integration by migrating from ngrok to an AWS API Gateway and Elastic IP infrastructure.",
      "Built 10+ interactive dashboards for patient analytics and optimized MRI slice visualization by filtering 150+ generated slices down to 60 clinically relevant outputs.",
      "Automated 100% of demo-service initialization across 2 healthcare POCs by configuring 4 systemd services with restart-on-failure, reducing approximately 30 minutes of manual SSH/backend/tunnel setup to zero post-boot intervention and enabling EC2 shutdown during idle periods for cost optimization.",
    ],
    relatedCaseStudySlug: "medical-image-segmentation",
    skills: [
      "React",
      "FastAPI",
      "Python",
      "Docker",
      "AWS EC2",
      "AWS API Gateway",
      "Linux systemd",
      "MONAI",
    ],
  },
  {
    id: "grit-city",
    role: "Web Developer Intern",
    company: "The Grit City",
    logo: "/companies/TGC.png",
    logoSurface: "dark",
    location: "Panjim, Goa",
    dateRange: "July 2024 – August 2024",
    description: [
      "Created and customized a functional website prototype using Wix, contributing to wireframing, CMS management, SEO improvements and content workflows for student and company engagement.",
    ],
    skills: ["Wix", "CMS", "SEO", "Wireframing"],
  },
  {
    id: "hexcoderz",
    role: "UI/UX & Web Intern",
    company: "Hexcoderz",
    logo: "/companies/hexcoderz.avif",
    logoSurface: "light",
    location: "Vasco da Gama, Goa",
    dateRange: "September 2021 – November 2021",
    description: [
      "Developed OverClocked PCs, a web-based computer store mini-project using HTML, CSS, JavaScript, PHP and MySQL with product browsing and PC configuration workflows.",
    ],
    skills: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
  },
];
