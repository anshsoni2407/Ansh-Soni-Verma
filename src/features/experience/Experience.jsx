import SectionTitle from "../../components/ui/SectionTitle";
import { EXPERIENCE } from "../../data/resume";

export default function Experience() {
  return (
    <section id="experience" className="experience-section"><div className="section-wrap">
      <SectionTitle eyebrow="03 - Experience" title="Learning fast. Shipping with intention." />
      <div className="timeline">{EXPERIENCE.map((item, index) => <article className="timeline-item" key={item.hash}><div className="timeline-dot">0{index + 1}</div><div className="timeline-meta"><span>{item.date}</span><strong>{item.company}</strong></div><div className="timeline-content"><h3>{item.role}</h3><ul>{item.lines.map((line) => <li key={line}>{line}</li>)}</ul></div></article>)}</div>
    </div></section>
  );
}
