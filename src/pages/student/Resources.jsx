import guides from "../../data/guides.json";

export default function Resources() {
  return (
    <section className="student-page student-page--wide">
      <div className="student-head">
        <h1>Placement guides</h1>
        <p className="student-lead">Company patterns and a short roadmap. Sample companies only.</p>
      </div>
      {guides.length === 0 ? (
        <div className="student-empty">
          <h2>No guides yet</h2>
          <p>Sample company notes will appear here when they are added.</p>
        </div>
      ) : (
        <div className="student-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Guide</th>
                <th>Pattern</th>
                <th>Roadmap</th>
              </tr>
            </thead>
            <tbody>
              {guides.map((g) => (
                <tr key={g.id}>
                  <td data-label="Guide">{g.company}</td>
                  <td data-label="Pattern">{g.pattern}</td>
                  <td data-label="Roadmap">{g.roadmap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <article className="q-card student-note">
        <h2>Reading a coding problem</h2>
        <p>Restate the input, write one example, then code. That order lowers panic.</p>
      </article>
    </section>
  );
}
