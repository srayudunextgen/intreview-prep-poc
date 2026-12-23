import { Link } from "react-router-dom";
import Icon from "../../components/Icon.jsx";
import announcements from "../../data/announcements.json";
import modules from "../../data/modules.json";
import gaps from "../../data/skillgaps.json";

const entries = [
  ["/aptitude", "Aptitude practice", "One question, then the explanation.", "aptitude"],
  ["/technical", "Technical MCQs", "C, Java, Python, DBMS, OS, CN, DSA.", "technical"],
  ["/coding", "Coding challenges", "Write the approach before the solution.", "coding"],
  ["/voice-interview", "Voice interview", "Speak, then read calm notes.", "voice"],
  ["/resume-builder", "Resume and ATS", "Edit a draft and see keyword tips.", "resume"],
  ["/skill-gap", "Skill gap", "A baseline, then a daily path.", "skill"],
];

const moduleLinks = {
  "mod-1": "/aptitude",
  "mod-2": "/technical",
};

export default function Dashboard() {
  const today = gaps.dailyPath[0];

  return (
    <section className="student-home">
      <div className="student-head">
        <h1>Today’s practice</h1>
        <p className="student-lead">A short path, assigned work, and one sitting at a time.</p>
      </div>

      <article className="student-path">
        <h2>Today’s path</h2>
        <p>
          {today.day}: {today.task}
        </p>
        <p className="student-help">Sample path from the skill-gap notes in this demo.</p>
        <Link className="btn btn--primary student-path__go" to="/technical">
          Start technical MCQs
        </Link>
      </article>

      <div className="student-split">
        <section className="student-panel" aria-labelledby="dash-assigned">
          <h2 id="dash-assigned">Assigned modules</h2>
          {modules.length === 0 ? (
            <p>No modules are assigned yet.</p>
          ) : (
            <ul className="student-list">
              {modules.map((m) => (
                <li key={m.id}>
                  <strong>{m.title}</strong>
                  <span className="student-meta">
                    {m.group}, {m.due}
                  </span>
                  <Link className="student-text-link" to={moduleLinks[m.id] || "/assigned"}>
                    Open this sitting
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link className="student-text-link" to="/assigned">
            See assigned work
          </Link>
        </section>

        <section className="student-panel" aria-labelledby="dash-notes">
          <h2 id="dash-notes">Announcements</h2>
          {announcements.length === 0 ? (
            <p>No announcements yet.</p>
          ) : (
            <ul className="student-notes">
              {announcements.map((a) => (
                <li key={a.id}>
                  <strong>{a.title}</strong>
                  <span>{a.body}</span>
                  <span className="student-meta">{a.audience}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section aria-labelledby="dash-practise">
        <div className="student-head">
          <h2 id="dash-practise">Practise</h2>
          <p className="student-help">Pick one room. Finish it, then stop if you want.</p>
        </div>
        <div className="student-entries">
          {entries.map(([to, title, line, icon]) => (
            <Link key={to} className="student-entry" to={to}>
              <Icon name={icon} size={22} />
              <span>
                <h3>{title}</h3>
                <p>{line}</p>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
