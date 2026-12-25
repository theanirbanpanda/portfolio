import type { Metadata } from "next";
import { CaseStudyCard } from "@/components/case-study-card";
import { getAllCaseStudies } from "@/lib/content";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Product case studies by Anirban Panda: Meesho, Urban Company, Swiggy and Zerodha — problem and user evidence, target metric, proposed solution, and ops/backend trade-offs.",
};

export default function CaseStudiesPage() {
  const caseStudies = getAllCaseStudies();

  return (
    <>
      <section className="mb-12 max-w-[45rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">
          Case studies
        </h1>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted">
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
