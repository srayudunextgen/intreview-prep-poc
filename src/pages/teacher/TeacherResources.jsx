import { useState } from "react";

export default function TeacherResources() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState("");

  function onPick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFiles((all) => [...all, { id: `${file.name}-${all.length + 1}`, name: file.name }]);
    setStatus("Listed on this page. Leaving the page or refreshing clears the list. This demo does not upload to a server.");
    e.target.value = "";
  }

  return (
    <section className="teacher-page">
      <header className="teacher-page__head">
        <h1>Placement resources</h1>
        <p className="teacher-lead">Choose a file to list it here. This demo does not upload to a server.</p>
      </header>

      <form className="teacher-form" onSubmit={(e) => e.preventDefault()}>
        <label>
          File
          <input type="file" onChange={onPick} />
        </label>
        {status ? (
          <p className="teacher-status teacher-status--ok" role="status">
            {status}
          </p>
        ) : null}
      </form>

      <section className="teacher-block" aria-labelledby="listed-files-title">
        <h2 id="listed-files-title">Listed files</h2>
        {files.length === 0 ? (
          <p className="teacher-empty">No files listed yet.</p>
        ) : (
          <ul className="teacher-stack">
            {files.map((file) => (
              <li key={file.id}>
                <p className="teacher-stack__title">{file.name}</p>
                <p className="teacher-meta">Listed on this page only</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </section>
  );
}
