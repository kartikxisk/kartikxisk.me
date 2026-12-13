export interface SkillCategory {
  title: string;
  /** Parts-list code shown in the drafting label, e.g. LNG-01 */
  code: string;
  /** One line on how these are actually used. */
  note: string;
  skills: string[];
}

/** Devicon class mapping for skills that have Devicon support */
export const deviconMap: Record<string, string> = {
  "JavaScript (ES6)": "devicon-javascript-plain",
  TypeScript: "devicon-typescript-plain",
  PHP: "devicon-php-plain",
  SQL: "devicon-azuresqldatabase-plain",
  "React.js": "devicon-react-original",
  "Next.js": "devicon-nextjs-plain",
  Redux: "devicon-redux-original",
  "Tailwind CSS": "devicon-tailwindcss-original",
  MUI: "devicon-materialui-plain",
  Laravel: "devicon-laravel-original",
  "Electron.js": "devicon-electron-original",
  MySQL: "devicon-mysql-original",
  Git: "devicon-git-plain",
  Postman: "devicon-postman-plain",
  AWS: "devicon-amazonwebservices-plain-wordmark",
  Docker: "devicon-docker-plain",
  "Node.js": "devicon-nodejs-plain",
  Express: "devicon-express-original",
  MongoDB: "devicon-mongodb-plain",
  Redis: "devicon-redis-plain",
  Mongoose: "devicon-mongoose-original",
  "Socket.IO": "devicon-socketio-original",
  "Go (basics)": "devicon-go-original-wordmark",
  Playwright: "devicon-playwright-plain",
  pnpm: "devicon-pnpm-plain",
  "GitHub Actions": "devicon-githubactions-plain",
};

/** Lucide icon name mapping for skills without Devicon support */
export const lucideSkillIconMap: Record<string, string> = {
  JMeter: "Gauge",
  Lighthouse: "Gauge",
  "Chrome DevTools": "Monitor",
  SEO: "Search",
  "REST APIs": "Webhook",
  "Agile/Scrum": "Users",
  "Profiling & Debugging": "Bug",
  "Caching Strategies": "HardDrive",
  "LMS Development": "GraduationCap",
  "SCORM Integration": "FileCode",
  "E-Learning Platforms": "BookOpen",
  "Enterprise Applications": "Building2",
  BullMQ: "Layers",
  Zod: "ShieldCheck",
  "shadcn/ui": "Component",
  Turborepo: "Boxes",
  RBAC: "KeyRound",
  "Queue Workers": "Layers",
  "WCAG Accessibility": "Accessibility",
  "Proctored Exams": "MonitorCheck",
  "Multi-tenant SaaS": "Building2",
  PM2: "Boxes",
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    code: "LNG-01",
    note: "Day-to-day writing languages, typed where it counts.",
    skills: ["JavaScript (ES6)", "TypeScript", "PHP", "SQL", "Go (basics)"],
  },
  {
    title: "Technologies",
    code: "FRM-02",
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
    code: "DAT-03",
    note: "Schema design, indexing and query tuning.",
    skills: ["MySQL", "MongoDB", "Redis", "Mongoose"],
  },
  {
    title: "Tools",
    code: "TLS-04",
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
    code: "PRC-05",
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
    code: "DOM-06",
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
