import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/avatar";
import { ContactCard } from "@/components/contact-card";
import { FaqSection } from "@/components/faq-section";
import { ArrowDown, ArrowUpRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import {
  aboutSummary,
  certifications,
  cognizant,
  education,
  site,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutSummary,
};

export default function AboutPage() {
  return (
    <>
      <section className="mb-10 max-w-[45rem] text-center sm:mb-0">
        <div className="flex justify-center">
          <Avatar />
        </div>
        <h1 className="mt-4 text-3xl font-medium capitalize sm:text-4xl">
          About me
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-ink/80">
          {aboutSummary}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <ButtonLink href={site.resume} download variant="ink">
            Download Resume <ArrowDown className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/experience" variant="outline">
            Experience <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href={site.linkedin} variant="outline">
            LinkedIn <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>

      <div className="my-7 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Snapshot */}
      <section className="mb-10 w-full max-w-[48rem] sm:mb-0">
        <h2 className="mb-6 text-center text-3xl font-medium capitalize">
          Snapshot
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm">
            <p className="mono-label text-cobalt">Currently</p>
            <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">
              {cognizant.role}
            </h3>
            <p className="mt-2 text-sm text-ink/75">
              {cognizant.org} · {cognizant.period}
            </p>
            <Link
              href="/experience"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline underline-offset-4 hover:text-cobalt"
            >
              View experience <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm">
            <p className="mono-label text-cobalt">Education</p>
            {education.map((item) => (
              <div key={item.qualification} className="mt-3">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  {item.qualification}
                </h3>
                <p className="mt-2 text-sm text-ink/75">{item.institution}</p>
                <p className="mt-1.5 text-sm text-muted">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm">
            <p className="mono-label text-cobalt">Certifications</p>
            <ul className="mt-3 space-y-3">
              {certifications.map((cert) => (
                <li key={cert.name} className="text-sm leading-snug">
                  <span className="block font-medium text-ink">
                    {cert.name}
                  </span>
                  <span className="text-muted">{cert.year}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="my-7 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      <FaqSection />

      <div className="my-7 hidden h-1 w-28 rounded-full bg-ink/20 sm:block" />

      {/* Contact */}
      <section
        id="contact"
        className="mb-20 w-[min(100%,38rem)] scroll-mt-28 text-center"
      >
        <h2 className="mb-3 text-center text-3xl font-medium capitalize">
          Contact me
        </h2>
        <p className="mb-8 text-muted">
          Targeting Associate Product Manager roles. Copy my email or reach me
          on LinkedIn.
        </p>
        <ContactCard />
      </section>
    </>
  );
}
