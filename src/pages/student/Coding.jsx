import { useState } from "react";
import questions from "../../data/questions.json";

const coding = questions.filter((q) => q.type === "coding");

export default function Coding() {
  const [index, setIndex] = useState(0);
  const [code, setCode] = useState("// Write your approach here.\n");
  const [panel, setPanel] = useState("");
  const q = coding[index];

  if (!q) {
    return (
      <section className="student-page">
        <div className="student-head">
          <h1>Coding challenges</h1>
        </div>
        <div className="student-empty">
          <h2>No coding challenges yet</h2>
          <p>Ask your teacher to add a problem, then come back to write the approach.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="student-page">
      <div className="student-head">
        <h1>Coding challenges</h1>
        <p className="student-lead">Write first. Look at the approach only when you want a hint.</p>
      </div>
      <div className="student-progress">
        <p className="student-meta">
          Challenge {index + 1} of {coding.length}
        </p>
        <p className="student-meta">
          {q.category}, {q.difficulty}
        </p>
      </div>
      <article className="q-card student-sitting">
        <h2>{q.prompt}</h2>
        <div className="student-samples">
          <p>
            Sample input: {q.sampleIn}
          </p>
          <p>Sample output: {q.sampleOut}</p>
        </div>
        <label>
          Editor
          <textarea className="editor" rows={12} value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
        <p className="student-help">This demo does not run code. Use it to think the problem through.</p>
        <div className="row-actions">
          <button type="button" className="btn btn--quiet" onClick={() => setPanel("approach")}>
            Show approach
          </button>
          <button type="button" className="btn btn--quiet" onClick={() => setPanel("solution")}>
            Show solution
          </button>
          <button
            type="button"
            className="btn btn--quiet"
            onClick={() => {
              setCode("// Write your approach here.\n");
              setPanel("");
            }}
          >
            Try again
          </button>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setIndex((n) => (n + 1) % coding.length);
              setPanel("");
            }}
          >
            Next challenge
          </button>
        </div>
        {panel === "approach" ? <p className="explain">{q.approach}</p> : null}
        {panel === "solution" ? <pre className="explain">{q.solution}</pre> : null}
      </article>
    </section>
  );
}
