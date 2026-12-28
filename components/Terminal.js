"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { caseStudies, experience, profile, skills } from "@/data/portfolio";

const HELP = [
  "whoami       who I am",
  "projects     what I built",
  "experience   where I worked",
  "skills       tools I use",
  "contact      how to reach me",
  "cv           open my CV",
  "clear        empty the screen",
];

const answers = {
  help: HELP,
  whoami: [profile.name, "Informatics student, network and security", profile.location],
  projects: caseStudies.map((p) => `${p.title}: ${p.result}`),
  experience: experience.map((e) => `${e.role}, ${e.dates}`),
  skills: skills.map(([group, list]) => `${group}: ${list}`),
  contact: [profile.email, profile.linkedin, profile.github],
};

export default function Terminal() {
  const router = useRouter();
  const [history, setHistory] = useState([{ cmd: "help", lines: HELP }]);
  const [value, setValue] = useState("");
  const screenRef = useRef(null);

  useEffect(() => {
    const el = screenRef.current;
    el.scrollTop = el.scrollHeight;
  }, [history]);

  const run = (event) => {
    event.preventDefault();
    const cmd = value.trim().toLowerCase();
    setValue("");
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    let lines = answers[cmd];
    const page = cmd.match(/^cd \/?(projects|about|contact)$/)?.[1];
    if (cmd === "cv") {
      window.open(profile.cv, "_blank", "noopener");
      lines = ["Opening the CV in a new tab"];
    } else if (page) {
      router.push(`/${page}`);
      lines = [`Opening /${page}`];
    }
    setHistory((prev) => [...prev, { cmd, lines: lines ?? [`Unknown command: ${cmd}. Try help.`] }]);
  };

  return (
    <div className="terminal">
      <div className="terminal__screen" ref={screenRef} aria-live="polite" tabIndex={0} role="log" aria-label="Terminal output">
        {history.map((entry, i) => (
          <div key={i} className="terminal__entry">
            <p className="terminal__cmd">$ {entry.cmd}</p>
            {entry.lines.map((line) => (
              <p key={line} className="terminal__line">{line}</p>
            ))}
          </div>
        ))}
      </div>
      <form onSubmit={run} className="terminal__form">
        <label htmlFor="terminal-input">Command</label>
        <input
          id="terminal-input"
          name="command"
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          placeholder="projects"
        />
        <button type="submit" className="btn">Run</button>
      </form>
    </div>
  );
}
