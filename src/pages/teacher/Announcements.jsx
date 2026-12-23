import { useState } from "react";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

export default function Announcements() {
  const college = useCollege();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Add a title and a message before publishing.");
      setStatus("");
      return;
    }
    updateCollege((all) => ({
      ...all,
      announcements: [
        { id: `ann-${Date.now()}`, title: title.trim(), body: body.trim(), audience: "CSE-A" },
        ...all.announcements,
      ],
    }));
    setTitle("");
    setBody("");
    setError("");
    setStatus("Published. Students will read this on Assigned.");
  }

  return (
    <section className="page page--narrow">
      <div className="page-head">
        <h1>Announcements</h1>
        <p className="page-lead">An announcement you publish is what students read on Assigned.</p>
      </div>

      <form className="card form-grid" onSubmit={onSubmit} noValidate>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Message
          <textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} required />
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
          Publish
        </button>
      </form>

      <section className="stack">
        <h2>Published notes</h2>
        {college.announcements.length ? (
          college.announcements.map((a) => (
            <article className="card" key={a.id}>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
              <p className="page-meta">{a.audience}</p>
            </article>
          ))
        ) : (
          <p className="page-help">No announcements published yet.</p>
        )}
      </section>
    </section>
  );
}
