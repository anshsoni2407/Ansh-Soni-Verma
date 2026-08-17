import { MapPin } from "lucide-react";
import SectionTitle from "../../components/ui/SectionTitle";
import { EDUCATION, STATS } from "../../data/resume";

export default function About() {
  return (
    <section id="about" className="section-wrap split-section">
      <SectionTitle eyebrow="01 - About me" title="A practical builder with an eye for detail.">I work across the stack to take ambitious ideas from a crisp interface to a dependable, deployable product.</SectionTitle>
      <div className="about-grid">
        <div className="about-statement"><p>My approach is rooted in curiosity, clear communication, and the belief that polished software should make complicated things feel easy.</p><div className="location"><MapPin size={18} /> Based in Dehradun, Uttarakhand, India</div></div>
        <div className="stats-grid">{STATS.map(([number, label]) => <div className="stat" key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
      </div>
      <div className="education-strip"><div><span>Certification</span><strong>Full Stack Web Development</strong><span>Brillica Services</span></div><div><span>Education</span>{EDUCATION.map((education) => <strong key={education.degree}>{education.degree} · {education.school}</strong>)}</div></div>
    </section>
  );
}
