import { useState } from "react";
import { updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

export default function TeacherResources() {
  const college = useCollege();
  const [status, setStatus] = useState("");

  function onPick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    updateCollege((all) => ({
      ...all,
      resources: [...all.resources, { id: `${file.name}-${Date.now()}`, name: file.name }],
    }));
    setStatus("Listed for this college workspace.");
    e.target.value = "";
  }

  return (
    <section className="page page--narrow">
      <div className="page-head">
        <h1>Placement resources</h1>
        <p className="page-lead">Choose a file to list it for the placement office.</p>
      </div>

      <form className="card form-grid" onSubmit={(e) => e.preventDefault()}>
        <label>
          File
          <input type="file" onChange={onPick} />
        </label>
        {status ? (
          <p className="status status--ok" role="status">
            {status}
          </p>
        ) : null}
      </form>

      <section className="stack">
        <h2>Listed files</h2>
        {college.resources.length === 0 ? (
          <p className="page-help">No files listed yet.</p>
        ) : (
          college.resources.map((file) => (
            <p key={file.id}>{file.name}</p>
          ))
        )}
      </section>
    </section>
  );
}
