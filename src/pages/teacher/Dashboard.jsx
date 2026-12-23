import { Link } from "react-router-dom";
import announcements from "../../data/announcements.json";
import modules from "../../data/modules.json";
import Icon from "../../components/Icon.jsx";

const shortcuts = [
  ["/create-question", "Create a question", "Add a prompt to this session’s bank.", "create"],
  ["/assign-modules", "Assign a module", "Students read assigned work on Assigned.", "assign"],
  ["/announcements", "Publish an announcement", "Students read announcements on Assigned.", "announce"],
  ["/engagement", "See engagement", "Sample minutes and modules completed.", "engagement"],
];

export default function TeacherDashboard() {
  const thisWeek = modules.filter((mod) => mod.due === "This week");
  const latest = announcements[0];

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>This week</h1>
        <p className="teacher-lead">
          Assigned modules and announcements are what students read on Assigned. Changes you make stay on that page until
          you leave it. Nothing is sent to a server.
        </p>
      </header>

      <div className="teacher-dash">
        <section className="teacher-panel">
          <div className="teacher-panel__head">
            <h2>Modules this week</h2>
            <Link to="/assign-modules">Assign</Link>
          </div>
          {thisWeek.length ? (
            <ul className="teacher-stack">
              {thisWeek.map((mod) => (
                <li key={mod.id}>
                  <p className="teacher-stack__title">{mod.title}</p>
                  <p className="teacher-meta">
                    {mod.group}, {mod.due}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="teacher-empty">No modules are due this week. Assign one when the group is ready.</p>
          )}
        </section>

        <section className="teacher-panel">
          <div className="teacher-panel__head">
            <h2>Latest announcement</h2>
            <Link to="/announcements">Announcements</Link>
          </div>
          {latest ? (
            <div className="teacher-note">
              <p className="teacher-stack__title">{latest.title}</p>
              <p>{latest.body}</p>
              <p className="teacher-meta">{latest.audience}</p>
            </div>
          ) : (
            <p className="teacher-empty">No announcement yet. Publish one for the group.</p>
          )}
        </section>
      </div>

      <section className="teacher-shortcuts" aria-labelledby="teacher-shortcuts-title">
        <h2 id="teacher-shortcuts-title">Set the next piece of work</h2>
        <div className="teacher-shortcut-grid">
          {shortcuts.map(([to, title, line, icon]) => (
            <Link key={to} className="teacher-shortcut" to={to}>
              <Icon name={icon} />
              <span>
                <strong>{title}</strong>
                <span>{line}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
