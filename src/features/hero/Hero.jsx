import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import Button from "../../components/ui/Button";
import { PROFILE } from "../../data/resume";

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="hero section-wrap">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" />Available for opportunities</p>
        <h1>Building thoughtful<br /><em>digital products</em><br />with code.</h1>
        <p className="hero-text">I&apos;m {PROFILE.name}, a full stack developer specialising in resilient, useful web experiences - from considered interfaces to secure APIs.</p>
        <div className="hero-actions">
          <Button className="primary" onClick={() => onNavigate("projects")}>Explore my work <ArrowDownRight size={18} /></Button>
          <Button className="quiet" onClick={() => onNavigate("contact")}>Let&apos;s connect <ArrowUpRight size={17} /></Button>
        </div>
        <div className="social-row">
          <a href={PROFILE.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="orb orb-one" /><div className="orb orb-two" /><div className="orbit orbit-a" /><div className="orbit orbit-b" />
        <div className="code-cube"><div className="face front">&lt;/&gt;</div><div className="face side">{`{ }`}</div><div className="face top">01</div></div>
        <div className="chip react">React &#10022;</div><div className="chip node">Node.js</div>
        <div className="hero-label">FULL STACK<br />DEVELOPER <span>2026</span></div>
      </div>
    </section>
  );
}
