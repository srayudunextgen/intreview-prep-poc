import { Link } from "react-router-dom";
import announcements from "../../data/announcements.json";
import modules from "../../data/modules.json";

const moduleLinks = {
  "mod-1": ["/aptitude", "Open aptitude"],
  "mod-2": ["/technical", "Open technical"],
};

export default function Assigned() {
  return (
    <section className="student-page student-assigned">
      <div className="student-head">
        <h1>Assigned work</h1>
        <p className="student-lead">Modules and notes from your teachers. Sample assignments in this demo.</p>
      </div>

      <section className="student-panel" aria-labelledby="assigned-modules">
        <h2 id="assigned-modules">Teacher-set modules</h2>
        {modules.length === 0 ? (
          <p>No modules are assigned yet. When a teacher sets work, it will appear here.</p>
        ) : (
          modules.map((m) => {
            const dest = moduleLinks[m.id];
            return (
              <article key={m.id} className="student-mod">
                <h3>{m.title}</h3>
                <p className="student-meta">
                  {m.group}, due {m.due.toLowerCase()}
                </p>
                <p className="student-help">{m.questionIds.length} questions in this set.</p>
                {dest ? (
                  <Link className="student-text-link" to={dest[0]}>
                    {dest[1]}
                  </Link>
                ) : (
                  <Link className="student-text-link" to="/student-dashboard">
                    Back to home
                  </Link>
                )}
              </article>
            );
          })
        )}
      </section>

      <section className="student-panel" aria-labelledby="assigned-notes">
        <h2 id="assigned-notes">Announcements</h2>
        {announcements.length === 0 ? (
          <p>No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <article key={a.id} className="student-announce">
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <p className="student-meta">{a.audience}</p>
            </article>
          ))
        )}
      </section>
    </section>
  );
}
