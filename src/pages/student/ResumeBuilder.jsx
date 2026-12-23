import { useMemo, useState } from "react";

const tips = [
  "Name the tools you actually used.",
  "Start each project line with a verb.",
  "Keep education and skills easy to scan.",
];

const fields = [
  ["name", "Name", "input"],
  ["summary", "Summary", "textarea"],
  ["education", "Education", "input"],
  ["skills", "Skills", "input"],
  ["project", "Project", "textarea"],
];

export default function ResumeBuilder() {
  const [resume, setResume] = useState({
    name: "Sample Student",
    summary: "Final-year student practising interviews.",
    education: "B.E. Computer Science",
    skills: "Python, SQL, communication",
    project: "Campus event app with a schedule screen",
  });

  const score = useMemo(() => {
    const blob = Object.values(resume).join(" ").toLowerCase();
    let n = 40;
    if (blob.includes("python") || blob.includes("sql")) n += 15;
    if (blob.includes("project") || blob.includes("app")) n += 15;
    if (resume.summary.length > 40) n += 10;
    if (resume.skills.split(",").length >= 3) n += 10;
    return Math.min(n, 92);
  }, [resume]);

  function set(key, value) {
    setResume((r) => ({ ...r, [key]: value }));
  }

  return (
    <section className="student-page student-page--wide resume">
      <div className="student-head">
        <h1>Resume builder</h1>
        <p className="student-lead">Edit the sections. The ATS figure is a local simulation, not a hiring decision.</p>
      </div>
      <div className="student-resume resume__grid">
        <form className="q-card" onSubmit={(e) => e.preventDefault()}>
          {fields.map(([key, label, kind]) => (
            <label key={key}>
              {label}
              {kind === "textarea" ? (
                <textarea rows={3} value={resume[key]} onChange={(e) => set(key, e.target.value)} />
              ) : (
                <input value={resume[key]} onChange={(e) => set(key, e.target.value)} />
              )}
            </label>
          ))}
        </form>
        <aside className="q-card student-ats">
          <h2>ATS simulation</h2>
          <p className="figure">{score}</p>
          <p className="student-help">This number only reflects keyword coverage in this draft.</p>
          <ul className="plain-list">
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
