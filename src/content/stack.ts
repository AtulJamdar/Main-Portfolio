// Tech registry. Projects and experience reference these ids.

export type StackGroup = "frontend" | "backend" | "data" | "tooling";

export type Tech = { id: string; name: string; group: StackGroup };

export const STACK_GROUPS: { id: StackGroup; label: string }[] = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "data", label: "Data" },
  { id: "tooling", label: "Tooling" },
];

const T = (id: string, name: string, group: StackGroup): Tech => ({ id, name, group });

export const TECHS: Tech[] = [
  T("html", "HTML", "frontend"),
  T("css", "CSS", "frontend"),
  T("javascript", "JavaScript", "frontend"),
  T("typescript", "TypeScript", "frontend"),
  T("react", "React", "frontend"),
  T("nextjs", "Next.js", "frontend"),
  T("tailwind", "Tailwind CSS", "frontend"),
  T("framer", "Framer Motion", "frontend"),
  T("shadcn", "shadcn/ui", "frontend"),
  T("figma", "Figma", "frontend"),
  T("chrome-mv3", "Chrome extensions (MV3)", "frontend"),
  T("dom-sanitizer", "DOM sanitisation", "frontend"),

  T("nodejs", "Node.js", "backend"),
  T("express", "Express", "backend"),
  T("rest", "REST APIs", "backend"),
  T("socketio", "Socket.io", "backend"),
  T("fastapi", "FastAPI", "backend"),
  T("python", "Python", "backend"),
  T("java", "Java", "backend"),
  T("jwt", "JWT", "backend"),
  T("rbac", "Role-based access", "backend"),
  T("nodemailer", "Nodemailer", "backend"),
  T("pdfkit", "PDFKit", "backend"),
  T("node-cron", "node-cron", "backend"),
  T("openai", "OpenAI API", "backend"),
  T("github-api", "GitHub API", "backend"),

  T("mongodb", "MongoDB", "data"),
  T("postgresql", "PostgreSQL", "data"),
  T("redis", "Redis", "data"),
  T("firebase", "Firebase", "data"),
  T("prisma", "Prisma", "data"),

  T("git", "Git", "tooling"),
  T("github", "GitHub", "tooling"),
  T("github-actions", "GitHub Actions", "tooling"),
  T("docker", "Docker", "tooling"),
  T("vercel", "Vercel", "tooling"),
  T("aws", "AWS", "tooling"),
  T("nginx", "Nginx", "tooling"),
  T("postman", "Postman", "tooling"),
  T("npm", "npm", "tooling"),
];

const BY_ID = new Map(TECHS.map((t) => [t.id, t]));

export function getTech(id: string): Tech {
  const tech = BY_ID.get(id);
  if (!tech) throw new Error(`Unknown tech id: ${id}`);
  return tech;
}

/** Tools listed on the About page, by group. Libraries that only appear inside one project are left out. */
export const TOOLBOX: Record<StackGroup, string[]> = {
  frontend: ["typescript", "javascript", "react", "nextjs", "tailwind", "framer", "html", "css", "figma"],
  backend: ["nodejs", "express", "socketio", "fastapi", "python", "java", "jwt", "openai"],
  data: ["postgresql", "mongodb", "redis", "prisma", "firebase"],
  tooling: ["git", "github-actions", "docker", "vercel", "aws", "nginx", "postman"],
};

/** "React, Node.js and MongoDB" */
export function listNames(ids: string[]) {
  const names = ids.map((id) => getTech(id).name);
  if (names.length < 2) return names.join("");
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
