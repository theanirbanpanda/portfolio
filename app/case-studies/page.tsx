import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { CaseStudyCard } from "@/components/case-study-card";
import { RevealText } from "@/components/reveal-text";
import { getAllCaseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Product case studies by Anirban Panda: Groww, Meesho, Urban Company and Zepto — problem and user evidence, target metric, proposed solution, and ops/backend trade-offs.",
};

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <section className="mb-12 max-w-[45rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">
          <RevealText text="Case studies" immediate />
        </h1>
        <p
          className="reveal mx-auto mt-4 max-w-2xl leading-7 text-muted"
          style={{ "--d": "140ms" } as CSSProperties}
        >
          Product breakdowns of real products. Each one covers the problem and
          user evidence, the target metric, the proposed solution, and the ops
          and backend trade-offs.
        </p>
      </section>

      <section className="mb-24 w-full max-w-[48rem]">
        <div className="grid gap-4 sm:grid-cols-2">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.slug} study={study} index={index + 1} />
          ))}
        </div>
      </section>
    </>
  );
}
