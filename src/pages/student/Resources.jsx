import guides from "../../data/guides.json";

export default function Resources() {
  return (
    <section className="page">
      <div className="page-head">
        <h1>Placement guides</h1>
        <p className="page-lead">Read the pattern for the drive, then practise that room.</p>
      </div>
      {guides.length === 0 ? (
        <div className="empty">
          <h2>No guides yet</h2>
          <p>Guides will appear here when the placement office adds them.</p>
        </div>
      ) : (
        <div className="stack">
          {guides.map((g) => (
            <article className="card guide" key={g.id}>
              <p className="page-meta">{g.company}</p>
              <h2>{g.title}</h2>
              <p>{g.summary}</p>
              {g.body.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
