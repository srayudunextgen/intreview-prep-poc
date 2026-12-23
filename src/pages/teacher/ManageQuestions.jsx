import { useState } from "react";
import questions from "../../data/questions.json";

export default function ManageQuestions() {
  const [rows, setRows] = useState(questions);
  const [filter, setFilter] = useState("all");
  const [status, setStatus] = useState("");
  const shown = filter === "all" ? rows : rows.filter((q) => q.type === filter);

  function removeQuestion(id) {
    setRows((all) => all.filter((row) => row.id !== id));
    setStatus("Removed on this page. Leaving the page or refreshing restores the sample bank. Nothing is sent to a server.");
  }

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Manage questions</h1>
        <p className="teacher-lead">
          Filter the sample bank and remove a row for this session. Students still practise the original sample set in
          this demo.
        </p>
      </header>

      <div className="teacher-toolbar">
        <label>
          Type
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="aptitude">Aptitude</option>
            <option value="technical">Technical</option>
            <option value="hr">HR</option>
            <option value="coding">Coding</option>
          </select>
        </label>
        <p className="teacher-meta">{shown.length} shown</p>
      </div>

      {status ? (
        <p className="teacher-status teacher-status--ok" role="status">
          {status}
        </p>
      ) : null}

      {shown.length ? (
        <div className="teacher-table-wrap">
          <table className="teacher-table">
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
                  <td data-label="Question">{q.prompt}</td>
                  <td data-label="Category">{q.category}</td>
                  <td data-label="Type">{q.type}</td>
                  <td data-label="Action">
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
        <p className="teacher-empty">
          {rows.length === 0
            ? "The bank is empty in this session. Refresh the page to restore the sample questions."
            : "No questions match this type."}
        </p>
      )}
    </section>
  );
}
