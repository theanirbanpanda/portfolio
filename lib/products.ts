export type LiveProduct = {
  slug: string;
  name: string;
  category: string;
  shot: string;
  alt: string;
  url: string;
  line: string;
  proof: string;
  metrics: { value: string; label: string }[];
  href: string;
  cta: string;
  external?: boolean;
};

export const liveProducts: LiveProduct[] = [
  {
    slug: "niveshlens",
    name: "NiveshLens",
    category: "AI · Fintech",
    shot: "/shots/niveshlens-evals.webp",
    alt: "NiveshLens public eval report showing 49 of 50 cases passed and every kill criterion cleared",
    url: "nivesh-lens-two.vercel.app/evals",
    line: "AI portfolio-risk checkup and citation-backed earnings radar for Indian retail investors.",
    proof: "49/50 eval cases · 0% citation drift · public report",
    metrics: [
      { value: "49/50", label: "Eval cases passed" },
      { value: "96.7%", label: "Numeric faithfulness" },
      { value: "0%", label: "Citation drift" },
    ],
    href: "https://nivesh-lens-two.vercel.app/",
    cta: "Open live app",
    external: true,
  },
  {
    slug: "margsutra",
    name: "Margsutra",
    category: "Safety · Platform",
    shot: "/shots/margsutra-tracking.webp",
    alt: "Margsutra live tracking screen showing an expedition radar map with guide and trekker positions",
    url: "margsutra.onrender.com/live-tracking",
    line: "Safety-first expedition management for guided treks — live tracking, geofencing and offline SOS.",
    proof: "2.5 km geofence · offline SOS outbox · live radar map",
    metrics: [
      { value: "2.5 km", label: "Safe-radius geofence" },
      { value: "Offline", label: "SOS outbox + LoRa" },
      { value: "15+", label: "Discovery interviews" },
    ],
    href: "https://margsutraprd.netlify.app/live-demo",
    cta: "Open live demo",
    external: true,
  },
  {
    slug: "jobloop",
    name: "JobLoop",
    category: "AI agent · Local-first",
    shot: "/shots/jobloop-ledger.webp",
    alt: "JobLoop applications ledger showing submitted, failed, needs-answer and ready-for-review application states",
    url: "jobloop · runs locally on port 8787",
    line: "A daily job-search agent for India that scores roles, prepares applications and keeps a review ledger.",
    proof: "Review-first by default · 3 ATS auto-apply flows · 20 tests passing",
    metrics: [
      { value: "3", label: "ATS apply adapters" },
      { value: "20/20", label: "Unit tests passing" },
      { value: "Local", label: "Data stays on-device" },
    ],
    href: "https://github.com/theanirbanpanda/jobloop",
    cta: "View on GitHub",
    external: true,
  },
  {
    slug: "subsplit",
    name: "SubSplit",
    category: "Marketplace · Fintech",
    shot: "/shots/subsplit-home.webp",
    alt: "SubSplit landing page showing savings comparison for Zoho, Spotify and YouTube subscriptions",
    url: "subsplit-web.onrender.com",
    line: "Subscription-sharing marketplace for India — verified hosts, KYC-gated escrow and AI-assisted proof checks.",
    proof: "KYC + escrow wallet · AI proof-of-ownership log · 92 API endpoints",
    metrics: [
      { value: "4", label: "Trust layers" },
      { value: "92", label: "API endpoints" },
      { value: "26", label: "Domain entities" },
    ],
    href: "https://subsplit-web.onrender.com/",
    cta: "Open live app",
    external: true,
  },
];
