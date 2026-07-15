import SectionHeading from "../ui/SectionHeading";
import ExperienceCard from "./ExperienceCard";
import { experience } from "../../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="EXPERIENCE · 002_timeline.log"
          title="Where I've built."
          description="Three years across enterprise CRM, AI-driven analytics, and learning platforms — each role deepening how I design and ship backend systems."
        />

        <div className="relative">
          <div className="absolute top-0 bottom-0 left-5 w-px bg-gradient-to-b from-accent via-border-strong to-transparent md:left-1/2 md:-translate-x-1/2" />
          <div className="flex flex-col gap-14">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
