export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  cgpa: string;
  focusAreas: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Travel Connect",
    description:
      "A ride-sharing frontend with cinematic scroll-driven animations, Three.js 3D elements, GSAP ScrollTrigger sequences, and an auth modal system. Built for seamless user experience with a focus on motion design.",
    techStack: ["React", "HTML", "CSS", "JavaScript", "MySQL"],
    githubUrl: "https://github.com/yogiraj012007-cloud/Travel-Connect-final",
  },
  {
    id: 2,
    title: "Interview Simulator",
    description:
      "An AI-powered interview practice web application designed to help users simulate interviews from home without needing another person or an expensive preparation platform. The project focuses on creating a realistic, accessible, and self-guided interview experience.",
    techStack: [
      "React",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "Spring Boot",
      "Java",
      "Web Speech API",
      "MediaPipe",
      "pdfplumber",
      "Claude API / OpenAI API",
    ],
    githubUrl: "https://github.com/yogiraj012007-cloud/Interview-Simulator",
  },
  {
    id: 3,
    title: "Coming Soon",
    description: "Currently building something new.",
    techStack: [],
    githubUrl: "",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Programming Languages",
    skills: [
      { name: "Java", icon: "" },
      { name: "Python", icon: "" },
      { name: "C", icon: "" },
      { name: "C++", icon: "" },
      { name: "HTML", icon: "" },
      { name: "CSS", icon: "" },
      { name: "JavaScript", icon: "" },
    ],
  },
  {
    category: "Core Computer Science",
    skills: [
      { name: "Data Structures & Algorithms", icon: "" },
      { name: "Object Oriented Programming", icon: "" },
      { name: "Operating Systems", icon: "" },
      { name: "Database Management Systems", icon: "" },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Git", icon: "" },
      { name: "GitHub", icon: "" },
      { name: "VS Code", icon: "" },
    ],
  },
  {
    category: "Areas of Interest",
    skills: [
      { name: "Web & Frontend Development", icon: "" },
      { name: "Technical Event Operations", icon: "" },
      { name: "Software Project Development", icon: "" },
      { name: "Technology & Innovation", icon: "" },
      { name: "Technical Leadership", icon: "" },
      { name: "Problem Solving & Troubleshooting", icon: "" },
    ],
  },
];

export const education: Education = {
  degree: "B.Tech — Computer Science and Business Systems",
  institution: "KIT College of Engineering",
  location: "Pune, Maharashtra, India",
  duration: "2024 – 2028",
  cgpa: "8.0",
  focusAreas: [
    "Data Structures & Algorithms",
    "Object Oriented Programming",
    "Operating Systems",
    "Database Management Systems",
    "Computer Networks",
  ],
};

export const socialLinks = {
  github: "https://github.com/yogiraj012007-cloud",
  linkedin: "https://linkedin.com/in/yogiraj-kulkarni-b880b032b",
  email: "yogiraj012007@gmail.com",
};

export const stats = [
  { label: "CGPA", value: "8.0", icon: "" },
  { label: "Graduation", value: "2028", icon: "" },
  { label: "College", value: "KIT College of Engineering", icon: "" },
  { label: "Location", value: "Pune, Maharashtra, India", icon: "" },
  { label: "Status", value: "Open to Internships", icon: "" },
];
