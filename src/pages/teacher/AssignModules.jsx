import { useState } from "react";
import modules from "../../data/modules.json";

export default function AssignModules() {
  const [rows, setRows] = useState(modules);
  const [title, setTitle] = useState("");
  const [group, setGroup] = useState("CSE-A");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Give the module a title before assigning it.");
      setStatus("");
      return;
    }
    setRows((all) => [
      ...all,
      { id: `mod-${all.length + 1}`, title: title.trim(), group: group.trim() || "CSE-A", due: "This week", questionIds: [] },
    ]);
    setTitle("");
    setError("");
    setStatus(
      "Assigned on this page. Students read assigned modules on Assigned. Leaving the page or refreshing drops this assignment. This demo does not send it to a server, so the student page still shows the sample modules."
    );
  }

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Assign modules</h1>
        <p className="teacher-lead">
          A module you assign is the work students open on Assigned. In this demo the assignment stays on this page until
          you leave it.
        </p>
      </header>

      <form className="teacher-form" onSubmit={onSubmit} noValidate>
        <label>
          Module title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Group
          <input value={group} onChange={(e) => setGroup(e.target.value)} />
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
          Assign
        </button>
      </form>

      <section className="teacher-block" aria-labelledby="assigned-modules-title">
        <h2 id="assigned-modules-title">Assigned modules</h2>
        {rows.length ? (
          <div className="teacher-table-wrap">
            <table className="teacher-table">
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Group</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.id}>
                    <td data-label="Module">{m.title}</td>
                    <td data-label="Group">{m.group}</td>
                    <td data-label="When">{m.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="teacher-empty">No modules assigned yet.</p>
        )}
      </section>
    </section>
  );
}
