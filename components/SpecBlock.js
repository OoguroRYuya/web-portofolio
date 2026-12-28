// Numbered config or code. `mark` is the 1-based line that produced the result beside it.
export default function SpecBlock({ title, lines, mark, tone = "ok" }) {
  return (
    <figure className="spec">
      <figcaption>{title}</figcaption>
      <ol>
        {lines.map((line, i) => (
          <li key={line} className={i + 1 === mark ? `spec__mark spec__mark--${tone}` : undefined}>
            <code>{line}</code>
          </li>
        ))}
      </ol>
    </figure>
  );
}
