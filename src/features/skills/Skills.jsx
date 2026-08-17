import { BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";
import Card from "../../components/ui/Card";
import SectionTitle from "../../components/ui/SectionTitle";
import { SKILL_GROUPS } from "../../data/resume";

const SKILL_ICONS = [Code2, BriefcaseBusiness, GraduationCap, Code2];

export default function Skills() {
  return (
    <section id="skills" className="section-wrap split-section">
      <SectionTitle eyebrow="02 - Capabilities" title="A focused, modern toolkit.">Tools I use to shape experiences that are responsive, maintainable, and ready to scale.</SectionTitle>
      <div className="skill-grid">
        {SKILL_GROUPS.map((group, index) => {
          const Icon = SKILL_ICONS[index];
          return <Card key={group.from} className="skill-card"><div className="card-icon"><Icon size={21} /></div><p>{group.from.replace("./", "")}</p><div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div></Card>;
        })}
      </div>
    </section>
  );
}
