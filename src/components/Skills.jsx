import { forwardRef } from "react";
import { FileCode2 } from "lucide-react";
import { THEME } from "../theme";
import { SKILL_GROUPS } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";
import LineWrap from "./ui/LineWrap";

const Skills = forwardRef((_, ref) => {
  return (
    <Section id="skills" forwardRef={ref}>
      <FileHeader icon={FileCode2} name="stack.js" path="~/src" />
      <div className="font-mono text-sm space-y-1">
        {SKILL_GROUPS.map((g, i) => (
          <LineWrap n={i + 1} key={g.from}>
            <span style={{ color: THEME.violet }}>import</span> {"{ "}
            {g.items.map((it, idx) => (
              <span key={it}>
                <span style={{ color: THEME.blue }}>{it}</span>
                {idx < g.items.length - 1 ? ", " : ""}
              </span>
            ))}
            {" }"} <span style={{ color: THEME.violet }}>from</span> <span style={{ color: THEME.teal }}>"{g.from}"</span>;
          </LineWrap>
        ))}
      </div>
    </Section>
  );
});

export default Skills;
