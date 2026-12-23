import { Link } from "react-router-dom";
import questions from "../../data/questions.json";
import { readBookmarks } from "../../lib/session.js";

const typeTo = {
  aptitude: ["/aptitude", "Aptitude"],
  technical: ["/technical", "Technical"],
  hr: ["/hr", "HR"],
  coding: ["/coding", "Coding"],
  baseline: ["/skill-gap", "Skill gap"],
};

export default function Bookmarks() {
  const ids = readBookmarks();
  const rows = questions.filter((q) => ids.includes(q.id));

  return (
    <section className="student-page student-page--wide">
      <div className="student-head">
        <h1>Bookmarks</h1>
        <p className="student-lead">Saved questions stay in this browser so you can return to them later.</p>
      </div>
      {rows.length === 0 ? (
        <div className="student-empty">
          <h2>No saved questions yet</h2>
          <p>Bookmark one while you practise. It will wait here until you want it again.</p>
          <div className="row-actions">
            <Link className="btn btn--primary" to="/aptitude">
              Open aptitude
            </Link>
            <Link className="btn btn--quiet" to="/technical">
              Open technical
            </Link>
            <Link className="btn btn--quiet" to="/hr">
              Open HR
            </Link>
          </div>
        </div>
      ) : (
        <div className="student-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Question</th>
                <th>Type</th>
                <th>Open</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => {
                const dest = typeTo[q.type] || ["/student-dashboard", "Home"];
                return (
                  <tr key={q.id}>
                    <td data-label="Question">{q.prompt}</td>
                    <td data-label="Type">{dest[1]}</td>
                    <td data-label="Open">
                      <Link className="student-text-link" to={dest[0]}>
                        Practise
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
