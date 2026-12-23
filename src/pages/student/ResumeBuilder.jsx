import { useMemo } from "react";
import { scoreResume } from "../../lib/score.js";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

const fields = [
  ["name", "Name", "input"],
  ["summary", "Summary", "textarea"],
  ["education", "Education", "input"],
  ["skills", "Skills", "input"],
  ["project", "Project", "textarea"],
];

export default function ResumeBuilder() {
  const college = useCollege();
  const resume = college.resume;
  const report = useMemo(() => scoreResume(resume), [resume]);

  function set(key, value) {
    updateCollege((all) => ({ ...all, resume: { ...all.resume, [key]: value } }));
  }

  return (
    <section className="page">
      <div className="page-head">
        <h1>Resume</h1>
        <p className="page-lead">Edit the sections. The checklist scores structure, not a hiring decision.</p>
      </div>
      <div className="resume-grid">
        <form className="card form-grid" onSubmit={(e) => e.preventDefault()}>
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
        <aside className="card stack">
          <h2>Checklist</h2>
          <p className="figure">{report.score}</p>
          <ul className="check-list">
            {report.checks.map((check) => (
              <li key={check.id}>
                <span>{check.ok ? "Met" : "Open"}</span>
                <span>{check.label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
