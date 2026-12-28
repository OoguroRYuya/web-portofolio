import Chip from "@/components/Chip";

const lanes = [
  {
    name: "Before the rule",
    tone: "bad",
    result: "Open",
    hops: [
      ["Attacker", "Nmap finds SSH, Hydra tries passwords"],
      ["Snort", "Matches the attack signature"],
      ["Firewall", "Has no rule yet"],
      ["SSH service", "Answers every attempt"],
    ],
  },
  {
    name: "After the rule",
    tone: "ok",
    result: "Filtered",
    hops: [
      ["Attacker", "Runs the same scan again"],
      ["Snort", "Its script has added a firewall rule"],
      ["Firewall", "Drops the traffic"],
      ["SSH service", "Is never reached"],
    ],
  },
];

export default function PacketPath({ n }) {
  return (
    <figure className="path">
      {lanes.map((lane) => (
        <div key={lane.name} className={`lane lane--${lane.tone}`}>
          <div className="lane__head">
            <h3>{lane.name}</h3>
            <Chip tone={lane.tone}>{lane.result}</Chip>
          </div>
          <ol className="lane__hops">
            {lane.hops.map(([hop, text]) => (
              <li key={hop}>
                <strong>{hop}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption>{`FIG. ${n} — Path of the same attack, before and after`}</figcaption>
    </figure>
  );
}
