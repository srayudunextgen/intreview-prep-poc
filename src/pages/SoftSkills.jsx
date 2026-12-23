import { Link } from "react-router-dom";
import sittings from "../data/softskills.json";
import useCollege from "../lib/useCollege.js";

function lastAttempt(attempts, id) {
  return attempts.find((row) => row.room === "soft-skills" && row.softSkill === id) || null;
}

export default function SoftSkills({ role = "student" }) {
  const college = useCollege();
  const isStudent = role === "student";

  return (
    <section className="page">
      <div className="page-head">
        <h1>Soft skills</h1>
        <p className="page-lead">
          {isStudent
            ? "Take one interview and one writing paper. Each session scores every related parameter from the same answers."
            : "Students take one interview and one writing paper. Each session records every related parameter."}
        </p>
      </div>

      <div className="stack">
        {sittings.map((sitting) => {
          const last = isStudent ? lastAttempt(college.attempts, sitting.id) : null;
          return (
            <article className="card stack" id={sitting.id} key={sitting.id}>
              <h2>{sitting.title}</h2>
              <p>{sitting.lead}</p>
              <ul className="soft-metrics">
                {sitting.metrics.map((metric) => {
                  const scored = last?.metrics?.find((row) => row.id === metric.id);
                  return (
                    <li key={metric.id}>
                      <strong>{metric.parameter}</strong>
                      <span className="page-meta">
                        {scored ? `${scored.band}` : metric.scale}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {last ? (
                <p>
                  Last score: {last.score}
                  {last.max ? ` / ${last.max}` : ""}.
                </p>
              ) : isStudent ? (
                <p className="page-help">No session yet.</p>
              ) : (
                <p className="page-help">{sitting.items.length} tasks in this session.</p>
              )}
              {isStudent ? (
                <div className="row-actions">
                  <Link className="btn btn--primary" to={`/soft-skills/${sitting.id}`}>
                    Start practice
                  </Link>
                  <Link className="btn btn--quiet" to={`/soft-skills/${sitting.id}/test`}>
                    Take test
                  </Link>
                </div>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
