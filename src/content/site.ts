// Personal details used across the site.

export const SITE_URL = "https://atuljamdar.com";

export const site = {
  name: "Atul Jamdar",
  firstName: "Atul",
  role: "Full-stack developer",
  email: "work.atuljamdar@gmail.com",
  socials: {
    github: "https://github.com/AtulJamdar",
    linkedin: "https://www.linkedin.com/in/connectatuljamdar",
  },
  location: {
    city: "Pune",
    region: "Maharashtra",
    country: "India",
    countryCode: "IN",
    timeZone: "Asia/Kolkata",
  },
  /** Home page intro. */
  headline: "I'm Atul, a full-stack developer in Pune. I build web products end to end.",
  intro:
    "Mostly React, Node.js and Next.js. Recently a multi-tenant booking platform for local businesses, and an AI pull-request auditor that took 2nd place at Suryabharat TechFest 2026.",
  availability: "Open to freelance and full-time work.",
  currently: "Currently building a website for a business client.",
  responseTime: "24–48 hours",
  description:
    "Atul Jamdar is a full-stack developer in Pune building web apps, SaaS products and business websites with React, Node.js and Next.js.",
  bio: [
    "I'm a full-stack developer based in Pune. I build web apps that are fast and easy to use, mostly with React, Node.js, TypeScript and Next.js. I care about the parts users never see as well: database design, security, and how quickly a page loads.",
    "I like code that explains itself, APIs with strict types, and small improvements made every day. When I'm not building, I'm usually reading about backend design or profiling a slow page to find out why it's slow.",
    "I work with startups and small businesses on freelance projects, and I'm open to a full-time role.",
  ],
  outsideWork: "Outside work: gym in the morning, music while I code.",
} as const;

export const NAV = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
