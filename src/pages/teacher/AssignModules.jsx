import { useState } from "react";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

export default function AssignModules() {
  const college = useCollege();
  const [title, setTitle] = useState("");
  const [group, setGroup] = useState("CSE-A");
  const [room, setRoom] = useState("aptitude");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Give the module a title before assigning it.");
      setStatus("");
      return;
    }
    const questionIds = college.questions.filter((q) => q.type === room).slice(0, 5).map((q) => q.id);
    updateCollege((all) => ({
      ...all,
      modules: [
        ...all.modules,
        {
          id: `mod-${Date.now()}`,
          title: title.trim(),
          group: group.trim() || "CSE-A",
          room,
          due: "This week",
          questionIds,
        },
      ],
    }));
    setTitle("");
    setError("");
    setStatus("Assigned. Students will see this module on Assigned.");
  }

  return (
    <section className="page page--narrow">
      <div className="page-head">
        <h1>Assign modules</h1>
        <p className="page-lead">A module you assign is the work students open on Assigned.</p>
      </div>

      <form className="card form-grid" onSubmit={onSubmit} noValidate>
        <label>
          Module title
          <input value={title} onChange={(e) => setTitle(e.target.value)} required />
        </label>
        <label>
          Group
          <input value={group} onChange={(e) => setGroup(e.target.value)} />
        </label>
        <label>
          Room
          <select value={room} onChange={(e) => setRoom(e.target.value)}>
            <option value="aptitude">Aptitude</option>
            <option value="technical">Technical</option>
          </select>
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
          Assign
        </button>
      </form>

      <section className="stack">
        <h2>Assigned modules</h2>
        {college.modules.length ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Module</th>
                  <th>Group</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {college.modules.map((m) => (
                  <tr key={m.id}>
                    <td>{m.title}</td>
                    <td>{m.group}</td>
                    <td>{m.due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="page-help">No modules assigned yet.</p>
        )}
      </section>
    </section>
  );
}
