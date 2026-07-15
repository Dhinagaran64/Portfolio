import SectionHeading from "../ui/SectionHeading";
import CaseStudyCard from "./CaseStudyCard";
import { caseStudies } from "../../data/caseStudies";

export default function CaseStudies() {
  return (
    <section id="work" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="CASE STUDIES · 003_products.md"
          title="Products I've helped build, end to end."
          description="Enterprise-grade platforms — the problems they solved, how I architected the backend, and the impact they made."
        />

        <div className="flex flex-col gap-16">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.id} study={study} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
