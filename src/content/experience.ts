// Work history, shown as a CV on the home and About pages.

export const CURRENT = {
  company: "&yours",
  role: "Intern",
  period: "Dec 2026 – present",
};

export const CRAVITA = {
  company: "Cravita Technologies",
  role: "Software Developer Intern",
  period: "Jul 2026 – Oct 2026",
  location: "Pune, hybrid",
  summary: "Core engineering team. Database schemas, API security and build automation.",
  overview:
    "I worked inside the core product team: scoping features, cleaning up legacy database setups, and automating the build pipeline so releases went out faster.",
  results: [
    "Cut API response times by 70% with Redis caching.",
    "Finished 96.4% of sprint work across the internship.",
    "Kept CI/CD builds on GitHub Actions at a 100% success rate.",
  ],
  metrics: [
    { value: "70%", label: "lower API latency, from Redis caching" },
    { value: "96.4%", label: "sprint completion rate" },
    { value: "100%", label: "CI/CD build success rate" },
  ],
  responsibilities: [
    "Moved legacy endpoints to async Node.js controllers and added Redis caching at the API boundary, which cut response times by 70%.",
    "Replaced session-based auth with stateless JWTs in HTTP-only cookies, and added role checks at every API entry point.",
    "Profiled slow queries with EXPLAIN ANALYZE and added covering indexes on the customer-tracking columns, which fixed out-of-memory query locks.",
    "Built collaborative drag-and-drop boards over WebSockets, with atomic payload checks to stop dirty reads and write conflicts.",
    "Worked in weekly sprints with the team leads, and set up GitHub Actions for linting, tests and staging deploys.",
  ],
  tech: ["nodejs", "express", "fastapi", "postgresql", "redis", "jwt", "docker", "github-actions"],
};

export const TRACKS = [
  {
    id: "freelance",
    title: "Freelance consultant",
    org: "Independent",
    period: "2024 – present",
    text: "I help startups and small businesses turn an idea into a working product, from the database schema to deployment.",
    bullets: [
      "Turn business goals into a TypeScript architecture, a database schema and a REST API plan.",
      "Ship client portfolios and SaaS products with responsive layouts and secure payments.",
      "Audit slow endpoints, set performance budgets, and set up stable staging on Vercel.",
    ],
  },
  {
    id: "fullstack",
    title: "Full-stack developer",
    org: "Personal and client projects",
    period: "Jun 2024 – present",
    text: "Interfaces, APIs and databases, with TypeScript throughout.",
    bullets: [
      "Tasveer Photography: a wedding studio site in Next.js and Framer Motion, built around WhatsApp enquiries.",
      "SyncFlow: real-time boards where Socket.io pushes updates in under 100ms and activity logs load in under 45ms.",
      "BuildWise: a pull-request auditor that runs through Redis queues and OpenAI embeddings in under 1.5s.",
      "Web Customizer: a Manifest V3 extension that injects custom styles in under 5ms.",
    ],
  },
];
