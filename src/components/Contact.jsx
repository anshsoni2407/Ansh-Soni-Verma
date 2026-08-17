import { forwardRef, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Terminal } from "lucide-react";
import { THEME } from "../theme";
import { PROFILE } from "../data/resume";
import Section from "./ui/Section";
import FileHeader from "./ui/FileHeader";

const Contact = forwardRef((_, ref) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Section id="contact" forwardRef={ref}>
      <FileHeader icon={Terminal} name="contact.sh" path="~/bin" />
      <div className="rounded-lg p-4 sm:p-5 font-mono text-sm" style={{ backgroundColor: THEME.panelAlt, border: `1px solid ${THEME.borderSoft}` }}>
        <div style={{ color: THEME.textDim }}>
          <span style={{ color: THEME.green }}>ansh@portfolio</span>
          <span style={{ color: THEME.textFaint }}>:~$</span> ./get-in-touch.sh
        </div>

        <div className="mt-4 space-y-3">
          <button onClick={copyEmail} className="flex items-center gap-3 group w-full text-left">
            <Mail size={15} style={{ color: THEME.amber }} />
            <span style={{ color: THEME.text }}>{PROFILE.email}</span>
            {copied ? (
              <Check size={14} style={{ color: THEME.green }} />
            ) : (
              <Copy size={14} style={{ color: THEME.textFaint }} className="group-hover:opacity-100 opacity-50 transition-opacity" />
            )}
          </button>
          <div className="flex items-center gap-3">
            <Phone size={15} style={{ color: THEME.amber }} />
            <a href={`tel:${PROFILE.phone}`} style={{ color: THEME.text }}>{PROFILE.phone}</a>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={15} style={{ color: THEME.amber }} />
            <span style={{ color: THEME.text }}>{PROFILE.location}, India</span>
          </div>
          <div className="flex items-center gap-3">
            <Linkedin size={15} style={{ color: THEME.amber }} />
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" style={{ color: THEME.text }}>
              {PROFILE.linkedin.replace("https://", "")}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Github size={15} style={{ color: THEME.amber }} />
            <a href={PROFILE.github} target="_blank" rel="noreferrer" style={{ color: THEME.text }}>
              {PROFILE.github.replace("https://", "")}
            </a>
          </div>
        </div>

        <div className="mt-5 pt-4" style={{ borderTop: `1px solid ${THEME.borderSoft}` }}>
          <span style={{ color: THEME.green }}>ansh@portfolio</span>
          <span style={{ color: THEME.textFaint }}>:~$</span> <span className="animate-pulse" style={{ color: THEME.text }}>▊</span>
        </div>
      </div>
    </Section>
  );
});

export default Contact;
