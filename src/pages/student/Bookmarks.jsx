import { Link } from "react-router-dom";
import { readBookmarks } from "../../lib/session.js";
import useCollege from "../../lib/useCollege.js";

const typeTo = {
  aptitude: ["/aptitude", "Aptitude"],
  technical: ["/technical", "Technical"],
  hr: ["/hr", "HR"],
  coding: ["/coding", "Coding"],
  baseline: ["/skill-gap", "Skill gap"],
};

export default function Bookmarks() {
  const college = useCollege();
  const ids = readBookmarks();
  const rows = college.questions.filter((q) => ids.includes(q.id));

  return (
    <section className="page">
      <div className="page-head">
        <h1>Bookmarks</h1>
        <p className="page-lead">Saved questions stay in this browser so you can return to them later.</p>
      </div>
      {rows.length === 0 ? (
        <div className="empty">
          <h2>No saved questions yet</h2>
          <p>Bookmark one while you practise.</p>
          <div className="row-actions">
            <Link className="btn btn--primary" to="/aptitude">
              Open aptitude
            </Link>
          </div>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Question</th>
                <th>Room</th>
                <th>Open</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((q) => {
                const dest = typeTo[q.type] || ["/student-dashboard", "Home"];
                return (
                  <tr key={q.id}>
                    <td>{q.prompt}</td>
                    <td>{dest[1]}</td>
                    <td>
                      <Link to={`${dest[0]}?q=${encodeURIComponent(q.id)}`}>Practise</Link>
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
