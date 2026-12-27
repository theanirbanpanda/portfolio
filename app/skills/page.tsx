import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { RevealText } from "@/components/reveal-text";
import { SkillCard } from "@/components/skill-card";
import { skillPillars, skillsIntro } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skills",
  description: skillsIntro,
};

export default function SkillsPage() {
  return (
    <>
      <section className="mb-12 max-w-[45rem] text-center">
        <h1 className="text-3xl font-medium capitalize sm:text-4xl">
          <RevealText text="Skills" immediate />
        </h1>
        <p
          className="reveal mx-auto mt-4 max-w-2xl leading-7 text-muted"
          style={{ "--d": "140ms" } as CSSProperties}
        >
          {skillsIntro}
        </p>
      </section>

      <section className="mb-24 w-full max-w-[48rem]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skillPillars.map((pillar, index) => (
            <SkillCard key={pillar.title} pillar={pillar} index={index + 1} />
          ))}
        </div>
      </section>
    </>
  );
}
