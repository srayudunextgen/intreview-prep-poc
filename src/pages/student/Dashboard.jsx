import { Link } from "react-router-dom";
import useCollege from "../../lib/useCollege.js";

const rooms = [
  ["/aptitude", "Aptitude", "Practice untimed, then take the timed paper."],
  ["/technical", "Technical", "Filter by subject, then take the test."],
  ["/coding", "Coding", "Run sample cases, then take the coding test."],
  ["/hr", "HR", "Write the answer, then take the HR test."],
  ["/interview", "Interview", "Camera on. Answer the AI interviewer."],
  ["/skill-gap", "Skill gap", "A baseline that writes the next path."],
  ["/soft-skills", "Soft skills", "One interview and one writing session. Each scores the related parameters."],
];

export default function Dashboard() {
  const college = useCollege();
  const lastInterview = college.attempts.find((row) => row.kind === "interview");
  const lastTest = college.attempts.find((row) => row.kind === "test");
  const path = college.skillGap?.dailyPath?.[0];
  const weak = college.skillGap?.needsWork?.[0];
  const nextRoom =
    weak === "DSA"
      ? ["/coding", "Open coding", "/coding/test", "Take coding test"]
      : weak === "Communication"
        ? ["/hr", "Open HR", "/hr/test", "Take HR test"]
        : weak === "Quantitative"
          ? ["/aptitude", "Open aptitude", "/aptitude/test", "Take aptitude test"]
          : weak
            ? ["/technical", "Open technical", "/technical/test", "Take technical test"]
            : ["/aptitude", "Open aptitude", "/aptitude/test", "Take aptitude test"];

  return (
    <section className="page">
      <div className="page-head">
        <h1>Today</h1>
        <p className="page-lead">Practise one room, take a test when you want the clock, then take the interview.</p>
      </div>

      <div className="home-grid">
        <article className="card stack">
          <h2>Next practice</h2>
          <p>{path ? `${path.day}: ${path.task}` : "Start with aptitude practice, then take the aptitude test."}</p>
          <div className="row-actions">
            <Link className="btn btn--primary" to={nextRoom[0]}>
              {nextRoom[1]}
            </Link>
            <Link className="btn btn--quiet" to={nextRoom[2]}>
              {nextRoom[3]}
            </Link>
          </div>
        </article>
        <article className="card stack">
          <h2>Last scores</h2>
          <p>Test: {lastTest ? lastTest.score : "None yet"}</p>
          <p>Interview: {lastInterview ? lastInterview.score : "None yet"}</p>
          <Link to="/results">Open results</Link>
        </article>
      </div>

      <div className="split">
        <section className="card stack" aria-labelledby="dash-assigned">
          <h2 id="dash-assigned">Assigned modules</h2>
          {college.modules.length === 0 ? (
            <p>No modules are assigned yet.</p>
          ) : (
            college.modules.map((m) => (
              <p key={m.id}>
                <strong>{m.title}</strong>
                <span className="page-meta">
                  {" "}
                  {m.group}, {m.due}
                </span>
              </p>
            ))
          )}
          <Link to="/assigned">See assigned work</Link>
        </section>
        <section className="card stack" aria-labelledby="dash-notes">
          <h2 id="dash-notes">Announcements</h2>
          {college.announcements.slice(0, 3).map((a) => (
            <p key={a.id}>
              <strong>{a.title}</strong>
              <span> {a.body}</span>
            </p>
          ))}
        </section>
      </div>

      <section className="stack" aria-labelledby="dash-rooms">
        <h2 id="dash-rooms">Rooms</h2>
        <div className="room-list">
          {rooms.map(([to, title, line]) => (
            <Link key={to} className="room-link" to={to}>
              <h3>{title}</h3>
              <p>{line}</p>
            </Link>
          ))}
        </div>
      </section>
    </section>
  );
}
