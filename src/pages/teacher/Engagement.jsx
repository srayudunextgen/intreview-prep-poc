import students from "../../data/students.json";

export default function Engagement() {
  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Engagement</h1>
        <p className="teacher-lead">
          Sample rows for this demo. Time spent and modules completed, not marks. These figures are not live student
          activity.
        </p>
      </header>

      {students.length ? (
        <div className="teacher-table-wrap">
          <table className="teacher-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Group</th>
                <th>Minutes this week</th>
                <th>Modules completed</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td data-label="Student">{s.name}</td>
                  <td data-label="Group">{s.group}</td>
                  <td className="num" data-label="Minutes this week">
                    {s.minutesThisWeek}
                  </td>
                  <td className="num" data-label="Modules completed">
                    {s.modulesCompleted}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="teacher-empty">No sample engagement rows are available.</p>
      )}
    </section>
  );
}
