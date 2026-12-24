function stripTrailingSlash(value: string): string {
  return value.replace(/\/$/, "");
}

/**
 * Canonical public URL resolution order:
 * 1. NEXT_PUBLIC_SITE_URL (explicit — use this to pin a custom domain / final link)
 * 2. Netlify deploy previews (per-deploy URL so previews don't claim production)
 * 3. Netlify production builds (netlify.toml supplies `URL` automatically)
 * 4. Vercel production builds
 * 5. Local development on port 3100 (3000 is reserved for NiveshLens)
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return stripTrailingSlash(explicit);

  const context = process.env.CONTEXT;
  if (
    context &&
    context !== "production" &&
    process.env.DEPLOY_PRIME_URL
  ) {
    return stripTrailingSlash(process.env.DEPLOY_PRIME_URL);
  }

  if (process.env.URL) return stripTrailingSlash(process.env.URL);

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${stripTrailingSlash(vercel)}`;

  return "http://localhost:3100";
}

export const site = {
  name: "Anirban Panda",
  shortName: "Anirban",
  role: "Product Manager",
  email: "anirbanpandaxyz@gmail.com",
  linkedin: "https://linkedin.com/in/theanirbanpanda",
  github: "https://github.com/theanirbanpanda",
  repo: "https://github.com/theanirbanpanda/portfolio",
  resume: "/resume/Anirban-Panda-Resume.pdf",
  url: resolveSiteUrl(),
  description:
    "Portfolio of Anirban Panda, a product manager with a computer science background who works in the problem and ships the solution. Live products, case studies, product teardowns and essays on AI, safety and enterprise automation.",
  headline: "I work in the problem. I ship the solution.",
  availability: "Open to Product Manager roles",
  location: "India · IST (UTC+5:30)",
};

export type ProofMetric = {
  value: string;
  label: string;
  note: string;
};

export const proofMetrics: ProofMetric[] = [
  {
    value: "80%",
    label: "Less manual effort",
    note: "Across 300+ monthly access tickets",
  },
  {
    value: "5d → 8h",
    label: "Turnaround time",
    note: "GenAI rollout for 40+ engineers",
  },
  {
    value: "50+",
    label: "Users validated",
    note: "NiveshLens discovery and MVP",
  },
  {
    value: "49/50",
    label: "Eval cases passed",
    note: "NiveshLens release gate · 96.7% faithfulness",
  },
];

export const specSheet = [
  {
    label: "Currently",
    value: "Product Owner — GRC Workflow Automation, Cognizant",
  },
  {
    label: "Focus",
    value: "AI-native products, evals, workflow automation and product teardowns",
  },
  {
    label: "Based",
    value: "India · IST (UTC+5:30)",
  },
  {
    label: "Next",
    value: "Product Manager roles where I own problem through delivery",
  },
];

export type Principle = {
  n: string;
  title: string;
  body: string;
  link: { label: string; href: string };
};

export const principles: Principle[] = [
  {
    n: "01",
    title: "Go where the risk is",
    body: "In high-stakes workflows the first job is knowing what must never go wrong. I design the guardrail before I design the feature — deterministic maths for every rupee, a hard block on advice, refusal when the evidence isn't there.",
    link: { label: "No quote, no bullet — NiveshLens", href: "/thinking/no-quote-no-bullet" },
  },
  {
    n: "02",
    title: "Evidence beats opinion",
    body: "Talk to the people living the problem, then instrument the outcome. Fifteen trekker interviews exposed a safety gap nobody was solving; 50+ user sessions kept NiveshLens honest about what the MVP had to prove.",
    link: { label: "Design for the signal drop", href: "/thinking/design-for-the-signal-drop" },
  },
  {
    n: "03",
    title: "Scope is a decision",
    body: "An MVP is defined by what it refuses to do. Naming non-goals early is how teams ship the one thing that matters — and how they know what to build next without reopening every debate.",
    link: { label: "Margsutra case study", href: "/work/margsutra#decisions" },
  },
  {
    n: "04",
    title: "Ship, then prove it",
    body: "A feature isn't done at merge; it's done when the number moves. Five days to eight hours, 300+ monthly tickets reduced by 80%, 49 of 50 eval cases passing with a public report to check.",
    link: { label: "Access at enterprise scale", href: "/work/enterprise-automation" },
  },
];

export type ToolkitGroup = {
  label: string;
  items: string[];
};

export const toolkit: ToolkitGroup[] = [
  {
    label: "Product",
    items: [
      "Discovery & user interviews",
      "PRDs, BRDs & user journeys",
      "Prioritisation & MVP scoping",
      "Roadmapping & backlog sequencing",
      "Metrics, KPIs & root-cause analysis",
      "UAT, rollout & stakeholder management",
      "Product teardowns & opportunity sizing",
    ],
  },
  {
    label: "AI & evals",
    items: [
      "RAG pipelines & chunked retrieval",
      "LLM eval harnesses & release gates",
      "Guardrails & prompt-injection defence",
      "Prompt & context engineering",
      "Agentic workflows & MCP servers",
      "Citation verification & abstention design",
    ],
  },
  {
    label: "Technical",
    items: [
      "Python · SQL (MySQL) · PostgreSQL",
      "REST APIs · React.js · Node.js",
      "Git · Figma · ServiceNow",
      "Cursor · Claude Code · Antigravity",
      "Google Analytics · Excel modelling",
    ],
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "What kind of roles are you looking for?",
    a: "Product Manager and AI Product Manager roles where I can own a problem end to end — discovery, framing, prioritisation, delivery and measurement — especially in AI-native or workflow-heavy products.",
  },
  {
    q: "Do you have real PM experience?",
    a: "Three years operating as a product owner inside enterprise IT: discovery, BRDs, backlog sequencing, UAT and rollout across 100+ systems. Alongside that I have taken four products from 0→1 — NiveshLens, Margsutra, JobLoop and SubSplit — from interviews and specs to live or shipped software.",
  },
  {
    q: "Can you build, or do you only write specs?",
    a: "Both. I have a computer science background and build hands-on with Python, SQL, React, Node and AI coding tools. NiveshLens, Margsutra, JobLoop and SubSplit are live or shipped; the PRDs, code, screenshots and eval report are linked from each case study.",
  },
  {
    q: "What are product teardowns?",
    a: "A teardown is product judgment made visible: pick a product people know, explain what works, find where the experience leaks, and propose the wedge you would ship next — with the metric tree and guardrails you would use to judge it. Three are published, alongside the case studies.",
  },
  {
    q: "How do you approach a new problem?",
    a: "Start with the people and the risk: what breaks, for whom, and what must never go wrong. Then gather evidence, frame the options and trade-offs, pick the smallest bet that can move a metric, ship it, and check whether it did.",
  },
  {
    q: "Can I see the work behind the case studies?",
    a: "Yes. Every case study links its artefacts — PRDs, live products, GitHub repositories, screenshots and NiveshLens' public eval report — and the résumé is one click away from every page. My GitHub has the code behind JobLoop and SubSplit too.",
  },
];

export const education = [
  {
    qualification: "B.Tech, Computer Science & Engineering",
    institution: "University of Engineering and Management, Kolkata",
    detail: "CGPA 8.9 · 2023",
  },
];

export const certifications = [
  { name: "IBM Product Manager Professional Certificate", year: "2026" },
  { name: "Pendo Product-led Certification", year: "2026" },
];
