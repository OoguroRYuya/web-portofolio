// Dated records on a spine: roles, organisations, schools.
export default function Trail({ items }) {
  return (
    <ol className="trail">
      {items.map((item) => (
        <li key={`${item.role}-${item.place}`}>
          <p className="trail__dates measured">{item.dates}</p>
          <div>
            <h3>{item.role}</h3>
            <p className="trail__place">{item.place}</p>
            <p className="muted">{item.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
