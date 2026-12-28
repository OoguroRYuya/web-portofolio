import Chip from "@/components/Chip";

// Dated records on a spine: roles, organisations, schools.
export default function Trail({ items, marks = true }) {
  return (
    <ol className="trail">
      {items.map((item) => (
        <li key={`${item.role}-${item.place}`}>
          <p className="trail__dates mono">{item.dates}</p>
          <div>
            <h3>{item.role}</h3>
            <p className="trail__place">{item.place}</p>
            {item.desc && <p className="muted">{item.desc}</p>}
          </div>
          {marks && item.mark && <Chip>{item.mark}</Chip>}
        </li>
      ))}
    </ol>
  );
}
