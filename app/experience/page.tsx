import type { Metadata } from "next";
import { ExperienceBlock } from "@/components/experience-block";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import { cognizant, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Anirban Panda's experience: Platform Administrator – GRC Workflow Automation (Operating as Product Owner) at Cognizant Technology Solutions, owning automation and GenAI agent rollouts across 100+ systems.",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="mb-12 max-w-[45rem] text-center">
        <p className="mono-label text-cobalt">Experience</p>
        <h1 className="mt-2 text-3xl font-medium capitalize sm:text-4xl">
          Where I have owned the product
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
          Three years operating as a Product Owner for workflow automation and
          GenAI agent rollouts at {cognizant.org}.
        </p>
      </section>

      <section className="mb-16 w-full max-w-[48rem]">
        <ExperienceBlock showProof />
      </section>

      <div className="mb-24 flex flex-wrap items-center justify-center gap-2">
        <ButtonLink href="/#projects" variant="ink">
          See projects <ArrowRight className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href={site.resume} download variant="outline">
          Download Resume <ArrowDown className="h-4 w-4" />
        </ButtonLink>
      </div>
    </>
  );
}
