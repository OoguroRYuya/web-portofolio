export default function SectionLabel({ n, children }) {
  return <p className="label">{`// ${String(n).padStart(2, "0")} — `}{children}</p>;
}
