function stripTrailingSlash(value: string): string {
  return value.replace(/\/$/, "");
}

/**
 * Canonical public URL resolution order:
 * 1. NEXT_PUBLIC_SITE_URL (explicit — use this to pin a custom domain / final link)
 * 2. Netlify deploy previews (per-deploy URL so previews don't claim production)
 * 3. Netlify production builds (netlify.toml supplies `URL` automatically)
 * 4. Vercel production builds
 * 5. Local development on port 3310 (3000 and 3100 are used by other projects)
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

  return "http://localhost:3310";
}

export const site = {
  name: "Anirban Panda",
  shortName: "Anirban",
  role: "Product Owner & AI Builder",
  email: "anirbanpandaxyz@gmail.com",
  linkedin: "https://linkedin.com/in/theanirbanpanda",
  github: "https://github.com/theanirbanpanda",
  repo: "https://github.com/theanirbanpanda/portfolio",
  resume: "/resume/Anirban-Panda-Resume.pdf",
  url: resolveSiteUrl(),
  description:
    "Portfolio of Anirban Panda, a Product Owner and AI builder with a computer science background. Enterprise workflow automation and GenAI agent rollouts, four shipped products and product case studies.",
  headline: "Product Owner & AI Builder — Targeting APM Roles",
  availability: "Open to APM roles",
  location: "India · IST (UTC+5:30)",
};

export const aboutSummary =
  "Enterprise IT professional with a computer science background (B.Tech CSE, 8.9 CGPA) and 3 years of experience operating as a Product Owner for workflow automation and GenAI agent rollouts, targeting Associate Product Manager roles.";

export const cognizant = {
  role: "Platform Administrator – GRC Workflow Automation (Operating as Product Owner)",
  org: "Cognizant Technology Solutions",
  period: "Jan 2024 – Present",
  location: "India",
  impacts: [
    "Owned end-to-end product lifecycle (discovery, prioritization, BRDs, backlog sequencing, UAT, rollout) for access-control and master-data automation across 100+ systems for a Fortune 50 CPG enterprise — cutting manual effort by 80% across 300+ monthly tickets.",
    "Scoped, built, and drove adoption of GenAI agents for 40+ internal engineers — reducing turnaround time from 5 days to 8 hours and cutting manual errors by up to 60%.",
    "Led cross-functional execution across client stakeholders, process owners, and engineering teams, resolving functional ambiguities and presenting delivery to leadership.",
  ],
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
    note: "GenAI agent rollout for 40+ engineers",
  },
  {
    value: "50+",
    label: "Users validated",
    note: "NiveshLens discovery and MVP",
  },
  {
    value: "49/50",
    label: "Eval cases passed",
    note: "NiveshLens release gate · 98% faithfulness",
  },
];

export type SkillPillar = {
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
};

export const skillPillars: SkillPillar[] = [
  {
    eyebrow: "PRODUCT STRATEGY",
    title: "Discovery & Product Sense",
    description:
      "Framing business problems, defining sharp non-goals, and shipping 0-to-1 features tied to retention and unit economics.",
    tags: [
      "0-TO-1 PRDS",
      "USER DISCOVERY",
      "COHORT RETENTION",
      "UNIT ECONOMICS",
      "PRIORITIZATION",
      "COMPETITIVE TEARDOWNS",
      "USER FLOWS",
    ],
  },
  {
    eyebrow: "APPLIED AI SYSTEMS",
    title: "AI Guardrails & Architecture",
    description:
      "Designing reliable, cost-aware AI products with deterministic fallbacks instead of fragile LLM wrappers.",
    tags: [
      "AI PRODUCT MANAGEMENT",
      "HYBRID RAG",
      "EVAL HARNESSES",
      "PROMPT GUARDRAILS",
      "CITATION VERIFICATION",
      "READ-ONLY MCP",
      "MODEL FALLBACKS",
      "CONTEXT ENGINEERING",
    ],
  },
  {
    eyebrow: "DATA & EXPERIMENTATION",
    title: "Metrics & Rollout Rigor",
    description:
      "Measuring real business impact with strict guardrails, kill criteria, and zero vanity metrics.",
    tags: [
      "SQL",
      "A/B TESTING",
      "NORTH STAR METRICS",
      "FUNNEL DIAGNOSTICS",
      "LTV & CHURN",
      "ROLLOUT & KILL GATES",
    ],
  },
  {
    eyebrow: "TECHNICAL EXECUTION",
    title: "Engineering & Delivery Fluency",
    description:
      "Collaborating directly with engineering on system architecture, APIs, and rapid functional prototypes.",
    tags: [
      "AGILE / SCRUM (PO)",
      "HLD / LLD",
      "GRC & WORKFLOW AUTOMATION",
      "REST APIS",
      "RAPID PROTOTYPING",
      "NEXT.JS / REACT / TS",
      "GITHUB WORKFLOWS",
    ],
  },
];

export const skillsIntro =
  "Core product, applied AI, and technical capabilities — focused on retention, unit economics, and reliable AI systems.";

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
  { name: "Microsoft AI Product Manager Certificate", year: "2026" },
];
