import { useState } from "react";
import questions from "../../data/questions.json";
import gaps from "../../data/skillgaps.json";

const baseline = questions.filter((q) => q.type === "baseline");

export default function SkillGap() {
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  if (baseline.length === 0) {
    return (
      <section className="student-page">
        <div className="student-head">
          <h1>Skill-gap analysis</h1>
        </div>
        <div className="student-empty">
          <h2>No baseline questions yet</h2>
          <p>When a short baseline is ready, you can answer it here and read a practice path.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="student-page">
      <div className="student-head">
        <h1>Skill-gap analysis</h1>
        <p className="student-lead">A short baseline. The result names areas to practise, not a rank.</p>
      </div>
      {!done ? (
        <form
          className="q-card student-baseline"
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <p className="student-help">
            {baseline.length} sample questions. Answer what you can, then open the path.
          </p>
          {baseline.map((q, n) => (
            <fieldset key={q.id}>
              <legend>
                Question {n + 1} of {baseline.length}. {q.prompt}
              </legend>
              {q.options.map((opt, i) => (
                <label key={opt} className="choice">
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === i}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                  />
                  {opt}
                </label>
              ))}
            </fieldset>
          ))}
          <button className="btn btn--primary" type="submit">
            See learning path
          </button>
        </form>
      ) : (
        <div className="q-card student-sitting">
          <h2>You need improvement in {gaps.needsWork.join(" and ")}</h2>
          <p className="student-help">Sample path for this demo. Use it as a calm sequence, not a score.</p>
          <ol className="student-path-list">
            {gaps.dailyPath.map((d) => (
              <li key={d.day}>
                <strong>{d.day}</strong>
                <span>{d.task}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
