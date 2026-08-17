import { Circle } from "lucide-react";
import { THEME } from "../theme";
import { TABS } from "../data/resume";

export default function TabBar({ onNavigate }) {
  return (
    <>
      <div
        className="sticky top-0 z-20 flex overflow-x-auto"
        style={{ backgroundColor: THEME.panelAlt, borderBottom: `1px solid ${THEME.border}` }}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => onNavigate(t.id)}
            className="font-mono text-xs sm:text-sm px-4 py-3 flex items-center gap-2 shrink-0 transition-colors"
            style={{
              backgroundColor: THEME.panel,
              borderRight: `1px solid ${THEME.borderSoft}`,
              borderTop: `2px solid ${THEME.amber}`,
              color: THEME.textDim,
            }}
          >
            <Circle size={7} fill={THEME.teal} stroke="none" style={{ opacity: 0.9 }} />
            {t.file}
          </button>
        ))}
      </div>
      <div className="px-4 sm:px-8 py-1.5 font-mono text-xs" style={{ color: THEME.textFaint, backgroundColor: THEME.bg }}>
        ansh-soni-verma <span style={{ color: THEME.textDim }}>{">"}</span> src <span style={{ color: THEME.textDim }}>{">"}</span>{" "}
        <span style={{ color: THEME.amber }}>portfolio</span>
      </div>
    </>
  );
}
