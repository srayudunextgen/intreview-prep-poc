import { Link, useParams } from "react-router-dom";
import useCollege from "../../lib/useCollege.js";

function formatDuration(seconds) {
  const total = Number(seconds) || 0;
  if (total < 60) return `${total}s`;
  const m = Math.floor(total / 60);
  const s = total % 60;
  return s ? `${m}m ${s}s` : `${m}m`;
}

function formatWhen(value) {
  return new Date(value).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Results() {
  const { id } = useParams();
  const college = useCollege();
  const attempt = id ? college.attempts.find((row) => row.id === id) : null;

  if (id && !attempt) {
    return (
      <section className="page">
        <div className="page-head">
          <h1>Result not found</h1>
        </div>
        <p>
          <Link to="/results">Back to results</Link>
        </p>
      </section>
    );
  }

  if (attempt) {
    return (
      <section className="page page--narrow">
        <div className="page-head">
          <h1>{attempt.title}</h1>
          <p className="page-lead">
            Score {attempt.score}
            {attempt.max ? ` / ${attempt.max}` : ""}. {formatDuration(attempt.seconds)}.{" "}
            {formatWhen(attempt.at)}
          </p>
        </div>
        {Array.isArray(attempt.metrics) && attempt.metrics.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Scale</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {attempt.metrics.map((row) => (
                  <tr key={row.id}>
                    <td>{row.parameter}</td>
                    <td>{row.band || row.scale}</td>
                    <td className="num">{row.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {Array.isArray(attempt.detail) ? (
          <ol className="report-list">
            {attempt.detail.map((row, i) => {
              const item = typeof row === "string" ? { prompt: row } : row;
              return (
                <li className="card" key={item.id || i}>
                  <p className="page-meta">{item.ok === false ? "Needs work" : item.ok ? "Met" : "Note"}</p>
                  <h2>{item.prompt || item.question || `Item ${i + 1}`}</h2>
                  {item.category ? <p className="page-help">{item.category}</p> : null}
                  {item.answer ? <p>{item.answer}</p> : null}
                  {item.explanation ? <p className="explain">{item.explanation}</p> : null}
                  {!item.explanation && item.notes ? (
                    <p>{Array.isArray(item.notes) ? item.notes.join(" ") : item.notes}</p>
                  ) : null}
                </li>
              );
            })}
          </ol>
        ) : null}
        <Link to="/results">All results</Link>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-head">
        <h1>Results</h1>
        <p className="page-lead">Practice, tests, and interviews you have finished.</p>
      </div>
      {college.attempts.length === 0 ? (
        <div className="empty">
          <h2>No sittings yet</h2>
          <p>Finish a practice set, a test, or an interview. The result will wait here.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="results-table">
            <thead>
              <tr>
                <th>Sitting</th>
                <th>Kind</th>
                <th>Score</th>
                <th>Time</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {college.attempts.map((row) => (
                <tr key={row.id}>
                  <td>
                    <Link to={`/results/${row.id}`}>{row.title}</Link>
                  </td>
                  <td>{row.kind}</td>
                  <td className="num">{row.score}</td>
                  <td className="num">{formatDuration(row.seconds)}</td>
                  <td>{formatWhen(row.at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
