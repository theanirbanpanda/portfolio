import Link from "next/link";
import type { CSSProperties } from "react";
import { Avatar } from "@/components/avatar";
import { CaseStudyCard } from "@/components/case-study-card";
import { ContactCard } from "@/components/contact-card";
import { ExperienceBlock } from "@/components/experience-block";
import { ProjectCard } from "@/components/project-card";
import { RevealText } from "@/components/reveal-text";
import { SkillCard } from "@/components/skill-card";
import {
  ArrowDown,
  ArrowRight,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import { getAllCaseStudies, getAllProjects } from "@/lib/content";
import { site, skillPillars, skillsIntro } from "@/lib/site";

export default function HomePage() {
  const projects = getAllProjects();
  const caseStudies = getAllCaseStudies();

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section
        id="home"
        className="mb-28 max-w-[50rem] scroll-mt-[100rem] text-center sm:mb-0"
      >
        <div className="reveal flex items-center justify-center">
          <Avatar />
        </div>

        <h1 className="mb-6 mt-4 px-4 text-2xl font-medium !leading-[1.5] sm:text-3xl">
          <RevealText
            immediate
            delay={120}
            parts={[
              { text: "Hello👋 I'm Anirban Panda,", className: "font-bold" },
              {
                text: "Product Owner & AI Builder — Targeting APM Roles.",
                className: "font-bold",
              },
              {
                text: "With a strong foundation in computer science, I work in the problem and ship the solution — aspiring to build",
              },
              { text: "AI products people can trust.", className: "italic" },
            ]}
          />
        </h1>

        <div className="flex flex-col items-center justify-center gap-5 px-4 text-lg font-medium">
          <div
            className="reveal mb-4 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ "--d": "220ms" } as CSSProperties}
          >
            <ButtonLink
              href={site.resume}
              download
              variant="ink"
              className="px-7"
            >
              Download Resume <ArrowDown className="h-4 w-4 opacity-70" />
            </ButtonLink>
            <ButtonLink
              href="#contact"
              variant="outline"
              className="px-7"
            >
              Contact me here{" "}
              <ArrowRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-1" />
            </ButtonLink>
          </div>

          <div
            className="reveal flex flex-row items-center justify-center gap-2 px-4 text-lg font-medium"
            style={{ "--d": "320ms" } as CSSProperties}
          >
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

      {/* ───────────────────────── Experience ───────────────────────── */}
      <section
        id="experience"
        className="mb-28 w-full max-w-[48rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          <RevealText text="Experience" />
        </h2>
        <p
          className="mx-auto mb-8 max-w-xl text-center text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          Owning the product lifecycle for enterprise workflow automation and
          GenAI agent rollouts at Cognizant Technology Solutions.
        </p>
        <ExperienceBlock showProof />
        <p
          className="mt-6 text-center text-sm text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <Link
            href="/experience"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            View experience
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Projects ───────────────────────── */}
      <section
        id="projects"
        className="mb-28 w-full max-w-[48rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          <RevealText text="Projects" />
        </h2>
        <p
          className="mx-auto mb-8 max-w-xl text-center text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          Four products I have taken from problem to shipped software.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index + 1}
            />
          ))}
        </div>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Case studies ───────────────────────── */}
      <section
        id="casestudies"
        className="mb-28 w-full max-w-[48rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          <RevealText text="Case studies" />
        </h2>
        <p
          className="mx-auto mb-8 max-w-xl text-center text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          Product breakdowns of real products — problem and user evidence,
          target metric, proposed solution, and ops trade-offs.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {caseStudies.map((study, index) => (
            <CaseStudyCard
              key={study.slug}
              study={study}
              index={index + 1}
            />
          ))}
        </div>
        <p
          className="mt-6 text-center text-sm text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <Link
            href="/case-studies"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            See all case studies
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Skills ───────────────────────── */}
      <section
        id="skills"
        className="mb-28 w-full max-w-[48rem] scroll-mt-28"
      >
        <h2 className="mb-2 text-center text-3xl font-medium capitalize">
          <RevealText text="Skills" />
        </h2>
        <p
          className="mx-auto mb-8 max-w-2xl text-center leading-7 text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          {skillsIntro}
        </p>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillPillars.map((pillar, index) => (
            <SkillCard key={pillar.title} pillar={pillar} index={index + 1} />
          ))}
        </div>
        <p
          className="mt-6 text-center text-sm text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "80ms" } as CSSProperties}
        >
          <Link
            href="/skills"
            className="font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            Explore all skills
          </Link>
        </p>
      </section>

      <div className="my-20 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* ───────────────────────── Contact ───────────────────────── */}
      <section
        id="contact"
        className="mb-20 w-[min(100%,38rem)] scroll-mt-28 text-center sm:mb-28"
      >
        <h2 className="mb-3 text-center text-3xl font-medium capitalize">
          <RevealText text="Contact me" />
        </h2>
        <p
          className="mb-8 text-muted"
          data-reveal="block"
          style={{ "--reveal-delay": "60ms" } as CSSProperties}
        >
          Open to APM roles and product conversations. Copy my email or reach
          me on LinkedIn.
        </p>
        <ContactCard />
      </section>
    </>
  );
}
