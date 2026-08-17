import { forwardRef } from "react";
import { FileCode2, Github, Linkedin, Terminal } from "lucide-react";
import { THEME } from "../theme";
import { PROFILE, STATS } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";
import LineWrap from "./ui/LineWrap";

const Hero = forwardRef(({ onContactClick }, ref) => {
  return (
    <Section id="hero" forwardRef={ref}>
      <FileHeader icon={FileCode2} name="profile.js" path="~/src" />
      <div className="font-mono text-sm sm:text-base">
        <LineWrap n={1}><span style={{ color: THEME.violet }}>const</span> developer = {"{"}</LineWrap>
        <LineWrap n={2}>&nbsp;&nbsp;name: <span style={{ color: THEME.teal }}>"{PROFILE.name}"</span>,</LineWrap>
        <LineWrap n={3}>&nbsp;&nbsp;role: <span style={{ color: THEME.teal }}>"{PROFILE.role}"</span>,</LineWrap>
        <LineWrap n={4}>&nbsp;&nbsp;focus: <span style={{ color: THEME.teal }}>"{PROFILE.focus}"</span>,</LineWrap>
        <LineWrap n={5}>&nbsp;&nbsp;location: <span style={{ color: THEME.teal }}>"{PROFILE.location}"</span>,</LineWrap>
        <LineWrap n={6}>&nbsp;&nbsp;experience: <span style={{ color: THEME.amber }}>"{PROFILE.experience}"</span>,</LineWrap>
        <LineWrap n={7}>&nbsp;&nbsp;openToWork: <span style={{ color: THEME.rose }}>true</span>,</LineWrap>
        <LineWrap n={8}>{"}"};</LineWrap>
        <LineWrap n={9} faded>&nbsp;</LineWrap>
        <LineWrap n={10} faded>
          <span style={{ color: THEME.textFaint }}>{"// end-to-end MERN apps: auth, REST APIs, RBAC, cloud deploys"}</span>
        </LineWrap>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
        {STATS.map(([n, l]) => (
          <div key={l} className="rounded-md px-3 py-3" style={{ backgroundColor: THEME.panel, border: `1px solid ${THEME.borderSoft}` }}>
            <div className="font-mono text-lg sm:text-xl font-semibold" style={{ color: THEME.amber }}>{n}</div>
            <div className="text-xs mt-0.5" style={{ color: THEME.textDim }}>{l}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 mt-8">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-md transition-opacity hover:opacity-80"
          style={{ backgroundColor: THEME.amber, color: THEME.bg, fontWeight: 600 }}
        >
          <Github size={16} /> GitHub
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-md transition-opacity hover:opacity-80"
          style={{ border: `1px solid ${THEME.border}`, color: THEME.text }}
        >
          <Linkedin size={16} /> LinkedIn
        </a>
        <button
          onClick={onContactClick}
          className="flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-md transition-opacity hover:opacity-80"
          style={{ border: `1px solid ${THEME.border}`, color: THEME.text }}
        >
          <Terminal size={16} /> Contact
        </button>
      </div>
    </Section>
  );
});

export default Hero;
