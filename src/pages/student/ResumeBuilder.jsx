import { useMemo } from "react";
import { Link } from "react-router-dom";
import { interestById, prep, roleById, weakAreas } from "../../lib/prep.js";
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
  const role = roleById(resume.role);
  const interests = (resume.interests || []).map(interestById).filter(Boolean);
  const gaps = useMemo(() => weakAreas(college), [college]);
  const hasSittings = college.attempts.length > 0 || Boolean(college.skillGap);

  function set(key, value) {
    updateCollege((all) => ({ ...all, resume: { ...all.resume, [key]: value } }));
  }

  function toggleInterest(id) {
    const current = resume.interests || [];
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    set("interests", next);
  }

  return (
    <section className="page">
      <div className="page-head">
        <h1>Resume</h1>
        <p className="page-lead">
          Edit the sections. Choose a role and interests so the prep list can follow them, then use test misses to see what to improve.
        </p>
      </div>

      <form className="card form-grid" onSubmit={(e) => e.preventDefault()}>
        <label>
          Target role
          <select value={resume.role || ""} onChange={(e) => set("role", e.target.value)}>
            <option value="">Choose a role</option>
            {prep.roles.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="interest-set">
          <legend>Interests</legend>
          <div className="interest-grid">
            {prep.interests.map((item) => (
              <label key={item.id} className="choice">
                <input
                  type="checkbox"
                  checked={(resume.interests || []).includes(item.id)}
                  onChange={() => toggleInterest(item.id)}
                />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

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

      <section className="card stack prep-guide" aria-labelledby="prep-heading">
        <h2 id="prep-heading">What to prepare</h2>
        {!role && interests.length === 0 ? (
          <p>Choose a role and at least one interest. The list will follow that, then add weak areas from your tests.</p>
        ) : null}

        {role ? (
          <div className="stack">
            <h3>{role.label}</h3>
            <p>{role.resume}</p>
            <ol className="plain-list">
              {role.prepare.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
            <div className="row-actions">
              {role.rooms
                .filter(([to]) => to !== "/resume-builder")
                .map(([to, label]) => (
                  <Link key={to} className="btn btn--quiet" to={to}>
                    {label}
                  </Link>
                ))}
            </div>
          </div>
        ) : (
          <p className="page-help">No role chosen yet.</p>
        )}

        {interests.length ? (
          <div className="stack">
            <h3>From your interests</h3>
            <ul className="prep-list">
              {interests.map((item) => (
                <li key={item.id}>
                  <strong>{item.label}.</strong> {item.prepare}{" "}
                  <Link to={item.to}>{item.action}</Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="page-help">No interests chosen yet.</p>
        )}

        <div className="stack">
          <h3>From your tests</h3>
          {!hasSittings ? (
            <div className="empty">
              <h2>No results yet</h2>
              <p>Take a test or the skill-gap baseline. Missed topics will show here as areas to improve.</p>
              <div className="row-actions">
                <Link className="btn btn--primary" to="/skill-gap">
                  Open skill gap
                </Link>
                <Link className="btn btn--quiet" to="/aptitude/test">
                  Take aptitude test
                </Link>
              </div>
            </div>
          ) : gaps.length === 0 ? (
            <p>Your recorded results did not flag a weak topic. Keep the role list warm, then take another test when you want a fresh check.</p>
          ) : (
            <ul className="prep-list">
              {gaps.map((gap) => (
                <li key={gap.topic}>
                  <strong>{gap.topic}.</strong> {gap.count === 1 ? "Missed 1 item." : `Missed ${gap.count} items.`}{" "}
                  {gap.prepare} <Link to={gap.to}>{gap.action}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </section>
  );
}
