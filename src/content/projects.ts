import { getTech, type Tech } from "./stack";

export type ProjectCategory = "saas" | "business" | "tools";

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "saas", label: "SaaS and platforms" },
  { id: "business", label: "Business websites" },
  { id: "tools", label: "Tools and AI" },
];

export type Project = {
  slug: string;
  title: string;
  /** One line under the title on the case-study page. */
  subtitle: string;
  /** Short label used in lists, e.g. "Multi-tenant SaaS". */
  type: string;
  category: ProjectCategory;
  /** One sentence for cards. */
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  links: { live?: string; repo?: string };
  image: string;
  /** Tint behind the screenshot on the case-study page only. */
  accent: string;
  featured?: boolean;
  award?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "bookmyslot",
    title: "BookMySlot",
    subtitle: "Appointment booking for local service businesses",
    type: "Multi-tenant SaaS",
    category: "saas",
    summary: "A booking platform where every business gets its own isolated space, slots and dashboard.",
    description:
      "A scheduling platform for local Indian service businesses. Each business is a separate tenant, isolated at the database level. Customers find a provider and book a slot; owners follow bookings, revenue and cancellations on a live dashboard.",
    features: [
      "JWT claims carry the tenant, and both the database layer and the middleware enforce it.",
      "Available slots are generated from staff hours and buffer times.",
      "Owner dashboard with revenue and cancellation-rate analytics.",
      "One customer portal to find providers and book with them.",
      "Confirmation and reminder emails sent asynchronously with Nodemailer.",
      "Backend split into routes, controllers and services.",
    ],
    stack: ["react", "nodejs", "express", "mongodb", "jwt", "nodemailer"],
    links: { live: "https://book-my-slot-eight.vercel.app/" },
    image: "/assets/bookmyslot.png",
    accent: "#F5A30B",
    featured: true,
  },
  {
    slug: "freelanceflow",
    title: "FreelanceFlow",
    subtitle: "Client portal and invoicing for freelancers",
    type: "Client portal and invoicing",
    category: "saas",
    summary: "Tracks clients, projects and payments, and sends invoices and reminders on its own.",
    description:
      "A MERN client portal for freelancers. It generates PDF invoices, tracks payments and chases overdue ones without manual work. I wrote the PRD and the OpenAPI spec before writing the code.",
    features: [
      "Express backend split into routes, controllers and services.",
      "PDF invoices generated with PDFKit and numbered automatically.",
      "node-cron jobs send reminders for overdue invoices.",
      "Written document-first: a PRD and an OpenAPI spec before any code.",
      "Clients, projects and milestones tracked in one place.",
      "React dashboard for payments and analytics, talking to the API through Axios.",
    ],
    stack: ["nodejs", "express", "mongodb", "pdfkit", "node-cron", "react"],
    links: { live: "https://freelance-flow-ruddy-xi.vercel.app/" },
    image: "/assets/freelanceflow.webp",
    accent: "#818CF8",
  },
  {
    slug: "tasveer-photography",
    title: "Tasveer Photography",
    subtitle: "Website for a wedding photography and film studio",
    type: "Studio website",
    category: "business",
    summary: "A cinematic portfolio built to turn Instagram visitors into wedding enquiries.",
    description:
      "A portfolio site for a wedding photography and cinematography studio. The brief was trust and enquiries: galleries that feel like the studio's films, a WhatsApp enquiry button in every section, and local SEO for wedding photography searches in Pune.",
    features: [
      "Full-screen galleries, tuned for phones.",
      "A WhatsApp enquiry button in every section.",
      "Editorial layout that matches the studio's high-end positioning.",
      "Local SEO for Pune wedding photography searches.",
      "Image grids that lazy-load.",
      "Groundwork for taking booking deposits online.",
    ],
    stack: ["nextjs", "react", "typescript", "tailwind", "framer"],
    links: { live: "https://tasveer-delta.vercel.app/" },
    image: "/assets/tasveer.webp",
    accent: "#D4AF37",
    featured: true,
  },
  {
    slug: "buildwise",
    title: "BuildWise",
    subtitle: "AI code auditor for GitHub pull requests",
    type: "AI code auditor",
    category: "tools",
    summary: "Checks every pull request for performance, security and tech-debt problems as soon as it's opened.",
    description:
      "An automated auditor that listens to GitHub webhooks and checks each pull request for performance leaks, security flaws and technical debt in real time.",
    features: [
      "Audits start from GitHub webhook events, validated on arrival.",
      "Audits finish in under 1.5s, with a Redis-backed queue.",
      "Vector-embedding search finds the relevant code, aiming for zero false positives.",
      "Stateless security reviews that map API parameters as they change.",
      "Automatic code-complexity scores.",
      "Review alerts sent straight to Slack.",
    ],
    stack: ["nextjs", "typescript", "redis", "github-api", "openai"],
    links: { repo: "https://github.com/AtulJamdar/BuildWise" },
    image: "/assets/Buildwise.png",
    accent: "#FACC15",
    featured: true,
    award: "2nd place, Suryabharat TechFest 2026",
  },
  {
    slug: "syncflow",
    title: "SyncFlow",
    subtitle: "Real-time project boards",
    type: "Real-time collaboration",
    category: "saas",
    summary: "Shared boards that stay in sync across every open client, with roles and an activity log.",
    description:
      "A project-management workspace where boards stay in sync across clients in real time, with role-based access and a continuous activity log.",
    features: [
      "Socket.io pushes board changes to every client in under 100ms.",
      "Indexed PostgreSQL queries return activity logs in under 45ms.",
      "Stateless authentication with secure cookies.",
      "A custom drag-and-drop board that works on any screen size.",
      "Role-based permissions for each user.",
      "Automatic board backups and data export.",
    ],
    stack: ["react", "nodejs", "express", "postgresql", "socketio"],
    links: { live: "https://syncflow-xnch.onrender.com/" },
    image: "/assets/Syncflow.png",
    accent: "#60A5FA",
    featured: true,
  },
  {
    slug: "mk-photography",
    title: "MK Photography",
    subtitle: "Photography studio and passport photo services",
    type: "Business website",
    category: "business",
    summary: "A fast, mobile-first site that turns local Google searches into WhatsApp bookings.",
    description:
      "A website for a local photography studio that also takes passport photos. It's built to show up in local searches and turn those visits into WhatsApp enquiries and bookings, mostly from phones.",
    features: [
      "Mobile-first layout for customers in Pune.",
      "A WhatsApp enquiry flow on every page.",
      "Reviews and past work up front, to build trust.",
      "Local SEO for photography searches in Pune.",
      "High-resolution galleries that still load quickly.",
      "Google Maps embed with the studio's location and reviews.",
    ],
    stack: ["nextjs", "react", "typescript", "tailwind", "framer"],
    links: { live: "https://mk-photography-orcin.vercel.app" },
    image: "/assets/mk-photography.webp",
    accent: "#F59E0B",
  },
  {
    slug: "web-customizer",
    title: "Web Customizer",
    subtitle: "Chrome extension for restyling live sites",
    type: "Chrome extension",
    category: "tools",
    summary: "Injects your own CSS into any live site, with a live editor and shareable style profiles.",
    description:
      "A Manifest V3 Chrome extension for developers. It intercepts a page's Content Security Policy so custom CSS can be injected on live URLs, and comes with a sandboxed editor for trying changes.",
    features: [
      "Styles injected through isolated Manifest V3 content scripts.",
      "Intercepts CORS headers and injects scripts in under 5ms.",
      "Strict DOM sanitisation to block XSS.",
      "Design tokens saved in browser storage.",
      "Live CSS editor with instant preview.",
      "Export and import style profiles to share them.",
    ],
    stack: ["javascript", "chrome-mv3", "dom-sanitizer", "tailwind"],
    links: { repo: "https://github.com/AtulJamdar/Web-Customizer" },
    image: "/assets/web_coustomizer.webp",
    accent: "#F472B6",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

export function projectTechs(project: Project): Tech[] {
  return project.stack.map(getTech);
}

/** Primary outbound link: the live site, otherwise the repository. */
export function primaryLink(project: Project) {
  if (project.links.live) return { href: project.links.live, label: "Live site" };
  return { href: project.links.repo!, label: "Source" };
}

export function displayHost(url: string) {
  try {
    const u = new URL(url);
    return (u.host + u.pathname).replace(/\/$/, "");
  } catch {
    return url;
  }
}
