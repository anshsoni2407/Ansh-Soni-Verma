import { forwardRef } from "react";
import { GraduationCap } from "lucide-react";
import { THEME } from "../theme";
import { EDUCATION, CERTIFICATIONS } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";

const Education = forwardRef((_, ref) => {
  return (
    <Section id="education" forwardRef={ref}>
      <FileHeader icon={GraduationCap} name="education.js" path="~/src" />
      <div className="font-mono text-sm space-y-4">
        {EDUCATION.map((e, i) => (
          <div key={e.degree}>
            <div>
              <span style={{ color: THEME.violet }}>const</span> degree{i + 1} = <span style={{ color: THEME.blue }}>"{e.degree}"</span>;
            </div>
            <div className="pl-4 text-sm" style={{ color: THEME.textDim }}>
              {e.school} · {e.period}
            </div>
          </div>
        ))}

        <div>
          <div>
            <span style={{ color: THEME.violet }}>const</span> certifications = [
          </div>
          {CERTIFICATIONS.map((c, i) => (
            <div key={c.name} className="pl-4" style={{ color: THEME.textDim }}>
              "{c.name}" <span style={{ color: THEME.textFaint }}>// {c.date}</span>
              {i < CERTIFICATIONS.length - 1 ? "," : ""}
            </div>
          ))}
          <div>];</div>
        </div>
      </div>
    </Section>
  );
});

export default Education;
