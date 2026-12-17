export interface SkillCategory {
  title: string;
  /** One line on how these are actually used. */
  note: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    note: "Day-to-day writing languages, typed where it counts.",
    skills: ["JavaScript (ES6)", "TypeScript", "PHP", "SQL", "Go (basics)"],
  },
  {
    title: "Technologies",
    note: "Frameworks and UI layers I ship features in.",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "MUI",
      "Laravel",
      "Electron.js",
      "Node.js",
      "Express",
      "Socket.IO",
      "BullMQ",
      "Zod",
      "shadcn/ui",
    ],
  },
  {
    title: "Databases",
    note: "Schema design, indexing and query tuning.",
    skills: ["MySQL", "MongoDB", "Redis", "Mongoose"],
  },
  {
    title: "Tools",
    note: "Build, debug, measure, deploy.",
    skills: [
      "Git",
      "JMeter",
      "Lighthouse",
      "Chrome DevTools",
      "Postman",
      "AWS",
      "Docker",
      "Turborepo",
      "pnpm",
      "Playwright",
      "PM2",
      "GitHub Actions",
    ],
  },
  {
    title: "Concepts",
    note: "How the work gets planned, measured and kept fast.",
    skills: [
      "SEO",
      "REST APIs",
      "Agile/Scrum",
      "Profiling & Debugging",
      "Caching Strategies",
      "RBAC",
      "Queue Workers",
      "WCAG Accessibility",
    ],
  },
  {
    title: "Domain Expertise",
    note: "Where four years of context actually lives.",
    skills: [
      "LMS Development",
      "SCORM Integration",
      "E-Learning Platforms",
      "Enterprise Applications",
      "Proctored Exams",
      "Multi-tenant SaaS",
    ],
  },
];
