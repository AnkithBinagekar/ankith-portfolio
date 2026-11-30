export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  coursework?: string[];
}

export const educationData: Education[] = [
  {
    id: "pcce",
    degree: "Bachelor of Engineering in Information Technology",
    institution: "Padre Conceicao College of Engineering",
    location: "Goa, India",
    duration: "July 2026",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks",
      "Operating Systems",
      "Machine Learning",
    ],
  },
  {
    id: "agnel",
    degree: "Diploma in Computer Engineering",
    institution: "Agnel Polytechnic",
    location: "Goa, India",
    duration: "2019 – 2022",
    coursework: [
      "Object-Oriented Programming",
      "Web Development",
      "Software Engineering",
      "Microprocessors",
    ],
  },
];
