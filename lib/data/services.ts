/** What clients can hire me for. */
export interface Service {
  name: string;
  detail: string;
}

export const services: Service[] = [
  {
    name: "Websites and online stores",
    detail: "Marketing sites, catalogues and shops that stay fast once real products and real visitors arrive.",
  },
  {
    name: "Custom business software",
    detail: "Portals, dashboards and admin tools with roles, billing and reports, from the screen to the server.",
  },
  {
    name: "Learning platforms and exams",
    detail: "Courses, SCORM playback, certificates and supervised exams. I have worked on these for four years.",
  },
  {
    name: "Fixing AI-built apps",
    detail: "Your app was generated with AI and half works. I take it apart, fix the structure and get it ready to ship.",
  },
  {
    name: "Hosting and releases",
    detail: "AWS, Docker and automated deploys, so a release stops being an event.",
  },
  {
    name: "Speed and search ranking",
    detail: "Faster pages, structured data and the technical work that helps Google read your site.",
  },
];

/** How a project runs. */
export const steps: Service[] = [
  { name: "You send a brief", detail: "A few lines are enough: what the business does, what it needs and when." },
  { name: "I reply with the scope", detail: "You get back what it takes and how long." },
  { name: "You see progress every week", detail: "I own it end to end: the interface, the API, the background jobs and the deploy." },
];
