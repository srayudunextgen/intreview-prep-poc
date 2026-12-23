import useCollege from "../../lib/useCollege.js";

export default function Engagement() {
  const college = useCollege();
  const minutes = Math.round(college.attempts.reduce((n, row) => n + (row.seconds || 0), 0) / 60);
  const completed = college.attempts.length;

  const rows = college.students.map((student, index) => {
    if (index === 0) {
      return {
        ...student,
        minutesThisWeek: minutes,
        modulesCompleted: completed,
      };
    }
    return student;
  });

  return (
    <section className="page">
      <div className="page-head">
        <h1>Engagement</h1>
        <p className="page-lead">Minutes and sittings from results stored in this browser, plus the class list.</p>
      </div>

      {rows.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Group</th>
                <th>Minutes this week</th>
                <th>Sittings completed</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.group}</td>
                  <td className="num">{s.minutesThisWeek}</td>
                  <td className="num">{s.modulesCompleted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty">No engagement rows are available.</p>
      )}
    </section>
  );
}
