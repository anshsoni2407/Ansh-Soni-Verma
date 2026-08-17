import { ArrowUpRight } from "lucide-react";
import Card from "../../components/ui/Card";
import SectionTitle from "../../components/ui/SectionTitle";
import { PROJECTS } from "../../data/resume";

export default function Projects() {
  return (
    <section id="projects" className="section-wrap split-section">
      <SectionTitle eyebrow="04 - Selected work" title="Projects made to solve real problems.">A selection of product-focused work across full stack development and interactive web experiences.</SectionTitle>
      <div className="project-grid">{PROJECTS.map((project, index) => <Card key={project.fn} className={`project-card project-${index}`}><div className="project-visual"><span>0{index + 1}</span><div className="window"><i /><i /><i /><b>{project.fn}</b><small>const product = build();</small></div></div><div className="project-content"><div><p className="project-type">Featured project</p><h3>{project.title}</h3></div><p>{project.desc}</p><ul>{project.bullets.slice(0, 2).map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="stack">{project.stack.map((name) => <span key={name}>{name}</span>)}</div><a href={project.demo} target="_blank" rel="noreferrer" className="project-link">Visit live project <ArrowUpRight size={17} /></a></div></Card>)}</div>
    </section>
  );
}
