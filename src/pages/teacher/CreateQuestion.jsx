import { useState } from "react";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

const emptyForm = {
  type: "aptitude",
  category: "Quantitative",
  prompt: "",
  explanation: "",
  options: "Option A\nOption B\nOption C\nOption D",
  answer: "0",
};

export default function CreateQuestion() {
  const college = useCollege();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const recent = college.questions.filter((q) => String(q.id).startsWith("local-"));

  function onSubmit(e) {
    e.preventDefault();
    if (!form.prompt.trim()) {
      setError("Write the question before adding it.");
      setStatus("");
      return;
    }
    const options = form.type === "hr" || form.type === "coding" ? [] : form.options.split("\n").map((s) => s.trim()).filter(Boolean);
    const row = {
      id: `local-${Date.now()}`,
      type: form.type,
      category: form.category.trim() || "General",
      difficulty: "Beginner",
      prompt: form.prompt.trim(),
      explanation: form.explanation.trim() || "Read the question again and write the reason in one sentence.",
      options,
      answer: options.length ? Number(form.answer) || 0 : null,
      rubric: form.type === "hr" ? ["situation", "action", "result"] : undefined,
    };
    updateCollege((all) => ({ ...all, questions: [row, ...all.questions] }));
    setForm((f) => ({ ...f, prompt: "", explanation: "" }));
    setError("");
    setStatus("Added to the shared bank. Students will see it in that room.");
  }

  return (
    <section className="page page--narrow">
      <div className="page-head">
        <h1>Create a question</h1>
        <p className="page-lead">Questions you add go into the bank students practise from.</p>
      </div>

      <form className="card form-grid" onSubmit={onSubmit} noValidate>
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
          <textarea rows={3} value={form.prompt} onChange={(e) => setForm({ ...form, prompt: e.target.value })} required />
        </label>
        {form.type !== "hr" && form.type !== "coding" ? (
          <>
            <label>
              Options, one per line
              <textarea rows={4} value={form.options} onChange={(e) => setForm({ ...form, options: e.target.value })} />
            </label>
            <label>
              Correct option number, starting at 0
              <input value={form.answer} onChange={(e) => setForm({ ...form, answer: e.target.value })} />
            </label>
          </>
        ) : null}
        <label>
          Explanation
          <textarea rows={3} value={form.explanation} onChange={(e) => setForm({ ...form, explanation: e.target.value })} />
        </label>
        {error ? (
          <p className="status status--error" role="alert">
            {error}
          </p>
        ) : null}
        {status ? (
          <p className="status status--ok" role="status">
            {status}
          </p>
        ) : null}
        <button className="btn btn--primary" type="submit">
          Add to bank
        </button>
      </form>

      <section className="stack">
        <h2>Added from this browser</h2>
        {recent.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Category</th>
                  <th>Question</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((row) => (
                  <tr key={row.id}>
                    <td>{row.type}</td>
                    <td>{row.category}</td>
                    <td>{row.prompt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="page-help">Nothing added from this browser yet.</p>
        )}
      </section>
    </section>
  );
}
