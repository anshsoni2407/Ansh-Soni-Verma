import { forwardRef } from "react";
import { ExternalLink, FileCode2 } from "lucide-react";
import { THEME } from "../theme";
import { PROJECTS } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";
import TechPill from "./ui/TechPill";

const Projects = forwardRef((_, ref) => {
  return (
    <Section id="projects" forwardRef={ref}>
      <FileHeader icon={FileCode2} name="projects.js" path="~/src" />
      <div className="space-y-5">
        {PROJECTS.map((p) => (
          <div
            key={p.fn}
            className="rounded-lg p-4 sm:p-5"
            style={{
              backgroundColor: THEME.panel,
              border: `1px solid ${p.featured ? THEME.amber + "55" : THEME.borderSoft}`,
            }}
          >
            <div className="font-mono text-sm mb-2">
              <span style={{ color: THEME.violet }}>function</span> <span style={{ color: THEME.blue }}>{p.fn}</span>
              <span style={{ color: THEME.textDim }}>() {"{"}</span>
            </div>
            <h3 className="text-lg font-semibold pl-4" style={{ color: THEME.text }}>{p.title}</h3>
            <p className="pl-4 mt-1 text-sm" style={{ color: THEME.textDim }}>{p.desc}</p>
            <div className="pl-4 mt-3 space-y-1 font-mono text-sm">
              {p.bullets.map((b) => (
                <div key={b}>
                  <span style={{ color: THEME.amber }}>▸ </span>
                  <span style={{ color: THEME.textDim }}>{b}</span>
                </div>
              ))}
            </div>
            <div className="pl-4 mt-3 flex flex-wrap gap-2">
              {p.stack.map(([label, color]) => (
                <TechPill key={label} label={label} color={color} />
              ))}
            </div>
            <div className="pl-4 mt-4">
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded transition-opacity hover:opacity-80"
                style={{ backgroundColor: THEME.teal + "22", color: THEME.teal, border: `1px solid ${THEME.teal}44` }}
              >
                Live Demo <ExternalLink size={12} />
              </a>
            </div>
            <div className="font-mono text-sm mt-3" style={{ color: THEME.textDim }}>{"}"}</div>
          </div>
        ))}
      </div>
    </Section>
  );
});

export default Projects;
