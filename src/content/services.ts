// What I can help with (About page, #services).

export const SERVICES_INTRO = "I work with founders and small teams, from the database schema to the last pixel.";

export const SERVICES = [
  {
    title: "Full-stack web apps",
    line: "End-to-end apps with a typed API, a well-indexed database and a fast front end.",
    specs: ["TypeScript", "async Node.js", "REST controllers", "PostgreSQL indexing"],
  },
  {
    title: "SaaS products",
    line: "From the database schema to the checkout: accounts, subscriptions and dashboards.",
    specs: ["Stripe checkout with tiers", "OAuth and JWT accounts", "webhook-safe transactions", "scheduled jobs"],
  },
  {
    title: "AI features",
    line: "Search and answers over your own documents, using embeddings and retrieval (RAG).",
    specs: ["OpenAI", "Pinecone vector search", "context management", "token-usage tracking"],
  },
  {
    title: "APIs and caching",
    line: "REST and WebSocket APIs, with Redis caching and queues to keep server load down.",
    specs: ["Redis connection pooling", "Socket.io events", "async message queues", "rate limiting"],
  },
  {
    title: "Dashboards",
    line: "Charts and aggregate queries that show what's actually happening in the business.",
    specs: ["aggregation pipelines", "responsive charts", "role-aware views", "revenue and usage metrics"],
  },
  {
    title: "Automation",
    line: "Pipelines and scheduled jobs that remove manual steps, and the mistakes that come with them.",
    specs: ["GitHub Actions", "webhooks", "scheduled database jobs", "Slack and email alerts"],
  },
  {
    title: "Performance audits",
    line: "Find out why a site is slow, fix it, and keep it fast.",
    specs: ["bundle splitting", "query tuning", "re-render profiling", "Lighthouse audits"],
  },
];
