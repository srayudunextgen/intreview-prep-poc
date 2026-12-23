import { useState } from "react";

const emptyForm = {
  type: "aptitude",
  category: "Quantitative",
  prompt: "",
  explanation: "",
};

export default function CreateQuestion() {
  const [saved, setSaved] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!form.prompt.trim()) {
      setError("Write the question before adding it.");
      setStatus("");
      return;
    }
    setSaved((rows) => [...rows, { ...form, prompt: form.prompt.trim(), id: `local-${rows.length + 1}` }]);
    setForm((f) => ({ ...f, prompt: "", explanation: "" }));
    setError("");
    setStatus("Added on this page. Leaving the page or refreshing clears questions you add here. Nothing is sent to a server.");
  }

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Create a question</h1>
        <p className="teacher-lead">
          Questions you add stay on this page until you leave it. Students practise from the sample bank until a later
          version connects the two.
        </p>
      </header>

      <form className="teacher-form" onSubmit={onSubmit} noValidate>
        <label>
          Type
          <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            <option value="aptitude">Aptitude</option>
            <option value="technical">Technical</option>
            <option value="hr">HR</option>
            <option value="coding">Coding</option>
          </select>
        </label>
        <label>
          Category
          <input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
        </label>
        <label>
          Question
          <textarea
            rows={3}
            value={form.prompt}
            onChange={(e) => setForm({ ...form, prompt: e.target.value })}
            required
          />
        </label>
        <label>
          Explanation
          <textarea
            rows={3}
            value={form.explanation}
            onChange={(e) => setForm({ ...form, explanation: e.target.value })}
          />
        </label>
        {error ? (
          <p className="teacher-status teacher-status--error" role="alert">
            {error}
          </p>
        ) : null}
        {status ? (
          <p className="teacher-status teacher-status--ok" role="status">
            {status}
          </p>
        ) : null}
        <button className="btn btn--primary" type="submit">
          Add to this session
        </button>
      </form>

      <section className="teacher-block" aria-labelledby="session-questions-title">
        <h2 id="session-questions-title">Added in this session</h2>
        {saved.length ? (
          <div className="teacher-table-wrap">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Question</th>
                </tr>
              </thead>
              <tbody>
                {saved.map((row) => (
                  <tr key={row.id}>
                    <td data-label="Type">{row.type}</td>
                    <td data-label="Category">{row.category}</td>
                    <td data-label="Question">{row.prompt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="teacher-empty">Nothing added in this session yet.</p>
        )}
      </section>
    </section>
  );
}
