import type { CityView } from "@/components/city/engine";

export interface Project {
  id: string;
  name: string;
  /** Who it is for, in a few words. Shown beside the name. */
  line: string;
  /** What the thing does for the people who use it. */
  title: string;
  story: string;
  points: string[];
  stack: string[];
  /** "client" work, my "own" products, or systems built for an "employer". */
  group: "client" | "own" | "employer";
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown under the picture when it needs explaining. */
  imageNote?: string;
  url?: string;
  source?: string;
  /** The block of Delhi that lights up for this project on the home page. */
  view: CityView;
}

export const projects: Project[] = [
  {
    id: "crysta",
    name: "Crysta",
    line: "Wholesale kitchen and wardrobe hardware",
    title: "402 products, quoted in bulk",
    story:
      "Crysta sells to dealers and fabricators. They filter the catalogue, fill a quote cart and ask for bulk prices. Retail buyers pay online through Razorpay.",
    points: ["Quote cart for bulk orders", "Downloadable catalogues", "Accounts, orders and addresses"],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Razorpay"],
    group: "client",
    image: { src: "/images/project/crysta.png", alt: "Crysta home page with a product search and a featured pantry unit", width: 1600, height: 760 },
    url: "https://crysta.in/",
    view: { x: 430, z: 10, y: 60, heading: 206, distance: 1800, tilt: 65, radius: 60 },
  },
  {
    id: "vedang",
    name: "Vedang Homecare",
    line: "Nursing and care at home, in three regions",
    title: "Home nursing, in English and Hindi",
    story:
      "Families find their city, read about nurses, caregivers or an ICU set up at home, and ask for a callback. Every page exists in both languages, and staff handle enquiries from an admin panel.",
    points: ["English and Hindi pages", "A page for each city", "Callback requests"],
    stack: ["Laravel", "Filament", "Alpine.js", "Tailwind CSS"],
    group: "client",
    image: { src: "/images/project/vedanghomecare.png", alt: "Vedang Homecare home page", width: 1600, height: 900 },
    url: "https://vedanghomecare.com/",
    view: { x: 108, z: 629, y: 60, heading: 196, distance: 1700, tilt: 66, radius: 70 },
  },
  {
    id: "lastclicks",
    name: "The Last Clicks",
    line: "Photography and film agency",
    title: "An agency site that opens with its footage",
    story:
      "Video leads the home page and the portfolio. The team adds work and posts from their own admin panel, with access set by role.",
    points: ["Video-led portfolio", "Admin panel with roles", "Media kept on S3"],
    stack: ["Laravel", "Filament", "Tailwind CSS", "Motion", "AWS S3"],
    group: "client",
    image: { src: "/images/project/thelastclicks.png", alt: "The Last Clicks home page with a full-screen video", width: 1600, height: 760 },
    url: "https://thelastclicks.com/",
    view: { x: 846, z: -1045, y: 70, heading: 206, distance: 1750, tilt: 65, radius: 80 },
  },
  {
    id: "vmd",
    name: "VMD Events",
    line: "Event and brand activation agency in Delhi",
    title: "Enquiries that arrive with the brief",
    story:
      "VMD runs corporate events, artist bookings and stall fabrication. Visitors look through past work, then send an enquiry that already says which services they need.",
    points: ["Service and case study pages", "Enquiry form with validation"],
    stack: ["Laravel", "Blade", "Tailwind CSS"],
    group: "client",
    image: { src: "/images/project/vmdevents.png", alt: "VMD Events home page", width: 1600, height: 712 },
    url: "https://vmdevents.com/",
    view: { x: -355, z: 345, y: 60, heading: 186, distance: 1650, tilt: 65, radius: 70 },
  },
  {
    id: "evaluation",
    name: "Property evaluation system",
    line: "Internal case dashboard",
    title: "Every evaluation case on one screen",
    story:
      "Staff follow cases from entry to finished report, with live numbers and charts. Each role sees only what it is meant to see.",
    points: ["Live case numbers", "Interactive charts", "Access by role"],
    stack: ["Next.js", "TypeScript", "MUI", "Apache ECharts"],
    group: "client",
    image: { src: "/images/project/property-evaluation-dashboard.png", alt: "Drawing of a case dashboard with a line chart and a list of open cases", width: 1600, height: 1000 },
    imageNote: "The real screens are private, so this is my own drawing with sample data",
    view: { x: 384, z: 309, y: 60, heading: 214, distance: 1600, tilt: 63, radius: 55 },
  },
  {
    id: "sudoedits",
    name: "SudoEdits",
    line: "Event filming and editing in Delhi NCR",
    title: "Films you scrub through like a timeline",
    story:
      "I designed and built this site for a studio that films events, concerts and brand shoots. Visitors scroll through the films like clips in an editor, then send a booking with the date, the city and the type of shoot.",
    points: ["3D timeline of real work", "Booking request form", "Pages rendered ahead for speed"],
    stack: ["React", "TypeScript", "three.js", "Framer Motion", "Tailwind CSS"],
    group: "client",
    image: { src: "/images/project/sudoedits.png", alt: "SudoEdits home page with film posters standing on an editing timeline", width: 1600, height: 760 },
    url: "https://sudoedits.vercel.app/",
    view: { x: 464, z: 483, y: 55, heading: 200, distance: 1650, tilt: 65, radius: 45 },
  },
  {
    id: "tkexcel",
    name: "TK Excel",
    line: "Vessel comparison for a tanker fleet",
    title: "Which ship costs less to run",
    story:
      "Two ships, or two groups of ships, side by side: fuel burned at sea and in port, with and without a scrubber, and what that costs per day. I built the front end, and another developer built the server.",
    points: ["Ship against ship, or group against group", "Vessel data imported from Excel", "Reports exported as PDF"],
    stack: ["React", "Vite", "Tailwind CSS", "ApexCharts", "FastAPI"],
    group: "client",
    image: { src: "/images/project/vessel-comparison.png", alt: "Drawing of a fuel comparison between two vessels, with cost per day and tonnes burned", width: 1600, height: 1000 },
    imageNote: "The real tool is private, so this is my own drawing with sample data",
    view: { x: -1880, z: 543, y: 60, heading: 196, distance: 1800, tilt: 65, radius: 70 },
  },
  {
    id: "groupsgyani",
    name: "Groupsgyani",
    line: "My own product, a directory of online groups",
    title: "49,200+ groups you can search",
    story:
      "People browse WhatsApp, Telegram and Discord groups by platform, category and tag, or sign in and submit their own.",
    points: ["71 categories", "Search and tags", "Sign-in and submissions"],
    stack: ["Laravel", "Livewire", "Alpine.js", "MySQL"],
    group: "own",
    image: { src: "/images/project/groupsgyani.png", alt: "Groupsgyani home page with group counts by platform", width: 1600, height: 760 },
    url: "https://groupsgyani.org/",
    view: { x: 800, z: 15, y: 70, heading: 222, distance: 1700, tilt: 65, radius: 75 },
  },
  {
    id: "delhiverse",
    name: "Delhiverse",
    line: "My own product, a 3D map of Delhi",
    title: "All of Delhi in a browser tab",
    story:
      "1.57 million buildings, 32,800 km of roads and the whole Metro, built from open map data. The city at the top of this page is a small piece of it.",
    points: ["Click any building for its source", "Real sun and moon positions", "Search in English and Hindi"],
    stack: ["three.js", "WebGL", "Python", "DuckDB"],
    group: "own",
    image: { src: "/images/project/delhiverse.png", alt: "Delhiverse showing New Delhi in 3D with a time of day control", width: 1600, height: 760 },
    source: "https://github.com/kartikxisk/delhiverse-3d",
    view: { x: 0, z: 0, y: 10, heading: 200, distance: 1900, tilt: 62, radius: 410 },
  },
  {
    id: "cyberyami",
    name: "Cyberyami",
    line: "Cybersecurity learning and jobs for individuals",
    title: "Learn security, prove it, get hired",
    story:
      "Learners take lessons and hands-on labs, earn certifications, compete in capture-the-flag events and apply for jobs, paying by Razorpay or Stripe. I have worked on it since 2023, more than anyone else on the team.",
    points: ["Lessons and labs", "Certifications", "Capture-the-flag and jobs"],
    stack: ["Next.js", "Express", "MongoDB", "Redis", "Socket.IO"],
    group: "employer",
    view: { x: -437, z: 533, y: 40, heading: 198, distance: 1650, tilt: 65, radius: 45 },
  },
  {
    id: "alerisk",
    name: "Alerisk",
    line: "Human risk management for companies",
    title: "Phishing tests and security training in one place",
    story:
      "Companies send practice phishing emails, train the people who click and watch a risk score fall, with reports for audits such as ISO 27001. Two of us build it.",
    points: ["Phishing simulations", "Training and risk scores", "Compliance reports"],
    stack: ["Next.js", "Express", "Prisma", "PostgreSQL", "Turborepo"],
    group: "employer",
    url: "https://alerisk.com/",
    view: { x: -650, z: 695, y: 40, heading: 202, distance: 1700, tilt: 65, radius: 50 },
  },
  {
    id: "lmsv2",
    name: "Cyberyami LMS v2",
    line: "The next learning platform, being finished for launch",
    title: "One platform that takes each client's shape",
    story:
      "Every client sets its own structure, from a school district to a police force, plus its own menus, wording and look. Courses run in English, Hindi and Marathi. I am one of its two developers.",
    points: ["Structure set per client", "Branding and wording per client", "Three languages"],
    stack: ["Next.js", "Express", "BullMQ", "PostgreSQL"],
    group: "employer",
    view: { x: -455, z: 405, y: 40, heading: 194, distance: 1650, tilt: 65, radius: 40 },
  },
  {
    id: "lms",
    name: "Cyberyami LMS",
    line: "Course delivery for colleges and companies",
    title: "A learning platform classes log into every day",
    story:
      "Course playback, progress tracking and certificates for colleges and enterprise teams, with the heavy work queued in the background.",
    points: ["SCORM course playback", "Progress for every learner", "Certificates"],
    stack: ["Next.js", "Express", "MongoDB", "Redis"],
    group: "employer",
    view: { x: -1370, z: 655, y: 60, heading: 204, distance: 1900, tilt: 65, radius: 130 },
  },
  {
    id: "exams",
    name: "LevelUp Exam Suite",
    line: "Certification exams with supervision",
    title: "Exams that have to work on exam day",
    story: "An exam portal plus a locked-down Windows app for supervised test sessions.",
    points: ["Online exam portal", "Windows app for test rooms", "Supervised sessions"],
    stack: ["Next.js", "Electron", "Express", "MongoDB"],
    group: "employer",
    view: { x: -478, z: 1059, y: 60, heading: 192, distance: 1750, tilt: 66, radius: 80 },
  },
  {
    id: "console",
    name: "Admin Console",
    line: "Back office for a whole platform",
    title: "The back office, with reports people can use",
    story: "Permissions by role, bulk exports, PDF reports and payment reconciliation for the team that runs the platform.",
    points: ["Bulk exports", "PDF reports", "Payment reconciliation"],
    stack: ["Next.js", "MUI", "ExcelJS", "PDFKit"],
    group: "employer",
    view: { x: -154, z: 1112, y: 50, heading: 200, distance: 1750, tilt: 66, radius: 70 },
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<string, Project>;

/** Smaller sites, listed by name only. */
export const otherWork: { name: string; line: string; url?: string }[] = [
  { name: "Savant Solutions", line: "Business consulting firm, ten service pages", url: "https://savantsolutions.in/" },
  { name: "ZenCap Fund", line: "SEBI-registered investment fund", url: "https://zencapfund.com/" },
  { name: "WissenHive", line: "Company site for my employer, a cybersecurity training firm", url: "https://wissenhive.com/" },
  { name: "Belsync", line: "E-commerce and point-of-sale software" },
];
