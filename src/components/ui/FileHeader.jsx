import { THEME } from "../../theme";

export default function FileHeader({ icon: Icon, name, path }) {
  return (
    <div className="flex items-center gap-2 mb-5 pb-3" style={{ borderBottom: `1px solid ${THEME.borderSoft}` }}>
      <Icon size={15} style={{ color: THEME.amber }} />
      <span className="font-mono text-sm" style={{ color: THEME.text }}>{name}</span>
      <span className="font-mono text-xs hidden sm:inline" style={{ color: THEME.textFaint }}>{path}</span>
    </div>
  );
}
