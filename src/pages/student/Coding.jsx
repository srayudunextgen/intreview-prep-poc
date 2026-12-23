import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ModeSwitch from "../../components/ModeSwitch.jsx";
import { recordAttempt } from "../../lib/store.js";
import { runCodingTests } from "../../lib/score.js";
import useCollege from "../../lib/useCollege.js";

export default function Coding({ mode = "practice" }) {
  const college = useCollege();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const coding = useMemo(() => college.questions.filter((q) => q.type === "coding"), [college.questions]);
  const isTest = mode === "test";
  const wantedId = params.get("q");
  const [index, setIndex] = useState(() => {
    const found = coding.findIndex((item) => item.id === wantedId);
    return found >= 0 ? found : 0;
  });
  const [started] = useState(Date.now());
  const [seconds, setSeconds] = useState(Math.max(coding.length, 1) * 8 * 60);
  const [codes, setCodes] = useState({});
  const [panel, setPanel] = useState("");
  const [run, setRun] = useState(null);
  const q = coding[index];
  const code = q ? codes[q.id] ?? q.starter ?? "" : "";

  useEffect(() => {
    if (!isTest) return undefined;
    const id = setInterval(() => {
      setSeconds((n) => (n <= 1 ? 0 : n - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [isTest]);

  useEffect(() => {
    if (isTest && seconds === 0 && coding.length) submitSitting("test");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seconds]);

  if (!q) {
    return (
      <section className="page">
        <div className="page-head">
          <h1>Coding</h1>
        </div>
        <div className="empty">
          <h2>No coding challenges yet</h2>
          <p>Ask your teacher to add a problem, then come back.</p>
        </div>
      </section>
    );
  }

  function setCode(value) {
    setCodes((all) => ({ ...all, [q.id]: value }));
  }

  function load(next) {
    const bounded = (next + coding.length) % coding.length;
    setIndex(bounded);
    setPanel("");
    setRun(null);
  }

  function runTests() {
    const tests = q.tests || [];
    if (!tests.length) {
      setRun({ passed: 0, total: 0, results: [], error: "This problem has no test cases yet." });
      return;
    }
    const visible = isTest ? tests : tests.filter((t) => !t.hidden);
    setRun(runCodingTests(code, q.fnName || "solve", visible.length ? visible : tests));
  }

  function submitSitting(kind) {
    let passed = 0;
    let total = 0;
    const detail = coding.map((item) => {
      const source = codes[item.id] ?? item.starter ?? "";
      const tests = kind === "practice" ? (item.tests || []).filter((t) => !t.hidden) : item.tests || [];
      const result = runCodingTests(source, item.fnName || "solve", tests.length ? tests : item.tests || []);
      passed += result.passed;
      total += result.total;
      return {
        id: item.id,
        prompt: item.prompt,
        ok: result.total > 0 && result.passed === result.total,
        explanation: result.total ? `${result.passed} of ${result.total} cases` : "No test cases on this problem.",
      };
    });
    const attempt = recordAttempt({
      kind,
      room: "coding",
      title: kind === "test" ? "Coding test" : "Coding practice",
      score: total ? Math.round((passed / total) * 100) : 0,
      max: 100,
      seconds: Math.round((Date.now() - started) / 1000),
      detail,
    });
    navigate(`/results/${attempt.id}`);
  }

  return (
    <section className="page">
      <div className="page-toolbar">
        <div className="page-head">
          <h1>Coding</h1>
          <p className="page-lead">
            {isTest ? "Write the function, run the cases, then submit." : "Write first. Run the sample cases when you want a check."}
          </p>
        </div>
        <ModeSwitch practiceTo="/coding" testTo="/coding/test" />
      </div>
      <div className="page-toolbar">
        <p className="page-meta">
          Challenge {index + 1} of {coding.length}
        </p>
        <p className="page-meta">
          {q.category}, {q.difficulty}
        </p>
        {isTest ? (
          <p className="timer">
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}
          </p>
        ) : null}
      </div>
      <article className="card sitting">
        <h2>{q.prompt}</h2>
        <p className="page-help">
          Sample input: {q.sampleIn || "See the prompt"}. Sample output: {q.sampleOut || "See the prompt"}. Function
          name: {q.fnName || "solve"}.
        </p>
        <label>
          Editor
          <textarea className="editor" rows={12} value={code} onChange={(e) => setCode(e.target.value)} />
        </label>
        <div className="row-actions">
          <button type="button" className="btn btn--primary" onClick={runTests}>
            Run cases
          </button>
          {!isTest ? (
            <>
              <button type="button" className="btn btn--quiet" onClick={() => setPanel("approach")}>
                Show approach
              </button>
              <button type="button" className="btn btn--quiet" onClick={() => setPanel("solution")}>
                Show solution
              </button>
            </>
          ) : null}
          <button type="button" className="btn btn--quiet" onClick={() => load(index + 1)}>
            Next challenge
          </button>
          {isTest ? (
            <button type="button" className="btn btn--primary" onClick={() => submitSitting("test")}>
              Submit test
            </button>
          ) : (
            <button type="button" className="btn btn--quiet" onClick={() => submitSitting("practice")}>
              Finish practice
            </button>
          )}
        </div>
        {run ? (
          <div className="explain">
            <p>
              {run.passed} of {run.total} cases passed.
            </p>
            {run.error ? <p>{run.error}</p> : null}
            <ul className="plain-list">
              {run.results.map((row, i) => (
                <li key={i}>
                  {row.ok ? "Passed" : "Failed"}
                  {row.hidden ? " hidden case" : ` ${JSON.stringify(row.args)}`}
                  {row.error ? `: ${row.error}` : ""}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {panel === "approach" ? <p className="explain">{q.approach}</p> : null}
        {panel === "solution" ? <pre className="explain">{q.solution}</pre> : null}
      </article>
    </section>
  );
}
