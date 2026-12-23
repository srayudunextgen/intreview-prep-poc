import { useState } from "react";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

export default function ManageQuestions() {
  const college = useCollege();
  const [filter, setFilter] = useState("all");
  const [status, setStatus] = useState("");
  const shown = filter === "all" ? college.questions : college.questions.filter((q) => q.type === filter);

  function removeQuestion(id) {
    updateCollege((all) => ({ ...all, questions: all.questions.filter((row) => row.id !== id) }));
    setStatus("Removed from the shared bank.");
  }

  return (
    <section className="page">
      <div className="page-head">
        <h1>Manage questions</h1>
        <p className="page-lead">Filter the bank and remove a row. Students practise the remaining set.</p>
      </div>

      <div className="page-toolbar">
        <label>
          Type
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="aptitude">Aptitude</option>
            <option value="technical">Technical</option>
            <option value="hr">HR</option>
            <option value="coding">Coding</option>
            <option value="baseline">Baseline</option>
          </select>
        </label>
        <p className="page-meta">{shown.length} shown</p>
      </div>

      {status ? (
        <p className="status status--ok" role="status">
          {status}
        </p>
      ) : null}

      {shown.length ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Question</th>
                <th>Category</th>
                <th>Type</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((q) => (
                <tr key={q.id}>
                  <td>{q.prompt}</td>
                  <td>{q.category}</td>
                  <td>{q.type}</td>
                  <td>
                    <button type="button" className="btn btn--quiet" onClick={() => removeQuestion(q.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty">No questions match this type.</p>
      )}
    </section>
  );
}
