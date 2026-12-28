// Status pill. ok = passed or blocked as planned, bad = failed or exposed, cool = measured.
export default function Chip({ tone, children }) {
  return (
    <span className={tone ? `chip chip--${tone}` : "chip"}>
      {children}
      {tone === "ok" && <span aria-hidden="true"> ✓</span>}
    </span>
  );
}
