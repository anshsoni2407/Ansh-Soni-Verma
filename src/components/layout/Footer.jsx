import { PROFILE } from "../../data/resume";

export default function Footer() {
  return (
    <footer className="section-wrap footer">
      <span>&copy; {new Date().getFullYear()} {PROFILE.name}</span>
      <span>Designed &amp; built with React</span>
      <div>
        <a href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
    </footer>
  );
}
