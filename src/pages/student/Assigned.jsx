import { Link } from "react-router-dom";
import useCollege from "../../lib/useCollege.js";

const moduleLinks = {
  aptitude: ["/aptitude", "Open aptitude"],
  technical: ["/technical", "Open technical"],
};

export default function Assigned() {
  const college = useCollege();

  return (
    <section className="page">
      <div className="page-head">
        <h1>Assigned work</h1>
        <p className="page-lead">Modules and notes from your teachers.</p>
      </div>

      <section className="card stack" aria-labelledby="assigned-modules">
        <h2 id="assigned-modules">Modules</h2>
        {college.modules.length === 0 ? (
          <p>No modules are assigned yet.</p>
        ) : (
          college.modules.map((m) => {
            const dest = m.room ? moduleLinks[m.room] : moduleLinks.aptitude;
            return (
              <article key={m.id}>
                <h3>{m.title}</h3>
                <p className="page-meta">
                  {m.group}, due {String(m.due).toLowerCase()}
                </p>
                <p className="page-help">{m.questionIds.length} questions in this set.</p>
                <Link to={dest[0]}>{dest[1]}</Link>
              </article>
            );
          })
        )}
      </section>

      <section className="card stack" aria-labelledby="assigned-notes">
        <h2 id="assigned-notes">Announcements</h2>
        {college.announcements.length === 0 ? (
          <p>No announcements yet.</p>
        ) : (
          college.announcements.map((a) => (
            <article key={a.id}>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <p className="page-meta">{a.audience}</p>
            </article>
          ))
        )}
      </section>
    </section>
  );
}
