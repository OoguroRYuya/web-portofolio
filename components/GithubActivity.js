"use client";

import { useEffect, useState } from "react";
import localData from "../public/github-contributions.json";

const CELL = 14;

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default function GithubActivity() {
  const [data, setData] = useState(localData);

  useEffect(() => {
    // Live copy; the bundled file stays on screen if the request fails.
    fetch("https://github-contributions-api.jogruber.de/v4/OoguroRYuya?y=last")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.contributions?.length) setData(json);
      })
      .catch(() => {});
  }, []);

  const days = data.contributions;
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const label = `${data.total.lastYear} contributions from ${formatDate(days[0].date)} to ${formatDate(days.at(-1).date)}`;

  return (
    <figure className="calendar">
      <div className="calendar__scroll" tabIndex={0} role="group" aria-label="Contribution calendar">
        <svg viewBox={`0 0 ${weeks * CELL} ${7 * CELL}`} role="img" aria-label={`Chart: ${label}`} className="calendar__chart">
          {days.map((day, i) => (
            <rect
              key={day.date}
              x={Math.floor((i + offset) / 7) * CELL + 1}
              y={((i + offset) % 7) * CELL + 1}
              width={CELL - 2}
              height={CELL - 2}
              rx="2"
              className={`level-${day.level}`}
            >
              <title>{`${day.count} on ${formatDate(day.date)}`}</title>
            </rect>
          ))}
        </svg>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
