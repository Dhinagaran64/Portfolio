import SectionHeading from "../ui/SectionHeading";
import SkillGroup from "./SkillGroup";
import { skillGroups } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="STACK · 001_technologies.json"
          title="A technology showcase, not a resume list."
          description="The tools I reach for to design, build, and ship backend systems — organized by where they sit in the stack."
        />

        {skillGroups.map((group) => (
          <SkillGroup key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}
