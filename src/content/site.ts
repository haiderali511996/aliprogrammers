/**
 * All site copy lives here so it can be edited without touching layout code.
 *
 * NOTE: this content is placeholder copy written for the redesign.
 * Replace services, projects and contact details with the real ones
 * before launch. Projects are marked `sample: true` until replaced.
 */

export const site = {
  name: "Ali Programmers",
  short: "AP",
  tagline: "Software studio",
  description:
    "Ali Programmers is a software studio that designs and builds websites, web applications and mobile apps that are fast, clear and made to be used.",
  url: "https://aliprogrammers.com",
  email: "hello@aliprogrammers.com", // TODO: confirm real address
  socials: [
    { label: "LinkedIn", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "Upwork", href: "#" },
  ],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const marquee = [
  "Web applications",
  "E-commerce",
  "Mobile apps",
  "Interface design",
  "Automation",
  "AI integrations",
  "Care & support",
];

export type Service = {
  slug: string;
  title: string;
  summary: string;
  body: string;
  deliverables: string[];
  stack: string[];
};

export const services: Service[] = [
  {
    slug: "web-applications",
    title: "Web applications",
    summary: "Dashboards, portals and SaaS products built to carry real work.",
    body: "We plan the data model, design the screens and build the whole product, from login to reporting. You get software your team opens every day because it saves them time.",
    deliverables: ["Product planning", "Front end and back end", "Admin panels", "API design"],
    stack: ["Next.js", "React", "Node.js", "PostgreSQL"],
  },
  {
    slug: "websites",
    title: "Websites & e-commerce",
    summary: "Marketing sites and stores that load fast and turn visitors into customers.",
    body: "Every page is designed around one job: help the visitor understand what you do and take the next step. Stores are built around a short, clear checkout.",
    deliverables: ["Custom design", "CMS setup", "Online stores", "SEO foundations"],
    stack: ["Next.js", "Shopify", "WordPress", "Sanity"],
  },
  {
    slug: "mobile-apps",
    title: "Mobile apps",
    summary: "iOS and Android apps from one codebase, shipped to both stores.",
    body: "We build the app, the back end behind it and handle the store submissions. One team, one codebase, two platforms.",
    deliverables: ["iOS and Android", "Push notifications", "Offline support", "Store release"],
    stack: ["React Native", "Flutter", "Firebase"],
  },
  {
    slug: "interface-design",
    title: "Interface design",
    summary: "Screens people understand the first time they see them.",
    body: "We map the user's steps first, then design each screen in detail. Developers receive a full component library, so what is designed is what gets built.",
    deliverables: ["User flows", "Wireframes", "Visual design", "Design systems"],
    stack: ["Figma", "Prototyping", "Usability checks"],
  },
  {
    slug: "automation",
    title: "Automation & AI",
    summary: "Repeated manual work handed to software that does it the same way every time.",
    body: "We connect the tools you already use, remove copy-and-paste steps and add AI where it clearly helps: answering common questions, sorting requests, drafting replies.",
    deliverables: ["Workflow automation", "Tool integrations", "Chat assistants", "Data pipelines"],
    stack: ["Python", "LLM APIs", "Webhooks", "n8n"],
  },
  {
    slug: "care",
    title: "Care & support",
    summary: "Updates, monitoring and small improvements after launch.",
    body: "Software needs looking after. We keep it secure and up to date, watch for problems and keep improving it month by month.",
    deliverables: ["Security updates", "Uptime monitoring", "Performance checks", "Monthly improvements"],
    stack: ["Vercel", "AWS", "Sentry"],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  scope: string[];
  art: "orbit" | "bars" | "arcs" | "grid";
  sample: boolean;
};

export const projects: Project[] = [
  {
    slug: "storefront",
    title: "Storefront",
    kind: "E-commerce",
    year: "2026",
    summary: "An online store rebuilt around a three-step checkout and instant product search.",
    scope: ["Design", "Next.js build", "Payments"],
    art: "orbit",
    sample: true,
  },
  {
    slug: "clinic-desk",
    title: "Clinic Desk",
    kind: "Web application",
    year: "2026",
    summary: "Appointment booking and patient records for a clinic, replacing paper and spreadsheets.",
    scope: ["Product planning", "Web app", "Admin panel"],
    art: "bars",
    sample: true,
  },
  {
    slug: "fleet",
    title: "Fleet",
    kind: "Mobile app",
    year: "2025",
    summary: "A driver app with live job lists, route notes and proof of delivery, working offline.",
    scope: ["iOS and Android", "Back end", "Store release"],
    art: "arcs",
    sample: true,
  },
  {
    slug: "inbox-assistant",
    title: "Inbox Assistant",
    kind: "Automation",
    year: "2025",
    summary: "Incoming support email sorted, tagged and answered with drafted replies for staff to approve.",
    scope: ["Workflow design", "AI integration", "Dashboard"],
    art: "grid",
    sample: true,
  },
];

export const process = [
  {
    title: "Understand",
    text: "We start with your business, your users and the problem. You get a short written plan: what we will build, in what order, and why.",
  },
  {
    title: "Design",
    text: "Flows first, then screens. You see and click through the product before a single line of production code is written.",
  },
  {
    title: "Build",
    text: "Work ships in small pieces to a private link you can open any time. No long silences, no surprises at the end.",
  },
  {
    title: "Launch & care",
    text: "We release, measure and keep improving. The same people who built it look after it.",
  },
];

export const principles = [
  {
    title: "Plain words",
    text: "We explain what we are doing and what it costs in language anyone can follow.",
  },
  {
    title: "Small steps, shown often",
    text: "You see working software every week, not a big reveal after months.",
  },
  {
    title: "Built to last",
    text: "Clean code, documented decisions and full ownership handed to you.",
  },
];

export const projectTypes = ["Website", "Web app", "Mobile app", "Design", "Automation", "Not sure yet"];
