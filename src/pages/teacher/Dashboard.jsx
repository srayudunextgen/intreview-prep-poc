import { Link } from "react-router-dom";
import useCollege from "../../lib/useCollege.js";

export default function TeacherDashboard() {
  const college = useCollege();
  const thisWeek = college.modules.filter((mod) => mod.due === "This week");
  const latest = college.announcements[0];

  return (
    <section className="page">
      <div className="page-head">
        <h1>This week</h1>
        <p className="page-lead">Assigned modules and announcements are what students read on Assigned.</p>
      </div>

      <div className="split">
        <section className="card stack">
          <div className="page-toolbar">
            <h2>Modules this week</h2>
            <Link to="/assign-modules">Assign</Link>
          </div>
          {thisWeek.length ? (
            thisWeek.map((mod) => (
              <p key={mod.id}>
                <strong>{mod.title}</strong>
                <span className="page-meta">
                  {" "}
                  {mod.group}, {mod.due}
                </span>
              </p>
            ))
          ) : (
            <p className="page-help">No modules are due this week.</p>
          )}
        </section>
        <section className="card stack">
          <div className="page-toolbar">
            <h2>Latest announcement</h2>
            <Link to="/announcements">Announcements</Link>
          </div>
          {latest ? (
            <>
              <p>
                <strong>{latest.title}</strong>
              </p>
              <p>{latest.body}</p>
            </>
          ) : (
            <p className="page-help">No announcement yet.</p>
          )}
        </section>
      </div>

      <section className="stack">
        <h2>Set the next piece of work</h2>
        <div className="room-list">
          <Link className="room-link" to="/create-question">
            <h3>Create a question</h3>
            <p>Add a prompt to the shared bank.</p>
          </Link>
          <Link className="room-link" to="/assign-modules">
            <h3>Assign a module</h3>
            <p>Students open it on Assigned.</p>
          </Link>
          <Link className="room-link" to="/announcements">
            <h3>Publish an announcement</h3>
            <p>The class reads it on Home and Assigned.</p>
          </Link>
          <Link className="room-link" to="/engagement">
            <h3>See engagement</h3>
            <p>Sessions completed and minutes from student results.</p>
          </Link>
          <Link className="room-link" to="/teacher-soft-skills">
            <h3>Soft skills</h3>
            <p>One interview session and one writing session. Each records the related parameters.</p>
          </Link>
        </div>
      </section>
    </section>
  );
}
