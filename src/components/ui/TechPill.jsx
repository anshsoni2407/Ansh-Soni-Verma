export default function TechPill({ label, color }) {
  return (
    <span
      className="font-mono text-xs px-2 py-1 rounded"
      style={{ color, backgroundColor: `${color}1A`, border: `1px solid ${color}33` }}
    >
      {label}
    </span>
  );
}
