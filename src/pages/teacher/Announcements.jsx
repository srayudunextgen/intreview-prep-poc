import { useState } from "react";
import announcements from "../../data/announcements.json";

export default function Announcements() {
  const [rows, setRows] = useState(announcements);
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
    setRows((all) => [
      { id: `ann-${all.length + 1}`, title: title.trim(), body: body.trim(), audience: "CSE-A" },
      ...all,
    ]);
    setTitle("");
    setBody("");
    setError("");
    setStatus(
      "Published on this page. Students read announcements on Assigned. Leaving the page or refreshing drops this note. This demo does not send it to a server, so the student page still shows the sample notes."
    );
  }

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Announcements</h1>
        <p className="teacher-lead">
          An announcement you publish is what students read on Assigned. In this demo it stays on this page until you
          leave it.
        </p>
      </header>

      <form className="teacher-form" onSubmit={onSubmit} noValidate>
        <label>
          Title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Message
          <textarea rows={3} value={body} onChange={(e) => setBody(e.target.value)} required />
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
          Publish
        </button>
      </form>

      <section className="teacher-block" aria-labelledby="published-notes-title">
        <h2 id="published-notes-title">Published notes</h2>
        {rows.length ? (
          <ul className="teacher-stack">
            {rows.map((a) => (
              <li key={a.id}>
                <p className="teacher-stack__title">{a.title}</p>
                <p>{a.body}</p>
                <p className="teacher-meta">{a.audience}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="teacher-empty">No announcements published yet.</p>
        )}
      </section>
    </section>
  );
}
