import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import paths from "../../data/skillgaps.json";
import { recordAttempt, updateCollege } from "../../lib/store.js";
import useCollege from "../../lib/useCollege.js";

export default function SkillGap() {
  const college = useCollege();
  const baseline = useMemo(() => college.questions.filter((q) => q.type === "baseline"), [college.questions]);
  const [answers, setAnswers] = useState({});
  const [started] = useState(Date.now());
  const [done, setDone] = useState(Boolean(college.skillGap));
  const result = college.skillGap;

  if (baseline.length === 0) {
    return (
      <section className="page">
        <div className="page-head">
          <h1>Skill gap</h1>
        </div>
        <div className="empty">
          <h2>No baseline questions yet</h2>
          <p>When a short baseline is ready, you can answer it here.</p>
        </div>
      </section>
    );
  }

  function submit(e) {
    e.preventDefault();
    const byTopic = {};
    for (const q of baseline) {
      const topic = q.category;
      byTopic[topic] ??= { right: 0, total: 0 };
      byTopic[topic].total += 1;
      if (answers[q.id] === q.answer) byTopic[topic].right += 1;
    }
    const weak = Object.entries(byTopic)
      .filter(([, row]) => row.right < row.total)
      .map(([topic]) => topic);
    const needsWork = weak;
    const dailyPath = (needsWork.length ? needsWork : ["Communication"]).slice(0, 3).map((topic, i) => ({
      day: i === 0 ? "Today" : i === 1 ? "Tomorrow" : "This week",
      task: needsWork.length
        ? paths.paths[topic] || `Practise ${topic}.`
        : "Keep aptitude and technical practice warm. Take a test when you want the clock.",
    }));
    const skillGap = { needsWork, dailyPath, byTopic };
    updateCollege((all) => ({ ...all, skillGap }));
    recordAttempt({
      kind: "practice",
      room: "skill-gap",
      title: "Skill-gap baseline",
      score: Math.round(
        (baseline.filter((q) => answers[q.id] === q.answer).length / baseline.length) * 100
      ),
      max: 100,
      seconds: Math.round((Date.now() - started) / 1000),
      detail: baseline.map((q) => ({
        id: q.id,
        prompt: q.prompt,
        answer: answers[q.id] == null ? "No answer" : q.options[answers[q.id]],
        ok: answers[q.id] === q.answer,
        explanation: q.explanation,
      })),
    });
    setDone(true);
  }

  return (
    <section className="page page--narrow">
      <div className="page-head">
        <h1>Skill gap</h1>
        <p className="page-lead">Answer the baseline. The path follows the topics you missed.</p>
      </div>
      {!done || !result ? (
        <form className="card sitting" onSubmit={submit}>
          <p className="page-help">{baseline.length} questions. Answer each one, then open the path.</p>
          {baseline.map((q, n) => (
            <fieldset key={q.id} className="stack">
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
        <div className="card sitting">
          <h2>{result.needsWork.length ? `Practise ${result.needsWork.join(", ")}` : "Baseline is clear"}</h2>
          <ol className="plain-list">
            {result.dailyPath.map((d) => (
              <li key={d.day}>
                <strong>{d.day}.</strong> {d.task}
              </li>
            ))}
          </ol>
          <div className="row-actions">
            <Link className="btn btn--primary" to="/technical">
              Open technical practice
            </Link>
            <button
              type="button"
              className="btn btn--quiet"
              onClick={() => {
                updateCollege((all) => ({ ...all, skillGap: null }));
                setDone(false);
                setAnswers({});
              }}
            >
              Retake baseline
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
