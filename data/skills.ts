export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript/TypeScript", "Java", "SQL", "C++", "HTML/CSS"],
  },
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Tailwind CSS",
      "Responsive UI Design",
      "State Management",
      "REST API Integration",
    ],
  },
  {
    title: "Backend",
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "PHP"],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      "AWS EC2",
      "AWS S3",
      "AWS API Gateway",
      "Microsoft Azure (Basics)",
      "Docker",
      "Git",
      "tmux",
      "Vercel",
      "Render",
      "Postman",
    ],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "AI/ML",
    skills: [
      "NLP (TF-IDF, SBERT)",
      "CrewAI",
      "LangGraph",
      "RAG Pipelines",
      "ChromaDB",
      "OCR",
      "Generative AI APIs",
    ],
  },
  {
    title: "Core Concepts",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];
