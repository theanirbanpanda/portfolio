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
    eyebrow: "PRODUCT",
    title: "Product Discovery & Delivery",
    description:
      "Turning problems into PRDs, user journeys, and scoped MVPs — with roadmaps, priorities, and stakeholders aligned.",
    tags: [
      "PRDs",
      "User Journey",
      "UI/UX",
      "Roadmapping",
      "Prioritization",
      "MVP Scoping",
      "Metrics & KPIs",
      "Stakeholder Management",
    ],
  },
  {
    eyebrow: "AI",
    title: "Applied AI Systems",
    description:
      "Hands-on AI work across retrieval, evals, guardrails, and agentic workflows — designed for reliable, high-stakes use.",
    tags: [
      "RAG",
      "LLM Evals",
      "Guardrails & Harness Design",
      "Prompt & Context Engineering",
      "Agentic Workflows",
      "MCP Servers",
    ],
  },
  {
    eyebrow: "TECHNICAL",
    title: "Technical Foundation",
    description:
      "Working directly with code, APIs, and data across frontend, backend, and version control.",
    tags: ["Python", "SQL (MySQL)", "REST APIs", "React.js", "Node.js", "Git"],
  },
  {
    eyebrow: "TOOLS",
    title: "Tools & Workflow",
    description:
      "The working stack for prototyping, coding, analytics, design, and workflow automation.",
    tags: [
      "Cursor",
      "Claude Code",
      "Antigravity",
      "Figma",
      "Google Analytics",
      "Excel",
      "ServiceNow",
    ],
  },
];

export const skillsIntro =
  "Core product, applied AI, and technical capabilities — focused on retention, unit economics, and reliable AI systems.";

export type QuestionAsked = {
  question: string;
  tag: string;
  answer: string;
  links?: { label: string; href: string }[];
};

export const questionsAsked: QuestionAsked[] = [
  {
    question: "What kind of roles are you looking for?",
    tag: "Role fit",
    answer:
      "APM roles where I can own a problem end to end — discovery, PRD, prioritization, build and post-launch learning — especially where product thinking meets applied AI. I'm based in India and work on IST.",
  },
  {
    question: "What does \"operating as Product Owner\" actually mean?",
    tag: "Scope",
    answer:
      "At Cognizant, I own the product lifecycle for an enterprise GRC workflow automation platform — discovery, prioritization, BRDs, backlog sequencing, UAT and rollout across 100+ systems. That work cut manual effort by 80% across 300+ monthly tickets; the GenAI agents I scoped for 40+ engineers brought turnaround down from 5 days to 8 hours.",
    links: [
      { label: "Experience", href: "/experience" },
      { label: "300 tickets essay", href: "/thinking/tickets-are-a-product-problem" },
    ],
  },
  {
    question: "Can you build, or do you only write PRDs?",
    tag: "Build",
    answer:
      "Both. I write the PRD and the decision log, then ship the thing. NiveshLens, Margsutra, SubSplit and JobLoop are live or demoable, and JobLoop runs a scheduled GitHub Actions agent that publishes to GitHub Pages. I work in Python, SQL, React/Node and AI coding tools.",
    links: [
      { label: "All projects", href: "/#projects" },
      { label: "JobLoop live", href: "https://theanirbanpanda.github.io/jobloop" },
    ],
  },
  {
    question: "How do you stop AI products from bluffing?",
    tag: "AI guardrails",
    answer:
      "I start with the failure we can't afford. On NiveshLens, advice intent is blocked before retrieval, out-of-corpus questions are declined, and quotes are re-verified: the recorded run passed 49/50 eval cases with 10/10 out-of-corpus questions declined, 98% numeric faithfulness and 0% citation drift. On JobLoop the agent never submits an application by itself — the review ledger makes reasons, gaps and unknowns visible.",
    links: [
      { label: "NiveshLens eval report", href: "https://nivesh-lens-two.vercel.app/evals" },
      { label: "No quote, no bullet", href: "/thinking/no-quote-no-bullet" },
    ],
  },
  {
    question: "Where should I start if I only have five minutes?",
    tag: "Fast track",
    answer:
      "Read the Groww case study, then open NiveshLens. Groww shows how I frame a problem from evidence; NiveshLens shows how I turn that framing into a working AI product with an eval gate and guardrails.",
    links: [
      { label: "Groww case study", href: "/case-studies/groww" },
      { label: "NiveshLens", href: "/projects/niveshlens" },
    ],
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
  { name: "Microsoft AI Product Manager Certificate", year: "2026" },
];
