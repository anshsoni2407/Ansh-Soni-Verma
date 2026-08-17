import { forwardRef } from "react";
import { GitCommit } from "lucide-react";
import { THEME } from "../theme";
import { EXPERIENCE } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";

const Experience = forwardRef((_, ref) => {
  return (
    <Section id="experience" forwardRef={ref}>
      <FileHeader icon={GitCommit} name="history.log" path="~/.git" />
      <div className="space-y-6">
        {EXPERIENCE.map((e) => (
          <div key={e.hash} className="pl-4" style={{ borderLeft: `2px solid ${THEME.borderSoft}` }}>
            <div className="flex flex-wrap items-baseline gap-2 font-mono text-sm">
              <span style={{ color: THEME.amber }}>commit {e.hash}</span>
              <span style={{ color: THEME.textFaint }}>· {e.date}</span>
            </div>
            <div className="mt-1 text-base font-semibold" style={{ color: THEME.text }}>
              {e.role} <span style={{ color: THEME.textDim, fontWeight: 400 }}>@ {e.company}</span>
            </div>
            <div className="font-mono text-sm mt-2 space-y-1">
              {e.lines.map((l) => (
                <div key={l}>
                  <span style={{ color: THEME.green }}>+ </span>
                  <span style={{ color: THEME.textDim }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
});

export default Experience;
