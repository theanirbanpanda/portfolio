import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { ContactForm } from "@/components/contact-form";
import { CountUp } from "@/components/count-up";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { TeardownCard } from "@/components/teardown-card";
import { LiveDot } from "@/components/ui";
import { WorkCard } from "@/components/work-card";
import {
  formatDate,
  getAllTeardowns,
  getAllThinking,
  getAllWork,
  toTeardownCard,
} from "@/lib/content";
import {
  proofMetrics,
  site,
  toolkit,
} from "@/lib/site";

const coreSkills = [
  "Product Management",
  "Communication",
  "Analytical Skills",
  "Presentation",
  "KPIs and Metrics",
  "Problem Solving",
  "Teamwork",
  "User Experience",
  "Product Vision",
  "Market Research",
  "User Persona",
  "Leadership",
];

const skillGroups = [
  { label: "Core skills", items: coreSkills },
  ...toolkit,
];

export default function HomePage() {
  const work = getAllWork();
  const teardowns = getAllTeardowns().map(toTeardownCard);
  const latestThinking = getAllThinking().slice(0, 3);

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section
        id="home"
        className="mb-28 max-w-[50rem] scroll-mt-[100rem] text-center sm:mb-0"
      >
        <div className="flex items-center justify-center">
          <Avatar />
        </div>

        <h1 className="mb-6 mt-4 px-4 text-2xl font-medium !leading-[1.5] sm:text-3xl">
          <span className="font-bold">Hello👋 I&apos;m Anirban Panda,</span> a{" "}
          <span className="font-bold">Product Manager.</span> With a strong
          foundation in computer science, I work in the problem and ship the
          solution — aspiring to build{" "}
          <span className="italic">AI products people can trust</span>.
        </h1>

        <div className="flex flex-col items-center justify-center gap-5 px-4 text-lg font-medium">
          <div className="mb-4 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a
              href="#contact"
              className="group flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-paper outline-none transition hover:scale-110 hover:bg-ink/90 focus:scale-110"
            >
              Contact me here
              <ArrowRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={site.resume}
              download
              className="group flex items-center gap-2 rounded-full bg-ink px-7 py-3 text-paper outline-none transition hover:scale-110 hover:bg-ink/90 focus:scale-110"
            >
              Download Résumé
              <ArrowDown className="h-4 w-4 opacity-60 transition-transform group-hover:translate-y-1" />
            </a>
          </div>

          <div className="flex flex-row items-center justify-center gap-2 px-4 text-lg font-medium">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex items-center gap-2 rounded-full border border-ink/10 bg-surface p-4 text-ink/70 shadow-sm transition hover:scale-[1.15] hover:text-ink"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
              title="GitHub"
              className="flex items-center gap-2 rounded-full border border-ink/10 bg-surface p-4 text-ink/70 shadow-sm transition hover:scale-[1.15] hover:text-ink"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              title="Email"
              className="flex items-center gap-2 rounded-full border border-ink/10 bg-surface p-4 text-ink/70 shadow-sm transition hover:scale-[1.15] hover:text-ink"
            >
              <MailIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── About ───────────────────────── */}
      <section
        id="about"
        className="mb-20 max-w-[45rem] scroll-mt-28 text-center leading-8 sm:mb-16"
      >
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          About me
        </h2>
        <p>
          I am a <span className="font-medium">Product Manager</span> with a
          computer science background. I work at the point where ambiguity
          becomes a product: access automation across{" "}
          <span className="font-medium">100+ systems</span> inside a Fortune 50,
          a live AI research tool held to a{" "}
          <span className="font-medium">49/50 eval gate</span>, a trust-first
          marketplace, and a local-first job agent. I like problems with real
          stakes — money, safety, governance — and I leave them with a
          measurable outcome.
        </p>
        <p className="mt-4">
          Currently I am Product Owner for GRC workflow automation at Cognizant.{" "}
          <Link
            href="/about"
            className="font-medium underline underline-offset-4 hover:text-cobalt"
          >
            More about me
          </Link>{" "}
          · {site.availability}.
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Projects ───────────────────────── */}
      <section
        id="projects"
        className="mb-28 w-full max-w-[42rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          My projects
        </h2>
        <p className="mb-8 text-center text-muted">
          Click on a project to read the case study.
        </p>
        <div>
          {work.map((item, index) => (
            <WorkCard key={item.slug} work={item} index={index + 1} compact />
          ))}
        </div>
        <p className="mt-2 text-center text-sm text-muted">
          Want the full index with filters?{" "}
          <Link
            href="/work"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            See all case studies
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Proof in numbers ───────────────────────── */}
      <section id="proof" className="mb-28 w-full max-w-[42rem] scroll-mt-28">
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          Proof, in numbers
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {proofMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-ink/10 bg-surface p-4 text-center shadow-sm"
            >
              <div className="text-2xl font-semibold leading-none text-ink">
                <CountUp value={metric.value} />
              </div>
              <div className="mt-2 text-sm font-medium leading-snug text-ink/80">
                {metric.label}
              </div>
              <div className="mt-1 text-xs leading-snug text-muted">
                {metric.note}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Skills ───────────────────────── */}
      <section
        id="skills"
        className="mb-28 w-full max-w-[45rem] scroll-mt-28 text-center"
      >
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          My skills
        </h2>
        <div className="space-y-8">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="mono-label mb-4 text-muted">{group.label}</p>
              <ul className="flex flex-wrap justify-center gap-2 text-sm sm:text-base">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-ink/10 bg-surface px-5 py-3 text-ink/80 shadow-sm transition-colors hover:text-cobalt"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Teardowns ───────────────────────── */}
      <section
        id="teardowns"
        className="mb-28 w-full max-w-[48rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          Product teardowns
        </h2>
        <p className="mx-auto mb-8 max-w-xl text-center text-muted">
          Product judgment made visible — what works, where trust leaks, and the
          smallest next bet, with the metric to judge it by.
        </p>
        <div className="grid gap-3 md:grid-cols-3">
          {teardowns.map((teardown, index) => (
            <TeardownCard
              key={teardown.slug}
              teardown={teardown}
              index={index + 1}
            />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          <Link
            href="/teardowns"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            Browse all teardowns
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Thinking ───────────────────────── */}
      <section
        id="thinking"
        className="mb-28 w-full max-w-[45rem] scroll-mt-28"
      >
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          Notes from the work
        </h2>
        <div className="space-y-3">
          {latestThinking.map((post) => (
            <Link
              key={post.slug}
              href={`/thinking/${post.slug}`}
              className="group block rounded-xl border border-ink/10 bg-surface p-5 text-left shadow-sm transition-colors hover:bg-surface-2"
            >
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-wider text-muted">
                <span className="font-medium text-cobalt">{post.type}</span>
                <span>·</span>
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readingTime}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink transition-colors group-hover:text-cobalt">
                {post.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
                {post.dek}
              </p>
            </Link>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          <Link
            href="/thinking"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            Read all notes
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section
        id="contact"
        className="mb-20 w-[min(100%,38rem)] scroll-mt-28 text-center sm:mb-28"
      >
        <h2 className="mb-8 text-center text-3xl font-medium capitalize">
          Contact me
        </h2>
        <p className="-mt-3 text-muted">
          You can contact me directly at{" "}
          <a
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>{" "}
          or through this form.
        </p>
        <ContactForm />
        <p className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 text-sm text-muted">
          <LiveDot className="text-cobalt" /> {site.availability} ·{" "}
          {site.location}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-4 py-2 text-sm font-medium text-ink/75 shadow-sm transition-colors hover:text-ink"
          >
            LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-surface px-4 py-2 text-sm font-medium text-ink/75 shadow-sm transition-colors hover:text-ink"
          >
            GitHub <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>
    </>
  );
}
