import { THEME } from "../../theme";

export default function LineWrap({ n, children, faded }) {
  return (
    <div className="flex" style={{ minHeight: "1.6em" }}>
      <span
        className="select-none text-right pr-4 shrink-0 hidden sm:block"
        style={{ width: "2.75rem", color: THEME.textFaint, fontSize: "0.78rem", lineHeight: "1.6em" }}
      >
        {n}
      </span>
      <div style={{ color: faded ? THEME.textDim : THEME.text, lineHeight: "1.6em" }} className="flex-1 min-w-0">
        {children}
      </div>
    </div>
  );
}
