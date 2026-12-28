import Chip from "@/components/Chip";

export default function TestTable({ caption, tests }) {
  return (
    <table className="table">
      <caption>{caption}</caption>
      <thead>
        <tr><th scope="col">Test</th><th scope="col">Result</th></tr>
      </thead>
      <tbody>
        {tests.map((row) => (
          <tr key={row.test} className={row.key ? "table__key" : undefined}>
            <th scope="row">{row.test}</th>
            <td><Chip tone="ok">{row.result}</Chip></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
