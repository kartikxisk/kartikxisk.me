/** Central personal/site configuration — single source of truth. */

export const siteConfig = {
  name: "Kartik Kumar",
  shortName: "Kartik",
  url: "https://www.kartikxisk.me",
  role: "Freelance web developer",
  /** Title used where recruiters are the readers. */
  jobTitle: "Senior Software Developer",
  /** Years of professional experience, shown in hero, meta and OG image. */
  experience: "4+ years",
  description:
    "Kartik Kumar builds online stores, business websites, portals and learning platforms from Delhi. Write your brief in one sentence and see the closest thing already built.",
  email: "ki.kartik11@gmail.com",
  phone: "+91 87438 70095",
  phoneRaw: "+918743870095",
  /** Same number, digits only, for wa.me links. */
  whatsapp: "918743870095",
  location: "Delhi, India",
  timezone: "IST · UTC+5:30",
  pronouns: "he/him",
  github: "https://github.com/kartikxisk",
  medium: "https://kartikxisk.medium.com",
  linkedin: "https://linkedin.com/in/kartikxisk",
  repo: "https://github.com/kartikxisk/kartikxisk.me",
  /** Put a PDF at public/resume.pdf and set "/resume.pdf" here to show the résumé button. */
  resumeUrl: "",
  /** Shown on the recruiters page. */
  availability: {
    open: true,
    label: "Open to work",
    detail: "Full-time and freelance · Delhi NCR or Noida · hybrid or remote",
  },
} as const;

export type SiteConfig = typeof siteConfig;
